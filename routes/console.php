<?php
use Illuminate\Support\Facades\Schedule;

// cPanel cron (every minute): php /home/USER/bizz/artisan schedule:run
Schedule::command('grants:send-reminders')->dailyAt('08:00');
