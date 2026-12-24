<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Str;

return new class extends Migration
{
    // A partner page: web address, intro, services and contact details. All optional.
    public function up(): void
    {
        Schema::table('partners', function (Blueprint $t) {
            $t->string('slug')->nullable()->unique()->after('name');
            $t->string('tagline')->nullable()->after('description');
            $t->text('about')->nullable()->after('tagline');
            $t->json('services')->nullable()->after('about'); // [{title, description, items[]}]
            $t->text('address')->nullable();
            $t->string('phone')->nullable(); $t->string('mobile')->nullable();
            $t->string('email')->nullable(); $t->string('hours')->nullable();
        });
        foreach (DB::table('partners')->orderBy('id')->get(['id', 'name']) as $p) {
            $slug = Str::slug($p->name) ?: 'partner';
            if (DB::table('partners')->where('slug', $slug)->exists()) $slug .= '-'.$p->id; // same name twice
            DB::table('partners')->where('id', $p->id)->update(['slug' => $slug]);
        }
    }

    public function down(): void
    {
        Schema::table('partners', fn (Blueprint $t) => $t->dropColumn(['slug', 'tagline', 'about', 'services', 'address', 'phone', 'mobile', 'email', 'hours']));
    }
};
