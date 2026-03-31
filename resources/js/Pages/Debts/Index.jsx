import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, router } from '@inertiajs/react';

export default function Index({ auth, debts, stats }) {
    const { data, setData, post, processing, reset, errors } = useForm({
        person_name: '',
        amount: '',
        type: 'owed_by_me', 
        due_date: '',
        description: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('debts.store'), {
            onSuccess: () => reset(),
        });
    };

    // Fonction pour gérer le remboursement
    const handlePayment = (debtId) => {
        const amount = prompt("Montant du remboursement ?");
        if (amount && !isNaN(amount)) {
            router.patch(route('debts.update', debtId), {
                amount_paid: amount
            });
        }
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Gestion des Dettes & Créances</h2>}
        >
            <Head title="Dettes" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6">
                    
                    {/* CARTES DE RÉSUMÉ (STATS) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-red-500">
                            <p className="text-sm font-medium text-gray-500 uppercase">Ce que je dois au total</p>
                            <p className="text-2xl font-bold text-red-600">{stats.total_owed_by_me} €</p>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-green-500">
                            <p className="text-sm font-medium text-gray-500 uppercase">Ce qu'on me doit au total</p>
                            <p className="text-2xl font-bold text-green-600">{stats.total_owed_to_me} €</p>
                        </div>
                    </div>

                    {/* FORMULAIRE D'AJOUT */}
                    <div className="p-4 sm:p-8 bg-white shadow sm:rounded-lg">
                        <h3 className="text-lg font-medium text-gray-900 mb-4">Ajouter une nouvelle dette</h3>
                        <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Nom de la personne / entité</label>
                                <input 
                                    type="text" 
                                    value={data.person_name}
                                    onChange={e => setData('person_name', e.target.value)}
                                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                    required
                                />
                                {errors.person_name && <div className="text-red-500 text-xs mt-1">{errors.person_name}</div>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Montant</label>
                                <input 
                                    type="number" 
                                    step="0.01"
                                    value={data.amount}
                                    onChange={e => setData('amount', e.target.value)}
                                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Type</label>
                                <select 
                                    value={data.type}
                                    onChange={e => setData('type', e.target.value)}
                                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                >
                                    <option value="owed_by_me">Je dois (Dette)</option>
                                    <option value="owed_to_me">On me doit (Créance)</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Date d'échéance</label>
                                <input 
                                    type="date" 
                                    value={data.due_date}
                                    onChange={e => setData('due_date', e.target.value)}
                                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                />
                            </div>

                            <div className="md:col-span-2 text-right">
                                <button 
                                    disabled={processing}
                                    className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-indigo-700 transition disabled:opacity-50"
                                >
                                    Enregistrer la dette
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* LISTE DES DETTES */}
                    <div className="bg-white overflow-hidden shadow sm:rounded-lg">
                        <div className="p-6">
                            <h3 className="text-lg font-medium text-gray-900 mb-4">Liste de vos engagements</h3>
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Personne</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Reste à payer</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Échéance</th>
                                            <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {debts.map((debt) => (
                                            <tr key={debt.id} className="hover:bg-gray-50 transition">
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{debt.person_name}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${debt.type === 'owed_by_me' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                                                        {debt.type === 'owed_by_me' ? 'Dette' : 'Créance'}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">
                                                    {debt.remaining_amount} €
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{debt.due_date || 'N/A'}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                                                    {debt.status !== 'paid' ? (
                                                        <button 
                                                            onClick={() => handlePayment(debt.id)}
                                                            className="text-indigo-600 hover:text-indigo-900 bg-indigo-50 px-3 py-1 rounded-md"
                                                        >
                                                            Rembourser
                                                        </button>
                                                    ) : (
                                                        <span className="text-green-600 font-bold">Payé ✅</span>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                        {debts.length === 0 && (
                                            <tr>
                                                <td colSpan="5" className="px-6 py-10 text-center text-gray-500">Aucune dette enregistrée pour le moment.</td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}