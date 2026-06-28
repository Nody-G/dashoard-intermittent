# Instructions de mise à jour réglementaire - Indemnités Intermittents

Ce fichier sert de mémoire permanente et de guide de référence pour tout agent d'Advanced Agentic Coding (Antigravity) travaillant sur ce projet. Il décrit la méthode et les sources permettant de mettre à jour le calculateur en fonction de l'évolution de la législation française sur le régime des intermittents du spectacle (Annexes 8 et 10).

## 1. Calendrier des Revalorisations Légales

En France, les paramètres de l'assurance chômage et des cotisations sociales sont revalorisés périodiquement :
- **Revalorisations Unédic (Allocation Journalière, Planchers, Plafonds) :** Généralement annoncées fin juin pour une entrée en vigueur au **1er juillet** de chaque année.
- **Revalorisations du SMIC (Franchise salaire, base de calcul) :** Généralement le **1er janvier** de chaque année, avec parfois des revalorisations intermédiaires en cours d'année en fonction de l'inflation.

## 2. Sources Officielles de Référence

Pour valider les nouveaux paramètres, vous devez consulter en priorité :
1. **France Travail Spectacle :** [https://www.francetravail.fr/spectacle/](https://www.francetravail.fr/spectacle/) (pour les notices de calcul pratiques, guides des annexes).
2. **Unédic (Décisions du Conseil d'administration) :** [https://www.unedic.org/](https://www.unedic.org/) (pour les montants des revalorisations, circulaires réglementaires d'application).
3. **Légifrance :** [https://www.legifrance.gouv.fr/](https://www.legifrance.gouv.fr/) (pour les décrets officiels portant revalorisation du SMIC).

## 3. Requêtes de Recherche Web Recommandées

Lorsque l'utilisateur demande une mise à jour ("Mets à jour selon la loi de [Année]" ou "Vérifie les nouveaux taux de [Année]"), lancez les recherches suivantes :
- `revalorisation allocation chomage intermittent 1er juillet [Annee] site:unedic.org`
- `décision conseil administration unédic revalorisation [Annee]`
- `montant AJ minimale intermittent annexe 10 annexe 8 [Annee]`
- `valeur SMIC horaire brut au [Date/Mois/Annee] france`
- `circulaire unédic JNI jours non indemnises décalage mensuel [Annee]`

## 4. Paramètres Clés à Vérifier & Fichiers Cibles

Lors de chaque mise à jour réglementaire, vous devez valider et mettre à jour méthodiquement les variables suivantes dans le code :

### Dans `src/App.jsx` (État `params`) :
- `vBaseUnedic` (facteur base de calcul V, ex. `32.13` au 1er juillet 2025/2026).
- `ajMin10` (Allocation Journalière minimale garantie Annexe 10, ex. `44.00 €`).
- `ajMin8` (Allocation Journalière minimale garantie Annexe 8, ex. `38.00 €`).
- `ajMax` (Plafond d'allocation journalière brut maximum, ex. `174.80 €`).
- `SMIC_horaire` (SMIC horaire brut utilisé pour calculer le seuil d'excédent de la franchise salaire, ex. `12.31` en juin 2026).

### Dans `src/utils/unedic.js` (Formules d'AJ) :
- Les **coefficients de tranches** de Partie A et Partie B, et les **seuils de tranches** :
  - **Annexe 10 (Artistes) :**
    - Partie A : `0.36 * SR` jusqu'à **13 700 €**, puis `0.05 * SR` au-delà.
    - Partie B : `0.26 * heures` jusqu'à **690 h**, puis `0.08 * heures` au-delà. (Diviseur = 507).
    - Partie C : `V * 0.70`.
  - **Annexe 8 (Techniciens) :**
    - Partie A : `0.42 * SR` jusqu'à **14 400 €**, puis `0.05 * SR` au-delà.
    - Partie B : `0.26 * heures` jusqu'à **720 h**, puis `0.08 * heures` au-delà. (Diviseur = 507).
    - Partie C : `V * 0.40`.

### Formules de Décalage Mensuel (JNI) :
- **Annexe 10 :** `JNI = (heures * 1.3) / 10`
- **Annexe 8 :** `JNI = (heures * 1.4) / 8`
*(Vérifier dans `src/utils/unedic.js`, `src/App.jsx` et `src/components/CashflowChart.jsx` que la division se fait bien par 8 pour l'Annexe 8)*.

## 5. Règle d'or de la double vérification

Ne modifiez jamais un paramètre sur la base d'un article de blog secondaire. Attendez d'avoir trouvé une circulaire ou une publication officielle émanant de **l'Unédic** ou de **France Travail**. En cas de doute ou d'absence de décret définitif publié, signalez-le clairement à l'utilisateur tout en lui proposant de simuler avec une valeur estimée temporaire.
