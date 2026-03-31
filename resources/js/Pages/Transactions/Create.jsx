import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link } from '@inertiajs/react';

export default function Create({ auth, categories }) {
    // Initialisation du formulaire
    const { data, setData, post, processing, errors } = useForm({
        libelle: '',          
        montant: '',          
        type: 'revenu', 
        category_id: '', 
        date_transaction: new Date().toISOString().split('T')[0], 
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        // Sécurité : on s'assure que category_id n'est pas une chaîne vide
        post(route('transactions.store'));
    };

    /** * CORRECTION DU FILTRE :
     * Si le type est 'dette' ou 'creance', on peut afficher toutes les catégories 
     * ou définir des catégories spécifiques. Ici, on garde la logique par type.
     */
    const filteredCategories = categories.filter(cat => {
        if (data.type === 'dette' || data.type === 'creance') {
            return true; // Affiche tout pour les dettes/créances
        }
        return cat.type === data.type;
    });

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Ajouter une transaction</h2>}
        >
            <Head title="Nouvelle Transaction" />

            <div className="py-12 bg-gray-50 min-h-screen">
                <div className="max-w-2xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-xl p-8 border border-gray-100">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            
                            {/* Type de transaction */}
                            <div>
                                <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider">Type d'opération</label>
                                <select 
                                    className={`mt-1 block w-full border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 ${errors.type ? 'border-red-500' : ''}`}
                                    value={data.type}
                                    onChange={e => {
                                        // On réinitialise la catégorie quand le type change pour éviter les erreurs
                                        setData(prevData => ({ ...prevData, type: e.target.value, category_id: '' }));
                                    }}
                                >
                                    <option value="revenu">🟢 Entrée (Revenu)</option>
                                    <option value="depense">🔴 Sortie (Dépense)</option>
                                    <option value="dette">🟠 Dette (Je dois)</option>
                                    <option value="creance">🔵 Créance (On me doit)</option>
                                </select>
                                {errors.type && <div className="text-red-500 text-xs mt-1 font-semibold">{errors.type}</div>}
                            </div>

                            {/* Choix de la Catégorie */}
                            <div>
                                <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider">Catégorie</label>
                                <select 
                                    className={`mt-1 block w-full border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 ${errors.category_id ? 'border-red-500' : ''}`}
                                    value={data.category_id}
                                    onChange={e => setData('category_id', e.target.value)}
                                    required
                                >
                                    <option value="">-- Sélectionner une catégorie --</option>
                                    {filteredCategories.map(cat => (
                                        <option key={cat.id} value={cat.id}>
                                            {cat.nom}
                                        </option>
                                    ))}
                                </select>
                                {filteredCategories.length === 0 && (
                                    <p className="text-amber-600 text-xs mt-1">⚠️ Aucune catégorie trouvée pour ce type.</p>
                                )}
                                {errors.category_id && <div className="text-red-500 text-xs mt-1 font-semibold">{errors.category_id}</div>}
                            </div>

                            {/* Libellé */}
                            <div>
                                <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider">Description / Libellé</label>
                                <input 
                                    type="text"
                                    className={`mt-1 block w-full border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 ${errors.libelle ? 'border-red-500' : ''}`}
                                    placeholder="Ex: Vente de téléphone, Salaire, Loyer..."
                                    value={data.libelle}
                                    onChange={e => setData('libelle', e.target.value)}
                                    required
                                />
                                {errors.libelle && <div className="text-red-500 text-xs mt-1 font-semibold">{errors.libelle}</div>}
                            </div>

                            {/* Montant */}
                            <div>
                                <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider">Montant (FCFA)</label>
                                <input 
                                    type="number"
                                    className={`mt-1 block w-full border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 ${errors.montant ? 'border-red-500' : ''}`}
                                    placeholder="0"
                                    value={data.montant}
                                    onChange={e => setData('montant', e.target.value)}
                                    required
                                />
                                {errors.montant && <div className="text-red-500 text-xs mt-1 font-semibold">{errors.montant}</div>}
                            </div>

                            {/* Date */}
                            <div>
                                <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider">Date de l'opération</label>
                                <input 
                                    type="date" 
                                    className={`mt-1 block w-full border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 ${errors.date_transaction ? 'border-red-500' : ''}`}
                                    value={data.date_transaction}
                                    onChange={e => setData('date_transaction', e.target.value)}
                                    required
                                />
                                {errors.date_transaction && <div className="text-red-500 text-xs mt-1 font-semibold">{errors.date_transaction}</div>}
                            </div>

                            <div className="flex items-center justify-end gap-4 mt-8 pt-4 border-t border-gray-100">
                                <Link 
                                    href={route('dashboard')} 
                                    className="text-sm font-bold text-gray-500 hover:text-gray-700 transition"
                                >
                                    Annuler
                                </Link>
                                <button 
                                    type="submit" 
                                    disabled={processing}
                                    className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-bold shadow-lg hover:bg-indigo-700 transition disabled:opacity-50 flex items-center gap-2"
                                >
                                    {processing ? 'Enregistrement...' : 'Confirmer l\'opération'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}