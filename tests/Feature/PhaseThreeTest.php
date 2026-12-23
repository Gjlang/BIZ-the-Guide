<?php

namespace Tests\Feature;

use App\Models\{Company,Connection,User};
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class PhaseThreeTest extends TestCase
{
    use RefreshDatabase;

    private function member(array $company = []): User
    {
        $u = User::factory()->create();
        if ($company !== []) {
            Company::create(['user_id' => $u->id, 'slug' => 'co-'.$u->id] + $company);
        }
        return $u;
    }

    public function test_dashboard_shows_other_companies_and_profile_state(): void
    {
        $me = $this->member(['name' => 'Mine', 'about' => 'x']);
        $this->member(['name' => 'Other', 'about' => 'y']);
        $this->actingAs($me)->get('/dashboard')->assertOk()->assertInertia(fn (Assert $p) => $p
            ->component('Dashboard')->has('companies', 1)->where('companies.0.name', 'Other')
            ->where('auth.user.has_profile', true)->where('auth.user.company_id', $me->company->id));
    }

    public function test_member_saves_only_their_own_company(): void
    {
        $me = $this->member();
        $other = $this->member(['name' => 'Other', 'about' => 'y']);
        $this->actingAs($me)->post('/my-company', [
            'name' => 'Acme Sdn Bhd', 'about' => 'We make things', 'tags' => 'Export, , Food ',
            'website' => 'https://acme.test', 'is_verified' => 1, 'user_id' => $other->id,
        ])->assertRedirect('/dashboard');

        $c = $me->fresh()->company;
        $this->assertSame('acme-sdn-bhd', $c->slug);
        $this->assertSame(['Export', 'Food'], $c->tags);
        $this->assertFalse($c->is_verified);
        $this->assertSame('Other', $other->fresh()->company->name);
    }

    public function test_company_rejects_script_links_and_bad_files(): void
    {
        $me = $this->member();
        $this->actingAs($me)->post('/my-company', ['name' => 'A', 'website' => 'javascript:alert(1)', 'logo' => UploadedFile::fake()->create('x.svg', 5, 'image/svg+xml')])
            ->assertSessionHasErrors(['website', 'logo']);
    }

    public function test_logo_upload_is_saved(): void
    {
        $me = $this->member();
        $this->actingAs($me)->post('/my-company', ['name' => 'Logo Co', 'logo' => UploadedFile::fake()->image('l.png', 64, 64)])->assertRedirect();
        $path = public_path($me->fresh()->company->logo);
        $this->assertFileExists($path);
        @unlink($path);
    }

    public function test_directory_lists_finished_profiles_with_search_and_filter(): void
    {
        $me = $this->member();
        $this->member(['name' => 'Alpha Foods', 'industry' => 'Food', 'about' => 'Fresh produce']);
        $this->member(['name' => 'Beta Tech', 'industry' => 'Tech', 'about' => 'Software 100% local']);
        $this->member(['name' => 'Draft Co']); // no About yet: hidden

        $this->actingAs($me)->get('/directory')->assertInertia(fn (Assert $p) => $p->where('companies.total', 2));
        $this->actingAs($me)->get('/directory?q=produce')->assertInertia(fn (Assert $p) => $p->where('companies.total', 1)->where('companies.data.0.name', 'Alpha Foods'));
        $this->actingAs($me)->get('/directory?industry=Tech')->assertInertia(fn (Assert $p) => $p->where('companies.total', 1));
        $this->actingAs($me)->get('/directory?q=software')->assertInertia(fn (Assert $p) => $p->where('companies.data.0.name', 'Beta Tech'));
    }

    public function test_contact_details_are_only_sent_once_connected(): void
    {
        $me = $this->member(['name' => 'Mine', 'about' => 'x']);
        $other = $this->member(['name' => 'Other', 'about' => 'y', 'contact_email' => 'hi@other.test', 'website' => 'https://other.test']);
        $url = '/directory/'.$other->company->slug;

        $this->actingAs($me)->get($url)->assertInertia(fn (Assert $p) => $p->where('status', 'none')->missing('company.contact_email')->missing('company.website'));

        Connection::create(['requester_id' => $me->company->id, 'receiver_id' => $other->company->id, 'status' => 'accepted']);
        $this->actingAs($me)->get($url)->assertInertia(fn (Assert $p) => $p->where('status', 'connected')->where('company.contact_email', 'hi@other.test'));
    }

    public function test_shortlist_toggles_and_never_includes_own_company(): void
    {
        $me = $this->member(['name' => 'Mine', 'about' => 'x']);
        $other = $this->member(['name' => 'Other', 'about' => 'y']);

        $this->actingAs($me)->post("/directory/{$me->company->id}/shortlist")->assertStatus(422);
        $this->actingAs($me)->post("/directory/{$other->company->id}/shortlist")->assertRedirect();
        $this->assertTrue($me->shortlist()->whereKey($other->company->id)->exists());
        $this->actingAs($me)->post("/directory/{$other->company->id}/shortlist");
        $this->assertSame(0, $me->shortlist()->count());

        $this->actingAs($me)->post('/directory/bulk-shortlist', ['ids' => [$me->company->id, $other->company->id]]);
        $this->assertSame([$other->company->id], $me->shortlist()->pluck('companies.id')->all());
    }
}
