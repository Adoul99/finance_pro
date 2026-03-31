<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('debts', function (Blueprint $table) {
            $table->id();
            // On lie la dette à l'utilisateur connecté
            $table->foreignId('user_id')->constrained()->onDelete('cascade'); 
            $table->string('person_name'); 
            $table->decimal('amount', 15, 2); 
            $table->decimal('remaining_amount', 15, 2);
            $table->enum('type', ['owed_to_me', 'owed_by_me']); 
            $table->date('due_date')->nullable();
            $table->text('description')->nullable();
            $table->enum('status', ['pending', 'partial', 'paid'])->default('pending');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('debts');
    }
};