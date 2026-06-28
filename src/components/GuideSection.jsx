import React, { useState } from 'react';

const GuideSection = () => {
    // États pour gérer l'ouverture des différentes sections de l'accordéon
    const [openSections, setOpenSections] = useState({
        demarrer: true,
        calcul: false,
        franchises: false,
        jni: false,
        cas: false,
        lexique: false,
        sources: false
    });

    const toggleSection = (section) => {
        setOpenSections(prev => ({
            ...prev,
            [section]: !prev[section]
        }));
    };

    return (
        <div className="space-y-4 animate-fadeIn max-w-4xl mx-auto pb-12">
            
            {/* EN-TÊTE DE LA PAGE */}
            <div className="text-center py-6">
                <i className="fa-solid fa-graduation-cap text-4xl text-indigo-500 mb-3 block"></i>
                <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white tracking-tight">
                    Guide Réglementaire & Aide Pratique
                </h1>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-xl mx-auto">
                    Comprenez les mécanismes complexes du régime des intermittents du spectacle (Annexes 8 & 10) et apprenez à optimiser vos allocations.
                </p>
            </div>

            {/* SECTION 1: DÉMARRER AVEC L'INTERMITTENCE */}
            <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 shadow-sm overflow-hidden">
                <button 
                    onClick={() => toggleSection('demarrer')}
                    className="w-full px-6 py-5 text-left font-bold text-lg flex justify-between items-center text-slate-800 dark:text-white hover:bg-slate-50/50 dark:hover:bg-slate-700/30 transition-colors"
                >
                    <span className="flex items-center gap-3">
                        <i className="fa-solid fa-flag text-indigo-500"></i>
                        <span>1. Démarrer avec l'Intermittence : Le Guide Simplifié</span>
                    </span>
                    <i className={`fa-solid fa-chevron-down text-slate-400 transition-transform duration-300 ${openSections.demarrer ? 'rotate-180' : ''}`}></i>
                </button>
                
                {openSections.demarrer && (
                    <div className="px-6 pb-6 pt-2 border-t border-slate-100 dark:border-slate-700 space-y-6 text-sm text-slate-600 dark:text-slate-300 leading-relaxed animate-fadeIn">
                        <p>
                            Le statut d'intermittent du spectacle en France est un régime d'assurance chômage spécifique qui indemnise les périodes d'inactivité forcée des professionnels du cinéma, de l'audiovisuel, du spectacle vivant et de la musique.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="p-5 rounded-2xl border border-slate-100 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/30 space-y-3">
                                <h3 className="font-bold text-slate-800 dark:text-white flex items-center gap-2">
                                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 font-bold text-xs">A</span>
                                    Annexe 10 (Artistes) vs Annexe 8 (Techniciens)
                                </h3>
                                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                                    Le régime est structuré en deux "Annexes" réglementaires principales de la convention d'assurance chômage :
                                </p>
                                <ul className="text-xs space-y-2 text-slate-500 dark:text-slate-400 pl-1">
                                    <li className="flex items-start gap-2">
                                        <i className="fa-solid fa-masks-theater text-emerald-500 mt-0.5"></i>
                                        <span><strong>Annexe 10 (Artistes) :</strong> Comédiens, musiciens, danseurs, etc. Leurs contrats sont mesurés en <strong>cachets</strong>. Un cachet correspond forfaitairement à <strong>12 heures</strong> de travail.</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <i className="fa-solid fa-clapperboard text-sky-500 mt-0.5"></i>
                                        <span><strong>Annexe 8 (Techniciens) :</strong> Régisseurs, monteurs, preneurs de son, etc. Leurs contrats sont mesurés directement en <strong>heures de travail réelles</strong>.</span>
                                    </li>
                                </ul>
                            </div>

                            <div className="p-5 rounded-2xl border border-slate-100 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/30 space-y-3">
                                <h3 className="font-bold text-slate-800 dark:text-white flex items-center gap-2">
                                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 font-bold text-xs">B</span>
                                    Le Seuil des 507 Heures
                                </h3>
                                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                                    Pour ouvrir vos droits à l'indemnisation, vous devez justifier de **507 heures de travail sur une période de 365 jours** (12 mois).
                                </p>
                                <div className="p-3.5 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/20 border-l-4 border-indigo-500 text-[11px] text-indigo-950 dark:text-indigo-300">
                                    <strong>💡 Équivalence Artistes :</strong> Pour les artistes en Annexe 10, cela correspond à effectuer au moins <strong>43 cachets</strong> de 12 heures (soit 43 × 12 = 516h, ce qui dépasse le seuil réglementaire de 507h).
                                </div>
                            </div>
                        </div>

                        <div className="p-5 rounded-2xl border border-slate-100 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/30 space-y-3">
                            <h3 className="font-bold text-slate-800 dark:text-white flex items-center gap-2">
                                <i className="fa-solid fa-map text-indigo-500"></i> Comment utiliser ce simulateur ?
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-500 dark:text-slate-400">
                                <div className="space-y-1">
                                    <strong className="text-slate-700 dark:text-slate-300">1. Saisissez vos contrats :</strong>
                                    <p>Ajoutez vos contrats dans l'onglet <strong>"Mes Contrats"</strong>. Renseignez la période, le statut (A10 ou A8) et le salaire (Net, Brut ou Coût employeur).</p>
                                </div>
                                <div className="space-y-1">
                                    <strong className="text-slate-700 dark:text-slate-300">2. Suivez votre jauge :</strong>
                                    <p>Visualisez en temps réel si vous avez atteint les 507 heures réglementaires et observez la répartition des salaires versés par vos différents employeurs.</p>
                                </div>
                                <div className="space-y-1">
                                    <strong className="text-slate-700 dark:text-slate-300">3. Optimisez vos déclarations :</strong>
                                    <p>Consultez les conseils pratiques ci-dessous pour répartir au mieux vos contrats et maximiser vos allocations.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* SECTION 2: LE CALCUL DE L'ALLOCATION (AJ) */}
            <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 shadow-sm overflow-hidden">
                <button 
                    onClick={() => toggleSection('calcul')}
                    className="w-full px-6 py-5 text-left font-bold text-lg flex justify-between items-center text-slate-800 dark:text-white hover:bg-slate-50/50 dark:hover:bg-slate-700/30 transition-colors"
                >
                    <span className="flex items-center gap-3">
                        <i className="fa-solid fa-calculator text-indigo-500"></i>
                        <span>2. Le Calcul de l'Allocation Journalière (AJ)</span>
                    </span>
                    <i className={`fa-solid fa-chevron-down text-slate-400 transition-transform duration-300 ${openSections.calcul ? 'rotate-180' : ''}`}></i>
                </button>
                
                {openSections.calcul && (
                    <div className="px-6 pb-6 pt-2 border-t border-slate-100 dark:border-slate-700 space-y-6 text-sm text-slate-600 dark:text-slate-300 leading-relaxed animate-fadeIn">
                        <p>
                            L'Allocation Journalière (AJ) brute est le montant versé pour chaque jour indemnisé. Elle se calcule en additionnant 3 parties distinctes (salaire, heures et part fixe) puis est comparée à des planchers et plafonds légaux.
                        </p>
                        
                        <div className="bg-slate-900 text-slate-200 dark:bg-slate-950 p-4 rounded-xl font-mono text-center text-xs">
                            AJ brute = Partie A (Salaire) + Partie B (Heures) + Partie C (Fixe)
                        </div>

                        <div className="space-y-4">
                            <h3 className="font-bold text-slate-800 dark:text-white border-b border-slate-100 dark:border-slate-700 pb-2">
                                🎭 Formule de l'Annexe 10 (Artistes)
                            </h3>
                            <ul className="space-y-3 text-xs pl-2">
                                <li>
                                    <strong>Partie A (Salaire de Référence SR) :</strong>
                                    <p className="mt-1 text-slate-500 dark:text-slate-400">
                                        On applique un coefficient de 36% sur la tranche de salaire inférieure à 13 700 €, et 5% au-delà.
                                    </p>
                                    <div className="bg-slate-100 dark:bg-slate-900/50 p-2.5 rounded-lg font-mono text-[10px] mt-1.5">
                                        Si SR ≤ 13 700 € : Partie A = (V × 0.36 × SR) / 5000
                                        <br/>
                                        Si SR &gt; 13 700 € : Partie A = [V × (0.36 × 13 700 + 0.05 × (SR - 13 700))] / 5000
                                    </div>
                                </li>
                                <li>
                                    <strong>Partie B (Nombre d'heures H) :</strong>
                                    <p className="mt-1 text-slate-500 dark:text-slate-400">
                                        On applique un coefficient de 26% sur la tranche d'heures inférieure à 690 h, et 8% au-delà.
                                    </p>
                                    <div className="bg-slate-100 dark:bg-slate-900/50 p-2.5 rounded-lg font-mono text-[10px] mt-1.5">
                                        Si H ≤ 690 h : Partie B = (V × 0.26 × H) / 507
                                        <br/>
                                        Si H &gt; 690 h : Partie B = [V × (0.26 × 690 + 0.08 × (H - 690))] / 507
                                    </div>
                                </li>
                                <li>
                                    <strong>Partie C (Forfait fixe) :</strong>
                                    <p className="mt-1 text-slate-500 dark:text-slate-400">
                                        La part fixe correspond à 70% de la valeur de base V.
                                    </p>
                                    <div className="bg-slate-100 dark:bg-slate-900/50 p-2.5 rounded-lg font-mono text-[10px] mt-1.5">
                                        Partie C = V × 0.70
                                    </div>
                                </li>
                            </ul>
                        </div>

                        <div className="space-y-4 pt-2">
                            <h3 className="font-bold text-slate-800 dark:text-white border-b border-slate-100 dark:border-slate-700 pb-2">
                                🎬 Formule de l'Annexe 8 (Techniciens)
                            </h3>
                            <ul className="space-y-3 text-xs pl-2">
                                <li>
                                    <strong>Partie A (Salaire de Référence SR) :</strong>
                                    <p className="mt-1 text-slate-500 dark:text-slate-400">
                                        On applique un coefficient de 42% sur la tranche de salaire inférieure à 14 400 €, et 5% au-delà.
                                    </p>
                                    <div className="bg-slate-100 dark:bg-slate-900/50 p-2.5 rounded-lg font-mono text-[10px] mt-1.5">
                                        Si SR ≤ 14 400 € : Partie A = (V × 0.42 × SR) / 5000
                                        <br/>
                                        Si SR &gt; 14 400 € : Partie A = [V × (0.42 × 14 400 + 0.05 × (SR - 14 400))] / 5000
                                    </div>
                                </li>
                                <li>
                                    <strong>Partie B (Nombre d'heures H) :</strong>
                                    <p className="mt-1 text-slate-500 dark:text-slate-400">
                                        On applique un coefficient de 26% sur la tranche d'heures inférieure à 720 h, et 8% au-delà.
                                    </p>
                                    <div className="bg-slate-100 dark:bg-slate-900/50 p-2.5 rounded-lg font-mono text-[10px] mt-1.5">
                                        Si H ≤ 720 h : Partie B = (V × 0.26 × H) / 507
                                        <br/>
                                        Si H &gt; 720 h : Partie B = [V × (0.26 × 720 + 0.08 × (H - 720))] / 507
                                    </div>
                                </li>
                                <li>
                                    <strong>Partie C (Forfait fixe) :</strong>
                                    <p className="mt-1 text-slate-500 dark:text-slate-400">
                                        La part fixe correspond à 40% de la valeur de base V.
                                    </p>
                                    <div className="bg-slate-100 dark:bg-slate-900/50 p-2.5 rounded-lg font-mono text-[10px] mt-1.5">
                                        Partie C = V × 0.40
                                    </div>
                                </li>
                            </ul>
                        </div>

                        <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/20 space-y-2 text-xs">
                            <strong className="text-slate-800 dark:text-white">⚙️ Paramètres légaux en vigueur (2025/2026) :</strong>
                            <ul className="list-disc pl-4 space-y-1 text-slate-500 dark:text-slate-400">
                                <li><strong>V (Valeur de base Unédic) :</strong> <code>32,13 €</code> (fixée par décision du CA de l'Unédic).</li>
                                <li><strong>Plafond d'AJ maximum brut :</strong> <code>174,80 €</code> par jour.</li>
                                <li><strong>Plancher d'AJ minimum garanti (Annexe 10 - Artistes) :</strong> <code>44,00 €</code> par jour.</li>
                                <li><strong>Plancher d'AJ minimum garanti (Annexe 8 - Techniciens) :</strong> <code>38,00 €</code> par jour.</li>
                            </ul>
                        </div>
                    </div>
                )}
            </div>

            {/* SECTION 3: LES FRANCHISES ET CARENCES */}
            <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 shadow-sm overflow-hidden">
                <button 
                    onClick={() => toggleSection('franchises')}
                    className="w-full px-6 py-5 text-left font-bold text-lg flex justify-between items-center text-slate-800 dark:text-white hover:bg-slate-50/50 dark:hover:bg-slate-700/30 transition-colors"
                >
                    <span className="flex items-center gap-3">
                        <i className="fa-solid fa-hourglass-start text-indigo-500"></i>
                        <span>3. Les Franchises & Carences de Début d'Indemnisation</span>
                    </span>
                    <i className={`fa-solid fa-chevron-down text-slate-400 transition-transform duration-300 ${openSections.franchises ? 'rotate-180' : ''}`}></i>
                </button>
                
                {openSections.franchises && (
                    <div className="px-6 pb-6 pt-2 border-t border-slate-100 dark:border-slate-700 space-y-6 text-sm text-slate-600 dark:text-slate-300 leading-relaxed animate-fadeIn">
                        <p>
                            Lors d'une ouverture ou d'un renouvellement de droits, France Travail applique des délais d'attente et des franchises pendant lesquels aucune allocation n'est versée. Ces franchises reportent le versement de vos allocations.
                        </p>

                        <div className="space-y-4">
                            <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-700 bg-white dark:bg-slate-900/50">
                                <span className="font-bold text-slate-900 dark:text-white">1. Délai d'attente légal (7 jours) :</span>
                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                                    Un délai d'attente forfaitaire de <strong>7 jours</strong> est systématiquement appliqué lors de chaque nouvelle ouverture de droits, si aucun délai d'attente n'a été appliqué dans les 12 mois précédents.
                                </p>
                            </div>

                            <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-700 bg-white dark:bg-slate-900/50">
                                <span className="font-bold text-slate-900 dark:text-white">2. Franchise Congés Payés (CP) :</span>
                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                                    Elle correspond aux congés payés financés par la Caisse des Congés Spectacles. Elle est calculée en fonction du nombre de jours travaillés dans l'année :
                                </p>
                                <div className="bg-slate-100 dark:bg-slate-900/50 p-2.5 rounded-lg font-mono text-[10px] mt-2 mb-2">
                                    Franchise CP = Min [ 30 , Arrondi( (Jours Travaillés × 2.5) / 24 ) ]
                                </div>
                                <p className="text-xs text-slate-500 dark:text-slate-400 italic">
                                    Note : les jours travaillés sont calculés comme suit : 
                                    <br/>
                                    • Annexe 10 (Artistes) : Cachets × 1,3 
                                    <br/>
                                    • Annexe 8 (Techniciens) : Heures / 8
                                </p>
                            </div>

                            <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-700 bg-white dark:bg-slate-900/50">
                                <span className="font-bold text-slate-900 dark:text-white">3. Franchise Salaire (Franchise de point) :</span>
                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                                    Elle s'applique si vos salaires de référence bruts de l'année dépassent un certain seuil, indexé sur le SMIC. Plus vos revenus sont élevés, plus ce décalage est important :
                                </p>
                                <div className="bg-slate-100 dark:bg-slate-900/50 p-2.5 rounded-lg font-mono text-[10px] mt-2 mb-2">
                                    Seuil Franchise = 507 × SMIC horaire (soit 6 241,17 € pour un SMIC brut à 12,31 €)
                                    <br/>
                                    Excédent = Salaire Brut Annuel - Seuil Franchise
                                    <br/>
                                    Franchise Salaire = Max [ 0 , Arrondi( Excédent / 250 ) - 7 ]
                                </div>
                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                                    La franchise salaire est lissée et prélevée par mensualités (jusqu'à 8 mois maximum).
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* SECTION 4: LE DECALAGE MENSUEL (JNI) & L'OPTIMISATION */}
            <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 shadow-sm overflow-hidden">
                <button 
                    onClick={() => toggleSection('jni')}
                    className="w-full px-6 py-5 text-left font-bold text-lg flex justify-between items-center text-slate-800 dark:text-white hover:bg-slate-50/50 dark:hover:bg-slate-700/30 transition-colors"
                >
                    <span className="flex items-center gap-3">
                        <i className="fa-solid fa-arrows-split-up-and-left text-indigo-500"></i>
                        <span>4. Le Décalage Mensuel (JNI) & L'Art de l'Optimisation</span>
                    </span>
                    <i className={`fa-solid fa-chevron-down text-slate-400 transition-transform duration-300 ${openSections.jni ? 'rotate-180' : ''}`}></i>
                </button>
                
                {openSections.jni && (
                    <div className="px-6 pb-6 pt-2 border-t border-slate-100 dark:border-slate-700 space-y-6 text-sm text-slate-600 dark:text-slate-300 leading-relaxed animate-fadeIn">
                        <p>
                            Chaque mois civil, France Travail applique un décalage d'indemnisation. Chaque heure ou cachet déclaré réduit le nombre de jours d'allocation (ARE) payés au cours du mois. C'est le principe des **Jours Non Indemnisés (JNI)**.
                        </p>

                        <div className="space-y-4">
                            <h3 className="font-bold text-slate-800 dark:text-white border-b border-slate-100 dark:border-slate-700 pb-2">
                                🧮 Formules Officielles du Décalage (JNI)
                            </h3>
                            <ul className="space-y-3 text-xs pl-2">
                                <li>
                                    <strong>Annexe 10 (Artistes) :</strong>
                                    <div className="bg-slate-100 dark:bg-slate-900/50 p-2.5 rounded-lg font-mono text-[10px] mt-1.5">
                                        JNI = (Heures Travaillées × 1.3) / 10
                                    </div>
                                    <p className="mt-1 text-slate-500 dark:text-slate-400">
                                        Puisqu'un cachet équivaut forfaitairement à 12h de travail, chaque cachet déclaré réduit votre indemnisation de :
                                        <br/>
                                        <code>(12 × 1.3) / 10 = 1,56 jour</code>.
                                    </p>
                                </li>
                                <li>
                                    <strong>Annexe 8 (Techniciens) :</strong>
                                    <div className="bg-slate-100 dark:bg-slate-900/50 p-2.5 rounded-lg font-mono text-[10px] mt-1.5">
                                        JNI = (Heures Travaillées × 1.4) / 8
                                    </div>
                                    <p className="mt-1 text-slate-500 dark:text-slate-400">
                                        Si vous travaillez par exemple 8 heures, votre indemnisation mensuelle décale de :
                                        <br/>
                                        <code>(8 × 1.4) / 8 = 1,4 jour</code>.
                                    </p>
                                </li>
                            </ul>
                        </div>

                        <div className="space-y-4 pt-2">
                            <h3 className="font-bold text-slate-800 dark:text-white border-b border-slate-100 dark:border-slate-700 pb-2">
                                ⚡ La force du Regroupement vs La Dilution
                            </h3>
                            <p className="text-xs">
                                Le nombre maximum de JNI applicable par mois est **plafonné à la durée du mois civil** (30 ou 31 jours). 
                                L'excédent de JNI calculé au-delà de ce plafond est **définitivement perdu pour France Travail et n'est pas reporté**.
                            </p>

                            <div className="space-y-3 text-xs">
                                <div className="p-3.5 rounded-xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900/30">
                                    <strong className="text-indigo-900 dark:text-indigo-300 block mb-1">🟢 Le piège de la dilution :</strong>
                                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                                        En étalant de petits volumes d'heures chaque mois, vous subissez des jours non indemnisés (JNI) en permanence. Sur l'année, chaque heure ou cachet travaillé ampute vos allocations sans jamais atteindre le plafond mensuel d'effacement.
                                    </p>
                                </div>

                                <div className="p-3.5 rounded-xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30">
                                    <strong className="text-emerald-800 dark:text-emerald-300 block mb-1">⚡ La force du regroupement :</strong>
                                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                                        Si vous concentrez vos contrats sur quelques mois denses, la franchise JNI calculée dépasse les 30 ou 31 jours. Comme un mois civil est limité, <strong>l'excédent est définitivement effacé par France Travail</strong>. Vous saturez ce mois travaillé (0 € d'ARE), mais vous libérez entièrement les autres mois de l'année à 100% d'indemnisation.
                                    </p>
                                </div>

                                <div className="p-3.5 rounded-xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/30">
                                    <strong className="text-amber-800 dark:text-amber-300 block mb-1">💡 Conseil Pratique :</strong>
                                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                                        Dans la mesure du possible, <strong>regroupez vos contrats sur les mêmes mois civils</strong> (les déclarations AEM s'effectuant du 1er au 30/31) plutôt que de les répartir sur plusieurs mois consécutifs.
                                    </p>
                                </div>
                            </div>
                            
                            <div className="p-4 rounded-xl border border-emerald-100 dark:border-emerald-900/30 bg-emerald-50/20 dark:bg-emerald-950/10 text-xs">
                                <strong className="text-emerald-800 dark:text-emerald-300">💡 Exemple Pratique d'Optimisation :</strong>
                                <p className="mt-1 text-slate-600 dark:text-slate-400">
                                    Si un artiste déclare 30 cachets sur le même mois :
                                    <br/>
                                    Le décalage théorique est de <code>30 × 1.56 = 46.8 jours</code>. 
                                    France Travail retire le maximum possible (30 ou 31 jours). L'artiste ne perçoit aucune allocation ce mois-ci.
                                    Cependant, les **16.8 jours excédentaires sont effacés**.
                                    <br/>
                                    L'artiste a perçu un gros salaire, n'a pas touché de chômage ce mois-ci, mais profitera d'une indemnisation à 100% sans décalage le mois suivant.
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* SECTION 5: ÉTUDES DE CAS */}
            <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 shadow-sm overflow-hidden">
                <button 
                    onClick={() => toggleSection('cas')}
                    className="w-full px-6 py-5 text-left font-bold text-lg flex justify-between items-center text-slate-800 dark:text-white hover:bg-slate-50/50 dark:hover:bg-slate-700/30 transition-colors"
                >
                    <span className="flex items-center gap-3">
                        <i className="fa-solid fa-users text-indigo-500"></i>
                        <span>5. Études de Cas & Exemples Concrets</span>
                    </span>
                    <i className={`fa-solid fa-chevron-down text-slate-400 transition-transform duration-300 ${openSections.cas ? 'rotate-180' : ''}`}></i>
                </button>
                
                {openSections.cas && (
                    <div className="px-6 pb-6 pt-2 border-t border-slate-100 dark:border-slate-700 space-y-6 text-sm text-slate-600 dark:text-slate-300 leading-relaxed animate-fadeIn">
                        <p>
                            Découvrez l'impact direct des différentes structures de déclaration à travers deux profils fictifs d'intermittents disposant du même budget employeur.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                            <div className="p-4 rounded-2xl border border-slate-100 dark:border-slate-700 bg-emerald-50/20 dark:bg-emerald-950/10">
                                <h4 className="font-bold text-sm text-emerald-700 dark:text-emerald-400 mb-2">🎭 Julie (Comédienne - Annexe 10)</h4>
                                <p className="text-slate-600 dark:text-slate-400">
                                    Julie effectue des contrats de théâtre bien rémunérés. 
                                    Sur un an, elle réalise <strong>43 cachets à 350 € net</strong>.
                                </p>
                                <ul className="list-disc pl-4 mt-2 space-y-1 text-slate-500 dark:text-slate-400">
                                    <li>Heures cumulées : 43 × 12h = 516h (seuil des 507h dépassé).</li>
                                    <li>Salaire Brut total : environ 19 500 €.</li>
                                    <li>Son AJ sera élevée (environ 64 € / jour).</li>
                                    <li>Elle subit un décalage de seulement 67 jours sur l'année. Elle est payée en chômage 298 jours.</li>
                                </ul>
                                <p className="mt-2 font-semibold text-slate-800 dark:text-slate-200">
                                    👉 Bilan : Scénario optimal. Julie maximise ses allocations chômage.
                                </p>
                            </div>

                            <div className="p-4 rounded-2xl border border-slate-100 dark:border-slate-700 bg-rose-50/20 dark:bg-rose-950/10">
                                <h4 className="font-bold text-sm text-rose-700 dark:text-rose-400 mb-2">⚠️ Marc (Le piège de la dilution)</h4>
                                <p className="text-slate-600 dark:text-slate-400">
                                    Marc effectue le même travail mais sous forme de petits cachets.
                                    Il réalise <strong>100 cachets à 150 € net</strong>.
                                </p>
                                <ul className="list-disc pl-4 mt-2 space-y-1 text-slate-500 dark:text-slate-400">
                                    <li>Heures cumulées : 100 × 12h = 1200h.</li>
                                    <li>Même budget salaire, mais le nombre élevé de cachets déclenche un décalage mensuel massif : 156 jours perdus.</li>
                                    <li>Il est payé seulement 209 jours en chômage.</li>
                                    <li>Son AJ est au maximum, mais il perd 89 jours d'indemnisation par rapport à Julie !</li>
                                </ul>
                                <p className="mt-2 font-semibold text-slate-800 dark:text-slate-200">
                                    👉 Bilan : Marc perd environ 4 500 € par rapport à Julie sur son revenu global annuel.
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* SECTION 6: LEXIQUE DES ABRÉVIATIONS */}
            <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 shadow-sm overflow-hidden">
                <button 
                    onClick={() => toggleSection('lexique')}
                    className="w-full px-6 py-5 text-left font-bold text-lg flex justify-between items-center text-slate-800 dark:text-white hover:bg-slate-50/50 dark:hover:bg-slate-700/30 transition-colors"
                >
                    <span className="flex items-center gap-3">
                        <i className="fa-solid fa-book text-indigo-500"></i>
                        <span>6. Lexique des Abréviations & Glossaire</span>
                    </span>
                    <i className={`fa-solid fa-chevron-down text-slate-400 transition-transform duration-300 ${openSections.lexique ? 'rotate-180' : ''}`}></i>
                </button>
                
                {openSections.lexique && (
                    <div className="px-6 pb-6 pt-2 border-t border-slate-100 dark:border-slate-700 space-y-4 text-xs text-slate-600 dark:text-slate-300 leading-relaxed animate-fadeIn">
                        <p className="text-slate-500 dark:text-slate-400">
                            Définition des termes techniques et acronymes administratifs employés par France Travail Spectacle :
                        </p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-700/50 space-y-1">
                                <strong className="text-indigo-600 dark:text-indigo-400 text-xs">A8 / A10 (Annexes 8 et 10) :</strong>
                                <p className="text-slate-500 dark:text-slate-400">Règles d'indemnisation de l'assurance chômage. L'<strong>Annexe 8</strong> régit les techniciens et ouvriers. L'<strong>Annexe 10</strong> régit les artistes.</p>
                            </div>
                            <div className="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-700/50 space-y-1">
                                <strong className="text-indigo-600 dark:text-indigo-400 text-xs">ARE (Aide au Retour à l'Emploi) :</strong>
                                <p className="text-slate-500 dark:text-slate-400">Nom officiel de l'allocation de chômage versée mensuellement par France Travail.</p>
                            </div>
                            <div className="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-700/50 space-y-1">
                                <strong className="text-indigo-600 dark:text-indigo-400 text-xs">AJ (Allocation Journalière) :</strong>
                                <p className="text-slate-500 dark:text-slate-400">Montant brut d'allocation versé par jour indemnisé.</p>
                            </div>
                            <div className="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-700/50 space-y-1">
                                <strong className="text-indigo-600 dark:text-indigo-400 text-xs">JNI (Jours Non Indemnisés) :</strong>
                                <p className="text-slate-500 dark:text-slate-400">Nombre de jours de décalage mensuel appliqué quand vous retravaillez pendant un mois d'indemnisation.</p>
                            </div>
                            <div className="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-700/50 space-y-1">
                                <strong className="text-indigo-600 dark:text-indigo-400 text-xs">DFS (Déduction Forfaitaire Spécifique) :</strong>
                                <p className="text-slate-500 dark:text-slate-400">Abattement professionnel pour frais pros sur l'assiette de cotisations. Augmente le Net immédiat sans réduire le salaire de référence chômage.</p>
                            </div>
                            <div className="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-700/50 space-y-1">
                                <strong className="text-indigo-600 dark:text-indigo-400 text-xs">SR (Salaire de Référence) :</strong>
                                <p className="text-slate-500 dark:text-slate-400">Cumul des salaires bruts perçus pendant la période de référence, servant de base au calcul de l'AJ.</p>
                            </div>
                            <div className="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-700/50 space-y-1">
                                <strong className="text-indigo-600 dark:text-indigo-400 text-xs">Franchise CP (Congés Payés) :</strong>
                                <p className="text-slate-500 dark:text-slate-400">Carence de début d'indemnisation calculée en jours selon vos jours travaillés dans l'année.</p>
                            </div>
                            <div className="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-700/50 space-y-1">
                                <strong className="text-indigo-600 dark:text-indigo-400 text-xs">Franchise Salaire (ou Franchise de Point) :</strong>
                                <p className="text-slate-500 dark:text-slate-400">Carence appliquée en début d'indemnisation si vos salaires de référence brut dépassent le seuil équivalent à 507h de SMIC.</p>
                            </div>
                            <div className="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-700/50 space-y-1">
                                <strong className="text-indigo-600 dark:text-indigo-400 text-xs">SMIC :</strong>
                                <p className="text-slate-500 dark:text-slate-400">Salaire Minimum Interprofessionnel de Croissance. Le SMIC horaire brut est de 12,31 € (en vigueur mi-2026).</p>
                            </div>
                            <div className="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-700/50 space-y-1">
                                <strong className="text-indigo-600 dark:text-indigo-400 text-xs">AEM (Attestation d'Employeur Mensuelle) :</strong>
                                <p className="text-slate-500 dark:text-slate-400">Feuillet administratif que doit vous remettre votre employeur pour déclarer vos heures et salaires à France Travail.</p>
                            </div>
                            <div className="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-700/50 space-y-1">
                                <strong className="text-indigo-600 dark:text-indigo-400 text-xs">GUSO (Guichet Unique du Spectacle Occasionnel) :</strong>
                                <p className="text-slate-500 dark:text-slate-400">Guichet administratif permettant aux employeurs non professionnels du spectacle d'effectuer l'ensemble des déclarations.</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* SECTION 7: SOURCES OFFICIELLES */}
            <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 shadow-sm overflow-hidden">
                <button 
                    onClick={() => toggleSection('sources')}
                    className="w-full px-6 py-5 text-left font-bold text-lg flex justify-between items-center text-slate-800 dark:text-white hover:bg-slate-50/50 dark:hover:bg-slate-700/30 transition-colors"
                >
                    <span className="flex items-center gap-3">
                        <i className="fa-solid fa-scale-balanced text-indigo-500"></i>
                        <span>7. Sources Officielles & Textes de Référence</span>
                    </span>
                    <i className={`fa-solid fa-chevron-down text-slate-400 transition-transform duration-300 ${openSections.sources ? 'rotate-180' : ''}`}></i>
                </button>
                
                {openSections.sources && (
                    <div className="px-6 pb-6 pt-2 border-t border-slate-100 dark:border-slate-700 space-y-4 text-xs text-slate-600 dark:text-slate-300 leading-relaxed animate-fadeIn">
                        <p className="text-slate-500 dark:text-slate-400">
                            Les formules de calcul et les barèmes intégrés dans ce simulateur proviennent des sources réglementaires officielles suivantes :
                        </p>
                        
                        <ul className="list-disc pl-5 text-xs text-slate-500 dark:text-slate-400 space-y-3 leading-relaxed">
                            <li>
                                <strong>Convention d'assurance chômage du 15 novembre 2024 :</strong> Cadre global régissant l'assurance chômage des intermittents (Annexes 8 et 10) pour 2025, 2026, 2027 et 2028.
                                <br/>
                                <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1">
                                    <a href="https://www.unedic.org/la-reglementation/conventions-d-assurance-chomage" target="_blank" rel="noopener noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline font-semibold inline-flex items-center gap-1">
                                        <i className="fa-solid fa-external-link text-[10px]"></i> Conventions d'Assurance Chômage
                                    </a>
                                    <span className="text-slate-300 dark:text-slate-600">|</span>
                                    <a href="https://www.unedic.org/la-reglementation/conventions-d-assurance-chomage/annexe-8-au-reglement-general-annexe-a-la-convention-du-15-novembre-2024" target="_blank" rel="noopener noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline font-semibold inline-flex items-center gap-1">
                                        <i className="fa-solid fa-scale-balanced text-[10px]"></i> Texte Officiel Annexe 8
                                    </a>
                                    <span className="text-slate-300 dark:text-slate-600">|</span>
                                    <a href="https://www.unedic.org/la-reglementation/conventions-d-assurance-chomage/annexe-10-au-reglement-annexe-a-la-convention-du-15-novembre-2024" target="_blank" rel="noopener noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline font-semibold inline-flex items-center gap-1">
                                        <i className="fa-solid fa-scale-balanced text-[10px]"></i> Texte Officiel Annexe 10
                                    </a>
                                </div>
                            </li>
                            <li>
                                <strong>Décision Unédic du 26 juin 2025 :</strong> Revalorisation du facteur de calcul de base <code>V = 32,13 €</code> et revalorisation des salaires de référence au 1er juillet 2025/2026.
                                <br/>
                                <a href="https://www.unedic.org/publications/lindemnisation-des-intermittents-du-spectacle-par-lassurance-chomage" target="_blank" rel="noopener noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline font-semibold inline-flex items-center gap-1 mt-1">
                                    <i className="fa-solid fa-external-link text-[10px]"></i> Guide complet Unédic - Régime des Intermittents
                                </a>
                            </li>
                            <li>
                                <strong>Circulaire Unédic No. 2024-07 du 25 juin 2024 :</strong> Instructions de gestion détaillant l'abattement professionnel DFS et le calcul du salaire de référence brut non abattu.
                                <br/>
                                <a href="https://www.francetravail.fr/spectacle/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline font-semibold inline-flex items-center gap-1 mt-1">
                                    <i className="fa-solid fa-external-link text-[10px]"></i> Espace Intermittents et Spectacle - France Travail
                                </a>
                            </li>
                        </ul>
                    </div>
                )}
            </div>

            {/* CRÉDITS */}
            <div className="bg-slate-100/40 dark:bg-slate-900/20 rounded-2xl p-6 text-center border border-slate-200/30 dark:border-slate-800/30 space-y-2 max-w-4xl mx-auto mt-6">
                <h4 className="font-bold text-xs text-slate-700 dark:text-slate-300">À propos du Dashboard Intermittent</h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Version 1.3.0 • Développé par <span className="font-semibold text-indigo-600 dark:text-indigo-400">Niels DALERY</span> • Conçu pour accompagner les intermittents du spectacle
                </p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed max-w-xl mx-auto">
                    Ce calculateur est un outil de simulation indépendant de l'administration. Pour toute information contractuelle, décision ou litige, seules les notifications officielles émises par France Travail Spectacle font foi.
                </p>
            </div>
            
        </div>
    );
};

export default GuideSection;
