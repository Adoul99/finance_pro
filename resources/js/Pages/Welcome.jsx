import { Head, Link } from '@inertiajs/react';

export default function Welcome({ auth }) {
    return (
        <>
            <Head title="Bienvenue - FinTrack" />
            
            <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-zinc-950 dark:text-zinc-100 selection:bg-indigo-500 selection:text-white">
                
                {/* --- NAVIGATION --- */}
                <nav className="flex justify-between items-center p-4 max-w-7xl mx-auto w-full">
                    <Link href="/" className="group flex items-center">
                        <img 
                            src="/images/logo.jpg" 
                            alt="Logo FinTrack" 
                            className="h-32 w-32 md:h-40 md:w-40 object-cover rounded-full border-4 border-amber-500 shadow-2xl group-hover:scale-105 transition-transform duration-300"
                            onError={(e) => {
                                e.target.style.display = 'none';
                                e.target.parentNode.innerHTML = '<span class="text-3xl font-black text-indigo-600">FinTrack</span>';
                            }}
                        />
                    </Link>
                    
                    <div className="space-x-4">
                        {auth.user ? (
                            <Link href={route('dashboard')} className="rounded-full bg-indigo-600 px-6 py-2.5 text-sm font-bold text-white shadow-lg hover:bg-indigo-500 transition">
                                Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link href={route('login')} className="text-sm font-bold hover:text-indigo-600 transition">
                                    Connexion
                                </Link>
                                <Link href={route('register')} className="rounded-full bg-indigo-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-indigo-700 transition shadow-md">
                                    S'inscrire
                                </Link>
                            </>
                        )}
                    </div>
                </nav>

                {/* --- HERO SECTION --- */}
                <main className="max-w-7xl mx-auto px-6 py-16 lg:py-24 flex flex-col items-center text-center">
                    <span className="px-3 py-1 text-xs font-semibold tracking-wider text-indigo-600 uppercase bg-indigo-100 rounded-full dark:bg-indigo-900/30 dark:text-indigo-400 mb-6">
                        Version 2.0 - Gestion des Dettes & Revenus
                    </span>
                    <h1 className="text-5xl md:text-7xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-amber-500">
                        Maîtrisez votre <br /> avenir financier.
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-600 dark:text-zinc-400 mb-10 leading-relaxed">
                        Suivez chaque centime. Gérez vos revenus, vos dépenses quotidiennes et vos remboursements de dettes sur une seule plateforme sécurisée.
                    </p>
                    
                    <div className="flex gap-4">
                        <Link 
                            href={auth.user ? route('dashboard') : route('register')}
                            className="px-8 py-3 bg-indigo-600 text-white rounded-lg font-bold hover:scale-105 transition-transform shadow-lg shadow-indigo-500/20"
                        >
                            Commencer maintenant
                        </Link>
                        <Link 
                            href={route('login')}
                            className="px-8 py-3 border-2 border-slate-300 dark:border-zinc-700 rounded-lg font-bold hover:bg-slate-100 dark:hover:bg-zinc-900 transition"
                        >
                            Voir la démo
                        </Link>
                    </div>
                </main>

                {/* --- GRILLE DE FONCTIONNALITÉS --- */}
                <section className="max-w-7xl mx-auto px-6 pb-20 grid md:grid-cols-3 gap-8">
                    
                    {/* CARTE PERFORMANCE */}
                    <Link 
                        href={auth.user ? route('performance') : route('login')} 
                        className="group p-8 bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 shadow-sm hover:shadow-xl hover:bg-indigo-50/50 dark:hover:bg-indigo-900/10 hover:border-indigo-500 transition-all duration-300 cursor-pointer transform hover:-translate-y-2"
                    >
                        <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/50 rounded-xl mb-4 flex items-center justify-center text-indigo-600 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300 text-2xl">📈</div>
                        <h3 className="font-bold text-xl mb-2 group-hover:text-indigo-600 transition-colors">Performance</h3>
                        <p className="text-slate-500 text-sm leading-relaxed">Visualisez vos profits et pertes avec des graphiques clairs et rapides.</p>
                    </Link>

                    {/* CARTE SÉCURITÉ */}
                    <div className="group p-8 bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 shadow-sm hover:shadow-xl hover:bg-amber-50/50 dark:hover:bg-amber-900/10 hover:border-amber-500 transition-all duration-300 transform hover:-translate-y-2">
                        <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/50 rounded-xl mb-4 flex items-center justify-center text-amber-600 group-hover:scale-110 group-hover:bg-amber-500 group-hover:text-white transition-all duration-300 text-2xl">🛡️</div>
                        <h3 className="font-bold text-xl mb-2 group-hover:text-amber-600 transition-colors">Sécurité</h3>
                        <p className="text-slate-500 text-sm leading-relaxed">Vos transactions financières sont chiffrées et protégées par Laravel Breeze.</p>
                    </div>

                    {/* CARTE SUIVI DETTES */}
                    <Link 
                        href={auth.user ? route('debts.index') : route('login')} 
                        className="group p-8 bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 shadow-sm hover:shadow-xl hover:bg-emerald-50/50 dark:hover:bg-emerald-900/10 hover:border-emerald-500 transition-all duration-300 cursor-pointer transform hover:-translate-y-2"
                    >
                        <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/50 rounded-xl mb-4 flex items-center justify-center text-emerald-600 group-hover:scale-110 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300 text-2xl">💰</div>
                        <h3 className="font-bold text-xl mb-2 group-hover:text-emerald-600 transition-colors">Suivi Dettes</h3>
                        <p className="text-slate-500 text-sm leading-relaxed">Ne ratez plus un remboursement. Gérez ce qu'on vous doit et ce que vous devez.</p>
                    </Link>
                    
                </section>

                <footer className="py-10 text-center text-sm text-slate-400 border-t border-slate-200 dark:border-zinc-800">
                    © {new Date().getFullYear()} FinTrack - Votre partenaire financier.
                </footer>
            </div>
        </>
    );
}