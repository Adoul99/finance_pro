<?php

namespace App\Http\Controllers;

use App\Models\Transaction;
use App\Models\Category;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class TransactionController extends Controller
{
    /**
     * Affiche le Dashboard avec statistiques et graphiques
     */
    public function index()
    {
        $userId = Auth::id();

        // 1. Calcul des totaux pour les cartes de résumé
        // On utilise (float) pour s'assurer que React reçoit des nombres et non des chaînes de caractères
        $totalIncomes = (float) Transaction::where('user_id', $userId)->where('type', 'revenu')->sum('montant');
        $totalExpenses = (float) Transaction::where('user_id', $userId)->where('type', 'depense')->sum('montant');
        
        // Récupération des dettes et créances pour le calcul du patrimoine global
        $totalOwedByMe = (float) Transaction::where('user_id', $userId)->where('type', 'dette')->sum('montant');
        $totalOwedToMe = (float) Transaction::where('user_id', $userId)->where('type', 'creance')->sum('montant');
        
        $balance = $totalIncomes - $totalExpenses;

        // 2. Préparation des données pour le graphique (Dépenses par catégorie)
        // Utilisation de leftJoin pour éviter que le graphique soit vide si une catégorie est mal liée
        $chartData = Transaction::where('transactions.user_id', $userId)
            ->where('transactions.type', 'depense')
            ->leftJoin('categories', 'transactions.category_id', '=', 'categories.id')
            ->select(
                DB::raw('COALESCE(categories.nom, "Sans catégorie") as label'),
                DB::raw('SUM(transactions.montant) as total'),
                DB::raw('COALESCE(categories.color, "#64748b") as color')
            )
            ->groupBy('categories.id', 'categories.nom', 'categories.color')
            ->get()
            ->map(function($item) {
                return [
                    'label'  => $item->label,
                    'amount' => (float) $item->total, // Indispensable pour Chart.js
                    'color'  => $item->color,
                ];
            });

        // 3. Récupération des transactions récentes avec leurs catégories
        $recentTransactions = Transaction::with('category')
            ->where('user_id', $userId)
            ->latest()
            ->take(10)
            ->get();

        return Inertia::render('Dashboard', [
            'totalIncomes'       => $totalIncomes,
            'totalExpenses'      => $totalExpenses,
            'totalOwedByMe'      => $totalOwedByMe,
            'totalOwedToMe'      => $totalOwedToMe,
            'balance'            => $balance,
            'chartData'          => $chartData,
            'recentTransactions' => $recentTransactions,
        ]);
    }

    /**
     * Affiche le formulaire de création
     */
    public function create()
    {
        return Inertia::render('Transactions/Create', [
            'categories' => Category::all()
        ]);
    }

    /**
     * Enregistre la transaction
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'libelle'          => 'required|string|max:255',
            'montant'          => 'required|numeric|min:0',
            'type'             => 'required|string|in:revenu,depense,dette,creance',
            'date_transaction' => 'required|date',
            'category_id'      => 'nullable|exists:categories,id',
        ]);

        Transaction::create([
            'user_id'          => Auth::id(),
            'category_id'      => $validated['category_id'],
            'libelle'          => $validated['libelle'],
            'montant'          => $validated['montant'],
            'type'             => $validated['type'], 
            'date_transaction' => $validated['date_transaction'],
        ]);

        return redirect()->route('dashboard')->with('message', 'Transaction enregistrée avec succès !');
    }

    /**
     * Supprime la transaction
     */
    public function destroy(Transaction $transaction)
    {
        // Sécurité : on ne peut supprimer que ses propres transactions
        if ($transaction->user_id !== Auth::id()) {
            abort(403, 'Action non autorisée.');
        }

        $transaction->delete();

        return redirect()->back()->with('message', 'Opération supprimée');
    }
}