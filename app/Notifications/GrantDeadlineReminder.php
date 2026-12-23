<?php
namespace App\Notifications;

use App\Models\Grant;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class GrantDeadlineReminder extends Notification
{
    public function __construct(public Grant $grant) {}
    public function via($notifiable): array { return ['mail', 'database']; }

    public function toMail($notifiable): MailMessage
    {
        return (new MailMessage)->subject('Grant deadline: '.$this->grant->title)
            ->line('A grant you saved closes on '.$this->grant->deadline->format('j M Y').'.')
            ->action('View grant', route('grants.show', $this->grant->slug));
    }

    public function toArray($notifiable): array
    {
        return ['message' => $this->grant->title.' closes '.$this->grant->deadline->format('j M Y'), 'url' => route('grants.show', $this->grant->slug)];
    }
}
