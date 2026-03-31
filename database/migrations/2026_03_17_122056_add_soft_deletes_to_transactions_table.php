<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Exécuter la migration pour ajouter la sécurité de suppression.
     */
    public function up(): void
{
    if (!Schema::hasColumn('transactions', 'deleted_at')) {
        Schema::table('transactions', function (Blueprint $table) {
            $table->softDeletes();
        });
    }
}

    /**
     * Annuler la migration.
     */
    public function down(): void
    {
        Schema::table('transactions', function (Blueprint $table) {
            // Cette ligne supprime la colonne si vous faites un rollback
            $table->dropSoftDeletes();
        });
    }
};