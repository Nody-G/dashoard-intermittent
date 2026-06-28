import React, { useState } from 'react';
import JaugeAnnuelle from './JaugeAnnuelle';
import { formatEuro, formatEuroDec } from '../utils/unedic';
import HelpTooltip from './HelpTooltip';

const ScenarioCard = ({ title, data, variant, iconName, selectedAnnexe }) => {
    const Richmond = variant === 'optimise'; // isOpti
    const [showDetails, setShowDetails] = useState(true); 
    
    const netPercent = data.revenuGlobal > 0 ? (data.totalNet / data.revenuGlobal) * 100 : 0;
    const chomagePercent = data.revenuGlobal > 0 ? (data.totalChomage / data.revenuGlobal) * 100 : 0;
    
    let styles = {
        bg: "bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl",
        header: "text-slate-800 dark:text-white",
        badge: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
        accent: "text-blue-600 dark:text-blue-400",
        border: "border-slate-200/50 dark:border-slate-700/50"
    };

    if (Richmond) {
        styles = {
            bg: "bg-gradient-to-b from-emerald-50/90 to-white/90 dark:from-emerald-900/40 dark:to-slate-800/90 backdrop-blur-xl",
            header: "text-emerald-900 dark:text-emerald-100",
            badge: "bg-emerald-200 text-emerald-900 dark:bg-emerald-800 dark:text-emerald-100",
            accent: "text-emerald-600 dark:text-emerald-400",
            border: "border-emerald-300/50 dark:border-emerald-700/50 shadow-emerald-100/50 dark:shadow-none"
        };
    }

    const totalHeures = Number(selectedAnnexe) === 10 ? data.volume * 12 : data.volume;

    return (
        <div className={`rounded-2xl border ${styles.border} ${styles.bg} p-6 shadow-sm transition-all hover:shadow-lg flex flex-col h-full relative`}>
            
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className={`font-bold text-lg flex items-center gap-2 ${styles.header}`}>
                        <i className={`${iconName} w-5`}></i>
                        {title}
                    </h3>
                    <div className="flex flex-wrap gap-2 mt-2">
                        <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${styles.badge}`}>
                            {data.volume} {selectedAnnexe === 10 ? 'cachets' : 'heures'} ({totalHeures}h)
                        </span>
                        {totalHeures < 507 && (
                            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300 animate-pulse">
                                ⚠️ HORS DROITS (&lt;507h)
                            </span>
                        )}
                    </div>
                </div>
            </div>

            <div className="my-4">
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mb-1 flex items-center">
                    Revenu Global Annuel
                    <HelpTooltip content="La somme cumulée de vos salaires nets réels de l'année et du montant total net estimé des allocations chômage ARE." />
                </p>
                <p className={`text-4xl font-extrabold ${styles.accent}`}>
                    {formatEuro(data.revenuGlobal)}
                </p>
            </div>

            {/* Graphique de composition du revenu */}
            {data.revenuGlobal > 0 && (
                <div className="mb-4">
                    <div className="flex justify-between text-[11px] mb-1 font-semibold text-slate-500 dark:text-slate-400 items-center">
                        <span className="flex items-center">
                            Composition du revenu
                            <HelpTooltip content="Le ratio entre vos revenus de contrats (Salaires) et les allocations chômage reçues (ARE) sur 12 mois." />
                        </span>
                        <span>{Math.round(netPercent)}% Salaires / {Math.round(chomagePercent)}% ARE</span>
                    </div>
                    <div className="w-full h-3 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden flex shadow-inner">
                        <div 
                            className="bg-indigo-500 dark:bg-indigo-600 h-full transition-all duration-500 hover:opacity-90" 
                            style={{ width: `${netPercent}%` }}
                            title={`Salaires Net : ${formatEuro(data.totalNet)} (${Math.round(netPercent)}%)`}
                        ></div>
                        <div 
                            className="bg-sky-400 dark:bg-sky-500 h-full transition-all duration-500 hover:opacity-90" 
                            style={{ width: `${chomagePercent}%` }}
                            title={`Chômage ARE : ${formatEuro(data.totalChomage)} (${Math.round(chomagePercent)}%)`}
                        ></div>
                    </div>
                </div>
            )}

            <div className="space-y-4 flex-grow">
                <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white/60 dark:bg-slate-900/40 p-3 rounded-xl border border-slate-100 dark:border-slate-700 shadow-inner">
                        <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mb-1">
                            <i className="fa-solid fa-briefcase w-3"></i> Total Net
                        </p>
                        <p className="font-bold text-slate-800 dark:text-white">{formatEuro(data.totalNet)}</p>
                    </div>
                    <div className="bg-white/60 dark:bg-slate-900/40 p-3 rounded-xl border border-slate-100 dark:border-slate-700 shadow-inner">
                        <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mb-1">
                            <i className="fa-solid fa-dollar-sign w-3"></i> Chômage (ARE)
                        </p>
                        <p className="font-bold text-slate-800 dark:text-white">{formatEuro(data.totalChomage)}</p>
                    </div>
                </div>

                <div className="pt-4 space-y-3">
                    <div className="flex justify-between items-center text-sm p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                        <span className="text-slate-600 dark:text-slate-300">Moyenne Net/{selectedAnnexe === 10 ? 'Cachet' : 'Heure'}</span>
                        <span className="font-bold text-slate-900 dark:text-white text-base">{formatEuroDec(data.netUnitaire)}</span>
                    </div>
                    
                    <div className="flex flex-col text-sm p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50 relative">
                        <div className="flex justify-between items-center cursor-pointer" onClick={() => setShowDetails(!showDetails)}>
                            <span className="text-slate-600 dark:text-slate-300 flex items-center gap-1 hover:text-slate-900 dark:hover:text-white transition-colors">
                                <span className="flex items-center">
                                    Taux journalier (AJ) 
                                    <HelpTooltip content="L'Allocation Journalière (AJ) brute versée par jour indemnisé. Elle est composée de la Partie A (salaire), la Partie B (heures) et la Partie C (fixe). Elle est encadrée par des planchers (minima) et des plafonds réglementaires." />
                                </span>
                                <i className={`fa-solid ${showDetails ? 'fa-chevron-up' : 'fa-chevron-down'} w-4`}></i>
                            </span>
                            <div className="flex flex-col items-end">
                                <span className={`font-bold text-base ${data.estPlafonne ? 'text-amber-600 dark:text-amber-400' : 'text-slate-900 dark:text-white'}`}>
                                    {formatEuroDec(data.aj)}
                                </span>
                                {data.estPlafonne && (
                                    <span className="text-[10px] font-bold text-amber-600 bg-amber-100 dark:bg-amber-900/50 dark:text-amber-400 px-1.5 py-0.5 rounded mt-1">
                                        ⚠️ PLAFOND ATTEINT
                                    </span>
                                )}
                                {data.estPlancher && (
                                    <span className="text-[10px] font-bold text-slate-500 bg-slate-200 dark:bg-slate-700 dark:text-slate-300 px-1.5 py-0.5 rounded mt-1">
                                        📉 MINIMUM GARANTI
                                    </span>
                                )}
                            </div>
                        </div>

                        {showDetails && (
                            <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-700 space-y-1.5 text-xs text-slate-500 dark:text-slate-400 transition-all">
                                <div className="flex justify-between items-center">
                                    <span className="flex items-center">
                                        Partie A (Liée au salaire)
                                        <HelpTooltip content="Calculée sur la base de votre salaire de référence (SR). Elle valorise le niveau de vos salaires. Formule : V * (0.36 * SR_Part1 + 0.05 * SR_Part2) / 5000." />
                                    </span>
                                    <span className="font-mono text-slate-700 dark:text-slate-300">{formatEuroDec(data.partA)}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="flex items-center">
                                        Partie B (Liée aux heures)
                                        <HelpTooltip content="Calculée sur la base de vos heures travaillées. Elle valorise le temps de travail effectué. Formule : V * (0.26 * Heures_Part1 + 0.08 * Heures_Part2) / 507." />
                                    </span>
                                    <span className="font-mono text-slate-700 dark:text-slate-300">{formatEuroDec(data.partB)}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="flex items-center">
                                        Partie C (Part fixe)
                                        <HelpTooltip content="Une part forfaitaire fixe garantie par jour. Elle vaut 70% de la valeur de base V pour les artistes (Annexe 10), et 40% pour les techniciens (Annexe 8)." />
                                    </span>
                                    <span className="font-mono text-slate-700 dark:text-slate-300">{formatEuroDec(data.partC)}</span>
                                </div>
                                {(data.estPlancher || data.estPlafonne) && (
                                    <div className="flex justify-between pt-1 mt-1 border-t border-slate-200/50 dark:border-slate-700/50 italic">
                                        <span>Formule brute (A+B+C)</span>
                                        <span className="line-through">{formatEuroDec(data.ajBrute)}</span>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                <JaugeAnnuelle jni={data.joursPerdus} indemnes={data.joursIndemnises} />
            </div>
        </div>
    );
};

export default ScenarioCard;
