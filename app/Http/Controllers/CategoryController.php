<?php

namespace App\Http\Controllers;

use App\Models\Category;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

class CategoryController extends Controller
{
    /**
     * Affiche la page de gestion des catégories
     */
    public function index()
    {
        return Inertia::render('Categories/Index', [
            'categories' => Category::where('user_id', Auth::id())
                ->orWhereNull('user_id') // Pour inclure d'éventuelles catégories par défaut
                ->latest()
                ->get()
        ]);
    }

    /**
     * Enregistre une nouvelle catégorie
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nom' => 'required|string|max:255',
            'type' => 'required|in:revenu,depense',
            'color' => 'required|string|max:7',
        ]);

        Category::create([
            'nom' => $validated['nom'],
            'type' => $validated['type'],
            'color' => $validated['color'],
            'user_id' => Auth::id(),
        ]);

        return redirect()->back()->with('message', 'Catégorie créée avec succès !');
    }

    /**
     * Supprime une catégorie
     */
    public function destroy(Category $category)
    {
        // Sécurité : on ne peut supprimer que ses propres catégories
        if ($category->user_id === Auth::id()) {
            $category->delete();
        }

        return redirect()->back();
    }
}