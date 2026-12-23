<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Grant extends Model
{
    protected $guarded = ['id'];
    protected function casts(): array { return ['deadline' => 'date', 'is_sample' => 'boolean']; }

    public function savers(): BelongsToMany { return $this->belongsToMany(User::class, 'saved_grants')->withPivot('reminded_at'); }

    public function card(array $saved = []): array
    {
        return [
            'id' => $this->id, 'slug' => $this->slug, 'title' => $this->title, 'industry' => $this->industry,
            'summary' => $this->summary, 'deadline' => $this->deadline->format('j M Y'),
            'days_left' => (int) now()->startOfDay()->diffInDays($this->deadline, false),
            'sample' => $this->is_sample, 'saved' => in_array($this->id, $saved),
        ];
    }
}
