<?php

namespace App\Http\Controllers;

use App\Models\Transaction;
use App\Models\Debt;
use Illuminate\Support\Facades\Auth;
use Carbon\Carbon;
use Inertia\Inertia;

class PerformanceController extends Controller
{
    public function index()
    {
        $user = Auth::user();
        $userId = $user->id;

        // 1. CALCUL DES TOTAUX GLOBAUX (Pour les cartes de résumé en haut de page)
        $cashIn = Transaction::where('user_id', $userId)
            ->where(fn($q) => $q->whereRaw('LOWER(type) IN (?, ?)', ['revenu', 'income']))
            ->sum('montant') + 
            Debt::where('user_id', $userId)->where('type', 'owed_to_me')->where('status', 'paid')->sum('amount');

        $cashOut = Transaction::where('user_id', $userId)
            ->where(fn($q) => $q->whereRaw('LOWER(type) IN (?, ?)', ['depense', 'expense']))
            ->sum('montant') + 
            Debt::where('user_id', $userId)->where('type', 'owed_by_me')->where('status', 'paid')->sum('amount');

        // 2. GÉNÉRATION DES DONNÉES DU GRAPHIQUE (6 derniers mois)
        $chartData = collect(range(5, 0))->reverse()->map(function ($i) use ($userId) {
            $date = Carbon::now()->subMonths($i);
            $month = $date->month;
            $year = $date->year;

            // REVENUS du mois (Transactions + Créances récupérées)
            $revenus = Transaction::where('user_id', $userId)
                ->whereMonth('date_transaction', $month) // On utilise la date de l'opération
                ->whereYear('date_transaction', $year)
                ->where(fn($q) => $q->whereRaw('LOWER(type) IN (?, ?)', ['revenu', 'income']))
                ->sum('montant') ?? 0;

            $creances = Debt::where('user_id', $userId)
                ->where('type', 'owed_to_me')
                ->where('status', 'paid') 
                ->whereMonth('updated_at', $month)
                ->whereYear('updated_at', $year)
                ->sum('amount') ?? 0;

            // DÉPENSES du mois (Transactions + Dettes remboursées)
            $depenses = Transaction::where('user_id', $userId)
                ->whereMonth('date_transaction', $month)
                ->whereYear('date_transaction', $year)
                ->where(fn($q) => $q->whereRaw('LOWER(type) IN (?, ?)', ['depense', 'expense']))
                ->sum('montant') ?? 0;

            $dettes = Debt::where('user_id', $userId)
                ->where('type', 'owed_by_me')
                ->where('status', 'paid')
                ->whereMonth('updated_at', $month)
                ->whereYear('updated_at', $year)
                ->sum('amount') ?? 0;

            $totalMoisIn = (float)($revenus + $creances);
            $totalMoisOut = (float)($depenses + $dettes);

            return [
                'date' => $date->translatedFormat('M Y'),
                'revenus' => $totalMoisIn,
                'depenses' => $totalMoisOut,
                'profit' => $totalMoisIn - $totalMoisOut,
            ];
        })->values();

        return Inertia::render('Performance', [
            'totalIncomes' => (float) $cashIn,
            'totalExpenses' => (float) $cashOut,
            'netProfit'    => (float) ($cashIn - $cashOut),
            'chartData'    => $chartData
        ]);
    }
}