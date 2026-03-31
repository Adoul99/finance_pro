<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use App\Models\Transaction;

return new class extends Migration
{
    public function up()
    {
        // On récupère toutes les transactions où la date est nulle
        $transactions = Transaction::whereNull('date_transaction')->get();

        foreach ($transactions as $t) {
            // On remplit avec la date de création
            $t->update([
                'date_transaction' => $t->created_at
            ]);
        }
    }

    public function down()
    {
        // Pas besoin de retour en arrière ici
    }
};