<?php
use App\Http\Controllers\{CompanyController,DashboardController,DirectoryController,EventController,GrantController,LandingController,NetworkingController,NewsController,PartnerController,ShortlistController};
use App\Http\Controllers\Auth\{AuthController,PasswordController,VerifyController};
use Illuminate\Support\Facades\Route;

Route::get('/', LandingController::class)->name('landing');
Route::get('/partners/{partner:slug}', [PartnerController::class, 'show'])->name('partners.show');

Route::middleware('guest')->group(function () {
    Route::get('/login', [AuthController::class, 'login'])->name('login');
    Route::post('/login', [AuthController::class, 'authenticate'])->middleware('throttle:6,1');
    Route::get('/join', [AuthController::class, 'join'])->name('join');
    Route::post('/join', [AuthController::class, 'store'])->middleware('throttle:6,1');
    Route::get('/forgot-password', [PasswordController::class, 'forgot'])->name('password.request');
    Route::post('/forgot-password', [PasswordController::class, 'email'])->middleware('throttle:6,1')->name('password.email');
    Route::get('/reset-password/{token}', [PasswordController::class, 'reset'])->name('password.reset');
    Route::post('/reset-password', [PasswordController::class, 'update'])->name('password.update');
});

Route::middleware('auth')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout'])->name('logout');
    Route::get('/verify-email', [VerifyController::class, 'notice'])->name('verification.notice');
    Route::get('/verify-email/{id}/{hash}', [VerifyController::class, 'verify'])->middleware('signed')->name('verification.verify');
    Route::post('/verify-email/send', [VerifyController::class, 'send'])->middleware('throttle:6,1')->name('verification.send');
});

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', DashboardController::class)->name('dashboard');
    Route::get('/directory', [DirectoryController::class, 'index'])->name('directory');
    Route::get('/shortlist', ShortlistController::class)->name('shortlist.index');
    Route::post('/directory/bulk-shortlist', [DirectoryController::class, 'bulk'])->name('shortlist.bulk');
    Route::get('/directory/{company:slug}', [DirectoryController::class, 'show'])->name('directory.show');
    Route::post('/directory/{company}/shortlist', [DirectoryController::class, 'shortlist'])->name('shortlist');
    Route::get('/networking', [NetworkingController::class, 'index'])->name('networking');
    Route::post('/networking/connect/{company}', [NetworkingController::class, 'connect'])->name('connect');
    Route::post('/networking/{connection}/respond', [NetworkingController::class, 'respond'])->name('connect.respond');
    Route::get('/news', [NewsController::class, 'index'])->name('news');
    Route::get('/news/{post:slug}', [NewsController::class, 'show'])->name('news.show');
    Route::get('/grants', [GrantController::class, 'index'])->name('grants');
    Route::get('/grants/{grant:slug}', [GrantController::class, 'show'])->name('grants.show');
    Route::post('/grants/{grant}/save', [GrantController::class, 'save'])->name('grants.save');
    Route::get('/events', [EventController::class, 'index'])->name('events');
    Route::post('/events/{event}/register', [EventController::class, 'register'])->name('events.register');
    Route::get('/my-company', [CompanyController::class, 'edit'])->name('company.edit');
    Route::post('/my-company', [CompanyController::class, 'update'])->name('company.update');
});
