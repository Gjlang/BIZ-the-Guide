<?php
namespace App\Services;

use App\Models\{Company,User};
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Str;

class CompanyService
{
    public function save(User $user, array $data, ?UploadedFile $logo = null): Company
    {
        $company = $user->company ?? new Company(['user_id' => $user->id]);
        if (isset($data['tags']) && is_string($data['tags'])) {
            $data['tags'] = collect(explode(',', $data['tags']))->map(fn ($t) => trim($t))->filter()->take(8)->values()->all();
        }
        $company->fill($data);
        $company->user_id = $user->id;
        if (! $company->exists) {
            $company->slug = $this->uniqueSlug($data['name']);
        }
        if ($logo) {
            $name = Str::random(24).'.'.$logo->extension();
            $logo->move(public_path('uploads/logos'), $name); // no storage:link needed on cPanel
            $company->logo = 'uploads/logos/'.$name;
        }
        $company->save();
        return $company;
    }

    public function directory(?string $q, ?string $industry, ?string $country = null, bool $verified = false, ?string $sort = null)
    {
        $like = "%{$q}%";
        return Company::query()->whereNotNull('about')
            ->when($q, fn ($x) => $x->where(fn ($w) => $w->where('name', 'like', $like)->orWhere('tagline', 'like', $like)->orWhere('about', 'like', $like)))
            ->when($industry, fn ($x) => $x->where('industry', $industry))
            ->when($country, fn ($x) => $x->where('country', $country))
            ->when($verified, fn ($x) => $x->where('is_verified', true))
            ->when($sort === 'newest', fn ($x) => $x->latest(), fn ($x) => $x->orderBy('name'));
    }

    private function uniqueSlug(string $name): string
    {
        $base = Str::slug($name) ?: 'company';
        $slug = $base; $i = 2;
        while (Company::where('slug', $slug)->exists()) { $slug = $base.'-'.$i++; }
        return $slug;
    }
}
