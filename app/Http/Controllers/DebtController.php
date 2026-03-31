<?php

namespace App\Http\Controllers;

use App\Models\Debt;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

class DebtController extends Controller
{
    /**
     * Afficher la liste des dettes de l'utilisateur avec statistiques
     */
    public function index()
    {
        $user = Auth::user();

        return Inertia::render('Debts/Index', [
            'debts' => $user->debts()
                ->orderBy('due_date', 'asc')
                ->get(),
            // On envoie aussi les totaux pour l'affichage des cartes de résumé
            'stats' => [
                'total_owed_to_me' => (float) $user->debts()->where('type', 'owed_to_me')->sum('remaining_amount'),
                'total_owed_by_me' => (float) $user->debts()->where('type', 'owed_by_me')->sum('remaining_amount'),
            ]
        ]);
    }

    /**
     * Enregistrer une nouvelle dette
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'person_name' => 'required|string|max:255',
            'amount' => 'required|numeric|min:0',
            'type' => 'required|in:owed_to_me,owed_by_me',
            'due_date' => 'nullable|date',
            'description' => 'nullable|string',
        ]);

        $validated['user_id'] = Auth::id();
        $validated['remaining_amount'] = $request->amount;
        $validated['status'] = 'pending';

        Debt::create($validated);

        return redirect()->back()->with('message', 'Dette ajoutée avec succès !');
    }

    /**
     * Enregistrer un remboursement partiel ou total (AJOUTÉ)
     */
    public function update(Request $request, Debt $debt)
    {
        // Sécurité : vérifier que la dette appartient bien à l'utilisateur
        if ($debt->user_id !== Auth::id()) {
            abort(403);
        }

        $request->validate([
            'amount_paid' => 'required|numeric|min:0.01',
        ]);

        $newRemaining = $debt->remaining_amount - $request->amount_paid;

        $debt->update([
            'remaining_amount' => max(0, $newRemaining),
            'status' => ($newRemaining <= 0) ? 'paid' : 'partial',
        ]);

        return redirect()->back()->with('message', 'Remboursement enregistré !');
    }
}