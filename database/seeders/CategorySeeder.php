<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Category;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            // REVENUS
            ['nom' => 'Salaire', 'type' => 'revenu', 'color' => '#10B981'],
            ['nom' => 'Vente / Profit', 'type' => 'revenu', 'color' => '#3B82F6'],
            ['nom' => 'Cadeau / Bonus', 'type' => 'revenu', 'color' => '#F59E0B'],
            
            // DÉPENSES
            ['nom' => 'Loyer / Logement', 'type' => 'depense', 'color' => '#EF4444'],
            ['nom' => 'Alimentation', 'type' => 'depense', 'color' => '#F97316'],
            ['nom' => 'Transport', 'type' => 'depense', 'color' => '#8B5CF6'],
            ['nom' => 'Loisirs / Sorties', 'type' => 'depense', 'color' => '#EC4899'],
            ['nom' => 'Santé', 'type' => 'depense', 'color' => '#06B6D4'],
            ['nom' => 'Factures (Eau/Élec)', 'type' => 'depense', 'color' => '#64748B'],
        ];

        foreach ($categories as $cat) {
            // updateOrCreate vérifie si le NOM existe déjà.
            // S'il existe, il met à jour. Sinon, il le crée.
            Category::updateOrCreate(
                ['nom' => $cat['nom']], 
                ['type' => $cat['type'], 'color' => $cat['color']]
            );
        }
    }
}