import React from 'react';
import { getContractValues, formatEuroDec } from '../utils/unedic';

const ContractsTable = ({ contracts, params, onRemoveContract }) => {
    const sortedContracts = React.useMemo(() => {
        return [...contracts].sort((a, b) => b.date.localeCompare(a.date));
    }, [contracts]);

    return (
        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-3xl p-6 shadow-sm border border-slate-200/50 dark:border-slate-700/50 overflow-hidden">
            <h2 className="text-xl font-bold mb-6 flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-4 text-slate-800 dark:text-white">
                <span className="flex items-center gap-2"><i className="fa-solid fa-list text-indigo-500"></i> Historique des contrats</span>
                <span className="text-xs font-semibold bg-indigo-50 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 px-3 py-1.5 rounded-lg border border-indigo-100 dark:border-indigo-800/40">
                    {contracts.length} contrats enregistrés
                </span>
            </h2>

            {contracts.length === 0 ? (
                <div className="py-12 text-center">
                    <i className="fa-regular fa-folder-open text-4xl text-slate-300 dark:text-slate-600 mb-3 block"></i>
                    <p className="text-slate-500 dark:text-slate-400 font-medium">Aucun contrat saisi pour le moment.</p>
                    <p className="text-xs text-slate-400 mt-1">Utilisez le panneau de gauche pour ajouter vos premiers contrats de travail.</p>
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-slate-100 dark:border-slate-700 text-xs font-semibold text-slate-400">
                                <th className="py-3 px-2">Employeur</th>
                                <th className="py-3 px-2">Mois</th>
                                <th className="py-3 px-2">Type</th>
                                <th className="py-3 px-2 text-center">Volume (Cachets/Heures)</th>
                                <th className="py-3 px-2 text-right">Salaire Brut</th>
                                <th className="py-3 px-2 text-right">Salaire Net</th>
                                <th className="py-3 px-2 text-center">Abatt. DFS</th>
                                <th className="py-3 px-2 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50 text-sm text-slate-700 dark:text-slate-300">
                            {sortedContracts.map(c => {
                                const vals = getContractValues(c, params);
                                const unitBrut = c.volume > 0 ? vals.brut / c.volume : 0;
                                const unitNet = c.volume > 0 ? vals.net / c.volume : 0;
                                const unitLabel = c.type === '10' ? 'cach.' : 'h';
                                return (
                                    <tr key={c.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                                        <td className="py-3.5 px-2 font-semibold text-slate-900 dark:text-white">{c.employer}</td>
                                        <td className="py-3.5 px-2 font-mono text-xs">{c.date}</td>
                                        <td className="py-3.5 px-2">
                                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${c.type === '10' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300' : 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300'}`}>
                                                Annexe {c.type}
                                            </span>
                                        </td>
                                        <td className="py-3.5 px-2 text-center font-bold text-slate-900 dark:text-white">
                                            {c.volume} {c.type === '10' ? 'c' : 'h'} <span className="text-xs text-slate-400 font-normal">({vals.heures}h)</span>
                                        </td>
                                        <td className="py-3.5 px-2 text-right font-mono text-xs">
                                            <div>{formatEuroDec(vals.brut)}</div>
                                            {c.volume > 0 && (
                                                <div className="text-[10px] text-slate-400 dark:text-slate-500 font-normal mt-0.5">
                                                    soit {formatEuroDec(unitBrut)}/{unitLabel}
                                                </div>
                                            )}
                                        </td>
                                        <td className="py-3.5 px-2 text-right font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                                            <div>{formatEuroDec(vals.net)}</div>
                                            {c.volume > 0 && (
                                                <div className="text-[10px] text-slate-400 dark:text-slate-500 font-normal mt-0.5">
                                                     soit {formatEuroDec(unitNet)}/{unitLabel}
                                                </div>
                                            )}
                                        </td>
                                        <td className="py-3.5 px-2 text-center font-medium text-slate-500">{c.applyDfs > 0 ? `${c.applyDfs * 100}%` : '—'}</td>
                                        <td className="py-3.5 px-2 text-center">
                                            <button 
                                                onClick={() => onRemoveContract(c.id)}
                                                className="p-1.5 bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-900/60 rounded-lg transition-colors"
                                                title="Supprimer"
                                            >
                                                <i className="fa-solid fa-trash text-xs"></i>
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default ContractsTable;
