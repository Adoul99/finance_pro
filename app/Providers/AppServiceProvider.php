<?php

namespace App\Providers;

use Illuminate\Support\Facades\Vite;
use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Facades\Schema; // IMPORTANT : Ajoutez cette ligne

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        // Correction pour l'erreur "Clé trop longue" sur Windows/MySQL
        Schema::defaultStringLength(191);

        // On garde votre code d'origine pour Vite
        Vite::prefetch(concurrency: 3);
    }
}