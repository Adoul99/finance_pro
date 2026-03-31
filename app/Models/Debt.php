<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Debt extends Model
{
    use HasFactory;

    /**
     * Les attributs qui peuvent être remplis massivement.
     */
    protected $fillable = [
        'user_id',
        'person_name',
        'amount',
        'remaining_amount',
        'type',
        'due_date',
        'description',
        'status',
    ];

    /**
     * Récupérer l'utilisateur qui possède cette dette.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}