<?php

namespace Tests\Feature;

use App\Models\{Company,Connection,Event,Partner,User};
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class PhaseFiveTest extends TestCase
{
    use RefreshDatabase;

    private function member(string $name): User
    {
        $u = User::factory()->create();
        Company::create(['user_id' => $u->id, 'name' => $name, 'slug' => strtolower($name), 'about' => 'x']);
        return $u;
    }

    public function test_full_connection_flow_with_notifications(): void
    {
        $a = $this->member('Alpha'); $b = $this->member('Beta');

        $this->actingAs($a)->post("/networking/connect/{$b->company->id}")->assertSessionHas('success', 'Connection request sent.');
        $this->actingAs($a)->post("/networking/connect/{$b->company->id}")->assertSessionHas('success', 'Connection not possible.'); // no duplicate
        $this->assertSame(1, $b->unreadNotifications()->count());

        $c = Connection::firstOrFail();
        $this->actingAs($b)->get('/networking')->assertInertia(fn (Assert $p) => $p
            ->has('incoming', 1)->where('incoming.0.company.name', 'Alpha')
            ->has('notifications', 1)->where('notifications.0.unread', true)->where('auth.user.unread', 0));
        $this->assertSame(0, $b->unreadNotifications()->count()); // opening the page marks them read

        $this->actingAs($a)->post("/networking/{$c->id}/respond", ['accept' => true])->assertForbidden(); // only the receiver answers
        $this->actingAs($b)->post("/networking/{$c->id}/respond", ['accept' => true])->assertSessionHas('success', 'Connected.');
        $this->assertSame(1, $a->unreadNotifications()->count());
        $this->actingAs($a)->get('/networking')->assertInertia(fn (Assert $p) => $p->has('connected', 1)->has('sent', 0));
        $this->actingAs($b)->post("/networking/{$c->id}/respond", ['accept' => false])->assertForbidden(); // already answered
    }

    public function test_a_company_cannot_connect_to_itself_or_without_a_profile(): void
    {
        $a = $this->member('Alpha'); $loner = User::factory()->create();
        $this->actingAs($a)->post("/networking/connect/{$a->company->id}")->assertSessionHas('success', 'Connection not possible.');
        $this->actingAs($loner)->post("/networking/connect/{$a->company->id}")->assertSessionHas('success', 'Connection not possible.');
        $this->actingAs($loner)->get('/networking')->assertInertia(fn (Assert $p) => $p->where('hasCompany', false));
        $this->assertSame(0, Connection::count());
    }

    public function test_events_list_upcoming_and_registration_toggles(): void
    {
        $u = User::factory()->create();
        $next = Event::create(['title' => 'Next', 'slug' => 'next', 'starts_at' => now()->addDays(3)]);
        $past = Event::create(['title' => 'Past', 'slug' => 'past', 'starts_at' => now()->subDay()]);
        Partner::create(['name' => 'Desk', 'logo' => 'uploads/partners/d.png']);

        $this->actingAs($u)->get('/events')->assertInertia(fn (Assert $p) => $p->component('Events')
            ->has('events', 1)->where('events.0.title', 'Next')->where('partners.0.logo', asset('uploads/partners/d.png')));
        $this->actingAs($u)->post("/events/{$next->id}/register")->assertSessionHas('success', 'You are registered.');
        $this->actingAs($u)->post("/events/{$past->id}/register")->assertStatus(422);
        $this->actingAs($u)->post("/events/{$next->id}/register")->assertSessionHas('success', 'Registration cancelled.');
        $this->assertSame(0, $u->events()->count());
    }
}
