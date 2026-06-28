import React, { useState, useMemo, useEffect } from 'react';
import Header from './components/Header';
import QuickSimulator from './components/QuickSimulator';
import ContractsView from './components/ContractsView';
import GuideSection from './components/GuideSection';
import { getContractValues, calculerAJ } from './utils/unedic';

const getDaysInMonth = (dateStr) => {
    if (!dateStr) return 30;
    const [year, month] = dateStr.split('-').map(Number);
    if (!year || !month) return 30;
    return new Date(year, month, 0).getDate();
};

function App() {
    // SYSTÈME D'ONGLETS
    const [activeTab, setActiveTab] = useState('simulator'); // 'simulator' | 'contracts' | 'guide'
    
    // PARAMÈTRES TECHNIQUES
    const [params] = useState({
        ratioCoutBrut: 1.50,
        ratioBrutNet: 0.77,
        vBaseUnedic: 32.13,
        ajMin10: 44.00,
        ajMin8: 38.00,
        ajMax: 174.80, 
        delaiAttente: 7,
        SMIC_horaire: 12.31
    });

    // TABLEAU DE BORD : CONTRATS & EMPLOYEURS
    const [contracts, setContracts] = useState(() => {
        try {
            const saved = localStorage.getItem('intermittent_contracts');
            return saved ? JSON.parse(saved) : [];
        } catch (e) {
            console.error('Failed to load contracts from localStorage:', e);
            return [];
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem('intermittent_contracts', JSON.stringify(contracts));
        } catch (e) {
            console.error('Failed to save contracts to localStorage:', e);
        }
    }, [contracts]);

    // ACTIONS SUR LES CONTRATS
    const handleAddContract = (newC) => {
        setContracts(prev => [...prev, newC]);
    };

    const handleRemoveContract = (id) => {
        setContracts(prev => prev.filter(c => c.id !== id));
    };

    // CALCULS AGGRÉGÉS DU TABLEAU DE BORD (CONTRATS)
    const aggregatedDashboard = useMemo(() => {
        let heures = 0, cachets = 0, net = 0, brut = 0, cost = 0, joursTravailles = 0;
        const employerSummary = {};
        const jniByMonth = {};

        contracts.forEach(c => {
            const vals = getContractValues(c, params);
            heures += vals.heures;
            cachets += vals.cachets;
            net += vals.net;
            brut += vals.brut;
            cost += vals.cost;
            joursTravailles += vals.joursTravailles;

            employerSummary[c.employer] = (employerSummary[c.employer] || 0) + vals.net;

            // Accumuler le JNI théorique mensuel
            const contractJni = c.type === '10'
                ? (vals.heures * 1.3) / 10
                : (vals.heures * 1.4) / 8;
            jniByMonth[c.date] = (jniByMonth[c.date] || 0) + contractJni;
        });

        // Période couverte par les contrats
        let monthRange = 0;
        let earliestDate = '';
        let latestDate = '';
        if (contracts.length > 0) {
            const dates = contracts.map(c => c.date).filter(Boolean).sort();
            if (dates.length > 0) {
                earliestDate = dates[0];
                latestDate = dates[dates.length - 1];
                const [y1, m1] = earliestDate.split('-').map(Number);
                const [y2, m2] = latestDate.split('-').map(Number);
                monthRange = (y2 - y1) * 12 + (m2 - m1);
            }
        }

        // Déterminer l'annexe majoritaire en heures
        let hours10 = 0, hours8 = 0;
        contracts.forEach(c => {
            const vals = getContractValues(c, params);
            if (c.type === '10') hours10 += vals.heures;
            else hours8 += vals.heures;
        });
        const annexeMajoritaire = hours10 >= hours8 ? 10 : 8;

        // Calculer l'AJ estimée avec le moteur centralisé
        let aj = 0, ajBrute = 0, partA = 0, partB = 0, partC = 0, estPlafonne = false, estPlancher = false;
        
        if (heures >= 507 && net > 0) {
            const detailsAJ = calculerAJ(annexeMajoritaire, brut, heures, params);
            aj = detailsAJ.aj;
            ajBrute = detailsAJ.ajBrute;
            partA = detailsAJ.partA;
            partB = detailsAJ.partB;
            partC = detailsAJ.partC;
            estPlafonne = detailsAJ.estPlafonne;
            estPlancher = detailsAJ.estPlancher;
        }

        // Franchises
        const franchiseCP = Math.min(30, Math.round((joursTravailles * 2.5) / 24));
        const baseSeuil = 507 * params.SMIC_horaire;
        const excedent = Math.max(0, brut - baseSeuil);
        const franchiseSalaire = Math.max(0, Math.round(excedent / 250) - params.delaiAttente);

        // Cumuler les JNI mensuels plafonnés au nombre de jours réels de chaque mois
        let jniTotal = 0;
        Object.entries(jniByMonth).forEach(([dateStr, jniVal]) => {
            const daysInMonth = getDaysInMonth(dateStr);
            jniTotal += Math.min(daysInMonth, jniVal);
        });

        const joursPerdus = jniTotal + params.delaiAttente + franchiseCP + franchiseSalaire;
        const hasOpenedRights = heures >= 507;
        const joursIndemnises = hasOpenedRights ? Math.max(0, 365 - joursPerdus) : 0;
        const totalChomage = joursIndemnises * aj;
        const revenuGlobal = net + totalChomage;

        return {
            heures, cachets, net, brut, cost, joursTravailles, employerSummary, annexeMajoritaire,
            aj, partA, partB, partC, ajBrute, estPlancher, estPlafonne,
            franchiseCP, franchiseSalaire, totalChomage, revenuGlobal, joursIndemnises, joursPerdus,
            monthRange, earliestDate, latestDate
        };
    }, [contracts, params]);

    // LISTE DES EMPLOYEURS POUR LE GRAPHIQUE
    const employerList = useMemo(() => {
        const total = aggregatedDashboard.net;
        return Object.entries(aggregatedDashboard.employerSummary).map(([name, netVal]) => ({
            name,
            net: netVal,
            percent: total > 0 ? (netVal / total) * 100 : 0
        })).sort((a, b) => b.net - a.net);
    }, [aggregatedDashboard]);

    return (
        <div className="w-full max-w-7xl mx-auto p-4 md:p-6 lg:p-8">
            <Header 
                activeTab={activeTab} 
                setActiveTab={setActiveTab} 
                contractsCount={contracts.length} 
            />

            <div className="grid grid-cols-1 gap-8">
                {activeTab === 'simulator' && (
                    <QuickSimulator params={params} />
                )}

                {activeTab === 'contracts' && (
                    <ContractsView 
                        contracts={contracts}
                        params={params}
                        onAddContract={handleAddContract}
                        onRemoveContract={handleRemoveContract}
                        aggregatedDashboard={aggregatedDashboard}
                        employerList={employerList}
                    />
                )}

                {activeTab === 'guide' && (
                    <GuideSection />
                )}
            </div>
        </div>
    );
}

export default App;


