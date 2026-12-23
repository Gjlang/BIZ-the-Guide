<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Connection extends Model
{
    protected $guarded = ['id'];
    public function requester() { return $this->belongsTo(Company::class, 'requester_id'); }
    public function receiver() { return $this->belongsTo(Company::class, 'receiver_id'); }
}
