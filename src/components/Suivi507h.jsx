import React from 'react';
import { formatEuro, formatEuroDec } from '../utils/unedic';
import HelpTooltip from './HelpTooltip';

const Suivi507h = ({ heures, brut, aj, annexeMajoritaire, monthRange = 0, earliestDate = '', latestDate = '' }) => {
    return (
        <div className="bg-gradient-to-br from-indigo-900 to-slate-950 text-white rounded-3xl p-6 shadow-sm border border-slate-800">
            <h3 className="font-bold text-lg flex items-center gap-2 mb-4">
                <span className="flex items-center gap-2">
                    <i className="fa-solid fa-hourglass-half text-indigo-400"></i> Suivi des 507h
                </span>
                <HelpTooltip content="Le seuil réglementaire de 507 heures de travail déclarées sur une période de 12 mois (365 jours) requises pour ouvrir ou renouveler vos droits à l'assurance chômage." />
            </h3>
            
            {/* Progression / Jauge */}
            <div className="flex flex-col items-center justify-center py-4 relative">
                <div className="text-5xl font-extrabold tracking-tight text-white mb-1">
                    {heures} <span className="text-xl text-slate-400">/ 507h</span>
                </div>
                
                {heures >= 507 ? (
                    <div className="text-xs font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-900/60 rounded-full px-3 py-1 mt-2 flex items-center gap-1.5">
                        <i className="fa-solid fa-check-double"></i> DROITS OUVERTS (507h atteints)
                    </div>
                ) : (
                    <div className="text-xs font-semibold text-amber-400 bg-amber-950/60 border border-amber-900/60 rounded-full px-3 py-1 mt-2 flex items-center gap-1.5">
                        <i className="fa-solid fa-triangle-exclamation"></i> Il manque {507 - heures} heures
                    </div>
                )}
                
                {/* Barre de progression simple */}
                <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden mt-6">
                    <div 
                        className={`h-full transition-all duration-500 ${heures >= 507 ? 'bg-emerald-500' : 'bg-indigo-500'}`}
                        style={{ width: `${Math.min(100, (heures / 507) * 100)}%` }}
                    ></div>
                </div>
            </div>

            {/* Warning Period */}
            {monthRange > 12 && (
                <div className="text-xs font-semibold text-rose-400 bg-rose-950/40 border border-rose-900/40 rounded-2xl p-3 mt-2 flex flex-col gap-1 text-left animate-fadeIn">
                    <span className="font-bold flex items-center gap-1.5 text-rose-300">
                        <i className="fa-solid fa-circle-exclamation text-rose-400"></i> Période de référence dépassée
                    </span>
                    <span>
                        Vos contrats s'étalent sur <strong>{monthRange + 1} mois civils</strong> (de {earliestDate} à {latestDate}). France Travail calcule les 507h sur une période de <strong>12 mois consécutifs maximum</strong>.
                    </span>
                </div>
            )}

            {monthRange === 12 && (
                <div className="text-xs font-semibold text-amber-400 bg-amber-950/40 border border-amber-900/40 rounded-2xl p-3 mt-2 flex flex-col gap-1 text-left animate-fadeIn">
                    <span className="font-bold flex items-center gap-1.5 text-amber-300">
                        <i className="fa-solid fa-circle-info text-amber-400"></i> Période de 12 mois limite
                    </span>
                    <span>
                        Vos contrats couvrent <strong>13 mois civils</strong> (de {earliestDate} à {latestDate}). Assurez-vous que l'écart exact entre le début du premier et la fin du dernier ne dépasse pas <strong>365 jours</strong>.
                    </span>
                </div>
            )}

            {/* Données cumulées */}
            <div className="border-t border-slate-800/80 mt-6 pt-4 space-y-3 text-sm">
                <div className="flex justify-between items-center">
                    <span className="text-slate-400 flex items-center">
                        Salaire Brut Unédic (SR)
                        <HelpTooltip content="Le Salaire de Référence (SR) est le cumul de vos salaires bruts réels (non abattus par la DFS) perçus sur la période de référence. C'est la base de calcul pour la part A de votre allocation." />
                    </span>
                    <span className="font-bold">{formatEuro(brut)}</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-slate-400 flex items-center">
                        AJ future estimée
                        <HelpTooltip content="L'Allocation Journalière (AJ) brute estimée d'après vos heures et vos salaires actuels. C'est la somme brute que vous percevrez par jour indemnisé." />
                    </span>
                    <span className="font-bold text-indigo-400">{aj > 0 ? formatEuroDec(aj) : '—'}</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-slate-400 flex items-center">
                        Annexe majoritaire
                        <HelpTooltip content="Détermine si vous dépendez de l'Annexe 10 (Artistes) ou de l'Annexe 8 (Techniciens). C'est l'activité dans laquelle vous avez cumulé le plus d'heures qui définit la réglementation applicable." />
                    </span>
                    <span className="font-bold text-indigo-400 font-semibold">Annexe {annexeMajoritaire}</span>
                </div>
            </div>
        </div>
    );
};

export default Suivi507h;
