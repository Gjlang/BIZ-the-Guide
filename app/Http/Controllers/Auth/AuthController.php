<?php
namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Services\CompanyService;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\Rules\Password;
use Inertia\Inertia;

class AuthController extends Controller
{
    public function login() { return Inertia::render('Auth/Login'); }

    public function authenticate(Request $request)
    {
        $credentials = $request->validate(['email' => 'required|email', 'password' => 'required']);
        if (! Auth::attempt($credentials, $request->boolean('remember'))) {
            return back()->withErrors(['email' => 'These credentials do not match our records.'])->onlyInput('email');
        }
        $request->session()->regenerate();
        return redirect()->intended(route('dashboard'));
    }

    public function join() { return Inertia::render('Auth/Join'); }

    public function store(Request $request, CompanyService $companies)
    {
        $data = $request->validate([
            'name' => 'required|string|max:100',
            'company_name' => 'required|string|max:120',
            'email' => 'required|email|max:190|unique:users',
            'password' => ['required', 'confirmed', Password::min(8)],
            'terms' => 'accepted',
        ]);
        $user = User::create(['name' => $data['name'], 'email' => $data['email'], 'password' => $data['password'], 'role' => 'member']);
        $companies->save($user, ['name' => $data['company_name']]);
        event(new Registered($user)); // sends the verification email
        Auth::login($user);
        return redirect()->route('verification.notice');
    }

    public function logout(Request $request)
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();
        // Full page load: the home page is Blade, so an Inertia redirect would show it inside a modal
        return Inertia::location(route('landing'));
    }
}
