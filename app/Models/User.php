<?php
namespace App\Models;

use Filament\Models\Contracts\FilamentUser;
use Filament\Panel;
use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\{BelongsToMany,HasOne};
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable implements FilamentUser, MustVerifyEmail
{
    use HasFactory, Notifiable;

    protected $fillable = ['name', 'email', 'password', 'role'];
    protected $hidden = ['password', 'remember_token'];

    protected function casts(): array
    {
        return ['email_verified_at' => 'datetime', 'password' => 'hashed'];
    }

    // Only admins can open /admin
    public function canAccessPanel(Panel $panel): bool
    {
        return $this->role === 'admin';
    }

    public function company(): HasOne { return $this->hasOne(Company::class); }
    public function shortlist(): BelongsToMany { return $this->belongsToMany(Company::class, 'shortlists')->withTimestamps(); }
    public function savedGrants(): BelongsToMany { return $this->belongsToMany(Grant::class, 'saved_grants')->withPivot('reminded_at')->withTimestamps(); }
    public function events(): BelongsToMany { return $this->belongsToMany(Event::class, 'event_registrations')->withTimestamps(); }
}
