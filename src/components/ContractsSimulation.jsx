import React, { useMemo } from 'react';
import ScenarioCard from './ScenarioCard';
import AssistantPratique from './AssistantPratique';
import { getContractValues, formatEuro } from '../utils/unedic';

const ContractsSimulation = ({ contracts, params, aggregatedDashboard }) => {
    // Si aucun contrat, on n'affiche rien
    if (!contracts || contracts.length === 0) {
        return (
            <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-3xl p-8 shadow-sm border border-slate-200/50 dark:border-slate-700/50 text-center animate-fadeIn">
                <i className="fa-solid fa-wand-magic-sparkles text-4xl text-indigo-400 mb-3 block animate-pulse"></i>
                <h3 className="font-bold text-lg text-slate-800 dark:text-white mb-2">Simulation des droits chômage</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                    Saisissez vos contrats de travail dans le panneau ci-dessus pour simuler votre allocation chômage réelle.
                </p>
            </div>
        );
    }

    const selectedAnnexe = aggregatedDashboard.annexeMajoritaire;

    // Calcul de l'abattement moyen (DFS) pondéré par le brut de chaque contrat
    const abattementMoyen = useMemo(() => {
        let totalBrut = 0;
        let weightedDfsSum = 0;
        contracts.forEach(c => {
            const vals = getContractValues(c, params);
            totalBrut += vals.brut;
            weightedDfsSum += (c.applyDfs || 0) * vals.brut;
        });
        return totalBrut > 0 ? weightedDfsSum / totalBrut : 0;
    }, [contracts, params]);

    // Mappage de la situation réelle (issue de l'aggregatedDashboard)
    const realScenario = useMemo(() => {
        const isAnnexe10 = selectedAnnexe === 10;
        const volume = isAnnexe10 ? aggregatedDashboard.cachets : aggregatedDashboard.heures;
        const brutUnitaire = volume > 0 ? aggregatedDashboard.brut / volume : 0;
        const netUnitaire = volume > 0 ? aggregatedDashboard.net / volume : 0;

        return {
            volume,
            brutUnitaire,
            netUnitaire,
            aj: aggregatedDashboard.aj,
            partA: aggregatedDashboard.partA,
            partB: aggregatedDashboard.partB,
            partC: aggregatedDashboard.partC,
            joursIndemnises: aggregatedDashboard.joursIndemnises,
            joursPerdus: aggregatedDashboard.joursPerdus,
            totalNet: aggregatedDashboard.net,
            totalChomage: aggregatedDashboard.totalChomage,
            revenuGlobal: aggregatedDashboard.revenuGlobal,
            estPlafonne: aggregatedDashboard.estPlafonne,
            estPlancher: aggregatedDashboard.estPlancher,
            ajBrute: aggregatedDashboard.ajBrute
        };
    }, [aggregatedDashboard, selectedAnnexe]);

    const hasOpenedRights = aggregatedDashboard.heures >= 507;

    return (
        <div className="space-y-6 animate-fadeIn">
            <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-200/50 dark:border-slate-700/50 pb-4">
                <div>
                    <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
                        <i className="fa-solid fa-calculator text-indigo-500"></i> Simulation de vos droits chômage
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        Estimez l'indemnisation chômage (ARE) générée par l'ensemble de vos contrats enregistrés.
                    </p>
                </div>
                {!hasOpenedRights && (
                    <div className="mt-2 md:mt-0 text-xs font-bold text-amber-600 bg-amber-50 dark:bg-amber-950/40 dark:text-amber-400 px-3 py-1.5 rounded-xl border border-amber-100 dark:border-amber-900/40 flex items-center gap-1.5 self-start">
                        <i className="fa-solid fa-triangle-exclamation animate-bounce"></i> Seuil des 507h non atteint
                    </div>
                )}
            </div>

            {/* Alertes / Précisions */}
            {!hasOpenedRights && (
                <div className="bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200/50 dark:border-amber-900/40 rounded-2xl p-4 text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
                    <p className="font-semibold mb-1">💡 Vos droits ne sont pas encore ouverts :</p>
                    <p>
                        Vous cumulez actuellement <strong>{aggregatedDashboard.heures} heures</strong> de travail. Le seuil réglementaire pour déclencher vos droits ARE est de <strong>507 heures</strong>. 
                        Votre simulation réelle ci-dessous affiche donc 0 € d'ARE chômage.
                        Pour simuler des structures de contrats optimisées à budget équivalent afin d'atteindre ce seuil, vous pouvez utiliser l'onglet <strong>Simulateur Rapide</strong>.
                    </p>
                </div>
            )}

            {/* Cartes de simulation */}
            <div className="max-w-2xl mx-auto w-full">
                <ScenarioCard 
                    title={hasOpenedRights ? "Votre Situation Réelle" : "Situation Réelle (Hors Droits)"} 
                    data={realScenario} 
                    variant="saisi" 
                    iconName="fa-solid fa-calculator" 
                    selectedAnnexe={selectedAnnexe} 
                />
            </div>

            {/* Assistant Pratique (bilan lissé) sur le réel si droits ouverts */}
            {hasOpenedRights && (
                <AssistantPratique 
                    scenario={realScenario} 
                    budgetEmployeur={aggregatedDashboard.cost} 
                    selectedAnnexe={selectedAnnexe} 
                />
            )}
        </div>
    );
};

export default ContractsSimulation;
