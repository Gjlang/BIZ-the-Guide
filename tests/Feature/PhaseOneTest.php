<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\RateLimiter;
use Tests\TestCase;

class PhaseOneTest extends TestCase
{
    use RefreshDatabase;

    public function test_new_users_are_members_by_default(): void
    {
        $this->assertSame('member', User::factory()->create()->fresh()->role);
    }

    public function test_only_admins_can_open_the_admin_panel(): void
    {
        $this->get('/admin')->assertRedirect('/admin/login');
        $this->actingAs(User::factory()->create(['role' => 'member']))->get('/admin')->assertForbidden();
        $this->actingAs(User::factory()->create(['role' => 'admin']))->get('/admin')->assertOk();
    }

    public function test_admin_can_open_every_resource(): void
    {
        $admin = User::factory()->create(['role' => 'admin']);
        foreach (['users', 'companies', 'posts', 'grants', 'events', 'partners', 'settings'] as $r) {
            $this->actingAs($admin)->get("/admin/$r")->assertOk();
            $this->actingAs($admin)->get("/admin/$r/create")->assertOk();
        }
    }

    public function test_login_goes_straight_to_dashboard(): void
    {
        $user = User::factory()->create(['password' => 'secret-pass-1']);
        $this->post('/login', ['email' => $user->email, 'password' => 'secret-pass-1'])->assertRedirect('/dashboard');
        $this->assertAuthenticatedAs($user);
    }

    public function test_wrong_password_is_rejected(): void
    {
        $user = User::factory()->create();
        $this->from('/login')->post('/login', ['email' => $user->email, 'password' => 'nope'])
            ->assertRedirect('/login')->assertSessionHasErrors('email');
        $this->assertGuest();
    }

    public function test_login_is_rate_limited(): void
    {
        RateLimiter::clear('');
        foreach (range(1, 6) as $i) {
            $this->post('/login', ['email' => 'x@example.com', 'password' => 'bad'])->assertStatus(302);
        }
        $this->post('/login', ['email' => 'x@example.com', 'password' => 'bad'])->assertStatus(429);
    }

    public function test_unverified_member_cannot_reach_dashboard(): void
    {
        $this->actingAs(User::factory()->unverified()->create())->get('/dashboard')->assertRedirect('/verify-email');
    }
}
