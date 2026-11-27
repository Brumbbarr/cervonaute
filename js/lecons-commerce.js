// Leçons détaillées : Commerce. Remplacent les fiches courtes de lecons.js.
// i = idée ; c = parties du cours [{t: titre, p: [paragraphes], l: [liste]}] ; e = exemples ; p = pièges ; m = astuce pour retenir ; r = l'essentiel.
Object.assign(window.LECONS, {
'ucd-strategie': {
 i: 'Une stratégie répond à trois questions emboîtées : où aller (groupe), comment gagner (activité), comment s\'organiser (fonctions).',
 c: [
  { t: 'Les trois niveaux de stratégie', p: ['La stratégie se décide à plusieurs étages. Chaque niveau découle du précédent et le précise.'], l: ['Corporate (groupe) : dans quels métiers et marchés être présent ? On choisit le portefeuille d\'activités (se diversifier, se recentrer, racheter, céder).', 'Business (activité, ou DAS) : comment battre les concurrents sur ce marché précis ? Par les coûts, par la différenciation ou par la focalisation sur une niche.', 'Fonctionnel : comment chaque service (commercial, marketing, production, RH) contribue-t-il à la stratégie ? C\'est là que naît le plan d\'action commercial.'] },
  { t: 'Le DAS (domaine d\'activité stratégique)', p: ['Un DAS est un « morceau » de l\'entreprise qui a ses propres clients, ses propres concurrents et ses propres facteurs clés de succès. Une même entreprise peut en avoir plusieurs : un constructeur peut vendre des voitures neuves aux particuliers et des flottes aux entreprises, deux DAS différents.', 'On découpe en DAS pour décider, activité par activité, où investir et où se retirer (par exemple avec la matrice BCG).'] },
  { t: 'Les stratégies génériques de Porter', p: ['Pour gagner sur un DAS, Michael Porter distingue trois voies :'], l: ['Domination par les coûts : produire moins cher pour vendre moins cher (ex. hard discount, compagnies aériennes à bas prix).', 'Différenciation : offrir un plus perçu (qualité, design, service) qui justifie un prix plus élevé.', 'Focalisation : se concentrer sur une niche (un type de client, une région) avec des coûts bas ou une différenciation.'] },
  { t: 'Le Business Model Canvas', p: ['Outil d\'Alexander Osterwalder pour décrire sur une page comment l\'entreprise crée, délivre et capte de la valeur. Il compte 9 blocs :'], l: ['Côté client : segments de clientèle, proposition de valeur, canaux, relation client, flux de revenus.', 'Côté entreprise : ressources clés, activités clés, partenaires clés, structure de coûts.'] },
  { t: 'Croissance et organisation de la filière', p: ['Pour grandir, l\'entreprise peut se développer seule (croissance interne) ou en rachetant / s\'alliant (croissance externe). Elle peut aussi maîtriser davantage sa filière :'], l: ['Intégration verticale vers l\'amont : vers ses fournisseurs (un boulanger qui achète un moulin).', 'Intégration verticale vers l\'aval : vers ses clients (un fabricant qui ouvre ses magasins).', 'Externalisation : confier une activité non stratégique à un prestataire pour se recentrer sur son cœur de métier.'] }
 ],
 e: [['Un fabricant de cosmétiques qui rachète une marque de parfums', 'Choix corporate : nouveau DAS, croissance externe.'], ['Une marque de vélos qui vise uniquement les coursiers urbains', 'Stratégie business de focalisation.']],
 p: ['Ne pas confondre DAS et service de l\'organigramme : un DAS se définit par son marché, pas par l\'organisation interne.', 'La différenciation n\'est pas « être différent » : il faut que le client perçoive et paie cette différence.', 'Amont = vers les fournisseurs ; aval = vers les clients.'],
 m: 'Corporate = OÙ aller ; Business = COMMENT gagner ; Fonctionnel = QUI fait quoi. Porter : Coûts, Différence, Niche (« CDN »).',
 r: ['3 niveaux : corporate, business (DAS), fonctionnel', 'DAS = mêmes clients, concurrents, facteurs clés de succès', 'Porter : coûts, différenciation, focalisation', 'Canvas = 9 blocs', 'Amont = fournisseurs, aval = clients']
},
'ucd-analyse': {
 i: 'Avant de décider, on analyse l\'environnement (PESTEL), la concurrence du secteur (Porter) et on fait la synthèse (SWOT).',
 c: [
  { t: 'Le PESTEL : l\'environnement global', p: ['Le PESTEL passe en revue six familles de facteurs externes, sur lesquels l\'entreprise n\'a pas de prise mais qui l\'influencent :'], l: ['Politique : stabilité, orientations du gouvernement, aides publiques.', 'Économique : croissance, inflation, taux d\'intérêt, pouvoir d\'achat, chômage.', 'Socioculturel : démographie, modes de vie, valeurs, habitudes de consommation.', 'Technologique : innovations, numérique, brevets.', 'Écologique : climat, ressources, attentes environnementales.', 'Légal : lois et règlements (droit du travail, de la consommation, normes).'] },
  { t: 'Les 5 forces de Porter : l\'intensité concurrentielle', p: ['Le modèle mesure à quel point un secteur est disputé, et donc rentable. Plus les forces sont fortes, plus la rentabilité est sous pression.'], l: ['La rivalité entre les concurrents existants.', 'La menace des nouveaux entrants (faible si les barrières à l\'entrée sont hautes : brevets, investissements lourds, marques fortes).', 'La menace des produits de substitution (une autre solution au même besoin : le train face à l\'avion).', 'Le pouvoir de négociation des clients.', 'Le pouvoir de négociation des fournisseurs.'] },
  { t: 'Le SWOT : la synthèse', p: ['Le SWOT croise l\'interne et l\'externe. Interne : ce que l\'entreprise maîtrise (ses forces et faiblesses). Externe : ce qui vient de l\'environnement (opportunités et menaces), souvent tiré du PESTEL et de Porter.', 'Le SWOT croisé (TOWS) va plus loin : utiliser une force pour saisir une opportunité, corriger une faiblesse pour éviter une menace, etc.'] },
  { t: 'Collecter l\'information : veille et études', p: ['La veille (concurrentielle, technologique, réglementaire) consiste à surveiller en continu des sources ouvertes : sites, salons, presse, brevets publiés.', 'Les études de marché sont soit qualitatives (comprendre le pourquoi, par entretiens ou réunions de groupe), soit quantitatives (mesurer, par questionnaire sur un échantillon représentatif).'] }
 ],
 e: [['Hausse du prix de l\'énergie', 'PESTEL : Économique. Pour un vendeur d\'isolants : opportunité ; pour une entreprise énergivore : menace.'], ['Une équipe commerciale très expérimentée', 'SWOT : force (interne, positif).']],
 p: ['Une loi va dans L (légal), l\'orientation politique dans P.', 'Forces et faiblesses sont INTERNES ; opportunités et menaces sont EXTERNES.', 'Un substitut n\'est pas un concurrent direct : il répond au même besoin autrement.', 'Être leader n\'est pas une force de Porter : les 5 forces sont rivalité, entrants, substituts, clients, fournisseurs.'],
 m: 'PESTEL : « Pour Être Sûr, Testons Ensemble Les facteurs ». SWOT : les deux premières lettres (S, W) regardent DEDANS, les deux dernières (O, T) regardent DEHORS.',
 r: ['PESTEL = 6 facteurs externes', 'Porter = 5 forces du secteur', 'SWOT : interne (forces / faiblesses), externe (opportunités / menaces)', 'Qualitatif = comprendre ; quantitatif = mesurer']
},
'ucd-marketing': {
 i: 'Le marketing stratégique choisit à qui l\'on s\'adresse et quelle image on veut avoir, avant de décider le produit, le prix, la distribution et la communication.',
 c: [
  { t: 'Segmenter, cibler, positionner', p: ['La démarche suit toujours cet ordre.'], l: ['Segmenter : découper le marché en groupes homogènes de clients selon des critères géographiques, sociodémographiques (âge, revenu), psychographiques (valeurs, style de vie) ou comportementaux (fréquence d\'achat, usage, fidélité).', 'Cibler : choisir le ou les segments à viser (marketing indifférencié, différencié ou concentré).', 'Positionner : définir l\'image que l\'on veut occuper dans l\'esprit des clients, face aux concurrents.'] },
  { t: 'Le marketing mix (4 P)', p: ['Une fois la cible et le positionnement fixés, on décline quatre leviers cohérents entre eux :'], l: ['Produit : caractéristiques, gamme, marque, packaging, services associés.', 'Prix : écrémage (prix haut au lancement), pénétration (prix bas pour gagner vite des parts), alignement.', 'Place (distribution) : circuits courts ou longs, vente directe, en ligne, en magasin.', 'Promotion (communication) : publicité, promotion des ventes, relations presse, réseaux sociaux, force de vente.'] },
  { t: 'La matrice BCG', p: ['Elle classe les DAS selon la croissance du marché et la part de marché relative :'], l: ['Stars : forte croissance, forte part. À soutenir.', 'Vaches à lait : faible croissance, forte part. Rentables, elles financent les autres.', 'Dilemmes : forte croissance, faible part. Investir ou abandonner.', 'Poids morts : faible croissance, faible part. Souvent à abandonner.'] },
  { t: 'La matrice d\'Ansoff', p: ['Elle présente quatre stratégies de croissance en croisant produits et marchés, actuels ou nouveaux :'], l: ['Pénétration : produits actuels, marchés actuels (vendre plus aux mêmes clients).', 'Développement de produits : nouveaux produits, marchés actuels.', 'Développement de marchés : produits actuels, nouveaux marchés (nouveau pays, nouvelle cible).', 'Diversification : nouveaux produits, nouveaux marchés (la plus risquée).'] },
  { t: 'Le cycle de vie du produit', p: ['Un produit passe par le lancement, la croissance, la maturité puis le déclin. Le mix s\'adapte à chaque phase : forte communication au lancement, défense des parts en maturité, relance ou retrait en déclin.'] }
 ],
 e: [['Lancer un smartphone à 1 200 € avant de baisser son prix', 'Prix d\'écrémage.'], ['Vendre un produit existant au Canada', 'Ansoff : développement de marchés.']],
 p: ['Positionnement (image dans l\'esprit) ≠ ciblage (choix des segments).', 'Vache à lait = forte PART sur un marché LENT ; star = forte part sur un marché RAPIDE.', 'Pénétration (Ansoff) ≠ prix de pénétration (mix).'],
 m: 'BCG : la vache se nourrit dans un pré tranquille (marché lent) mais donne beaucoup de lait (forte part). Ansoff : plus on va vers le « nouveau / nouveau », plus c\'est risqué.',
 r: ['Segmenter → cibler → positionner', '4 P : produit, prix, place, promotion', 'BCG : stars, vaches à lait, dilemmes, poids morts', 'Ansoff : pénétration, développement produits, développement marchés, diversification']
},
'ucd-clients': {
 i: 'Bien connaître ses clients, c\'est les décrire (persona), les classer (ABC, RFM) et savoir pourquoi ils nous choisissent (proposition de valeur).',
 c: [
  { t: 'Le persona', p: ['Un persona est un portrait fictif mais réaliste d\'un client type : prénom, âge, métier, besoins, freins, habitudes d\'achat. On le construit à partir de données réelles (entretiens, statistiques). Il aide toute l\'équipe à se mettre à la place du client.'] },
  { t: 'La méthode ABC (loi de Pareto)', p: ['On classe les clients du plus gros au plus petit chiffre d\'affaires. En général, environ 20 % des clients réalisent 80 % du CA.'], l: ['A : peu de clients, une grande part du CA. Suivi prioritaire et personnalisé.', 'B : poids intermédiaire. À suivre et à développer.', 'C : nombreux, faible poids. Traitement à moindre coût (vente à distance, outils automatisés).'] },
  { t: 'La segmentation RFM', p: ['Elle note chaque client sur trois critères, pour repérer les meilleurs et ceux qui s\'éloignent :'], l: ['Récence : date du dernier achat.', 'Fréquence : nombre d\'achats sur la période.', 'Montant : somme dépensée.'] },
  { t: 'Proposition de valeur, CRM et parcours client', p: ['La proposition de valeur dit en une phrase quel problème on résout pour le client, mieux que les autres.', 'Le CRM (logiciel de gestion de la relation client) centralise l\'historique : contacts, devis, achats, réclamations.', 'Le parcours client décrit toutes les étapes et tous les points de contact, de la découverte à l\'après-vente.', 'La valeur vie client (CLV) estime ce qu\'un client rapportera sur toute la relation ; on la compare au coût pour l\'acquérir (CAC).'] }
 ],
 e: [['« Sophie, 34 ans, responsable achats d\'une PME, veut des délais courts et un interlocuteur unique »', 'Exemple de persona.'], ['Client acheté il y a 2 semaines, 10 fois par an, 5 000 € par an', 'Excellent profil RFM.']],
 p: ['Un persona n\'est pas un vrai client : c\'est une synthèse.', 'Classe C ne veut pas dire « client à supprimer ».', 'RFM : le F est la Fréquence, pas la fidélité.'],
 m: 'ABC = « les Amis, les Bons, les Clients du quotidien ». RFM = « Revenu Fréquemment, Montant élevé ? ».',
 r: ['Persona = client type fictif', 'ABC : 20 % des clients ≈ 80 % du CA', 'RFM : récence, fréquence, montant', 'CRM = historique centralisé ; CLV à comparer au CAC']
},
'ucd-objectifs': {
 i: 'Un objectif utile est SMART, puis se traduit en plan d\'action commercial : qui fait quoi, quand, avec quels moyens.',
 c: [
  { t: 'Un objectif SMART', l: ['Spécifique : précis, sur une cible ou un produit donné.', 'Mesurable : chiffré (CA, nombre de clients, part de marché).', 'Atteignable : ambitieux mais possible avec les moyens disponibles.', 'Réaliste : cohérent avec le marché et l\'équipe.', 'Temporellement défini : avec une échéance.'], p: ['« Signer 12 nouveaux clients PME en Bretagne d\'ici le 30 juin » est SMART ; « vendre plus » ne l\'est pas.'] },
  { t: 'Objectifs quantitatifs et qualitatifs', p: ['Quantitatifs : chiffrés (150 000 € de CA, 20 % de nouveaux clients). Qualitatifs : image, satisfaction, compétences de l\'équipe. Les deux se complètent ; les qualitatifs se mesurent avec des indicateurs adaptés (note de satisfaction, taux de recommandation).'] },
  { t: 'Le plan d\'action commercial (PAC)', p: ['Le PAC traduit la stratégie en actions concrètes. Pour chaque action, il précise :'], l: ['l\'objectif visé et la cible ;', 'le responsable ;', 'le calendrier ;', 'le budget et les moyens ;', 'les indicateurs de suivi (KPI).'] },
  { t: 'Planifier : rétroplanning et Gantt', p: ['Le rétroplanning part de l\'échéance et remonte le temps pour caler chaque étape. Le diagramme de Gantt représente les tâches comme des barres sur une ligne de temps, avec leurs durées et leurs dépendances.', 'On décline enfin l\'objectif global par commercial, par secteur et par mois pour le suivre au plus près.'] }
 ],
 e: [['Objectif : +10 % de CA sur le secteur Sud d\'ici juin', 'SMART : spécifique (Sud), mesurable (10 %), daté (juin).']],
 p: ['« Atteignable » ne veut pas dire « facile ».', 'Le PAC n\'est pas un bilan : il regarde vers l\'avenir.', 'Rétroplanning : on part de la FIN.'],
 m: 'SMART se lit comme une question : « Sur quoi ? Mesuré comment ? Atteignable ? Réaliste ? Terminé quand ? »',
 r: ['SMART : spécifique, mesurable, atteignable, réaliste, temporellement défini', 'PAC : actions, responsables, calendrier, budget, KPI', 'Rétroplanning = à rebours ; Gantt = tâches sur une ligne de temps']
},
'ucd-kpi': {
 i: 'Les indicateurs (KPI) permettent de piloter : on compare le réalisé au prévu, on analyse les écarts, on corrige.',
 c: [
  { t: 'Qu\'est-ce qu\'un KPI ?', p: ['Un KPI (indicateur clé de performance) est un chiffre suivi régulièrement pour savoir si l\'on atteint un objectif. Un bon tableau de bord en contient peu, bien choisis, mis à jour souvent.'] },
  { t: 'Les indicateurs commerciaux courants', l: ['Chiffre d\'affaires et part de marché.', 'Taux de transformation = ventes ÷ devis (ou contacts) × 100.', 'Panier moyen = CA ÷ nombre de commandes.', 'Coût d\'acquisition client (CAC) = dépenses commerciales et marketing ÷ nombre de nouveaux clients.', 'Taux d\'attrition (churn) = part des clients perdus sur la période.', 'Satisfaction : NPS, CSAT.'] },
  { t: 'Le ROI', p: ['Le retour sur investissement mesure la rentabilité d\'une action : ROI = (gain − coût) ÷ coût × 100. Un salon qui coûte 3 000 € et rapporte 9 000 € de marge a un ROI de (9 000 − 3 000) ÷ 3 000 = 200 %.'] },
  { t: 'Analyser les écarts', p: ['Écart = réalisé − prévu. On l\'exprime aussi en pourcentage du prévu. Un écart négatif sur le CA n\'appelle pas une sanction mais une analyse des causes (prix, concurrence, effectifs, saisonnalité), puis des actions correctives.'] }
 ],
 e: [['40 devis, 10 signés', 'Taux de transformation = 10 ÷ 40 = 25 %.'], ['Prévu 100 000 €, réalisé 90 000 €', 'Écart = −10 000 €, soit −10 %.']],
 p: ['Taux de transformation : ventes DIVISÉES par devis, pas l\'inverse.', 'ROI : on retire le coût du gain AVANT de diviser.', 'L\'écart en % se calcule sur le PRÉVU.'],
 m: 'ROI : « ce que ça rapporte EN PLUS, divisé par ce que ça coûte ». Transformation : « combien ont dit OUI sur combien on a demandé ».',
 r: ['KPI = indicateur clé suivi régulièrement', 'ROI = (gain − coût) ÷ coût', 'Taux de transformation = ventes ÷ devis', 'Écart = réalisé − prévu, puis analyser les causes']
},
'ucd-calculs': {
 i: 'Les calculs commerciaux se raisonnent en hors taxes : marge, taux de marge, taux de marque, TVA et seuil de rentabilité.',
 c: [
  { t: 'Marge, taux de marge, taux de marque', p: ['La marge commerciale = prix de vente HT − coût d\'achat HT. Elle se rapporte à deux bases différentes :'], l: ['Taux de marge = marge ÷ coût d\'achat HT × 100 (base : ce que l\'on paie).', 'Taux de marque = marge ÷ prix de vente HT × 100 (base : ce que l\'on vend).'], },
  { t: 'Exemple complet', p: ['Produit acheté 60 € HT, vendu 100 € HT. Marge = 40 €. Taux de marge = 40 ÷ 60 = 66,7 %. Taux de marque = 40 ÷ 100 = 40 %. Même marge, deux taux différents parce que la base change.'] },
  { t: 'HT et TTC', p: ['Avec une TVA à 20 % : TTC = HT × 1,2 et HT = TTC ÷ 1,2. Un article à 120 € TTC vaut 100 € HT, pas 96 € (retirer 20 % du TTC est une erreur classique). La TVA n\'est pas une marge : elle est reversée à l\'État.'] },
  { t: 'Réductions successives', p: ['Remise, rabais, ristourne s\'appliquent en cascade : 50 € avec −10 % puis −5 % donne 50 × 0,90 × 0,95 = 42,75 €, et non 50 × 0,85.'] },
  { t: 'Le seuil de rentabilité', p: ['C\'est le chiffre d\'affaires à partir duquel l\'entreprise couvre toutes ses charges (résultat nul). Seuil = charges fixes ÷ taux de marge sur coûts variables. Avec 30 000 € de charges fixes et un taux de marge sur coûts variables de 40 % : 30 000 ÷ 0,40 = 75 000 €. On peut aussi le traduire en date (point mort).'] }
 ],
 e: [['Achat 80 € HT, vente 100 € HT', 'Taux de marque = 20 %, taux de marge = 25 %.']],
 p: ['Ne jamais mélanger HT et TTC dans un calcul de marge.', 'Taux de MARGE → base coût d\'achat ; taux de MARQUE → base prix de vente.', 'Deux remises successives ne s\'additionnent pas.'],
 m: 'MarGe → base d\'achAt (les deux ont un « a ») ; marQUE → base de vente (on « marque » le prix sur l\'étiquette de vente).',
 r: ['Marge = PV HT − PA HT', 'Taux de marge = marge ÷ PA HT ; taux de marque = marge ÷ PV HT', 'TTC = HT × 1,2 ; HT = TTC ÷ 1,2', 'Seuil de rentabilité = charges fixes ÷ taux de marge sur coûts variables']
},
'ucd-audit': {
 i: 'L\'audit commercial est un diagnostic : on observe l\'existant, on analyse, puis on recommande des actions concrètes et on suit leur effet.',
 c: [
  { t: 'Pourquoi auditer ?', p: ['Pour comprendre ce qui marche et ce qui bloque dans l\'action commerciale (résultats, organisation, offre, clients) et décider des priorités. À ne pas confondre avec l\'audit comptable, qui vérifie la régularité des comptes.'] },
  { t: 'Les étapes', l: ['Cadrer la mission : objectifs, périmètre, calendrier, interlocuteurs.', 'Collecter : données internes (CRM, ventes, rapports de visite) et externes (études, concurrents, clients).', 'Analyser : forces, faiblesses, écarts avec les objectifs, causes.', 'Recommander : actions concrètes, hiérarchisées, chiffrées si possible.', 'Restituer à la direction, puis suivre la mise en œuvre et ses effets.'] },
  { t: 'Ce que l\'on examine', l: ['L\'offre : gamme, prix, positionnement.', 'Les clients : portefeuille (ABC), satisfaction, fidélité.', 'La force de vente : sectorisation, nombre de visites, taux de transformation, rémunération.', 'Les outils : CRM, tableaux de bord, processus.'] },
  { t: 'Audit interne ou externe ?', p: ['L\'audit interne connaît la culture et le terrain ; l\'audit externe (cabinet) apporte neutralité et méthode, souvent pour un coût plus élevé.'] }
 ],
 e: [['Constat : taux de transformation de 12 % contre 25 % prévu', 'Recommandation : former à la découverte des besoins et requalifier les leads.']],
 p: ['Un audit sans recommandations n\'est qu\'un constat.', 'Les recommandations doivent tenir compte du budget.', 'Le suivi fait partie de l\'audit.'],
 m: 'Les 5 temps de l\'audit : « Cadrer, Collecter, Comprendre, Conseiller, Contrôler » (5 C).',
 r: ['Audit = diagnostic + recommandations', 'Étapes : cadrer, collecter, analyser, recommander, suivre', 'Sources internes / externes', 'Interne = connaissance ; externe = neutralité']
},
'ucd-amelioration': {
 i: 'L\'amélioration continue avance par boucles : on planifie, on agit, on vérifie, on ajuste, et on recommence.',
 c: [
  { t: 'Le PDCA (roue de Deming)', l: ['Plan : définir le problème, l\'objectif et le plan d\'action.', 'Do : réaliser l\'action, souvent à petite échelle.', 'Check : mesurer les résultats et les comparer à l\'objectif.', 'Act : généraliser ce qui marche (standardiser) ou corriger, puis relancer un cycle.'] },
  { t: 'Le DMAIC (Lean Six Sigma)', p: ['Démarche plus structurée pour réduire les défauts : Définir, Mesurer, Analyser, Innover (Improve), Contrôler.'] },
  { t: 'Trouver les causes', l: ['Les 5 pourquoi : se demander « pourquoi » plusieurs fois de suite jusqu\'à la cause racine.', 'Le diagramme d\'Ishikawa (arêtes de poisson) : ranger les causes par familles, les 5M (Main-d\'œuvre, Matière, Matériel, Méthode, Milieu), parfois 7M avec Mesure et Management.', 'Le diagramme de Pareto : repérer les quelques causes qui expliquent la majorité des problèmes, pour traiter d\'abord celles-là.'] },
  { t: 'L\'état d\'esprit Kaizen', p: ['Kaizen, « changement pour le mieux » en japonais : des petites améliorations quotidiennes, proposées par tout le monde, plutôt qu\'une grande rupture.'] }
 ],
 e: [['Trop de devis envoyés en retard', '5 pourquoi : pas de modèle → chaque devis est refait → temps perdu → on crée un modèle de devis (Act : on le généralise).']],
 p: ['Check = vérifier, pas agir.', 'Ishikawa cherche des CAUSES ; Gantt planifie des TÂCHES.', 'Kaizen = petits pas, pas révolution.'],
 m: 'PDCA = « Prévoir, Démarrer, Contrôler, Ajuster ». Ishikawa = un poisson : la tête est le problème, les arêtes sont les causes.',
 r: ['PDCA : Plan, Do, Check, Act (Deming)', 'DMAIC : Définir, Mesurer, Analyser, Innover, Contrôler', 'Causes : 5 pourquoi, Ishikawa (5M), Pareto', 'Kaizen = amélioration par petits pas']
},
'ucd-droit': {
 i: 'Le droit encadre l\'action commerciale : données personnelles, concurrence loyale, contrats et protection du consommateur.',
 c: [
  { t: 'Le RGPD et la prospection', p: ['Le Règlement général sur la protection des données (2018) protège les données personnelles. Toute personne a des droits : accès, rectification, effacement, opposition. En France, la CNIL contrôle son application.'], l: ['Prospection d\'un particulier par mail : consentement préalable (opt-in), sauf s\'il est déjà client pour des produits similaires.', 'Prospection d\'un professionnel : possible si le message concerne sa fonction, avec une possibilité de se désinscrire.'] },
  { t: 'Le droit de la concurrence', l: ['Ententes (concertation sur les prix, partage de marchés) : interdites.', 'Abus de position dominante : être leader est légal ; abuser de sa puissance pour évincer ou exploiter ne l\'est pas.', 'Revente à perte : interdite, sauf exceptions encadrées (soldes, liquidation…).', 'Concurrence déloyale : dénigrement, imitation, débauchage fautif.'] },
  { t: 'Contrats et relations BtoB', p: ['Les conditions générales de vente (CGV) fixent le cadre : prix, paiement, livraison, garanties, pénalités. Elles sont le socle de la négociation. Le délai de paiement entre entreprises est en principe plafonné à 60 jours à compter de la facture (ou 45 jours fin de mois si c\'est prévu).'] },
  { t: 'La protection du consommateur', p: ['Pour un achat à distance, le particulier dispose de 14 jours pour se rétracter. Les pratiques commerciales trompeuses ou agressives sont interdites ; la DGCCRF les contrôle.'] }
 ],
 e: [['Deux concurrents s\'accordent pour augmenter leurs prix ensemble', 'Entente illicite, sanctionnée par l\'Autorité de la concurrence.']],
 p: ['S\'aligner seul sur un prix est légal ; se concerter ne l\'est pas.', 'BtoC = consentement ; BtoB = information + droit d\'opposition.', 'CNIL (données) ≠ DGCCRF (consommation, pratiques commerciales).'],
 m: 'RGPD = tes données t\'appartiennent : tu peux les VOIR, les CORRIGER, les EFFACER.',
 r: ['RGPD : droits d\'accès, rectification, effacement ; CNIL', 'Ententes et abus de position dominante interdits', 'Délai de paiement BtoB : 60 jours', 'Rétractation à distance : 14 jours']
},
'ucd-management': {
 i: 'Manager une équipe commerciale, c\'est adapter son style à chacun, motiver, faire progresser et gérer les tensions.',
 c: [
  { t: 'Le management situationnel (Hersey et Blanchard)', p: ['Il n\'y a pas de bon style dans l\'absolu : le manager s\'adapte au niveau d\'autonomie (compétence et motivation) de chaque collaborateur.'], l: ['Directif : consignes précises, suivi rapproché (débutant).', 'Persuasif : expliquer, convaincre, encourager (en progression).', 'Participatif : associer aux décisions (compétent mais hésitant).', 'Délégatif : confier et faire confiance (autonome).'] },
  { t: 'Comprendre la motivation', l: ['Maslow : besoins physiologiques, sécurité, appartenance, estime, accomplissement.', 'Herzberg : facteurs d\'hygiène (salaire, conditions de travail) qui évitent le mécontentement, et facteurs moteurs (reconnaissance, responsabilité, intérêt du travail) qui motivent vraiment.'] },
  { t: 'Communiquer : feedback et DESC', p: ['Un feedback efficace est factuel, précis, rapide, donné en privé et tourné vers le progrès. Pour une critique délicate, la méthode DESC structure le message :'], l: ['Décrire les faits.', 'Exprimer son ressenti ou l\'impact.', 'Spécifier ce que l\'on attend (une solution).', 'Conséquences positives si le changement a lieu.'] },
  { t: 'Gérer un conflit', p: ['On écoute chacun séparément, on s\'en tient aux faits, on cherche une solution acceptable pour les deux, puis on vérifie qu\'elle tient dans le temps.'] }
 ],
 e: [['« Lundi, le rapport est arrivé à 18 h (D). Cela a retardé le comité (E). Peux-tu l\'envoyer avant midi (S) ? Nous gagnerons une journée (C). »', 'Exemple de DESC.']],
 p: ['Délégatif ≠ laisser-faire : on délègue à quelqu\'un d\'autonome, avec un cadre.', 'Selon Herzberg, le salaire seul ne motive pas durablement.', 'Un feedback ne se donne pas devant toute l\'équipe.'],
 m: 'Styles du plus cadré au plus libre : « Dis, Persuade, Partage, Délègue ».',
 r: ['Situationnel : directif, persuasif, participatif, délégatif', 'Maslow : 5 niveaux de besoins', 'Herzberg : hygiène vs motivation', 'DESC : décrire, exprimer, spécifier, conséquences']
},
'ucd-equipe': {
 i: 'Une équipe commerciale performante repose sur une bonne organisation (secteurs), une rémunération équilibrée et une animation régulière.',
 c: [
  { t: 'Organiser : la sectorisation', p: ['On répartit les clients ou les territoires entre les commerciaux, par zone géographique, par type de clients (grands comptes, PME) ou par gamme de produits. Objectif : équilibrer la charge et éviter les doublons.'] },
  { t: 'Rémunérer', l: ['Le fixe : partie garantie, qui sécurise.', 'La commission : pourcentage du CA ou de la marge réalisés.', 'La prime : montant versé quand un objectif précis est atteint.', 'Les avantages : véhicule, frais de déplacement, intéressement.'], p: ['Un variable trop élevé pousse à la course au chiffre, parfois au détriment de la relation client ; trop faible, il motive peu.'] },
  { t: 'Recruter et intégrer', p: ['On recrute sur un profil de poste précis (compétences, savoir-être), puis on intègre le nouveau commercial : accueil, formation aux produits et outils, accompagnement sur le terrain. C\'est l\'onboarding.'] },
  { t: 'Animer et vendre', p: ['L\'animation entretient la motivation : réunions, challenges (concours récompensant les meilleurs résultats), formations, reconnaissance. En entretien de vente, la méthode SONCAS aide à repérer les motivations du client : Sécurité, Orgueil, Nouveauté, Confort, Argent, Sympathie.'] }
 ],
 e: [['Fixe 2 000 € + 3 % du CA mensuel', 'Rémunération mixte : fixe + commission.']],
 p: ['Commission (pourcentage) ≠ prime (montant lié à un objectif).', 'Sectoriser ≠ choisir le secteur d\'activité de l\'entreprise.'],
 m: 'SONCAS : « Sécurité, Orgueil, Nouveauté, Confort, Argent, Sympathie », ce que le client cherche vraiment.',
 r: ['Sectorisation : géographique, par clients, par produits', 'Rémunération : fixe + variable (commission, prime)', 'Onboarding = intégration', 'Animation : réunions, challenges, formation', 'SONCAS = 6 motivations d\'achat']
},
'ucd-relation': {
 i: 'Satisfaire, fidéliser et bien traiter les réclamations coûte moins cher que de conquérir sans cesse de nouveaux clients.',
 c: [
  { t: 'Mesurer la satisfaction', l: ['CSAT : satisfaction sur une interaction ou un achat précis (souvent une note sur 5).', 'NPS : probabilité de recommander, sur 0 à 10. NPS = % de promoteurs (9-10) − % de détracteurs (0-6) ; les passifs (7-8) ne comptent pas.', 'Avis clients, taux de réclamation, taux d\'attrition.'] },
  { t: 'Fidéliser', p: ['Conquérir un nouveau client coûte souvent environ cinq fois plus cher que d\'en garder un. On fidélise par la qualité de service, un suivi personnalisé (CRM), des programmes de fidélité (points, avantages) et une relation cohérente sur tous les canaux (omnicanal).'] },
  { t: 'Traiter une réclamation', l: ['Écouter sans interrompre.', 'Reformuler pour montrer qu\'on a compris.', 'Proposer une solution concrète.', 'Assurer le suivi et vérifier la satisfaction.'], p: ['Un client dont le problème est bien résolu devient souvent plus fidèle qu\'avant : c\'est le paradoxe de la récupération de service.'] }
 ],
 e: [['50 % de 9-10, 30 % de 7-8, 20 % de 0-6', 'NPS = 50 − 20 = +30.']],
 p: ['Le NPS n\'est pas une moyenne des notes.', 'Une grosse remise immédiate ne remplace pas une solution.', 'Ne jamais culpabiliser le client.'],
 m: 'Réclamation = « ERSS » : Écouter, Reformuler, Solution, Suivi.',
 r: ['CSAT = satisfaction ponctuelle ; NPS = promoteurs − détracteurs', 'Fidéliser coûte moins cher que conquérir', 'Réclamation : écouter, reformuler, résoudre, suivre', 'Omnicanal = expérience cohérente sur tous les canaux']
}
});
