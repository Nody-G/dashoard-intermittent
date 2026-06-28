import React, { useState, useMemo, useEffect } from 'react';
import ScenarioCard from './ScenarioCard';
import AssistantPratique from './AssistantPratique';
import { calculerScenarioStateless } from '../utils/unedic';
import HelpTooltip from './HelpTooltip';

const QuickSimulator = ({ params }) => {
    // ÉTAT LOCAL SIMULATEUR RAPIDE
    const [saisieMode, setSaisieMode] = useState('net'); // 'net' | 'brut' | 'budget'
    const [salaireSaisi, setSalaireSaisi] = useState(150); // Valeur unitaire
    const [cachetsSaisis, setCachetsSaisis] = useState(60);
    const [abattementGlobal, setAbattementGlobal] = useState(0);
    const [selectedAnnexe, setSelectedAnnexe] = useState(10); // 10 (artiste) ou 8 (technicien)

    // Réinitialise l'abattement et adapte le volume si on change d'annexe
    useEffect(() => {
        if (selectedAnnexe === 8) {
            setAbattementGlobal(0);
            setCachetsSaisis(600); // 600 heures par défaut pour un technicien
        } else {
            setCachetsSaisis(60); // 60 cachets par défaut pour un artiste
        }
    }, [selectedAnnexe]);

    // CALCULS RÉACTIFS LOCAUX
    const derivedValues = useMemo(() => {
        const ratioCoutBrutEff = params.ratioCoutBrut - abattementGlobal * (params.ratioCoutBrut - 1);
        const ratioBrutNetEff = params.ratioBrutNet + abattementGlobal * (1 - params.ratioBrutNet);

        let budget = 15000;
        let netUnit = 150;
        let brutUnit = 195;

        if (saisieMode === 'net') {
            netUnit = salaireSaisi;
            brutUnit = netUnit / ratioBrutNetEff;
            budget = brutUnit * ratioCoutBrutEff * cachetsSaisis;
        } else if (saisieMode === 'brut') {
            brutUnit = salaireSaisi;
            netUnit = brutUnit * ratioBrutNetEff;
            budget = brutUnit * ratioCoutBrutEff * cachetsSaisis;
        } else if (saisieMode === 'budget') {
            budget = salaireSaisi;
            const totalBrut = budget / ratioCoutBrutEff;
            const totalNet = totalBrut * ratioBrutNetEff;
            netUnit = cachetsSaisis > 0 ? totalNet / cachetsSaisis : 0;
            brutUnit = cachetsSaisis > 0 ? totalBrut / cachetsSaisis : 0;
        }

        return { budget, netUnit, brutUnit };
    }, [salaireSaisi, saisieMode, cachetsSaisis, abattementGlobal, params]);

    const changeSaisieMode = (newMode) => {
        if (newMode === 'net') {
            setSalaireSaisi(Math.round(derivedValues.netUnit));
        } else if (newMode === 'brut') {
            setSalaireSaisi(Math.round(derivedValues.brutUnit));
        } else if (newMode === 'budget') {
            setSalaireSaisi(Math.round(derivedValues.budget));
        }
        setSaisieMode(newMode);
    };

    // SCÉNARIOS (SIMULATEUR RAPIDE)
    const scenarios = useMemo(() => {
        const saisi = calculerScenarioStateless(derivedValues.budget, cachetsSaisis, selectedAnnexe, params, abattementGlobal);
        // Le scénario optimisé cherche le minimum d'heures (516h = 43 cachets pour l'artiste, ou 507h pour le technicien)
        const volumeOpti = selectedAnnexe === 10 ? 43 : 507;
        const optimise = calculerScenarioStateless(derivedValues.budget, volumeOpti, selectedAnnexe, params, abattementGlobal);

        return { saisi, optimise };
    }, [derivedValues.budget, cachetsSaisis, selectedAnnexe, params, abattementGlobal]);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fadeIn">
            {/* PANNEAU DE CONTROLE */}
            <div className="lg:col-span-4 space-y-6">
                <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-3xl p-6 shadow-xl border border-slate-200/50 dark:border-slate-700/50">
                    <h2 className="text-xl font-bold mb-6 flex items-center gap-2 border-b border-slate-100 dark:border-slate-700 pb-4 text-slate-800 dark:text-white">
                        <i className="fa-solid fa-gear text-indigo-500"></i> Simulation Rapide
                    </h2>

                    {/* Sélecteur Annexe */}
                    <div className="mb-6">
                        <label className="block text-sm font-semibold mb-2 flex items-center gap-2 text-slate-700 dark:text-slate-300">
                            <span className="flex items-center gap-1">
                                <i className="fa-solid fa-toggle-on text-indigo-500"></i> Statut de l'intermittent
                            </span>
                            <HelpTooltip content="L'Annexe 10 régit les artistes (comédiens, musiciens, etc. rémunérés en cachets forfaitaires de 12 heures). L'Annexe 8 régit les techniciens et ouvriers (rémunérés à l'heure réelle)." />
                        </label>
                        <div className="grid grid-cols-2 gap-2 bg-slate-100 dark:bg-slate-900 p-1.5 rounded-xl">
                            <button 
                                onClick={() => setSelectedAnnexe(10)}
                                className={`py-2 text-xs font-bold rounded-lg transition-all ${selectedAnnexe === 10 ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow' : 'text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400'}`}
                            >
                                Artiste (Annexe 10)
                            </button>
                            <button 
                                onClick={() => setSelectedAnnexe(8)}
                                className={`py-2 text-xs font-bold rounded-lg transition-all ${selectedAnnexe === 8 ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow' : 'text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400'}`}
                            >
                                Technicien (Annexe 8)
                            </button>
                        </div>
                    </div>

                    {/* Mode de saisie adaptatif */}
                    <div className="mb-6">
                        <label className="block text-sm font-semibold mb-2 flex items-center gap-2 text-slate-700 dark:text-slate-300">
                            <span className="flex items-center gap-1">
                                <i className="fa-solid fa-list-check text-indigo-500"></i> Mode de saisie
                            </span>
                            <HelpTooltip content="Net : salaire versé sur votre compte. Brut : salaire avant cotisations sociales. Budget Global : coût total chargé pour l'employeur (salaire brut + cotisations patronales)." />
                        </label>
                        <div className="grid grid-cols-3 gap-1 bg-slate-100 dark:bg-slate-900 p-1 rounded-xl text-[10px] font-bold text-center">
                            <button 
                                onClick={() => changeSaisieMode('net')}
                                className={`py-2 px-1 rounded-lg transition-all ${saisieMode === 'net' ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow' : 'text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400'}`}
                            >
                                Net / unit.
                            </button>
                            <button 
                                onClick={() => changeSaisieMode('brut')}
                                className={`py-2 px-1 rounded-lg transition-all ${saisieMode === 'brut' ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow' : 'text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400'}`}
                            >
                                Brut / unit.
                            </button>
                            <button 
                                onClick={() => changeSaisieMode('budget')}
                                className={`py-2 px-1 rounded-lg transition-all ${saisieMode === 'budget' ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow' : 'text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400'}`}
                            >
                                Budget Glob.
                            </button>
                        </div>
                    </div>

                    <div className="space-y-6">
                        {/* SLIDER INDIVIDUEL ADAPTATIF */}
                        <div className="bg-blue-50/50 dark:bg-slate-900/50 p-4 rounded-2xl border border-blue-100 dark:border-slate-700">
                            <label className="block text-sm font-semibold mb-3 flex justify-between items-center text-slate-700 dark:text-slate-300">
                                <span className="flex items-center gap-2">
                                    {saisieMode === 'net' && <><i className="fa-solid fa-coins text-blue-600 dark:text-blue-400"></i> Net / {selectedAnnexe === 10 ? 'Cachet' : 'Heure'}</>}
                                    {saisieMode === 'brut' && <><i className="fa-solid fa-money-bill-wave text-blue-600 dark:text-blue-400"></i> Brut / {selectedAnnexe === 10 ? 'Cachet' : 'Heure'}</>}
                                    {saisieMode === 'budget' && <><i className="fa-solid fa-chart-pie text-blue-600 dark:text-blue-400"></i> Budget Global Employeur</>}
                                </span>
                                <div className="flex items-center bg-blue-100 dark:bg-blue-900/50 rounded-lg px-2 focus-within:ring-2 focus-within:ring-blue-500 transition-shadow">
                                    <input 
                                        type="number" 
                                        value={salaireSaisi || ''}
                                        onChange={(e) => setSalaireSaisi(Number(e.target.value))}
                                        className="w-24 text-right bg-transparent text-blue-700 dark:text-blue-400 font-bold text-lg py-1 outline-none [&::-webkit-inner-spin-button]:appearance-none [appearance:textfield]"
                                    />
                                    <span className="text-blue-700 dark:text-blue-400 font-bold text-lg ml-1">€</span>
                                </div>
                            </label>
                            <input 
                                type="range" 
                                min={saisieMode === 'net' ? (selectedAnnexe === 10 ? 80 : 10) : saisieMode === 'brut' ? (selectedAnnexe === 10 ? 100 : 12) : 5000} 
                                max={saisieMode === 'net' ? (selectedAnnexe === 10 ? 2500 : 200) : saisieMode === 'brut' ? (selectedAnnexe === 10 ? 3200 : 260) : 150000} 
                                step={saisieMode === 'budget' ? 500 : 5}
                                value={salaireSaisi}
                                onChange={(e) => setSalaireSaisi(Number(e.target.value))}
                                className="w-full accent-blue-600 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer mt-2"
                            />
                        </div>

                        {/* SLIDER VOLUME (CACHETS/HEURES) */}
                        <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-700">
                            <label className="block text-sm font-semibold mb-3 flex justify-between items-center text-slate-700 dark:text-slate-300">
                                <span className="flex items-center gap-2">
                                    <i className="fa-solid fa-briefcase text-slate-600 dark:text-slate-400"></i> Nombre {selectedAnnexe === 10 ? 'de cachets' : 'd\'heures'}
                                </span>
                                <div className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-lg px-2 focus-within:ring-2 focus-within:ring-slate-400 transition-shadow">
                                    <input 
                                        type="number" 
                                        value={cachetsSaisis || ''}
                                        onChange={(e) => setCachetsSaisis(Number(e.target.value))}
                                        className="w-16 text-center bg-transparent text-slate-800 dark:text-white font-bold text-lg py-1 outline-none [&::-webkit-inner-spin-button]:appearance-none [appearance:textfield]"
                                    />
                                </div>
                            </label>
                            <input 
                                type="range" 
                                min={selectedAnnexe === 10 ? 43 : 507} 
                                max={selectedAnnexe === 10 ? 150 : 1500} 
                                step={selectedAnnexe === 10 ? 1 : 10}
                                value={cachetsSaisis}
                                onChange={(e) => setCachetsSaisis(Number(e.target.value))}
                                className="w-full accent-slate-700 dark:accent-slate-400 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer mt-2"
                            />
                            <div className="mt-3 p-3 bg-indigo-50/50 dark:bg-indigo-950/20 rounded-xl border border-indigo-100/50 dark:border-indigo-900/30 text-xs text-indigo-700 dark:text-indigo-300 space-y-1">
                                <p className="font-bold flex items-center gap-1.5">
                                    <i className="fa-solid fa-calendar-day text-indigo-500"></i>
                                    Répartition des {selectedAnnexe === 10 ? 'cachets' : 'heures'}
                                </p>
                                <p className="leading-relaxed text-[11px] text-slate-600 dark:text-slate-400">
                                    {selectedAnnexe === 10 ? (
                                        <>
                                            Le simulateur calcule la franchise JNI (Jours Non Indemnisés) sur une base <strong>annuelle lissée</strong>. 
                                            En réalité, la JNI est calculée <strong>mensuellement</strong>. Par exemple, si vous groupez vos cachets (ex: 30 cachets sur 1 mois et 13 sur un autre), 
                                            le plafonnement mensuel de la JNI à 30 jours jouera en votre faveur, vous donnant plus de jours indemnisés réels qu'une répartition uniforme sur l'année.
                                        </>
                                    ) : (
                                        <>
                                            Le simulateur calcule la franchise JNI sur une base <strong>annuelle lissée</strong>. 
                                            En réalité, la JNI est calculée <strong>mensuellement</strong> sur vos heures. Si vous regroupez vos heures (ex: sur quelques mois denses) plutôt que de les répartir uniformément sur toute l'année, 
                                            le plafonnement de la JNI mensuelle augmentera vos allocations chômage réelles.
                                        </>
                                    )}
                                </p>
                            </div>
                        </div>

                        {/* ABATTEMENT */}
                        {selectedAnnexe === 10 && (
                            <div className="pt-2 border-t border-slate-100 dark:border-slate-700">
                                <label className="block text-sm font-semibold mb-2 flex items-center gap-2 text-slate-700 dark:text-slate-300">
                                    <span className="flex items-center gap-1">
                                        <i className="fa-solid fa-scissors text-slate-500"></i> Abattement Frais Pro (DFS)
                                    </span>
                                    <HelpTooltip content="La Déduction Forfaitaire Spécifique est un abattement professionnel (20% ou 25%) qui réduit les cotisations. Cela augmente votre net immédiat mais n'affecte plus le salaire de référence chômage (qui reste basé sur le brut non abattu depuis 2017)." />
                                </label>
                                <select 
                                    value={abattementGlobal}
                                    onChange={(e) => setAbattementGlobal(Number(e.target.value))}
                                    className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-3 text-sm font-semibold outline-none focus:ring-2 focus:ring-blue-500 text-slate-700 dark:text-slate-200"
                                >
                                    <option value={0}>Aucun abattement (0%)</option>
                                    <option value={0.20}>Artiste (20%)</option>
                                    <option value={0.25}>Musicien (25%)</option>
                                </select>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* COMPOSANT RÉSULTATS */}
            <div className="lg:col-span-8 flex flex-col gap-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <ScenarioCard title="Scénario Optimisé" data={scenarios.optimise} variant="optimise" iconName="fa-solid fa-arrow-trend-up" selectedAnnexe={selectedAnnexe} />
                    <ScenarioCard title="Votre Simulation" data={scenarios.saisi} variant="saisi" iconName="fa-solid fa-calculator" selectedAnnexe={selectedAnnexe} />
                </div>
                
                <AssistantPratique scenario={scenarios.saisi} budgetEmployeur={derivedValues.budget} selectedAnnexe={selectedAnnexe} />
            </div>
        </div>
    );
};

export default QuickSimulator;
