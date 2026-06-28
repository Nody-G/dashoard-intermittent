import React from 'react';
import ContractForm from './ContractForm';
import Suivi507h from './Suivi507h';
import ContractsTable from './ContractsTable';
import EmployerDistribution from './EmployerDistribution';
import ContractsSimulation from './ContractsSimulation';

const ContractsView = ({
    contracts,
    params,
    onAddContract,
    onRemoveContract,
    aggregatedDashboard,
    employerList
}) => {
    return (
        <div className="space-y-8 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* COLONNE GAUCHE: AJOUT & SUIVI DES DROITS */}
                <div className="lg:col-span-4 space-y-6">
                    <ContractForm onAddContract={onAddContract} params={params} />
                    
                    <Suivi507h 
                        heures={aggregatedDashboard.heures} 
                        brut={aggregatedDashboard.brut} 
                        aj={aggregatedDashboard.aj} 
                        annexeMajoritaire={aggregatedDashboard.annexeMajoritaire} 
                        monthRange={aggregatedDashboard.monthRange}
                        earliestDate={aggregatedDashboard.earliestDate}
                        latestDate={aggregatedDashboard.latestDate}
                    />
                </div>

                {/* COLONNE DROITE: HISTORIQUE & RÉPARTITION */}
                <div className="lg:col-span-8 space-y-6">
                    <ContractsTable 
                        contracts={contracts} 
                        params={params} 
                        onRemoveContract={onRemoveContract} 
                    />
                    
                    <EmployerDistribution 
                        employerList={employerList} 
                    />
                </div>
            </div>

            {/* SIMULATION & OPTIMISATION */}
            <div className="border-t border-slate-200 dark:border-slate-700/50 pt-8">
                <ContractsSimulation 
                    contracts={contracts}
                    params={params}
                    aggregatedDashboard={aggregatedDashboard}
                />
            </div>
        </div>
    );
};

export default ContractsView;
