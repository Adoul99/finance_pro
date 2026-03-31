<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\TransactionController;
use App\Http\Controllers\DebtController;
use App\Http\Controllers\PerformanceController;
use App\Http\Controllers\CategoryController; // Import ajouté
use App\Models\Transaction;
use App\Models\Debt; 
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

// --- PAGE D'ACCUEIL ---
Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

// --- ROUTES PROTÉGÉES (AUTH) ---
Route::middleware(['auth', 'verified'])->group(function () {
    
    // --- DASHBOARD DYNAMIQUE ---
    Route::get('/dashboard', function () {
        $userId = Auth::id(); 

        // 1. REVENUS & DÉPENSES (Flux de trésorerie de base)
        $totalIncomes = Transaction::where('user_id', $userId)
            ->where(fn($q) => $q->whereRaw('LOWER(type) = ?', ['revenu'])->orWhereRaw('LOWER(type) = ?', ['income']))
            ->sum('montant') ?? 0;

        $totalExpenses = Transaction::where('user_id', $userId)
            ->where(fn($q) => $q->whereRaw('LOWER(type) = ?', ['depense'])->orWhereRaw('LOWER(type) = ?', ['expense']))
            ->sum('montant') ?? 0;

        // 2. REMBOURSEMENTS EFFECTUÉS (Dettes passées en statut 'paid')
        $repayedByMe = Debt::where('user_id', $userId)->where('type', 'owed_by_me')->where('status', 'paid')->sum('amount') ?? 0;
        $repayedToMe = Debt::where('user_id', $userId)->where('type', 'owed_to_me')->where('status', 'paid')->sum('amount') ?? 0;

        // 3. DETTES & CRÉANCES EN COURS
        $totalOwedToMe = Debt::where('user_id', $userId)
            ->where('type', 'owed_to_me')
            ->where('status', '!=', 'paid')
            ->sum('amount') ?? 0;

        $totalOwedByMe = Debt::where('user_id', $userId)
            ->where('type', 'owed_by_me')
            ->where('status', '!=', 'paid')
            ->sum('amount') ?? 0;

        // 4. CALCUL DU SOLDE RÉEL (Cash disponible actuellement)
        $realCashBalance = ($totalIncomes + $repayedToMe) - ($totalExpenses + $repayedByMe);

        return Inertia::render('Dashboard', [
            'totalIncomes' => (float) ($totalIncomes + $repayedToMe), 
            'totalExpenses' => (float) ($totalExpenses + $repayedByMe), 
            'totalOwedToMe' => (float) $totalOwedToMe,
            'totalOwedByMe' => (float) $totalOwedByMe,
            'balance' => (float) $realCashBalance,
            // AJOUT DE with('category') : Indispensable pour afficher le nom au lieu de "Sans catégorie"
            'recentTransactions' => Transaction::where('user_id', $userId)->with('category')->latest()->take(10)->get()
        ]);
    })->name('dashboard');

    // --- PERFORMANCE (Graphiques) ---
    Route::get('/performance', [PerformanceController::class, 'index'])->name('performance');

    // --- GESTION DES TRANSACTIONS ---
    Route::resource('transactions', TransactionController::class)->only(['create', 'store', 'destroy']);

    // --- GESTION DES CATÉGORIES (Route ajoutée) ---
    Route::resource('categories', CategoryController::class)->only(['index', 'store', 'destroy']);

    // --- GESTION DES DETTES & CRÉANCES ---
    Route::controller(DebtController::class)->group(function () {
        Route::get('/debts', 'index')->name('debts.index');
        Route::post('/debts', 'store')->name('debts.store');
        Route::patch('/debts/{debt}', 'update')->name('debts.update');
    });

    // --- PROFIL UTILISATEUR ---
    Route::controller(ProfileController::class)->group(function () {
        Route::get('/profile', 'edit')->name('profile.edit');
        Route::patch('/profile', 'update')->name('profile.update');
        Route::delete('/profile', 'destroy')->name('profile.destroy');
    });
});

require __DIR__.'/auth.php';