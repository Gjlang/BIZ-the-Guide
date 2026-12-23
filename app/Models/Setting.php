<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

// Editable teaser text: keys like tagline, contact_email
class Setting extends Model
{
    protected $guarded = ['id'];

    public static function get(string $key, ?string $default = null): ?string
    {
        return static::where('key', $key)->value('value') ?? $default;
    }
}
