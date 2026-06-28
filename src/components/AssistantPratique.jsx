import React from 'react';
import { formatEuro, formatEuroDec } from '../utils/unedic';

const AssistantPratique = ({ scenario, budgetEmployeur, selectedAnnexe }) => {
    if (!scenario || scenario.volume === 0) return null;

    const revenuMensuelLisse = scenario.revenuGlobal / 12;
    const salairesMensuels = scenario.totalNet / 12;
    const areMensuelle = scenario.totalChomage / 12;

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
            {/* BLOC 1 : Résumé Saisie */}
            <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-3xl p-6 shadow-sm border border-slate-200/50 dark:border-slate-700/50 flex flex-col justify-between">
                <h3 className="font-bold text-lg flex items-center gap-2 mb-4 text-slate-800 dark:text-white">
                    <i className="fa-solid fa-list-check text-indigo-500"></i> Détail de votre saisie
                </h3>
                
                <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300 flex-grow">
                    <div className="flex justify-between items-center p-2.5 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-700">
                        <span className="text-slate-500 dark:text-slate-400">{selectedAnnexe === 10 ? 'Nombre de cachets' : 'Nombre d\'heures'}</span>
                        <span className="font-bold text-lg text-slate-900 dark:text-white">{scenario.volume}</span>
                    </div>
                    
                    <div className="flex justify-between items-center p-2.5 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-700">
                        <span className="text-slate-500 dark:text-slate-400">Net unitaire ({selectedAnnexe === 10 ? 'cachet' : 'heure'})</span>
                        <span className="font-bold text-slate-900 dark:text-white">{formatEuroDec(scenario.netUnitaire)}</span>
                    </div>
                    
                    <div className="flex justify-between items-center p-2.5 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-700">
                        <span className="text-slate-500 dark:text-slate-400">Total Net Annuel</span>
                        <span className="font-bold text-emerald-600 dark:text-emerald-400">{formatEuroDec(scenario.totalNet)}</span>
                    </div>
                    
                    <div className="flex justify-between items-center p-2.5 bg-indigo-50 dark:bg-indigo-900/30 rounded-xl border border-indigo-100 dark:border-indigo-800/50">
                        <span className="text-indigo-800 dark:text-indigo-300 font-semibold">Budget Employeur (Coût)</span>
                        <span className="font-bold text-indigo-600 dark:text-indigo-400 text-lg">{formatEuroDec(budgetEmployeur)}</span>
                    </div>
                </div>
            </div>

            {/* BLOC 2 : Bilan Mensuel Lissé */}
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl p-6 shadow-md text-white flex flex-col justify-between">
                <div>
                    <h3 className="font-bold text-lg flex items-center gap-2 mb-1 text-indigo-50">
                        <i className="fa-regular fa-calendar-days"></i> Bilan Mensuel Moyen
                    </h3>
                    <p className="text-xs text-indigo-200 mb-4 leading-relaxed">
                        Les revenus des intermittents fluctuent. Voici votre pouvoir d'achat moyen lissé sur 12 mois avec cette simulation.
                    </p>
                </div>
                
                <div className="mb-6 mt-2">
                    <span className="text-4xl font-extrabold tracking-tight">{formatEuro(revenuMensuelLisse)}</span>
                    <span className="text-indigo-200 font-medium ml-1">/ mois</span>
                </div>

                <div className="space-y-2 text-sm bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                    <div className="flex justify-between items-center">
                        <span className="flex items-center gap-2"><i className="fa-solid fa-briefcase w-4 text-center"></i> Salaires lissés</span>
                        <span className="font-bold">{formatEuro(salairesMensuels)}</span>
                    </div>
                    <div className="flex justify-between items-center pt-2 border-t border-white/20">
                        <span className="flex items-center gap-2"><i className="fa-solid fa-building-columns w-4 text-center"></i> Chômage lissé</span>
                        <span className="font-bold">{formatEuro(areMensuelle)}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AssistantPratique;
