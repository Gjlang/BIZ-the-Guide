<?php
namespace App\Console\Commands;

use App\Services\GrantService;
use Illuminate\Console\Command;

class SendGrantReminders extends Command
{
    protected $signature = 'grants:send-reminders';
    protected $description = 'Email members whose saved grants close within 7 days';

    public function handle(GrantService $grants): int
    {
        $this->info($grants->sendReminders().' reminders sent.');
        return self::SUCCESS;
    }
}
