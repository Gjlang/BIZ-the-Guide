<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Auth\Notifications\ResetPassword;
use Illuminate\Auth\Notifications\VerifyEmail;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Notification;
use Illuminate\Support\Facades\Password;
use Illuminate\Support\Facades\URL;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class PhaseTwoAuthTest extends TestCase
{
    use RefreshDatabase;

    private array $join = ['name' => 'Aina', 'company_name' => 'Sample Co', 'email' => 'aina@example.com', 'password' => 'secret-pass-1', 'password_confirmation' => 'secret-pass-1', 'terms' => true];

    public function test_auth_pages_render(): void
    {
        foreach (['/login' => 'Auth/Login', '/join' => 'Auth/Join', '/forgot-password' => 'Auth/ForgotPassword', '/reset-password/abc?email=a@b.co' => 'Auth/ResetPassword'] as $url => $page) {
            $this->get($url)->assertOk()->assertInertia(fn (Assert $p) => $p->component($page));
        }
    }

    public function test_join_creates_a_member_with_a_company_and_sends_verification(): void
    {
        Notification::fake();
        $this->post('/join', $this->join)->assertRedirect('/verify-email');

        $user = User::where('email', 'aina@example.com')->firstOrFail();
        $this->assertSame('member', $user->role);
        $this->assertSame('Sample Co', $user->company->name);
        $this->assertNull($user->email_verified_at);
        $this->assertAuthenticatedAs($user);
        Notification::assertSentTo($user, VerifyEmail::class);
    }

    public function test_join_cannot_make_an_admin(): void
    {
        $this->post('/join', $this->join + ['role' => 'admin']);
        $this->assertSame('member', User::where('email', 'aina@example.com')->value('role'));
    }

    public function test_join_validates(): void
    {
        $this->from('/join')->post('/join', ['email' => 'not-an-email', 'password' => 'short'])
            ->assertRedirect('/join')->assertSessionHasErrors(['name', 'company_name', 'email', 'password', 'terms']);
        $this->assertGuest();
    }

    public function test_join_is_rate_limited(): void
    {
        foreach (range(1, 6) as $i) {
            $this->post('/join', ['email' => "x$i@example.com"])->assertStatus(302);
        }
        $this->post('/join', ['email' => 'x7@example.com'])->assertStatus(429);
    }

    public function test_verification_link_verifies_and_opens_the_optional_profile_step(): void
    {
        $user = User::factory()->unverified()->create();
        $url = URL::temporarySignedRoute('verification.verify', now()->addHour(), ['id' => $user->id, 'hash' => sha1($user->email)]);

        $this->actingAs($user)->get($url)->assertRedirect(route('company.edit', ['welcome' => 1]));
        $this->assertNotNull($user->fresh()->email_verified_at);
    }

    public function test_forgot_password_gives_the_same_answer_for_unknown_emails(): void
    {
        Notification::fake();
        $user = User::factory()->create();

        $this->from('/forgot-password')->post('/forgot-password', ['email' => $user->email])->assertSessionHas('status');
        $this->from('/forgot-password')->post('/forgot-password', ['email' => 'nobody@example.com'])->assertSessionHas('status');
        Notification::assertSentTo($user, ResetPassword::class);
    }

    public function test_reset_password_updates_it_and_returns_to_login(): void
    {
        $user = User::factory()->create();
        $token = Password::createToken($user);

        $this->post('/reset-password', ['token' => $token, 'email' => $user->email, 'password' => 'brand-new-pass', 'password_confirmation' => 'brand-new-pass'])
            ->assertRedirect('/login')->assertSessionHas('status');
        $this->assertTrue(Hash::check('brand-new-pass', $user->fresh()->password));
    }

    public function test_logout_from_the_app_does_a_full_page_load_to_the_home_page(): void
    {
        $this->actingAs(User::factory()->create());
        // From Inertia (the app's Log out button): 409 + X-Inertia-Location, so the browser leaves the app instead of showing the Blade home page in a modal
        $this->post('/logout', [], ['X-Inertia' => 'true'])->assertStatus(409)->assertHeader('X-Inertia-Location', route('landing'));
        $this->assertGuest();
    }
}
