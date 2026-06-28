import React, { useState, useRef, useEffect } from 'react';

const HelpTooltip = ({ content, position = 'top' }) => {
    const [isVisible, setIsVisible] = useState(false);
    const tooltipRef = useRef(null);

    // Gère le clic en dehors pour fermer le tooltip
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (tooltipRef.current && !tooltipRef.current.contains(event.target)) {
                setIsVisible(false);
            }
        };

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                setIsVisible(false);
            }
        };

        if (isVisible) {
            document.addEventListener('mousedown', handleClickOutside);
            document.addEventListener('keydown', handleKeyDown);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isVisible]);

    const positionClasses = {
        top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
        bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
        left: 'right-full top-1/2 -translate-y-1/2 mr-2',
        right: 'left-full top-1/2 -translate-y-1/2 ml-2'
    };

    // Position flèche correspondante
    const arrowClasses = {
        top: 'top-full left-1/2 -translate-x-1/2 border-t-slate-900 dark:border-t-slate-950 border-x-transparent border-b-transparent',
        bottom: 'bottom-full left-1/2 -translate-x-1/2 border-b-slate-900 dark:border-b-slate-950 border-x-transparent border-t-transparent',
        left: 'left-full top-1/2 -translate-y-1/2 border-l-slate-900 dark:border-l-slate-950 border-y-transparent border-r-transparent',
        right: 'right-full top-1/2 -translate-y-1/2 border-r-slate-900 dark:border-r-slate-950 border-y-transparent border-l-transparent'
    };

    return (
        <span 
            className="relative inline-flex items-center ml-1.5 text-slate-400 hover:text-indigo-500 dark:text-slate-500 dark:hover:text-indigo-400 cursor-pointer select-none vertical-align-middle"
            ref={tooltipRef}
            onMouseEnter={() => setIsVisible(true)}
            onMouseLeave={() => setIsVisible(false)}
        >
            <i 
                className="fa-solid fa-circle-question text-[11px] transition-colors p-0.5"
                onClick={(e) => {
                    e.stopPropagation();
                    setIsVisible(!isVisible);
                }}
                onFocus={() => setIsVisible(true)}
                onBlur={() => setIsVisible(false)}
                tabIndex="0"
                role="button"
                aria-label="Aide contextuelle"
            />
            
            {isVisible && (
                <span 
                    className={`absolute z-[999] w-64 p-3 bg-slate-900 text-slate-100 dark:bg-slate-950 dark:text-slate-200 text-xs rounded-xl shadow-xl border border-slate-800/80 leading-relaxed font-normal normal-case whitespace-normal tracking-normal text-left pointer-events-none animate-fadeInTooltip ${positionClasses[position]}`}
                    style={{ filter: 'drop-shadow(0 10px 15px rgba(0,0,0,0.15))' }}
                >
                    {/* Contenu */}
                    {content}
                    
                    {/* Flèche directionnelle */}
                    <span className={`absolute border-4 ${arrowClasses[position]}`}></span>
                </span>
            )}
        </span>
    );
};

export default HelpTooltip;
