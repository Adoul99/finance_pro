import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import { 
    BarChart, 
    Bar, 
    XAxis, 
    YAxis, 
    CartesianGrid, 
    Tooltip, 
    Legend, 
    ResponsiveContainer,
    Cell
} from 'recharts';

export default function Performance({ auth, chartData, totalIncomes, totalExpenses, netProfit }) {
    
    const data = chartData;
    const formatFCFA = (value) => new Intl.NumberFormat('fr-FR').format(value) + ' FCFA';

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Analyse de Performance</h2>}
        >
            <Head title="Performance Financière" />

            <div className="py-12 bg-gray-50 min-h-screen">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    
                    {/* CARTES DE RÉSUMÉ */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-green-500">
                            <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Total Revenus</p>
                            <p className="text-2xl font-black text-green-600 mt-2">{formatFCFA(totalIncomes)}</p>
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-red-500">
                            <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Total Dépenses</p>
                            <p className="text-2xl font-black text-red-600 mt-2">{formatFCFA(totalExpenses)}</p>
                        </div>

                        <div className={`bg-white p-6 rounded-xl shadow-sm border-t-4 mt-2 ${netProfit >= 0 ? 'border-blue-500' : 'border-orange-500'}`}>
                            <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Profit Net Global</p>
                            <p className={`text-2xl font-black ${netProfit >= 0 ? 'text-blue-600' : 'text-orange-600'} mt-2`}>
                                {formatFCFA(netProfit)}
                            </p>
                        </div>
                    </div>

                    {/* SECTION GRAPHIQUE */}
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-xl p-8 border border-gray-100">
                        <div className="mb-8">
                            <h3 className="text-lg font-bold text-gray-800">Évolution Mensuelle</h3>
                            <p className="text-sm text-gray-500">Zoom automatique sur les variations de flux.</p>
                        </div>
                        
                        <div className="h-[450px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart
                                    data={data}
                                    margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                                >
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                                    <XAxis 
                                        dataKey="date" 
                                        tick={{fill: '#6b7280', fontSize: 12}}
                                        tickLine={false}
                                        axisLine={false}
                                    />
                                    <YAxis 
                                        // LE CHANGEMENT EST ICI : 
                                        // 'auto' permet au graphique de commencer plus haut pour voir les petites différences
                                        domain={['auto', 'auto']}
                                        tickFormatter={(value) => value.toLocaleString()}
                                        tick={{fill: '#6b7280', fontSize: 12}}
                                        axisLine={false}
                                        tickLine={false}
                                    />
                                    <Tooltip 
                                        formatter={(value) => formatFCFA(value)}
                                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                                    />
                                    <Legend verticalAlign="top" align="right" iconType="circle" height={50}/>
                                    
                                    <Bar dataKey="revenus" name="Entrées" fill="#10b981" radius={[4, 4, 0, 0]} barSize={25} />
                                    <Bar dataKey="depenses" name="Sorties" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={25} />
                                    
                                    {/* La barre de profit reste pour montrer clairement le solde final du mois */}
                                    <Bar dataKey="profit" name="Solde du mois" radius={[4, 4, 0, 0]} barSize={25}>
                                        {data.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.profit >= 0 ? '#3b82f6' : '#f97316'} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                        
                        <div className="mt-6 flex gap-4 items-center border-t pt-6 text-xs font-semibold uppercase tracking-widest text-gray-400">
                             Légende des couleurs
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}