import React from 'react';
import { formatEuro } from '../utils/unedic';

const EmployerDistribution = ({ employerList }) => {
    if (employerList.length === 0) return null;

    return (
        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-3xl p-6 shadow-sm border border-slate-200/50 dark:border-slate-700/50">
            <h3 className="font-bold text-lg flex items-center gap-2 mb-6 text-slate-800 dark:text-white">
                <i className="fa-solid fa-pie-chart text-indigo-500"></i> Part des employeurs (Revenu Net)
            </h3>
            
            <div className="space-y-4">
                {employerList.map((emp, index) => {
                    const colors = [
                        'bg-indigo-500 dark:bg-indigo-600',
                        'bg-purple-500 dark:bg-purple-600',
                        'bg-sky-500 dark:bg-sky-600',
                        'bg-emerald-500 dark:bg-emerald-600',
                        'bg-amber-500 dark:bg-amber-600'
                    ];
                    const colorClass = colors[index % colors.length];
                    
                    return (
                        <div key={emp.name} className="space-y-1.5 animate-fadeIn">
                            <div className="flex justify-between text-sm font-semibold text-slate-700 dark:text-slate-300">
                                <span className="flex items-center gap-2">
                                    <span className={`w-3 h-3 rounded-full ${colorClass}`}></span>
                                    {emp.name}
                                </span>
                                <span className="text-slate-900 dark:text-white">{formatEuro(emp.net)} ({Math.round(emp.percent)}%)</span>
                            </div>
                            <div className="w-full bg-slate-100 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                                <div className={`h-full ${colorClass} transition-all duration-500`} style={{ width: `${emp.percent}%` }}></div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default EmployerDistribution;
