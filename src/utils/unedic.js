// --- UTILITAIRES D'AFFICHAGE ---
export const formatEuro = (val) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(val);
export const formatEuroDec = (val) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(val);
export const formatJours = (val) => new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 }).format(val);

// --- MOTEUR DE CALCUL UNEDIC ---
export const getContractValues = (contract, params) => {
    const dfsRate = parseFloat(contract.applyDfs) || 0;
    const ratioCoutBrutEff = params.ratioCoutBrut - dfsRate * (params.ratioCoutBrut - 1);
    const ratioBrutNetEff = params.ratioBrutNet + dfsRate * (1 - params.ratioBrutNet);

    let net = 0, brut = 0, cost = 0;
    const val = parseFloat(contract.salaryValue) || 0;

    if (contract.salaryType === 'net') {
        net = val;
        brut = net / ratioBrutNetEff;
        cost = brut * ratioCoutBrutEff;
    } else if (contract.salaryType === 'brut') {
        brut = val;
        net = brut * ratioBrutNetEff;
        cost = brut * ratioCoutBrutEff;
    } else if (contract.salaryType === 'cost') {
        cost = val;
        brut = cost / ratioCoutBrutEff;
        net = brut * ratioBrutNetEff;
    }

    const volume = parseFloat(contract.volume) || 0;
    const heures = contract.type === '10' ? volume * 12 : volume;
    const cachets = contract.type === '10' ? volume : 0;
    const joursTravailles = contract.type === '10' ? cachets * 1.3 : heures / 8;

    return { net, brut, cost, heures, cachets, joursTravailles };
};

export const calculerAJ = (annexe, totalBrut, heures, params) => {
    let partA = 0, partB = 0, partC = 0;
    const isAnnexe10 = Number(annexe) === 10;

    if (isAnnexe10) {
        const brutUnedicPart1 = Math.min(totalBrut, 13700);
        const brutUnedicPart2 = Math.max(0, totalBrut - 13700);
        partA = (params.vBaseUnedic * (0.36 * brutUnedicPart1 + 0.05 * brutUnedicPart2)) / 5000;

        const heuresPart1 = Math.min(heures, 690);
        const heuresPart2 = Math.max(0, heures - 690);
        partB = (params.vBaseUnedic * (0.26 * heuresPart1 + 0.08 * heuresPart2)) / 507;

        partC = params.vBaseUnedic * 0.70;
    } else { // Annexe 8
        const brutUnedicPart1 = Math.min(totalBrut, 14400);
        const brutUnedicPart2 = Math.max(0, totalBrut - 14400);
        partA = (params.vBaseUnedic * (0.42 * brutUnedicPart1 + 0.05 * brutUnedicPart2)) / 5000;

        const heuresPart1 = Math.min(heures, 720);
        const heuresPart2 = Math.max(0, heures - 720);
        partB = (params.vBaseUnedic * (0.26 * heuresPart1 + 0.08 * heuresPart2)) / 507;

        partC = params.vBaseUnedic * 0.40;
    }

    const ajBrute = partA + partB + partC;
    let aj = ajBrute;
    let estPlafonne = false;
    let estPlancher = false;

    const ajMin = isAnnexe10 ? params.ajMin10 : params.ajMin8;

    if (aj < ajMin) {
        aj = ajMin;
        estPlancher = true;
    } else if (aj > params.ajMax) {
        aj = params.ajMax;
        estPlafonne = true;
    }

    return { aj, ajBrute, partA, partB, partC, estPlafonne, estPlancher };
};

export const calculerScenarioStateless = (budgetEmployeur, volume, selectedAnnexe, params, abattementMoyen = 0) => {
    if (!budgetEmployeur || budgetEmployeur <= 0 || volume <= 0) {
        return { volume: 0, netUnitaire: 0, aj: 0, partA: 0, partB: 0, partC: 0, joursIndemnises: 0, jniTotal: 0, joursPerdus: 0, totalNet: 0, totalChomage: 0, revenuGlobal: 0, estPlafonne: false, estPlancher: false };
    }

    const ratioCoutBrutEff = params.ratioCoutBrut - abattementMoyen * (params.ratioCoutBrut - 1);
    const ratioBrutNetEff = params.ratioBrutNet + abattementMoyen * (1 - params.ratioBrutNet);

    const totalBrutPlein = budgetEmployeur / ratioCoutBrutEff;
    const totalNet = totalBrutPlein * ratioBrutNetEff;
    const totalBrutUnedic = totalBrutPlein;

    const netUnitaire = totalNet / volume;
    const brutUnitaire = totalBrutPlein / volume;

    const heuresTravaillees = Number(selectedAnnexe) === 10 ? volume * 12 : volume;
    const isAnnexe10 = Number(selectedAnnexe) === 10;
    
    const hasOpenedRights = heuresTravaillees >= 507;

    // Calcul des jours travaillés pour les franchises
    const joursTravailles = isAnnexe10 ? volume * 1.3 : heuresTravaillees / 8;

    // Franchise Congés Payés (CP)
    const franchiseCP = Math.min(30, Math.round((joursTravailles * 2.5) / 24));

    // Franchise Salaire
    const baseSeuil = 507 * params.SMIC_horaire;
    const excedent = Math.max(0, totalBrutUnedic - baseSeuil);
    const franchiseSalaire = Math.max(0, Math.round(excedent / 250) - params.delaiAttente);

    // JNI : (heures * 1.3) / 10 pour l'Annexe 10, (heures * 1.4) / 8 pour l'Annexe 8
    const jniTotal = isAnnexe10
        ? (heuresTravaillees * 1.3) / 10
        : (heuresTravaillees * 1.4) / 8;
        
    const joursPerdus = jniTotal + params.delaiAttente + franchiseCP + franchiseSalaire;
    const joursIndemnises = hasOpenedRights ? Math.max(0, 365 - joursPerdus) : 0;

    // Formule par tranches officielle Unédic centralisée
    const detailsAJ = calculerAJ(selectedAnnexe, totalBrutUnedic, heuresTravaillees, params);

    const totalChomage = hasOpenedRights ? joursIndemnises * detailsAJ.aj : 0;
    const revenuGlobal = totalNet + totalChomage;

    return {
        volume,
        brutUnitaire,
        netUnitaire,
        aj: detailsAJ.aj,
        partA: detailsAJ.partA,
        partB: detailsAJ.partB,
        partC: detailsAJ.partC,
        joursIndemnises,
        jniTotal,
        joursPerdus,
        totalNet,
        totalChomage,
        revenuGlobal,
        estPlafonne: detailsAJ.estPlafonne,
        estPlancher: detailsAJ.estPlancher,
        ajBrute: detailsAJ.ajBrute
    };
};
