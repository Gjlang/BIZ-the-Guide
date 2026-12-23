<?php

namespace Tests\Feature;

use App\Models\{Company,Grant,Post,User};
use App\Notifications\GrantDeadlineReminder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Notification;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class PhaseFourTest extends TestCase
{
    use RefreshDatabase;

    private function grant(string $slug, int $days): Grant
    {
        return Grant::create(['title' => $slug, 'slug' => $slug, 'industry' => 'Tech', 'deadline' => today()->addDays($days)]);
    }

    public function test_post_card_gives_the_cover_photo_url_or_null(): void
    {
        $with = Post::create(['title' => 'A', 'slug' => 'a', 'body' => 'b', 'cover' => 'uploads/covers/x.jpg']);
        $without = Post::create(['title' => 'B', 'slug' => 'b', 'body' => 'b']);
        $this->assertSame(asset('uploads/covers/x.jpg'), $with->card()['cover']);
        $this->assertNull($without->card()['cover']);
    }

    public function test_news_shows_only_published_posts_with_category_filter(): void
    {
        $u = User::factory()->create();
        Post::create(['title' => 'Live', 'slug' => 'live', 'category' => 'Policy', 'body' => 'b', 'status' => 'published', 'published_at' => now()->subDay()]);
        Post::create(['title' => 'Other', 'slug' => 'other', 'category' => 'News', 'body' => 'b', 'status' => 'published', 'published_at' => now()->subDay()]);
        Post::create(['title' => 'Draft', 'slug' => 'draft', 'body' => 'b', 'status' => 'draft']);
        Post::create(['title' => 'Later', 'slug' => 'later', 'body' => 'b', 'status' => 'published', 'published_at' => now()->addDay()]);

        $this->actingAs($u)->get('/news')->assertInertia(fn (Assert $p) => $p->where('posts.total', 2));
        $this->actingAs($u)->get('/news?category=Policy')->assertInertia(fn (Assert $p) => $p->where('posts.total', 1)->where('posts.data.0.slug', 'live'));
        $this->actingAs($u)->get('/news/live')->assertOk()->assertInertia(fn (Assert $p) => $p->component('News/Show')->has('post.published'));
        $this->actingAs($u)->get('/news/draft')->assertNotFound();
        $this->actingAs($u)->get('/news/later')->assertNotFound();
    }

    public function test_grants_list_open_ones_soonest_first(): void
    {
        $u = User::factory()->create();
        $this->grant('late', 30); $this->grant('soon', 3); $this->grant('gone', -1);
        $this->actingAs($u)->get('/grants')->assertInertia(fn (Assert $p) => $p->where('grants.total', 2)->where('grants.data.0.slug', 'soon')->where('grants.data.0.days_left', 3));
    }

    public function test_saving_toggles_and_closed_grants_cannot_be_saved(): void
    {
        $u = User::factory()->create();
        $open = $this->grant('open', 10); $closed = $this->grant('closed', -2);

        $this->actingAs($u)->post("/grants/{$open->id}/save")->assertRedirect();
        $this->assertTrue($u->savedGrants()->whereKey($open->id)->exists());
        $this->actingAs($u)->post("/grants/{$closed->id}/save")->assertStatus(422);
        $this->actingAs($u)->post("/grants/{$open->id}/save");
        $this->assertSame(0, $u->savedGrants()->count());
    }

    public function test_shortlist_page_lists_my_companies_and_saved_grants_only(): void
    {
        [$me, $other, $third] = User::factory()->count(3)->create();
        $c = Company::create(['user_id' => $other->id, 'name' => 'Picked', 'slug' => 'picked', 'about' => 'x']);
        Company::create(['user_id' => $third->id, 'name' => 'Not picked', 'slug' => 'not-picked', 'about' => 'x']);
        $g = $this->grant('kept', 5);
        $me->shortlist()->attach($c->id);
        $me->savedGrants()->attach($g->id);
        $third->savedGrants()->attach($this->grant('theirs', 5)->id);

        $this->actingAs($me)->get('/shortlist')->assertOk()->assertInertia(fn (Assert $p) => $p->component('Shortlist')
            ->has('companies', 1)->where('companies.0.name', 'Picked')->where('companies.0.shortlisted', true)
            ->has('grants', 1)->where('grants.0.slug', 'kept')->where('grants.0.saved', true));
    }

    public function test_reminders_go_once_to_verified_savers_within_seven_days(): void
    {
        Notification::fake();
        $verified = User::factory()->create();
        $unverified = User::factory()->unverified()->create();
        $soon = $this->grant('soon', 5); $far = $this->grant('far', 20);
        foreach ([$verified, $unverified] as $u) { $u->savedGrants()->attach([$soon->id, $far->id]); }

        $this->artisan('grants:send-reminders')->expectsOutput('1 reminders sent.')->assertSuccessful();
        $this->artisan('grants:send-reminders')->expectsOutput('0 reminders sent.');
        Notification::assertSentToTimes($verified, GrantDeadlineReminder::class, 1);
        Notification::assertNotSentTo($unverified, GrantDeadlineReminder::class);
    }
}
