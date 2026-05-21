const paths = [
  {key:'Fantome', wound:'Rejet', label:'Voie du Fantôme', emoji:'◌'},
  {key:'Gardien', wound:'Abandon', label:'Voie du Gardien', emoji:'◆'},
  {key:'Berserker', wound:'Humiliation', label:'Voie du Berserker', emoji:'▲'},
  {key:'Dragon', wound:'Trahison', label:'Voie du Dragon', emoji:'✦'},
  {key:'Titan', wound:'Injustice', label:'Voie du Titan', emoji:'■'},
];
const trials = [
['La Porte des Âmes',"Une porte ancienne ne s'ouvre qu'à ceux qui acceptent d'être vus.",["Tu restes en retrait et observes avant d'avancer.","Tu cherches quelqu'un avec qui passer.","Tu avances en plaisantant pour cacher ton malaise.","Tu analyses comment forcer ou contrôler la porte.","Tu attends le moment parfait pour passer dignement."]],
['Le Pont du Vide',"Tu dois traverser un pont fragile pendant que ton groupe te regarde.",["Tu laisses les autres passer d'abord.","Tu tends la main à quelqu'un pour traverser ensemble.","Tu avances vite, comme si tu n'avais peur de rien.","Tu prends la tête et imposes ta méthode.","Tu traverses calmement sans montrer aucune faille."]],
['Le Miroir Sincère',"Un miroir révèle ce que tu caches le plus.",["Tu détournes les yeux.","Tu cherches dans le reflet une preuve que tu comptes.","Tu ris ou te moques de toi avant que le miroir ne le fasse.","Tu fixes le miroir comme un adversaire.","Tu contrôles ton visage pour ne rien laisser paraître."]],
['La Table des Alliés',"Ton groupe décide sans te consulter.",["Tu te dis que ton avis n'était pas important.","Tu as peur qu'on t'écarte du groupe.","Tu prends ça comme une humiliation.","Tu veux reprendre ta place dans la décision.","Tu restes froid, mais tu juges leur manque de respect."]],
['Le Feu du Camp',"Un soir, personne ne vient s'asseoir près de toi.",["Tu t'éloignes encore plus.","Tu ressens un vide très fort.","Tu fais semblant que ça ne te touche pas.","Tu te demandes qui t'a volontairement mis à l'écart.","Tu restes digne et silencieux."]],
['Le Serment Brisé',"Un allié promet de t'aider, puis disparaît.",["Tu te dis que tu n'aurais pas dû compter sur lui.","Tu ressens l'abandon directement.","Tu t'énerves fort pour cacher la blessure.","Tu ne lui fais plus confiance et tu veux reprendre le contrôle.","Tu caches ta déception et fais tout seul."]],
["L'Arène du Regard","Tu dois montrer ton pouvoir devant tout le monde.",["Tu veux éviter la scène.","Tu cherches un regard rassurant.","Tu forces l'énergie, quitte à trop en faire.","Tu veux prouver que tu domines.","Tu veux réussir parfaitement."]],
['La Main Tendue',"Quelqu'un te propose de l'aide alors que tu souffres.",["Tu refuses pour ne pas déranger.","Tu acceptes, mais tu as peur qu'il parte ensuite.","Tu refuses avec humour ou agressivité.","Tu acceptes seulement si tu gardes le contrôle.","Tu refuses car tu dois gérer seul."]],
['Le Conseil des Vérités',"On te reproche une erreur devant le groupe.",["Tu veux disparaître.","Tu as peur qu'on t'aime moins.","Tu te sens rabaissé et tu attaques.","Tu te défends en retournant la situation.","Tu encaisses froidement, puis tu te mets une pression énorme."]],
['La Chambre Silencieuse',"Une personne importante ne te répond plus.",["Tu te dis qu'elle ne veut plus de toi.","Tu paniques et veux retrouver le lien.","Tu t'agaces pour ne pas montrer ta peur.","Tu cherches pourquoi et comment reprendre la main.","Tu fais comme si ça ne t'atteignait pas."]],
['Le Masque Fendu',"Ton masque social commence à craquer.",["Tu t'isoles.","Tu cherches quelqu'un pour te rassurer.","Tu exploses ou fais n'importe quoi.","Tu reprends vite le contrôle de ton image.","Tu verrouilles tes émotions."]],
['La Couronne Volée',"Quelqu'un reçoit la reconnaissance que tu espérais.",["Tu penses que tu ne méritais pas vraiment.","Tu as peur d'être remplacé.","Tu te sens humilié.","Tu veux récupérer ta place.","Tu te critiques de ne pas avoir été meilleur."]],
['La Nuit Sans Repère',"Tu te retrouves seul dans une forêt inconnue.",["La solitude te semble familière.","Tu cherches une présence.","Tu avances en colère contre la peur.","Tu établis un plan.","Tu restes rationnel et discipliné."]],
['Le Pacte de Confiance',"Un inconnu veut faire route avec toi.",["Tu gardes tes distances.","Tu espères créer un vrai lien.","Tu testes la personne avec provocation.","Tu veux savoir s'il est fiable avant tout.","Tu observes s'il respecte les règles."]],
['Le Sort Raté',"Ton pouvoir échoue au pire moment.",["Tu te sens nul et veux fuir.","Tu cherches à être rassuré.","Tu réagis avec frustration.","Tu veux comprendre comment reprendre la maîtrise.","Tu te punis mentalement pour l'erreur."]],
['La Blessure Montrée',"Un allié voit une partie fragile de toi.",["Tu regrettes qu'il l'ait vue.","Tu espères qu'il restera malgré ça.","Tu fais une blague ou tu t'énerves.","Tu récupères le contrôle de la conversation.","Tu minimises comme si ce n'était rien."]],
['Le Choix du Groupe',"Le groupe veut prendre une route que tu sens mauvaise.",["Tu hésites à parler.","Tu suis pour ne pas te retrouver seul.","Tu protestes fort.","Tu imposes une autre stratégie.","Tu expliques froidement pourquoi ils ont tort."]],
['Le Duel des Égos',"Quelqu'un te provoque directement.",["Tu évites le duel.","Tu as mal que la relation tourne au conflit.","Tu réponds au quart de tour.","Tu prends ça comme un défi de pouvoir.","Tu restes froid pour ne pas perdre ta dignité."]],
['La Dette du Cœur',"Quelqu'un que tu aimes te demande beaucoup trop.",["Tu acceptes en silence puis t'effaces.","Tu acceptes par peur de perdre le lien.","Tu acceptes puis exploses plus tard.","Tu poses tes conditions.","Tu fais ton devoir sans montrer ton épuisement."]],
['Le Regard du Royaume',"Tout le monde parle de toi après une erreur.",["Tu veux disparaître du royaume.","Tu as peur que les gens te quittent.","Tu te sens humilié et deviens défensif.","Tu veux reprendre ton image.","Tu veux redevenir irréprochable."]],
['La Porte Fermée',"Quelqu'un refuse ton aide ou ta présence.",["Tu le prends comme une preuve que tu n'as pas ta place.","Tu souffres de ne pas être choisi.","Tu réagis avec fierté blessée.","Tu veux savoir qui influence cette décision.","Tu caches ta peine derrière la distance."]],
['Le Trésor Partagé',"Tu dois partager une récompense que tu as beaucoup méritée.",["Tu laisses les autres choisir avant toi.","Tu veux que tout le monde reste uni.","Tu refuses qu'on minimise ton effort.","Tu veux une part juste selon ton influence.","Tu veux une répartition parfaitement équitable."]],
['La Vérité Douloureuse',"Un ami te dit une vérité qui te blesse.",["Tu te refermes.","Tu demandes s'il tient encore à toi.","Tu réponds fort pour ne pas te sentir petit.","Tu veux savoir pourquoi il te dit ça maintenant.","Tu écoutes sans montrer la blessure."]],
["L'Épreuve du Pardon","On te demande de pardonner une trahison.",["Tu pardonnes peut-être, mais tu t'éloignes.","Tu pardonnes vite par peur de perdre la personne.","Tu veux qu'elle comprenne ta douleur.","Tu pardonnes seulement avec des garanties.","Tu pardonnes en apparence, mais tu n'oublies pas."]],
['La Salle des Souvenirs',"Tu revis une ancienne douleur.",["Tu revis le sentiment de ne pas avoir de place.","Tu revis le vide de l'absence.","Tu revis la honte ou le ridicule.","Tu revis la perte de confiance.","Tu revis l'injustice et l'impuissance."]],
["Le Choix de l'Arme","Une arme magique choisit celui qui assume sa vérité.",["Tu choisis celle qui te permet de rester discret.","Tu choisis celle qui protège les liens.","Tu choisis celle qui transforme la douleur en force.","Tu choisis celle qui donne contrôle et puissance.","Tu choisis celle qui demande maîtrise et discipline."]],
['Le Royaume en Ruine',"Ton monde intérieur s'effondre.",["Tu te caches dans les ombres.","Tu cherches quelqu'un à sauver ou à rejoindre.","Tu cries, frappes, brûles l'ancien monde.","Tu reconstruis un système sous ton contrôle.","Tu rebâtis pierre par pierre, sans t'écrouler."]],
['Le Boss Intérieur',"Ton plus grand démon apparaît.",["Il te dit que tu n'existes pas vraiment.","Il te dit que tout le monde partira.","Il te montre ta honte.","Il te montre la trahison.","Il te montre ton imperfection."]],
["La Main de l'Enfant","Ton toi enfant te demande pourquoi tu es devenu comme ça.",["Pour ne plus être rejeté.","Pour ne plus être seul.","Pour ne plus avoir honte.","Pour ne plus être trahi.","Pour ne plus être faible ou injustement blessé."]],
['Le Serment Final',"Tu dois choisir ce que tu veux apprendre à guérir.",["Oser prendre ta place.","Aimer sans te perdre.","T'accepter sans te rabaisser.","Faire confiance sans contrôler.","Être vulnérable sans te sentir faible."]]
];
const combos = {
'Rejet|Rejet':['Fantôme pur','Une âme discrète, hypersensible, qui se protège en disparaissant.','intuition, observation, finesse émotionnelle','effacement, isolement, peur d’exister','oser prendre sa place'],
'Rejet|Abandon':['Fantôme aux ailes de Gardien','Une âme invisible qui cherche pourtant un lien profond et rassurant.','douceur, empathie, lecture des besoins','s’effacer pour ne pas être quitté','exister sans supplier le lien'],
'Rejet|Humiliation':['Fantôme Berserker','Une âme qui cache sa honte derrière le silence, puis explose intérieurement.','sensibilité intense, instinct de survie','honte cachée, auto-destruction silencieuse','se montrer sans se rabaisser'],
'Rejet|Trahison':['Fantôme draconique','Une âme méfiante qui contrôle sans se montrer.','stratégie discrète, intuition sociale','méfiance, fuite, contrôle invisible','faire confiance sans disparaître'],
'Rejet|Injustice':['Fantôme Titan','Une âme froide en apparence, qui cache ses failles dans la perfection silencieuse.','maîtrise, patience, profondeur','distance émotionnelle, perfection cachée','être vu même imparfait'],
'Abandon|Rejet':['Gardien spectral','Une âme qui aime fort mais craint de ne pas avoir de vraie place.','loyauté, présence, douceur','dépendance affective, peur du vide','aimer sans se perdre'],
'Abandon|Abandon':['Gardien pur','Une âme de lien, de soin et d’attachement profond.','protection, affection, soutien','fusion, peur de solitude, besoin constant d’être rassuré','trouver la sécurité en soi'],
'Abandon|Humiliation':['Gardien Berserker','Une âme protectrice dont l’amour peut devenir explosif quand elle se sent blessée.','chaleur, courage, intensité affective','culpabilité, explosion, sacrifice','poser ses limites sans culpabiliser'],
'Abandon|Trahison':['Gardien draconique','Une âme qui protège fort, parfois jusqu’à devenir possessive.','loyauté, vigilance, protection stratégique','jalousie, peur d’être remplacé, contrôle relationnel','sécuriser le lien sans l’enfermer'],
'Abandon|Injustice':['Gardien Titan','Une âme qui porte les autres avec force, mais oublie souvent sa propre fragilité.','fiabilité, responsabilité, soutien stable','devoir avant émotion, sacrifice rigide','recevoir autant qu’elle donne'],
'Humiliation|Rejet':['Berserker Fantôme','Une âme intense qui cache sa honte en fuyant après avoir explosé.','humour, intensité, sensibilité brute','autodérision, fuite après conflit, honte sociale','assumer son intensité sans disparaître'],
'Humiliation|Abandon':['Berserker Gardien','Une âme qui aime fort, demande fort, souffre fort.','passion, attachement, énergie protectrice','besoin énorme d’attention, peur d’être seul, réaction excessive','demander de l’amour sans exploser'],
'Humiliation|Humiliation':['Berserker pur','Une âme de feu qui transforme la honte en intensité.','énergie, courage, puissance émotionnelle','impulsivité, excès, émotions débordantes','transformer la rage en force maîtrisée'],
'Humiliation|Trahison':['Berserker draconique','Une âme de feu marquée par le contrôle, qui attaque quand elle se sent humiliée.','charisme, puissance, réaction rapide','dominance émotionnelle, colère protectrice, contrôle agressif','garder sa puissance sans dominer'],
'Humiliation|Injustice':['Berserker Titan','Une âme explosive qui se cache derrière une exigence impossible.','endurance, intensité, volonté','rage froide, auto-pression, critique extrême','accepter l’imperfection sans honte'],
'Trahison|Rejet':['Dragon spectral','Une âme puissante qui préfère contrôler de loin plutôt que se montrer vulnérable.','stratégie, discrétion, hypervigilance','solitude, méfiance, manipulation invisible','se montrer sans perdre sa force'],
'Trahison|Abandon':['Dragon Gardien','Une âme qui contrôle parce qu’elle a peur de perdre le lien.','loyauté, leadership, protection intense','contrôle relationnel, peur de perdre, possessivité','faire confiance sans retenir'],
'Trahison|Humiliation':['Dragon Berserker','Une âme fière et intense qui domine pour ne pas se sentir rabaissée.','puissance, feu intérieur, charisme','orgueil blessé, explosion, domination émotionnelle','rester digne sans écraser'],
'Trahison|Trahison':['Dragon pur','Une âme stratégique qui se protège par le contrôle et la puissance.','leadership, vision, influence','contrôle absolu, méfiance, domination','faire confiance sans se sentir faible'],
'Trahison|Injustice':['Dragon Titan','Une âme de pouvoir et de discipline, froide quand elle se sent menacée.','maîtrise, stratégie, rigueur','leader froid, rigidité mentale, besoin de maîtrise','associer puissance et vulnérabilité'],
'Injustice|Rejet':['Titan spectral','Une âme droite et silencieuse qui cache ses failles derrière la distance.','calme, observation, précision','distance émotionnelle, peur de montrer ses failles','être imparfait sans disparaître'],
'Injustice|Abandon':['Titan Gardien','Une âme fiable qui prend soin par devoir, mais demande rarement de l’aide.','fiabilité, patience, soutien concret','aide sans demander, solitude émotionnelle, devoir avant besoin','laisser les autres la soutenir'],
'Injustice|Humiliation':['Titan Berserker','Une âme contrôlée qui cache une colère ancienne sous une armure parfaite.','force mentale, intensité contenue, résistance','colère contenue, honte cachée, auto-pression énorme','laisser sortir l’émotion sans se juger'],
'Injustice|Trahison':['Titan draconique','Une âme de pierre et d’écailles, qui cherche à tout maîtriser pour rester juste.','discipline, autorité, lucidité','contrôle absolu, difficulté à faire confiance, froideur','assouplir le contrôle sans perdre sa structure'],
'Injustice|Injustice':['Titan pur','Une âme disciplinée qui se protège par la perfection et la maîtrise.','rigueur, endurance, stabilité','rigidité, froideur, pression constante','accepter la vulnérabilité']
};
let index = 0;
let scores = {Fantome:0,Gardien:0,Berserker:0,Dragon:0,Titan:0};
let history = [];
const $ = id => document.getElementById(id);
function show(id){document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));$(id).classList.add('active')}
function topScores(){return Object.entries(scores).sort((a,b)=>b[1]-a[1]);}
function shouldReveal(){
 const answered = index + 1;
 const ordered = topScores();
 const first = ordered[0][1], second = ordered[1][1], third = ordered[2][1];
 if (answered < 15) return false;
 if (answered >= trials.length) return true;
 if (answered >= 15 && first >= 5 && second >= 3 && first - third >= 2) return true;
 if (answered >= 20 && first >= 6 && second >= 4 && first - third >= 1) return true;
 if (answered >= 25 && first >= 7 && second >= 5) return true;
 return false;
}
function canRevealNow(){
 const answered = history.length;
 const ordered = topScores();
 const first = ordered[0][1], second = ordered[1][1], third = ordered[2][1];
 if (answered < 15) return false;
 if (answered >= trials.length) return true;
 if (answered >= 15 && first >= 5 && second >= 3 && first - third >= 2) return true;
 if (answered >= 20 && first >= 6 && second >= 4 && first - third >= 1) return true;
 if (answered >= 25 && first >= 7 && second >= 5) return true;
 return false;
}
function validationLabel(){
 const answered = history.length;
 const ordered = topScores();
 const first = ordered[0][1], second = ordered[1][1], third = ordered[2][1];
 if (answered < 15) return 'Éveil en cours';
 if (first === second || second === third) return 'Âme en transition';
 if (answered >= 25 && first - third >= 2) return 'Résultat clair';
 if (answered >= 20 && first - third >= 1) return 'Résultat probable';
 return 'Révélation rapide';
}
function renderTrial(){
 const t = trials[index];
 $('progressText').textContent = `Épreuve ${index+1} / ${trials.length}`;
 $('progressFill').style.width = `${(index/trials.length)*100}%`;
 $('trialTitle').textContent = t[0];
 $('trialSituation').textContent = t[1];
 $('doors').innerHTML = '';
 paths.forEach((p,i)=>{
   const d = document.createElement('button');
   d.className = `door ${p.key}`;
   d.innerHTML = `<span class="door-mark">${p.emoji}</span><h3>${p.label}</h3><p>${t[2][i]}</p>`;
   d.onclick = () => choose(p.key);
   $('doors').appendChild(d);
 });
}
function choose(key){
 scores[key]++;
 history.push({trial:index, choice:key});
 $('transitionText').textContent = `La ${paths.find(p=>p.key===key).label.toLowerCase()} s'ouvre...`;
 show('screen-transition');
 setTimeout(()=>{
   if (index + 1 >= trials.length) reveal();
   else if (shouldReveal()) offerReveal();
   else { index++; renderTrial(); show('screen-trial'); }
 },900);
}
function offerReveal(){
 const ordered = topScores();
 const main = paths.find(p=>p.key===ordered[0][0]);
 const second = paths.find(p=>p.key===ordered[1][0]);
 $('choiceHint').textContent = `${validationLabel()} • ${history.length} épreuves traversées`;
 $('choiceText').textContent = `Deux voies ressortent déjà : ${main.label} et ${second.label}. Tu peux révéler ton personnage maintenant, ou continuer l'éveil pour affiner ta marque.`;
 show('screen-choice');
}
function continueAwakening(){
 index++;
 renderTrial();
 show('screen-trial');
}
function reveal(){
 $('progressFill').style.width = '100%';
 const ordered = topScores();
 const mainKey = ordered[0][0];
 let secondKey = ordered[1][0];
 if(secondKey === mainKey) secondKey = ordered[2][0];
 const main = paths.find(p=>p.key===mainKey);
 const second = paths.find(p=>p.key===secondKey);
 const data = combos[`${main.wound}|${second.wound}`];
 $('resultName').textContent = data[0];
 $('resultDesc').textContent = data[1];
 $('mainPath').textContent = `${main.label} — ${main.wound}`;
 $('secondPath').textContent = `${second.label} — ${second.wound}`;
 $('forceText').textContent = data[2];
 $('trapText').textContent = data[3];
 $('evolutionText').textContent = data[4];
 $('resultSigil').className = `sigil ${main.key}`;
 $('resultMeta').textContent = `${validationLabel()} • ${history.length} épreuves traversées`;
 show('screen-result');
}
function start(){index=0; scores={Fantome:0,Gardien:0,Berserker:0,Dragon:0,Titan:0}; history=[]; renderTrial(); show('screen-trial')}
$('startBtn').onclick = start;
$('restartBtn').onclick = start;
$('forgeBtn').onclick = () => show('screen-forge');
$('backHomeBtn').onclick = () => show('screen-home');
$('revealNowBtn').onclick = reveal;
$('continueBtn').onclick = continueAwakening;
