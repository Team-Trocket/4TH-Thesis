<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Task extends Model
{
    protected $fillable = [
        'ojt_assignment_id',
        'task_date',
        'task_description',
        'accomplishment',
        'remarks',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'task_date' => 'date',
        ];
    }

    public function assignment(): BelongsTo
    {
        return $this->belongsTo(OjtAssignment::class, 'ojt_assignment_id');
    }

    public function feedback(): HasMany
    {
        return $this->hasMany(TaskFeedback::class);
    }
}