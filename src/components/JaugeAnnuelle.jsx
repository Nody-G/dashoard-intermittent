import React from 'react';
import { formatJours } from '../utils/unedic';
import HelpTooltip from './HelpTooltip';

const JaugeAnnuelle = ({ jni, indemnes }) => {
    const total = 365;
    const jniPercent = Math.min(100, (jni / total) * 100);
    const indemnesPercent = Math.min(100, (indemnes / total) * 100);
    
    return (
        <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700/50">
            <div className="flex justify-between text-xs mb-1">
                <span className="text-rose-500 font-semibold flex items-center">
                    {formatJours(jni)}j perdus (JNI + Carence)
                    <HelpTooltip content="Nombre annuel de jours non indemnisés (JNI) et carences. Ce simulateur estime la JNI de manière lissée. Regrouper vos cachets ou vos heures sur un nombre restreint de mois (ex: 30 cachets un mois, 13 un autre) permet de plafonner la JNI mensuelle à 30 jours, ce qui réduit le total des jours perdus et augmente vos allocations réelles." />
                </span>
                <span className="text-emerald-500 font-semibold">{formatJours(indemnes)}j indemnisés</span>
            </div>
            <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden flex">
                <div className="bg-rose-500 h-full transition-all duration-500" style={{ width: `${jniPercent}%` }}></div>
                <div className="bg-emerald-500 h-full transition-all duration-500" style={{ width: `${indemnesPercent}%` }}></div>
            </div>
        </div>
    );
};

export default JaugeAnnuelle;
