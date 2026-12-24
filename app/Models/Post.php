<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class Post extends Model
{
    protected $guarded = ['id'];
    protected function casts(): array { return ['published_at' => 'datetime', 'is_sample' => 'boolean']; }

    public function company() { return $this->belongsTo(Company::class); }

    public function scopePublished(Builder $q): Builder
    {
        return $q->where('status', 'published')->where('published_at', '<=', now());
    }

    public function card(): array
    {
        return [
            'slug' => $this->slug, 'category' => $this->category, 'title' => $this->title,
            'excerpt' => $this->excerpt, 'date' => $this->published_at?->format('M Y'),
            'day' => $this->published_at?->format('j'), 'mon' => $this->published_at?->format('M'), 'full' => $this->published_at?->format('j M Y'),
            'sample' => $this->is_sample, 'cover' => $this->cover ? (str_starts_with($this->cover, 'https://') ? $this->cover : asset($this->cover)) : null, // web photo or upload
            'read' => max(1, (int) ceil(str_word_count(strip_tags((string) $this->body)) / 200)), // minutes at ~200 words a minute
        ];
    }
}
