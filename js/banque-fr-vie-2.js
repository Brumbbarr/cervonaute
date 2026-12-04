// Français, vie courante (2/2) : accord sujet-verbe, participe passé, futur/conditionnel.
window.__vieDebut=window.BANQUE.length;
window.BANQUE.push(
// ===== Accord sujet-verbe
{n:'fr-accord-verbe',d:1,t:'mc',q:'Mes voisins ___ un chien très bruyant.',o:['ont','a','as','avons'],a:0,xo:['sujet pluriel → ont.','singulier.','tu as.','nous.'],x:'Ils → ont.',tr:null},
{n:'fr-accord-verbe',d:1,t:'mc',q:'Toi et moi, nous ___ au ciné ce soir.',o:['allons','allez','vont','va'],a:0,xo:['toi + moi = nous → allons.','vous.','ils.','il.'],x:'Toi et moi = nous.',tr:null},
{n:'fr-accord-verbe',d:2,t:'mc',q:'La plupart des joueurs ___ fatigués après le match.',o:['étaient','était','étais','étiez'],a:0,xo:['la plupart des + pluriel → verbe au pluriel.','singulier : erreur fréquente.','je ou tu.','vous.'],x:'La plupart → pluriel.',tr:null},
{n:'fr-accord-verbe',d:2,t:'mc',q:'C\'est moi qui ___ les courses aujourd\'hui.',o:['fais','fait','font','faisons'],a:0,xo:['« qui » reprend moi → je fais.','il fait : piège classique.','ils.','nous.'],x:'Moi qui → fais.',tr:null},
{n:'fr-accord-verbe',d:2,t:'mc',q:'Les enfants de ma sœur ___ très sages.',o:['sont','est','es','êtes'],a:0,xo:['le sujet est « les enfants » → sont.','accord avec « ma sœur » : piège.','tu.','vous.'],x:'Sujet = les enfants.',tr:null},
{n:'fr-accord-verbe',d:3,t:'mc',q:'Ce sont mes amis qui m\'___ aidé à déménager.',o:['ont','a','as','avons'],a:0,xo:['qui = mes amis → ont.','singulier.','tu.','nous.'],x:'Qui reprend amis.',tr:null},
{n:'fr-accord-verbe',d:3,t:'fill',q:'Conjugue au présent : « Mon frère et ma cousine ___ (venir) dîner. »',a:['viennent'],xc:'Deux sujets = ils → viennent.',x:'Viennent.',tr:null},
{n:'fr-accord-verbe',d:3,t:'mc',q:'Chacun ___ son ticket de bus.',o:['paie','paient','payons','payez'],a:0,xo:['chacun est singulier.','pluriel : chacun = un seul.','nous.','vous.'],x:'Chacun → singulier.',tr:null},
// ===== Participe passé
{n:'fr-pp-accord',d:1,t:'mc',q:'Ma grand-mère est ___ en Bretagne.',o:['née','né','nés','nées'],a:0,xo:['être → accord avec ma grand-mère (fém. sing.).','masculin.','masculin pluriel.','pluriel.'],x:'Être → accord sujet.',tr:null},
{n:'fr-pp-accord',d:1,t:'mc',q:'Nous avons ___ une super pizza.',o:['mangé','mangés','mangée','manger'],a:0,xo:['avoir, COD après → pas d\'accord.','pas d\'accord avec nous.','pizza est après le verbe.','infinitif.'],x:'Avoir → pas d\'accord (COD après).',tr:null},
{n:'fr-pp-accord',d:2,t:'mc',q:'Les photos que j\'ai ___ sont floues.',o:['prises','pris','prise','prendre'],a:0,xo:['COD « que » = les photos, placé avant → accord fém. plur.','pas accordé.','singulier.','infinitif.'],x:'COD avant → accord.',tr:null},
{n:'fr-pp-accord',d:2,t:'mc',q:'Elles se sont ___ à la plage tout l\'après-midi.',o:['baignées','baigné','baignés','baigner'],a:0,xo:['pronominal, accord avec elles.','pas accordé.','masculin.','infinitif.'],x:'Pronominal → accord.',tr:null},
{n:'fr-pp-accord',d:2,t:'fill',q:'Accorde : « Les places de concert ? Je les ai ___ (acheter) hier. »',a:['achetées'],xc:'Les (= les places) est placé avant avoir → accord fém. plur.',x:'Achetées.',tr:null},
{n:'fr-pp-accord',d:3,t:'mc',q:'Ils sont ___ au restaurant pour fêter son anniversaire.',o:['allés','allé','allées','aller'],a:0,xo:['être → accord masc. plur.','pas accordé.','féminin.','infinitif.'],x:'Allés.',tr:null},
{n:'fr-pp-accord',d:3,t:'mc',q:'La série que nous avons ___ hier était géniale.',o:['regardée','regardé','regardées','regarder'],a:0,xo:['COD « que » = la série, avant → accord fém. sing.','pas accordé.','pluriel.','infinitif.'],x:'Regardée.',tr:null},
{n:'fr-pp-accord',d:3,t:'mc',q:'Elles ont ___ toute la nuit.',o:['dansé','dansées','dansés','danser'],a:0,xo:['avoir sans COD → pas d\'accord.','pas d\'accord avec le sujet.','idem.','infinitif.'],x:'Pas de COD → invariable.',tr:null},
// ===== Futur / conditionnel
{n:'fr-futur-cond',d:1,t:'mc',q:'Demain, je ___ à la piscine.',o:['irai','irais','iré','irait'],a:0,xo:['futur, certain → irai.','conditionnel : hypothèse.','n\'existe pas.','il.'],x:'Futur → -ai.',tr:null},
{n:'fr-futur-cond',d:1,t:'mc',q:'Si j\'étais riche, j\'___ une grande maison.',o:['achèterais','achèterai','achetais','achète'],a:0,xo:['si + imparfait → conditionnel.','futur : pas avec si + imparfait.','imparfait.','présent.'],x:'Si + imparfait → conditionnel.',tr:null},
{n:'fr-futur-cond',d:2,t:'mc',q:'Je ___ bien un café, s\'il te plaît.',o:['prendrais','prendrai','prenais','prendrait'],a:0,xo:['politesse → conditionnel.','futur : moins poli, pas le sens.','imparfait.','il.'],x:'Politesse → conditionnel.',tr:null},
{n:'fr-futur-cond',d:2,t:'mc',q:'S\'il fait beau samedi, on ___ un pique-nique.',o:['fera','ferait','faisait','fasse'],a:0,xo:['si + présent → futur.','conditionnel : avec si + imparfait.','imparfait.','subjonctif.'],x:'Si + présent → futur.',tr:null},
{n:'fr-futur-cond',d:2,t:'fill',q:'Conjugue au futur : « Quand tu ___ (avoir) ton permis, on partira en road trip. »',a:['auras'],xc:'Tu → auras (futur, terminaison -as).',x:'Auras.',tr:null},
{n:'fr-futur-cond',d:3,t:'mc',q:'Tu ___ dû m\'appeler, je serais venu te chercher.',o:['aurais','auras','avais','aurai'],a:0,xo:['regret → conditionnel passé.','futur.','imparfait : pas le sens.','futur, je.'],x:'Aurais dû.',tr:null},
{n:'fr-futur-cond',d:3,t:'mc',q:'L\'année prochaine, nous ___ en Italie.',o:['voyagerons','voyagerions','voyagions','voyageons'],a:0,xo:['projet certain → futur.','conditionnel.','imparfait.','présent.'],x:'Futur.',tr:null},
{n:'fr-futur-cond',d:3,t:'fill',q:'Conjugue au conditionnel : « Ce ___ (être) génial d\'aller au concert ! »',a:['serait'],xc:'Souhait → conditionnel : ce serait.',x:'Serait.',tr:null}
);

window.BANQUE.slice(window.__vieDebut).forEach(function(q){q.u="vie"});
