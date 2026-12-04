// Français, vie courante (1/2) : homophones (a/à, et/est, son/sont, ces/ses, é/er) dans des situations du quotidien.
window.__vieDebut=window.BANQUE.length;
window.BANQUE.push(
// ===== a / à
{n:'fr-a-a',d:1,t:'mc',q:'Mon frère ___ gagné son match de tennis.',o:['a','à','as','ah'],a:0,xo:['on peut dire « avait gagné » → verbe avoir.','à est une préposition : « avait » marche ici.','as = tu as.','interjection.'],x:'Avait → a.',tr:null},
{n:'fr-a-a',d:1,t:'mc',q:'On part ___ la plage demain matin.',o:['à','a','as','ha'],a:0,xo:['on ne peut pas dire « avait la plage » → préposition à.','« on part avait la plage » ne veut rien dire.','as = tu as.','sans rapport.'],x:'Pas « avait » → à.',tr:null},
{n:'fr-a-a',d:1,t:'mc',q:'Elle ___ un chat qui dort toute la journée.',o:['a','à','as','ah'],a:0,xo:['elle avait un chat → a.','pas une préposition.','elle → a.','sans rapport.'],x:'Avait → a.',tr:null},
{n:'fr-a-a',d:2,t:'mc',q:'J\'ai acheté une glace ___ la vanille.',o:['à','a','as','la'],a:0,xo:['parfum → préposition à.','« avait la vanille » ne veut rien dire.','tu as.','sans rapport.'],x:'Glace à la vanille.',tr:null},
{n:'fr-a-a',d:2,t:'mc',q:'Le film commence ___ 21 heures.',o:['à','a','as','ha'],a:0,xo:['heure → préposition.','« avait 21 heures » : non.','tu as.','sans rapport.'],x:'À + heure.',tr:null},
{n:'fr-a-a',d:2,t:'fill',q:'Complète avec a ou à : « Il ___ oublié ses clés ___ la maison. »',a:['a à','a, à','a / à','a-à'],xc:'Il avait oublié → a ; « avait la maison » impossible → à.',x:'a … à.',tr:null},
{n:'fr-a-a',d:3,t:'mc',q:'C\'est une machine ___ café vraiment pratique.',o:['à','a','as','ah'],a:0,xo:['usage (machine pour le café) → à.','« avait café » ne veut rien dire.','tu as.','sans rapport.'],x:'Machine à café.',tr:null},
{n:'fr-a-a',d:3,t:'mc',q:'Qui ___ mangé le dernier morceau de gâteau ?',o:['a','à','as','ah'],a:0,xo:['qui avait mangé → a.','pas une préposition.','qui → a (3e personne).','sans rapport.'],x:'Qui a.',tr:null},
// ===== et / est
{n:'fr-et-est',d:1,t:'mc',q:'Le concert ___ annulé à cause de la pluie.',o:['est','et','ait','es'],a:0,xo:['le concert était annulé → est.','et = et puis.','subjonctif, pas le sens.','tu es.'],x:'Était → est.',tr:null},
{n:'fr-et-est',d:1,t:'mc',q:'J\'ai pris un burger ___ des frites.',o:['et','est','ai','es'],a:0,xo:['et puis → et.','« était des frites » ne veut rien dire.','j\'ai.','tu es.'],x:'Et puis → et.',tr:null},
{n:'fr-et-est',d:2,t:'mc',q:'Mon téléphone ___ cassé ___ je n\'ai plus de réveil.',o:['est / et','et / est','est / est','et / et'],a:0,xo:['était cassé → est ; et puis → et.','inversé.','le 2e relie deux phrases → et.','le 1er : « était cassé » → est.'],x:'est … et.',tr:null},
{n:'fr-et-est',d:2,t:'fill',q:'Complète avec et ou est : « Ma sœur ___ partie à Lyon ___ elle revient dimanche. »',a:['est et','est, et','est / et'],xc:'Était partie → est ; et puis → et.',x:'est … et.',tr:null},
{n:'fr-et-est',d:3,t:'mc',q:'Le resto ___ bon, mais un peu cher.',o:['est','et','ait','es'],a:0,xo:['était bon → est.','et puis bon ? non.','pas le sens.','tu es.'],x:'Est.',tr:null},
// ===== son / sont
{n:'fr-son-sont',d:1,t:'mc',q:'Mes amis ___ en vacances en Espagne.',o:['sont','son','sons','s\'ont'],a:0,xo:['étaient en vacances → sont.','son = le sien.','des sons = des bruits.','n\'existe pas.'],x:'Étaient → sont.',tr:null},
{n:'fr-son-sont',d:1,t:'mc',q:'Il a perdu ___ portefeuille dans le métro.',o:['son','sont','sons','s\'on'],a:0,xo:['le sien → son.','« étaient portefeuille » : non.','pluriel de son (bruit).','n\'existe pas.'],x:'Le sien → son.',tr:null},
{n:'fr-son-sont',d:2,t:'mc',q:'Ses parents ___ venus voir ___ match.',o:['sont / son','son / sont','sont / sont','son / son'],a:0,xo:['étaient venus → sont ; le sien → son.','inversé.','le 2e : le match à lui → son.','le 1er : étaient → sont.'],x:'sont … son.',tr:null},
{n:'fr-son-sont',d:2,t:'fill',q:'Complète avec son ou sont : « Les billets ___ dans ___ sac. »',a:['sont son','sont, son','sont / son'],xc:'Étaient dans → sont ; le sac à elle → son.',x:'sont … son.',tr:null},
{n:'fr-son-sont',d:3,t:'mc',q:'Où ___ passées les clés de la voiture ?',o:['sont','son','sont-elles','s\'ont'],a:0,xo:['où étaient passées → sont.','le sien : non.','répète le sujet.','n\'existe pas.'],x:'Sont.',tr:null},
// ===== ces / ses / c'est / s'est
{n:'fr-ces-ses',d:1,t:'mc',q:'Il a invité tous ___ copains pour son anniversaire.',o:['ses','ces','c\'est','s\'est'],a:0,xo:['les siens → ses.','ces = ceux-là, on ne les montre pas.','c\'est = cela est.','verbe pronominal.'],x:'Les siens → ses.',tr:null},
{n:'fr-ces-ses',d:1,t:'mc',q:'Regarde ___ nuages, il va pleuvoir.',o:['ces','ses','c\'est','s\'est'],a:0,xo:['on les montre → ces.','les siens : non.','c\'est : non.','non.'],x:'Ces … -là.',tr:null},
{n:'fr-ces-ses',d:2,t:'mc',q:'___ trop bien, ce jeu vidéo !',o:['C\'est','S\'est','Ces','Ses'],a:0,xo:['cela est → c\'est.','verbe pronominal sans sens ici.','déterminant devant un nom.','déterminant devant un nom.'],x:'Cela est → c\'est.',tr:null},
{n:'fr-ces-ses',d:2,t:'mc',q:'Elle ___ cassé la jambe au ski.',o:['s\'est','c\'est','ces','ses'],a:0,xo:['verbe pronominal (se casser) → s\'est.','« cela est cassé la jambe » : non.','déterminant.','déterminant.'],x:'Se casser → s\'est.',tr:null},
{n:'fr-ces-ses',d:3,t:'fill',q:'Complète avec ces, ses, c\'est ou s\'est : « Il ___ trompé de train. »',a:['s\'est'],xc:'Se tromper → il s\'est trompé.',x:'S\'est.',tr:null},
{n:'fr-ces-ses',d:3,t:'mc',q:'Tu as vu ___ baskets ? Elles sont neuves !',o:['ces','ses','c\'est','s\'est'],a:0,xo:['on les montre → ces.','les siennes : rien ne l\'indique.','pas devant un nom.','verbe.'],x:'Ces.',tr:null},
// ===== é / er
{n:'fr-e-er',d:1,t:'mc',q:'Je vais ___ le chien avant de dormir.',o:['promener','promené','promenez','promenait'],a:0,xo:['après aller → infinitif (on peut dire « mordre »).','participe : « je vais mordu » ne marche pas.','vous.','imparfait.'],x:'Remplace par mordre → infinitif.',tr:null},
{n:'fr-e-er',d:1,t:'mc',q:'On a ___ toute la soirée.',o:['dansé','danser','dansez','dansait'],a:0,xo:['après avoir → participe (on a vendu).','infinitif : « on a vendre » ne marche pas.','vous.','imparfait.'],x:'Avoir + participe.',tr:null},
{n:'fr-e-er',d:2,t:'mc',q:'Il faut ___ la voiture avant de partir.',o:['laver','lavé','lavez','lavait'],a:0,xo:['après il faut → infinitif (il faut prendre).','participe : non.','vous.','imparfait.'],x:'Il faut + infinitif.',tr:null},
{n:'fr-e-er',d:2,t:'mc',q:'Tu as ___ le match hier soir ?',o:['regardé','regarder','regardez','regardait'],a:0,xo:['avoir + participe (tu as vu).','infinitif : non.','vous.','imparfait.'],x:'Avoir + participe.',tr:null},
{n:'fr-e-er',d:2,t:'fill',q:'Complète : « J\'ai envie d\'aller ___ (manger) une pizza. »',a:['manger'],xc:'Après aller, infinitif : on peut dire « aller prendre ».',x:'Infinitif.',tr:null},
{n:'fr-e-er',d:3,t:'mc',q:'Les vacances sont ___ trop vite.',o:['passées','passer','passé','passaient'],a:0,xo:['être + participe accordé avec vacances (fém. plur.).','infinitif : non.','pas accordé.','imparfait : pas après sont.'],x:'Participe accordé.',tr:null},
{n:'fr-e-er',d:3,t:'mc',q:'Avant de ___ , vérifie que tu as tes papiers.',o:['partir','parti','partis','partait'],a:0,xo:['après « avant de » → infinitif.','participe.','participe pluriel.','imparfait.'],x:'Avant de + infinitif.',tr:null}
);

window.BANQUE.slice(window.__vieDebut).forEach(function(q){q.u="vie"});
