<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::table('users', fn (Blueprint $t) => $t->string('role')->default('member')->after('email'));

        Schema::create('companies', function (Blueprint $t) {
            $t->id();
            $t->foreignId('user_id')->unique()->constrained()->cascadeOnDelete();
            $t->string('name'); $t->string('slug')->unique();
            $t->string('industry')->nullable()->index();
            $t->string('city')->nullable(); $t->string('country')->nullable();
            $t->string('tagline')->nullable();
            $t->text('about')->nullable(); $t->text('history')->nullable();
            $t->text('ideas')->nullable(); $t->text('activities')->nullable();
            $t->string('website')->nullable(); $t->string('contact_email')->nullable();
            $t->string('logo')->nullable();
            $t->json('tags')->nullable();
            $t->boolean('is_verified')->default(false);
            $t->boolean('is_sample')->default(false);
            $t->timestamps();
        });

        Schema::create('posts', function (Blueprint $t) {
            $t->id();
            $t->foreignId('user_id')->nullable()->constrained()->nullOnDelete();
            $t->foreignId('company_id')->nullable()->constrained()->nullOnDelete();
            $t->string('category')->default('News')->index();
            $t->string('title'); $t->string('slug')->unique();
            $t->text('excerpt')->nullable(); $t->longText('body');
            $t->string('status')->default('draft')->index();
            $t->timestamp('published_at')->nullable();
            $t->boolean('is_sample')->default(false);
            $t->timestamps();
        });

        Schema::create('connections', function (Blueprint $t) {
            $t->id();
            $t->foreignId('requester_id')->constrained('companies')->cascadeOnDelete();
            $t->foreignId('receiver_id')->constrained('companies')->cascadeOnDelete();
            $t->string('status')->default('pending'); // pending, accepted, declined
            $t->timestamps();
            $t->unique(['requester_id', 'receiver_id']);
        });

        Schema::create('grants', function (Blueprint $t) {
            $t->id();
            $t->string('title'); $t->string('slug')->unique();
            $t->string('industry')->nullable()->index();
            $t->text('summary')->nullable(); $t->text('requirements')->nullable();
            $t->date('deadline')->index();
            $t->string('official_url')->nullable();
            $t->boolean('is_sample')->default(false);
            $t->timestamps();
        });

        Schema::create('saved_grants', function (Blueprint $t) {
            $t->id();
            $t->foreignId('user_id')->constrained()->cascadeOnDelete();
            $t->foreignId('grant_id')->constrained()->cascadeOnDelete();
            $t->timestamp('reminded_at')->nullable();
            $t->timestamps();
            $t->unique(['user_id', 'grant_id']);
        });

        Schema::create('shortlists', function (Blueprint $t) {
            $t->id();
            $t->foreignId('user_id')->constrained()->cascadeOnDelete();
            $t->foreignId('company_id')->constrained()->cascadeOnDelete();
            $t->timestamps();
            $t->unique(['user_id', 'company_id']);
        });

        Schema::create('events', function (Blueprint $t) {
            $t->id();
            $t->string('title'); $t->string('slug')->unique();
            $t->text('summary')->nullable(); $t->string('venue')->nullable();
            $t->dateTime('starts_at')->index();
            $t->boolean('is_sample')->default(false);
            $t->timestamps();
        });

        Schema::create('event_registrations', function (Blueprint $t) {
            $t->id();
            $t->foreignId('user_id')->constrained()->cascadeOnDelete();
            $t->foreignId('event_id')->constrained()->cascadeOnDelete();
            $t->timestamps();
            $t->unique(['user_id', 'event_id']);
        });

        Schema::create('partners', function (Blueprint $t) {
            $t->id();
            $t->string('name'); $t->string('logo')->nullable();
            $t->text('description')->nullable(); $t->string('website')->nullable();
            $t->boolean('is_sample')->default(false);
            $t->timestamps();
        });

        Schema::create('notifications', function (Blueprint $t) {
            $t->uuid('id')->primary();
            $t->string('type');
            $t->morphs('notifiable');
            $t->text('data');
            $t->timestamp('read_at')->nullable();
            $t->timestamps();
        });

        Schema::create('settings', function (Blueprint $t) {
            $t->id();
            $t->string('key')->unique();
            $t->text('value')->nullable();
            $t->timestamps();
        });
    }

    public function down(): void
    {
        foreach (['settings','notifications','partners','event_registrations','events','shortlists','saved_grants','grants','connections','posts','companies'] as $table) {
            Schema::dropIfExists($table);
        }
        Schema::table('users', fn (Blueprint $t) => $t->dropColumn('role'));
    }
};
