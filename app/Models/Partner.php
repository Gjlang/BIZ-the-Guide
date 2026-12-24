<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Partner extends Model
{
    protected $guarded = ['id'];
    protected function casts(): array { return ['is_sample' => 'boolean', 'services' => 'array']; }

    protected static function booted(): void
    {
        // Every partner gets a unique web address from its name
        static::saving(function (Partner $p) {
            if (! $p->slug) {
                $base = Str::slug($p->name) ?: 'partner';
                $slug = $base; $i = 2;
                while (static::where('slug', $slug)->whereKeyNot($p->id)->exists()) { $slug = $base.'-'.$i++; }
                $p->slug = $slug;
            }
        });
    }

    // Only partners with more than a name and logo get their own page
    public function getHasPageAttribute(): bool { return (bool) ($this->about || $this->services); }
}
