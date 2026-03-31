<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class Transaction extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'user_id', 
        'category_id', // <-- AJOUTÉ : Pour lier la transaction à une catégorie
        'libelle', 
        'montant', 
        'type', 
        'date_transaction'
    ];

    protected $casts = [
        'date_transaction' => 'date',
        'montant' => 'decimal:2',
    ];

    /**
     * Relation avec l'utilisateur
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Relation avec la catégorie (AJOUTÉ)
     */
    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }
}