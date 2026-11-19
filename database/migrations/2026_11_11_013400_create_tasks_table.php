<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('tasks', function (Blueprint $table) {
            $table->id();

            $table->foreignId('ojt_assignment_id')
                ->constrained('ojt_assignments')
                ->cascadeOnDelete();

            $table->date('task_date');
            $table->text('task_description');
            $table->text('accomplishment');
            $table->text('remarks')->nullable();

            $table->enum('status', [
                'pending',
                'approved',
                'needs_revision',
            ])->default('pending');

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tasks');
    }
};