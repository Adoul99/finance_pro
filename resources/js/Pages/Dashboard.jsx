import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';

export default function Dashboard({ 
    auth, 
    totalIncomes = 0, 
    totalExpenses = 0, 
    totalOwedByMe = 0, 
    totalOwedToMe = 0, 
    balance = 0, 
    recentTransactions = [] 
}) {
    const incomes = Number(totalIncomes) || 0;
    const expenses = Number(totalExpenses) || 0;
    const owedByMe = Number(totalOwedByMe) || 0;
    const owedToMe = Number(totalOwedToMe) || 0;
    const currentBalance = Number(balance) || 0;
    const globalNetWorth = currentBalance + owedToMe - owedByMe;

    const handleDelete = (id) => {
        if (confirm("Voulez-vous vraiment supprimer cette opération ?")) {
            router.delete(route('transactions.destroy', id), { preserveScroll: true });
        }
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex justify-between items-center">
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">Tableau de Bord Financier</h2>
                    <button 
                        onClick={() => window.print()}
                        className="no-print bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 transition shadow-md"
                    >
                        📄 Télécharger PDF / Imprimer
                    </button>
                </div>
            }
        >
            <Head title="Dashboard" />

            {/* --- STYLES CORRIGÉS POUR ÉVITER LA PAGE VIDE --- */}
            <style dangerouslySetInnerHTML={{ __html: `
                @media print {
                    @page { size: A4; margin: 1cm; }
                    html, body { height: auto !important; margin: 0 !important; padding: 0 !important; overflow: visible !important; }
                    .no-print { display: none !important; }
                    .print-only { display: block !important; }
                    .main-container { padding: 0 !important; background: white !important; min-height: 0 !important; }
                    table { width: 100%; border-collapse: collapse; page-break-inside: auto; }
                    tr { page-break-inside: avoid; page-break-after: auto; }
                    .bg-gray-50 { background-color: white !important; }
                }
                .print-only { display: none; }
            `}} />

            <div className="py-12 bg-gray-50 min-h-screen main-container">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">

                    {/* --- TITRE POUR LE PDF --- */}
                    <div className="print-only text-center mb-8">
                        <h1 className="text-2xl font-bold uppercase">Rapport Financier - FinancePro</h1>
                        <p>Édité le : {new Date().toLocaleDateString()} par {auth.user.name}</p>
                    </div>

                    {/* --- RÉSUMÉ POUR LE PDF --- */}
                    <div className="print-only mb-8">
                        <h3 className="font-bold border-b mb-2 uppercase text-sm">Résumé du Patrimoine</h3>
                        <table className="w-full text-sm">
                            <thead>
                                <tr>
                                    <th className="border p-2 text-left">Indicateur</th>
                                    <th className="border p-2 text-left">Montant (F CFA)</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr><td className="border p-2">Total Revenus</td><td className="border p-2 text-green-600 font-bold">{incomes.toLocaleString()} F</td></tr>
                                <tr><td className="border p-2">Total Dépenses</td><td className="border p-2 text-red-600 font-bold">{expenses.toLocaleString()} F</td></tr>
                                <tr><td className="border p-2">Dettes</td><td className="border p-2">{owedByMe.toLocaleString()} F</td></tr>
                                <tr><td className="border p-2">Créances</td><td className="border p-2">{owedToMe.toLocaleString()} F</td></tr>
                                <tr className="bg-gray-100 font-black"><td className="border p-2">Patrimoine Global</td><td className="border p-2">{globalNetWorth.toLocaleString()} F</td></tr>
                            </tbody>
                        </table>
                    </div>

                    {/* --- CARTES VISUELLES --- */}
                    <div className="no-print grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
                        <div className="bg-white p-4 rounded-xl border-t-4 border-green-500 shadow-sm text-center">
                            <span className="text-[10px] font-bold text-gray-400 uppercase">Revenus</span>
                            <div className="text-lg font-black text-green-600">{incomes.toLocaleString()} F</div>
                        </div>
                        <div className="bg-white p-4 rounded-xl border-t-4 border-red-500 shadow-sm text-center">
                            <span className="text-[10px] font-bold text-gray-400 uppercase">Dépenses</span>
                            <div className="text-lg font-black text-red-600">{expenses.toLocaleString()} F</div>
                        </div>
                        <div className="bg-white p-4 rounded-xl border-t-4 border-orange-500 shadow-sm text-center">
                            <span className="text-[10px] font-bold text-gray-400 uppercase">Dettes</span>
                            <div className="text-lg font-black text-orange-600">{owedByMe.toLocaleString()} F</div>
                        </div>
                        <div className="bg-white p-4 rounded-xl border-t-4 border-teal-500 shadow-sm text-center">
                            <span className="text-[10px] font-bold text-gray-400 uppercase">Créances</span>
                            <div className="text-lg font-black text-teal-600">{owedToMe.toLocaleString()} F</div>
                        </div>
                        <div className={`p-4 rounded-xl border-t-4 shadow-sm text-center ${globalNetWorth < 0 ? 'bg-red-50 border-red-600' : 'bg-white border-blue-500'}`}>
                            <span className="text-[10px] font-bold text-gray-400 uppercase">Patrimoine</span>
                            <div className={`text-lg font-black ${globalNetWorth < 0 ? 'text-red-700' : 'text-blue-600'}`}>{globalNetWorth.toLocaleString()} F</div>
                        </div>
                    </div>

                    {/* --- TABLEAU DES OPÉRATIONS --- */}
                    <div className="bg-white shadow-sm rounded-xl overflow-hidden border border-gray-100 p-4">
                        <div className="no-print flex justify-between items-center mb-4">
                            <h3 className="text-sm font-bold text-gray-700 uppercase">Dernières opérations</h3>
                            <div className="flex gap-2">
                                {/* Le bouton Catégories a été supprimé ici */}
                                <Link href={route('performance')} className="text-xs bg-gray-200 text-gray-700 px-3 py-1.5 rounded-lg font-bold">📊 Analyses</Link>
                                <Link href={route('transactions.create')} className="text-xs bg-indigo-600 text-white px-3 py-1.5 rounded-lg font-bold">+ Nouvelle</Link>
                            </div>
                        </div>

                        <h3 className="print-only font-bold border-b mb-2 uppercase text-sm">Détail des Transactions</h3>
                        <table className="min-w-full text-sm">
                            <thead>
                                <tr className="border-b bg-gray-50">
                                    <th className="p-3 text-left">Date</th>
                                    <th className="p-3 text-left">Libellé</th>
                                    <th className="p-3 text-left no-print">Catégorie</th>
                                    <th className="p-3 text-left">Type</th>
                                    <th className="p-3 text-left">Montant</th>
                                    <th className="p-3 text-left no-print">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentTransactions.length > 0 ? (
                                    recentTransactions.map((t) => (
                                        <tr key={t.id} className="border-b hover:bg-gray-50 transition">
                                            <td className="p-3">{new Date(t.date_transaction).toLocaleDateString()}</td>
                                            <td className="p-3 capitalize font-medium">{t.libelle}</td>
                                            <td className="p-3 no-print">
                                                <span className="px-2 py-1 rounded-md text-[10px] font-bold text-white" style={{ backgroundColor: t.category?.color || '#9ca3af' }}>
                                                    {t.category?.nom || 'Sans catégorie'}
                                                </span>
                                            </td>
                                            <td className={`p-3 font-semibold ${t.type?.toLowerCase() === 'revenu' ? 'text-green-600' : 'text-red-600'}`}>
                                                {t.type?.toLowerCase() === 'revenu' ? 'Entrée' : 'Sortie'}
                                            </td>
                                            <td className={`p-3 font-bold ${t.type?.toLowerCase() === 'revenu' ? 'text-green-600' : 'text-red-600'}`}>
                                                {Math.abs(t.montant).toLocaleString()} F
                                            </td>
                                            <td className="p-3 no-print">
                                                <button onClick={() => handleDelete(t.id)} className="text-red-600 hover:scale-125 transition">🗑️</button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr><td colSpan="6" className="text-center p-4">Aucune donnée trouvée</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}