import React, { useState, useEffect, useMemo } from 'react';
import HelpTooltip from './HelpTooltip';
import { getContractValues, formatEuroDec } from '../utils/unedic';

const ContractForm = ({ onAddContract, params }) => {
    const defaultParams = {
        ratioCoutBrut: 1.50,
        ratioBrutNet: 0.77,
        vBaseUnedic: 32.13,
        ajMin10: 44.00,
        ajMin8: 38.00,
        ajMax: 174.80, 
        delaiAttente: 7,
        SMIC_horaire: 12.31
    };
    const activeParams = params || defaultParams;

    const [employer, setEmployer] = useState('');
    const [date, setDate] = useState('2026-06');
    const [type, setType] = useState('10'); // '10' = Artiste, '8' = Technicien
    const [volume, setVolume] = useState(10);
    const [salaryType, setSalaryType] = useState('net');
    const [salaryMode, setSalaryMode] = useState('total'); // 'total' | 'unit'
    const [salaryInput, setSalaryInput] = useState(1200);
    const [applyDfs, setApplyDfs] = useState('0');

    // Renseigner des valeurs de salaire décentes par défaut lors du switch de type
    useEffect(() => {
        if (type === '10') {
            setVolume(10);
            if (salaryMode === 'total') {
                setSalaryInput(1200);
            } else {
                setSalaryInput(120);
            }
        } else {
            setVolume(70);
            if (salaryMode === 'total') {
                setSalaryInput(1500);
            } else {
                setSalaryInput(20);
            }
            setApplyDfs('0');
        }
    }, [type]);

    const handleModeChange = (newMode) => {
        if (newMode === salaryMode) return;
        const vol = Number(volume) || 1;
        if (newMode === 'unit') {
            let totalNetVal = salaryInput;
            // Si le type courant est 'cost', convertir en net avant de passer en tarif unitaire
            if (salaryType === 'cost') {
                const currentVals = getContractValues({
                    type, volume: vol, salaryType: 'cost',
                    salaryValue: salaryInput, applyDfs: Number(applyDfs)
                }, activeParams);
                totalNetVal = currentVals.net;
                setSalaryType('net');
            }
            const unitVal = Math.round((totalNetVal / vol) * 100) / 100;
            setSalaryInput(unitVal);
        } else {
            const totalVal = Math.round((salaryInput * vol) * 100) / 100;
            setSalaryInput(totalVal);
        }
        setSalaryMode(newMode);
    };

    const handleSalaryTypeChange = (newType) => {
        if (newType === salaryType) return;

        const vol = Number(volume) || 1;
        const currentTotalVal = salaryMode === 'unit' ? salaryInput * vol : salaryInput;

        const currentVals = getContractValues({
            type,
            volume: vol,
            salaryType,
            salaryValue: currentTotalVal,
            applyDfs: Number(applyDfs)
        }, activeParams);

        let newTotalVal = 0;
        if (newType === 'net') {
            newTotalVal = currentVals.net;
        } else if (newType === 'brut') {
            newTotalVal = currentVals.brut;
        } else if (newType === 'cost') {
            newTotalVal = currentVals.cost;
        }

        const targetMode = newType === 'cost' ? 'total' : salaryMode;

        const newInputVal = targetMode === 'unit'
            ? Math.round((newTotalVal / vol) * 100) / 100
            : Math.round(newTotalVal * 100) / 100;

        setSalaryInput(newInputVal);
        setSalaryType(newType);
        if (newType === 'cost') {
            setSalaryMode('total');
        }
    };
    // Calculs en temps réel pour le panneau de prévisualisation
    const previewVals = useMemo(() => {
        const vol = Number(volume) || 0;
        const inputVal = Number(salaryInput) || 0;
        const totalVal = salaryMode === 'unit' ? inputVal * vol : inputVal;

        return getContractValues({
            type,
            volume: vol,
            salaryType,
            salaryValue: totalVal,
            applyDfs: Number(applyDfs)
        }, activeParams);
    }, [type, volume, salaryType, salaryMode, salaryInput, applyDfs, activeParams]);

    const unitNet = volume > 0 ? previewVals.net / volume : 0;
    const unitBrut = volume > 0 ? previewVals.brut / volume : 0;
    const unitCost = volume > 0 ? previewVals.cost / volume : 0;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!employer.trim()) return;

        const vol = Number(volume) || 0;
        if (vol <= 0) return;

        const inputVal = Number(salaryInput) || 0;
        const finalSalaryValue = salaryMode === 'unit'
            ? Math.round((inputVal * vol) * 100) / 100
            : inputVal;

        const newC = {
            id: Date.now().toString(),
            employer: employer,
            date: date,
            type: type,
            volume: vol,
            salaryType: salaryType,
            salaryValue: finalSalaryValue,
            applyDfs: Number(applyDfs)
        };

        onAddContract(newC);
        setEmployer(''); // Reset employer name
    };

    const getSalaryInputLabel = () => {
        const typeLabel = salaryType === 'net' ? 'Net' : salaryType === 'brut' ? 'Brut' : 'Coût Global';
        
        if (salaryMode === 'total') {
            return `Montant Total ${typeLabel} (€)`;
        } else {
            const unitType = type === '10' ? 'Cachet' : 'Heure';
            const unitShort = type === '10' ? 'cachet' : 'h';
            return `Tarif ${typeLabel} par ${unitType} (€/${unitShort})`;
        }
    };

    return (
        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-3xl p-6 shadow-sm border border-slate-200/50 dark:border-slate-700/50">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2 border-b border-slate-100 dark:border-slate-700 pb-4 text-slate-800 dark:text-white">
                <i className="fa-solid fa-plus-circle text-indigo-500"></i> Ajouter un contrat
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-xs font-semibold mb-1 text-slate-500 dark:text-slate-400">Nom de l'employeur</label>
                    <input 
                        type="text" 
                        required
                        placeholder="ex: Opéra de Paris, Production SAS..."
                        value={employer}
                        onChange={(e) => setEmployer(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:ring-2 focus:ring-indigo-500 outline-none text-slate-800 dark:text-white"
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs font-semibold mb-1 text-slate-500 dark:text-slate-400">Période (Mois)</label>
                        <input 
                            type="month" 
                            required
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:ring-2 focus:ring-indigo-500 outline-none text-slate-800 dark:text-white"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold mb-1 text-slate-500 dark:text-slate-400">Annexe / Type</label>
                        <select
                            value={type}
                            onChange={(e) => setType(e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:ring-2 focus:ring-indigo-500 outline-none text-slate-800 dark:text-white font-semibold"
                        >
                            <option value="10">Artiste (A10)</option>
                            <option value="8">Technicien (A8)</option>
                        </select>
                    </div>
                </div>

                <div className={type === '10' ? "grid grid-cols-2 gap-4" : "grid grid-cols-1"}>
                    <div>
                        <label className="block text-xs font-semibold mb-1 text-slate-500 dark:text-slate-400">
                            {type === '10' ? 'Nbr de Cachets' : 'Nbr d\'Heures'}
                        </label>
                        <input 
                            type="number" 
                            min="1"
                            required
                            value={volume}
                            onChange={(e) => setVolume(Number(e.target.value))}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:ring-2 focus:ring-indigo-500 outline-none text-slate-800 dark:text-white"
                        />
                    </div>
                    {type === '10' && (
                        <div>
                            <label className="block text-xs font-semibold mb-1 text-slate-500 dark:text-slate-400 flex items-center">
                                Abattement DFS
                                <HelpTooltip content="Déduction Forfaitaire Spécifique : abattement professionnel (20% ou 25%) réduisant les cotisations (salaire Net immédiat plus élevé). La réglementation de juillet 2017 garantit que cela n'impacte pas vos indemnités chômage." />
                            </label>
                            <select
                                value={applyDfs}
                                onChange={(e) => setApplyDfs(e.target.value)}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:ring-2 focus:ring-indigo-500 outline-none text-slate-800 dark:text-white font-semibold"
                            >
                                <option value="0">Aucun (0%)</option>
                                <option value="0.20">Artiste (20%)</option>
                                <option value="0.25">Musicien (25%)</option>
                            </select>
                        </div>
                    )}
                </div>

                <div className="grid grid-cols-2 gap-4 mt-2">
                    <div>
                        <label className="block text-xs font-semibold mb-1 text-slate-500 dark:text-slate-400 flex items-center">
                            Mode de saisie
                            <HelpTooltip content="Saisissez soit le montant cumulé total pour l'ensemble du contrat, soit le tarif unitaire par cachet (artistes) ou par heure (techniciens)." />
                        </label>
                        <select
                            value={salaryMode}
                            onChange={(e) => handleModeChange(e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:ring-2 focus:ring-indigo-500 outline-none text-slate-800 dark:text-white font-semibold"
                        >
                            <option value="total">Montant Total</option>
                            <option value="unit">Tarif Unitaire ({type === '10' ? 'par cachet' : 'par heure'})</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs font-semibold mb-1 text-slate-500 dark:text-slate-400 flex items-center">
                            Type de base
                            <HelpTooltip content="Le type de salaire de départ : Net (après cotisations), Brut (avant cotisations) ou Coût global (budget total payé par l'employeur)." />
                        </label>
                        <select
                            value={salaryType}
                            onChange={(e) => handleSalaryTypeChange(e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:ring-2 focus:ring-indigo-500 outline-none text-slate-800 dark:text-white font-semibold"
                        >
                            <option value="net">Salaire Net</option>
                            <option value="brut">Salaire Brut</option>
                            {salaryMode !== 'unit' && <option value="cost">Budget/Coût global</option>}
                        </select>
                    </div>
                </div>

                <div>
                    <label className="block text-xs font-semibold mb-1 text-slate-500 dark:text-slate-400">
                        {getSalaryInputLabel()}
                    </label>
                    <input 
                        type="number" 
                        required
                        min="0.01"
                        step="any"
                        value={salaryInput}
                        onChange={(e) => setSalaryInput(Number(e.target.value))}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:ring-2 focus:ring-indigo-500 outline-none text-slate-800 dark:text-white"
                    />
                </div>

                {/* Panneau de prévisualisation détaillé */}
                <div className="bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800/40 rounded-2xl p-4 space-y-2.5 text-xs">
                    <h4 className="font-semibold text-slate-500 dark:text-slate-400 border-b border-slate-200/50 dark:border-slate-800 pb-1.5 flex items-center gap-1.5">
                        <i className="fa-solid fa-eye text-indigo-400"></i> Prévisualisation du contrat
                    </h4>
                    <div className="space-y-2">
                        <div className="flex justify-between items-center">
                            <span className="text-slate-500 dark:text-slate-400">Salaire Net :</span>
                            <span className="font-semibold text-slate-800 dark:text-white font-mono">
                                {formatEuroDec(previewVals.net)} <span className="text-[10px] text-slate-400 dark:text-slate-500 font-normal">(soit {formatEuroDec(unitNet)}/{type === '10' ? 'cach.' : 'h'})</span>
                            </span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-slate-500 dark:text-slate-400">Salaire Brut :</span>
                            <span className="font-semibold text-slate-800 dark:text-white font-mono">
                                {formatEuroDec(previewVals.brut)} <span className="text-[10px] text-slate-400 dark:text-slate-500 font-normal">(soit {formatEuroDec(unitBrut)}/{type === '10' ? 'cach.' : 'h'})</span>
                            </span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-slate-500 dark:text-slate-400">Budget/Coût global :</span>
                            <span className="font-semibold text-slate-800 dark:text-white font-mono">
                                {formatEuroDec(previewVals.cost)} <span className="text-[10px] text-slate-400 dark:text-slate-500 font-normal">(soit {formatEuroDec(unitCost)}/{type === '10' ? 'cach.' : 'h'})</span>
                            </span>
                        </div>
                        <div className="flex justify-between items-center pt-1.5 border-t border-slate-200/40 dark:border-slate-800/40 text-[10px] text-slate-400 dark:text-slate-500">
                            <span>Volume équivalent :</span>
                            <span className="font-semibold font-mono">
                                {type === '10' ? `${volume} cachet(s) (${previewVals.heures}h)` : `${volume} heure(s)`}
                            </span>
                        </div>
                    </div>
                </div>

                <button
                    type="submit"
                    className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-sm"
                >
                    <i className="fa-solid fa-plus"></i> Ajouter au tableau de bord
                </button>
            </form>
        </div>
    );
};

export default ContractForm;
