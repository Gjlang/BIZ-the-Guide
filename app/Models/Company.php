<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\{BelongsTo,HasMany};

class Company extends Model
{
    protected $guarded = ['id']; // the controller validates which fields a member may send
    protected function casts(): array { return ['tags' => 'array', 'is_verified' => 'boolean', 'is_sample' => 'boolean']; }

    public function user(): BelongsTo { return $this->belongsTo(User::class); }
    public function posts(): HasMany { return $this->hasMany(Post::class); }

    public function getLogoUrlAttribute(): ?string { return $this->logo ? asset($this->logo) : null; }

    public function card(array $shortlisted = []): array
    {
        return [
            'id' => $this->id, 'slug' => $this->slug, 'name' => $this->name,
            'initial' => mb_strtoupper(mb_substr($this->name, 0, 1)),
            'logo' => $this->logo_url, 'industry' => $this->industry,
            'location' => collect([$this->city, $this->country])->filter()->implode(', '),
            'tagline' => $this->tagline, 'summary' => \Illuminate\Support\Str::limit(strip_tags((string) $this->about), 160), 'tags' => $this->tags ?? [],
            'verified' => $this->is_verified, 'sample' => $this->is_sample,
            'shortlisted' => in_array($this->id, $shortlisted),
        ];
    }
}
