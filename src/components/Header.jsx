import React from 'react';

const Header = ({ activeTab, setActiveTab, contractsCount }) => {
    return (
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-3 rounded-2xl text-white shadow-lg shadow-indigo-500/20 animate-pulse">
                    <i className="fa-solid fa-dashboard text-2xl"></i>
                </div>
                <div>
                    <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                        Intermittent <span className="text-indigo-600 dark:text-indigo-400">Dashboard</span>
                    </h1>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Calculateur & Optimiseur d'indemnités (Annexes 10 & 8)</p>
                </div>
            </div>

            {/* ONGLETS NAVIGATION */}
            <div className="flex bg-white/60 dark:bg-slate-800/60 p-1.5 rounded-2xl border border-slate-200/50 dark:border-slate-700/50 backdrop-blur-md self-stretch md:self-auto overflow-x-auto whitespace-nowrap shadow-sm">
                <button 
                    onClick={() => setActiveTab('simulator')}
                    className={`px-4 py-2 text-sm font-semibold rounded-xl transition-all flex items-center gap-2 ${activeTab === 'simulator' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400'}`}
                >
                    <i className="fa-solid fa-bolt"></i> Simulateur Rapide
                </button>
                <button 
                    onClick={() => setActiveTab('contracts')}
                    className={`px-4 py-2 text-sm font-semibold rounded-xl transition-all flex items-center gap-2 ${activeTab === 'contracts' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400'}`}
                >
                    <i className="fa-solid fa-file-contract"></i> Mes Contrats
                    {contractsCount > 0 && <span className="text-[10px] bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 px-1.5 py-0.5 rounded-full font-bold ml-1">{contractsCount}</span>}
                </button>
                <button 
                    onClick={() => setActiveTab('guide')}
                    className={`px-4 py-2 text-sm font-semibold rounded-xl transition-all flex items-center gap-2 ${activeTab === 'guide' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400'}`}
                >
                    <i className="fa-solid fa-scale-balanced"></i> Guide Officiel
                </button>
            </div>
        </header>
    );
};

export default Header;
