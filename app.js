const data = {
personagem: {
 title: "Qual personagem combina com você?",
 questions: [
  ["Quando surge um problema, você...", [["Pensa numa estratégia","mente"],["Protege quem está por perto","coracao"],["Vai direto para a ação","coragem"],["Procura uma solução diferente","criatividade"]]],
  ["O que mais te motiva?", [["Aprender e ficar mais forte","mente"],["Ver meus amigos bem","coracao"],["Superar desafios","coragem"],["Descobrir coisas novas","criatividade"]]],
  ["Num grupo, você é...", [["A mente que planeja","mente"],["A pessoa confiável","coracao"],["Quem toma a iniciativa","coragem"],["Quem tem ideias inesperadas","criatividade"]]],
  ["Diante de um rival, você...", [["Estuda seus pontos fracos","mente"],["Tenta entender sua história","coracao"],["Aceita o desafio na hora","coragem"],["Surpreende com algo novo","criatividade"]]],
  ["Qual treino escolheria?", [["Xadrez e leitura de estratégia","mente"],["Treinar em equipe","coracao"],["Desafios físicos intensos","coragem"],["Experimentar técnicas diferentes","criatividade"]]],
  ["Quando seu plano falha...", [["Recalcula a rota","mente"],["Pede ajuda ao time","coracao"],["Continua tentando","coragem"],["Inventa outro caminho","criatividade"]]],
  ["O que seus amigos mais valorizam?", [["Seus conselhos","mente"],["Sua lealdade","coracao"],["Sua determinação","coragem"],["Seu jeito original","criatividade"]]],
  ["Numa aventura, você prefere...", [["Investigar antes de agir","mente"],["Viajar com pessoas queridas","coracao"],["Encarar o maior desafio","coragem"],["Explorar o desconhecido","criatividade"]]],
  ["Qual item levaria para uma missão?", [["Um mapa detalhado","mente"],["Um amuleto de amizade","coracao"],["Uma espada de treino","coragem"],["Um kit de invenções","criatividade"]]],
  ["Qual frase combina mais com você?", [["Conhecimento muda o jogo","mente"],["Ninguém fica para trás","coracao"],["Eu não desisto fácil","coragem"],["Sempre existe outro jeito","criatividade"]]]
 ],
 results: {
  mente:["🧠","O estrategista","Você observa, aprende e pensa alguns passos à frente. Sua maior força é transformar inteligência em atitude."],
  coracao:["🛡️","O guardião","Lealdade é sua marca. Você encontra força nas pessoas que ama e não abandona seu time."],
  coragem:["🔥","O destemido","Coragem e energia movem você. Desafios são convites para mostrar do que é capaz."],
  criatividade:["✨","O espírito livre","Sua criatividade abre caminhos onde ninguém vê. Você gosta de explorar e surpreender."]
 }
},
poder: {
 title:"Qual seria seu poder especial?",
 questions:[
  ["Escolha um cenário:",[["Uma montanha durante a tempestade","raio"],["Uma floresta antiga","natureza"],["Uma cidade cheia de luzes","luz"],["Um templo silencioso","mente"]]],
  ["Sua maior arma seria...",[["Velocidade","raio"],["Resistência","natureza"],["Precisão","luz"],["Controle","mente"]]],
  ["Como venceria um desafio?",[["Movimentos rápidos","raio"],["Paciência e força","natureza"],["Um golpe certeiro","luz"],["Estratégia","mente"]]],
  ["Qual fenômeno chamaria sua atenção?",[["Um raio cortando o céu","raio"],["Raízes rompendo a pedra","natureza"],["Aurora iluminando a noite","luz"],["Uma ilusão perfeita","mente"]]],
  ["Escolha um estilo de combate:",[["Ataques rápidos em sequência","raio"],["Defesa firme e contra-ataque","natureza"],["Movimentos precisos","luz"],["Antecipar cada movimento","mente"]]],
  ["Seu poder seria mais útil para...",[["Chegar antes de todos","raio"],["Proteger um lugar","natureza"],["Encontrar o caminho","luz"],["Resolver enigmas","mente"]]],
  ["Qual treinamento faria?",[["Corrida e reflexos","raio"],["Equilíbrio e resistência","natureza"],["Mira e concentração","luz"],["Meditação e foco","mente"]]],
  ["Uma energia aparece diante de você. Ela...",[["Estala como eletricidade","raio"],["Cresce como uma planta","natureza"],["Brilha como um sol","luz"],["Flutua como símbolos","mente"]]],
  ["Em uma equipe, seu poder seria...",[["A velocidade de resposta","raio"],["A defesa do grupo","natureza"],["A precisão decisiva","luz"],["O controle da situação","mente"]]],
  ["Escolha o efeito do seu golpe final:",[["Uma explosão elétrica","raio"],["Uma onda de energia natural","natureza"],["Um feixe luminoso","luz"],["Uma técnica mental","mente"]]]
 ],
 results:{
  raio:["⚡","Domínio do Relâmpago","Veloz, intenso e imprevisível. Seu poder cresce quando precisa agir com coragem."],
  natureza:["🌿","Força da Natureza","Resistência e equilíbrio são suas marcas. Grandes conquistas levam tempo."],
  luz:["🌟","Luz Astral","Precisão e brilho definem seu estilo. Você encontra oportunidades nos momentos difíceis."],
  mente:["🔮","Mente Arcana","Seu poder é controlar o ritmo com foco, leitura e estratégia."]
 }
},
lado:{
 title:"Herói, anti-herói ou vilão?",
 questions:[
  ["Você encontra uma regra injusta. O que faz?",[["Tento mudar e proteger todos","heroi"],["Quebro a regra se necessário","anti"],["Uso a situação a meu favor","vilao"]]],
  ["O que importa numa missão?",[["Salvar quem precisa","heroi"],["Concluir do meu jeito","anti"],["Alcançar meu objetivo","vilao"]]],
  ["Alguém te traiu. Como reage?",[["Dou chance se houver mudança","heroi"],["Me afasto e sigo","anti"],["Não saio perdendo","vilao"]]],
  ["Um desconhecido pede ajuda no caminho. Você...",[["Para e ajuda","heroi"],["Ajuda se não colocar sua missão em risco","anti"],["Pensa no que pode ganhar","vilao"]]],
  ["Como lideraria uma equipe?",[["Ouvindo e protegendo todos","heroi"],["Dando liberdade e cobrando resultado","anti"],["Exigindo obediência","vilao"]]],
  ["O que faria com um poder enorme?",[["Usaria para defender pessoas","heroi"],["Usaria quando julgasse necessário","anti"],["Buscaria conquistar meus objetivos","vilao"]]],
  ["Quando perde uma disputa...",[["Reconheço e tento melhorar","heroi"],["Analiso e volto mais preparado","anti"],["Procuro uma forma de virar o jogo","vilao"]]],
  ["Qual recompensa escolheria?",[["Ver todos em segurança","heroi"],["Ter liberdade para seguir meu caminho","anti"],["Ter influência e poder","vilao"]]],
  ["Um rival está em perigo. Você...",[["Ajuda, apesar da rivalidade","heroi"],["Ajuda se isso não comprometer seus limites","anti"],["Deixa que ele resolva sozinho","vilao"]]],
  ["Qual lema combina mais com você?",[["A força existe para proteger","heroi"],["Minhas escolhas, minhas regras","anti"],["O mundo pertence a quem ousa","vilao"]]]
 ],
 results:{
  heroi:["🦸","Herói","Você acredita em fazer a diferença. Sua força está nos seus valores e na vontade de proteger quem precisa."],
  anti:["🌘","Anti-herói","Você segue suas próprias regras e sabe por que luta. Nem sempre escolhe o caminho mais fácil."],
  vilao:["👑","Vilão estrategista","Ambição e determinação fazem parte do seu perfil. Seu desafio é decidir o que vale conquistar."]
 }
},
anime:{
 title:"Qual personagem de anime você seria?",
 questions:[
  ["Quando alguém te desafia, você...",[["Aceita na hora e aprende lutando","goku"],["Treina até superar todo mundo","vegeta"],["Sorri porque já leu a situação","gojo"],["Protege os amigos primeiro","yuji"]]],
  ["Qual seria seu maior objetivo?",[["Ficar mais forte e conhecer o mundo","luffy"],["Proteger quem amo, custe o que custar","tanjiro"],["Ser reconhecido por todos","naruto"],["Cumprir a missão com eficiência","levi"]]],
  ["Seu melhor talento é...",[["Otimismo e energia sem fim","goku"],["Disciplina e orgulho","vegeta"],["Confiança e criatividade","gojo"],["Empatia e coragem","yuji"]]],
  ["Em uma equipe, você costuma...",[["Animar todos e improvisar","luffy"],["Cuidar de cada pessoa","tanjiro"],["Unir o grupo com persistência","naruto"],["Organizar tudo sem perder tempo","levi"]]],
  ["Quando as coisas ficam difíceis...",[["Encaro como um treino novo","goku"],["Fico ainda mais determinado","vegeta"],["Mantenho a calma e penso rápido","gojo"],["Continuo mesmo com medo","yuji"]]],
  ["Qual aventura escolheria?",[["Um torneio para testar meus limites","goku"],["Uma jornada para superar meu passado","vegeta"],["Uma missão misteriosa com meus alunos","gojo"],["Uma tarefa perigosa para salvar alguém","yuji"]]],
  ["O que mais te irrita?",[["Não poder tentar algo novo","luffy"],["Ver alguém machucar minha família","tanjiro"],["Ser subestimado","naruto"],["Desorganização em uma missão","levi"]]],
  ["Qual frase combina com você?",[["Sempre existe alguém mais forte para enfrentar","goku"],["Meu orgulho não me deixa desistir","vegeta"],["Relaxa, eu cuido disso","gojo"],["Não vou abandonar ninguém","yuji"]]],
  ["Como resolveria um conflito entre amigos?",[["Chamaria todos para conversar e comer","luffy"],["Tentaria entender os dois lados","tanjiro"],["Insistiria até todos se ouvirem","naruto"],["Seria direto e colocaria ordem","levi"]]],
  ["Escolha um símbolo para sua jornada:",[["Uma esfera do dragão","goku"],["Uma armadura de batalha","vegeta"],["Uma venda misteriosa","gojo"],["Uma faixa de companheiro","yuji"]]]
 ],
 results:{
  goku:["🐉","Son Goku — Dragon Ball","Você é espontâneo, otimista e movido pela vontade de superar seus limites. Desafios são oportunidades de crescer."],
  vegeta:["🔥","Vegeta — Dragon Ball","Determinação, disciplina e orgulho definem seu jeito. Você trabalha duro para conquistar seu espaço."],
  gojo:["🌀","Satoru Gojo — Jujutsu Kaisen","Confiante, inteligente e imprevisível. Você costuma manter a leveza mesmo quando a situação fica séria."],
  yuji:["👊","Yuji Itadori — Jujutsu Kaisen","Seu coração fala alto. Você encara dificuldades e tenta fazer o que considera certo."],
  tanjiro:["🌊","Tanjiro Kamado — Demon Slayer","Gentil e persistente, você não perde a humanidade mesmo nos momentos mais complicados."],
  luffy:["🏴‍☠️","Monkey D. Luffy — One Piece","Livre, leal e aventureiro. Você valoriza seus amigos e não deixa de perseguir seus sonhos."],
  naruto:["🍥","Naruto Uzumaki — Naruto","Você é persistente e acredita nas pessoas. Mesmo quando duvidam de você, continua tentando."],
  levi:["⚔️","Levi Ackerman — Attack on Titan","Prático, observador e responsável. Você prefere atitudes concretas a grandes discursos."]
 }
}
};

// Quizzes extras do Animeverse: 10 perguntas em cada desafio.
const extraSpecs = [["jornada","Qual seria seu papel em um anime?","🎭",["O estrategista","O protetor","O protagonista","O personagem misterioso"]],["dupla","Qual dupla de anime combina com você?","🤝",["A dupla inteligente","A dupla leal","A dupla competitiva","A dupla divertida"]],["universo","Em qual universo de anime você viveria?","🌌",["Um mundo de estratégia","Um mundo de laços fortes","Um mundo de grandes batalhas","Um mundo de aventuras"]],["equipe","Qual equipe de anime seria a sua?","👥",["Os planejadores","Os companheiros","Os guerreiros","Os exploradores"]],["treino","Qual treinamento de anime combina com você?","🥋",["Treino mental","Treino em equipe","Treino intenso","Treino criativo"]],["arma","Qual arma/estilo de luta seria seu?","⚔️",["Técnica e precisão","Defesa e proteção","Força e velocidade","Truques inesperados"]],["vilarejo","De qual vila ou clã fictício você seria?","🏯",["Clã estrategista","Clã protetor","Clã guerreiro","Clã inventivo"]],["missao","Que tipo de missão você receberia?","🧭",["Investigar um mistério","Resgatar aliados","Enfrentar um grande rival","Explorar um lugar novo"]],["rival","Que rival de anime seria perfeito para você?","🔥",["Um rival cerebral","Um rival de bom coração","Um rival poderoso","Um rival imprevisível"]],["trilha","Qual trilha sonora de anime combina com sua vida?","🎵",["Tema de suspense","Tema emocionante","Tema épico de batalha","Tema leve e aventureiro"]]];
const extraQuestionBank = [["Quando precisa decidir rápido, você...",["Analisa as opções","Pensa em quem será afetado","Confia no instinto","Tenta uma saída diferente"]],["Seu maior ponto forte é...",["Raciocínio","Lealdade","Determinação","Criatividade"]],["Num dia livre, você prefere...",["Resolver um desafio","Ficar com amigos","Praticar algo difícil","Conhecer algo novo"]],["Se algo dá errado, você...",["Reorganiza o plano","Pede apoio ao grupo","Tenta novamente","Muda a estratégia"]],["O que mais admira nas pessoas?",["Inteligência","Bondade","Coragem","Originalidade"]],["Em uma aventura, você seria...",["Quem monta o plano","Quem protege o grupo","Quem vai na frente","Quem encontra atalhos"]],["Qual ambiente combina com você?",["Uma biblioteca secreta","Uma casa cheia de amigos","Uma arena de treino","Uma cidade desconhecida"]],["Como enfrenta um rival?",["Com estratégia","Com respeito","Com esforço e coragem","Com criatividade"]],["O que não pode faltar numa equipe?",["Organização","Confiança","Atitude","Ideias novas"]],["Escolha um lema:",["Pense antes de agir","Juntos somos mais fortes","Nunca desista","Sempre há outro caminho"]]];
const extraResults = {"mente":["🧠","O estrategista","Você observa os detalhes, pensa antes de agir e costuma encontrar soluções inteligentes."],"coracao":["🛡️","O guardião","Lealdade e empatia são suas marcas. Você valoriza as pessoas que caminham ao seu lado."],"coragem":["🔥","O protagonista","Você encara desafios com energia e determinação. Sua força aparece quando não desiste."],"criatividade":["✨","O imprevisível","Você enxerga possibilidades diferentes e transforma situações comuns em aventuras."]};
extraSpecs.forEach(([id,title,emoji,labels]) => {
 const questions = extraQuestionBank.map(([question,answers]) => [question, answers.map((answer,i)=>[answer, ['mente','coracao','coragem','criatividade'][i]])]);
 data[id] = { title, questions, results: Object.fromEntries(Object.entries(extraResults).map(([key,value],i)=>[key,[value[0],labels[i],value[2]]])) };
});

const dialog=document.querySelector("#quiz");
const content=document.querySelector("#content");
let quiz,step=0,scores={};
document.querySelector("#year").textContent=new Date().getFullYear();
function start(id){
 quiz=data[id];
 if(!quiz || !Array.isArray(quiz.questions) || !quiz.results){content.textContent="Este quiz não está disponível no momento. Atualize a página e tente novamente.";if(!dialog.open)dialog.showModal();return;}
 step=0;scores={};render();
 if(typeof dialog.showModal==="function"){if(!dialog.open)dialog.showModal();}else{dialog.setAttribute("open","");}
}
function render(){
 const [question,options]=quiz.questions[step];
 content.replaceChildren();
 const label=document.createElement("p");label.className="q-label";label.textContent="PERGUNTA "+(step+1)+" DE "+quiz.questions.length;
 const bar=document.createElement("div");bar.className="bar";
 const fill=document.createElement("span");fill.style.width=(step/quiz.questions.length*100)+"%";bar.append(fill);
 const title=document.createElement("h2");title.className="question";title.textContent=question;
 const answers=document.createElement("div");answers.className="answers";
 options.forEach(([text,key])=>{const button=document.createElement("button");button.type="button";button.textContent=text;button.addEventListener("click",()=>{scores[key]=(scores[key]||0)+1;step++;if(step<quiz.questions.length)render();else result();});answers.append(button);});
 content.append(label,bar,title,answers);
}
function result(){
 const highest=Math.max(...Object.values(scores));
 const winners=Object.keys(scores).filter(key=>scores[key]===highest);
 const key=winners[Math.floor(Math.random()*winners.length)];
 const [emoji,name,description]=quiz.results[key];
 content.replaceChildren();
 const box=document.createElement("div");box.className="result";
 const label=document.createElement("p");label.className="q-label";label.textContent="SEU RESULTADO";
 const icon=document.createElement("div");icon.className="result-icon";icon.textContent=emoji;
 const title=document.createElement("h2");title.textContent=name;
 const paragraph=document.createElement("p");paragraph.textContent=description;
 const share=document.createElement("button");share.textContent="Compartilhar resultado";
 share.addEventListener("click",async()=>{const text="Meu resultado no Animeverse: "+name+" — "+description;if(navigator.share){try{await navigator.share({title:"Meu resultado Animeverse",text,url:location.href});}catch(error){if(error.name!=="AbortError")copy(text);}}else copy(text);});
 const again=document.createElement("button");again.className="again";again.textContent="Refazer quiz";again.addEventListener("click",()=>{step=0;scores={};render();});
 box.append(label,icon,title,paragraph,share,again);content.append(box);
}
function copy(text){if(navigator.clipboard?.writeText)navigator.clipboard.writeText(text).then(()=>alert("Resultado copiado!")).catch(()=>alert(text));else alert(text);}
document.querySelectorAll("[data-quiz]").forEach(button=>button.addEventListener("click",()=>start(button.dataset.quiz)));
document.querySelector("#close").addEventListener("click",()=>{if(typeof dialog.close==="function")dialog.close();else dialog.removeAttribute("open");});
dialog.addEventListener("click",event=>{if(event.target===dialog){if(typeof dialog.close==="function")dialog.close();else dialog.removeAttribute("open");}});


// Interações da central de curiosidades.
document.querySelectorAll("[data-filter]").forEach(button=>button.addEventListener("click",()=>{
 document.querySelectorAll("[data-filter]").forEach(item=>item.classList.toggle("active",item===button));
 document.querySelectorAll("#curiosity-grid article").forEach(card=>{card.hidden=button.dataset.filter!=="todos"&&card.dataset.category!==button.dataset.filter;});
}));
document.querySelectorAll(".fact-more").forEach(button=>button.addEventListener("click",()=>{
 const extra=button.nextElementSibling;const open=button.getAttribute("aria-expanded")==="true";
 button.setAttribute("aria-expanded",String(!open));extra.hidden=open;button.textContent=open?"Ver curiosidade +":"Mostrar menos −";
}));

// Minigame: reflexos.
const reactionStart=document.querySelector("#reaction-start"),reactionHit=document.querySelector("#reaction-hit"),reactionResult=document.querySelector("#reaction-result");
let reactionTimer=null,reactionStarted=0,reactionState="idle";
reactionStart.addEventListener("click",()=>{
 clearTimeout(reactionTimer);reactionState="waiting";reactionHit.disabled=true;reactionHit.textContent="Prepare-se...";reactionHit.classList.remove("ready");reactionResult.textContent="Espere o sinal roxo!";
 reactionTimer=setTimeout(()=>{reactionState="ready";reactionStarted=performance.now();reactionHit.disabled=false;reactionHit.textContent="TOQUE AGORA!";reactionHit.classList.add("ready");},1200+Math.random()*2600);
});
reactionHit.addEventListener("click",()=>{
 if(reactionState==="waiting"){clearTimeout(reactionTimer);reactionState="early";reactionResult.textContent="Queimou a largada! Tente de novo.";reactionHit.textContent="Cedo demais";return;}
 if(reactionState==="ready"){const ms=Math.round(performance.now()-reactionStarted);reactionState="done";reactionHit.disabled=true;reactionHit.classList.remove("ready");reactionHit.textContent="Desafio concluído";reactionResult.textContent="Seu tempo: "+ms+" ms "+(ms<250?"— reflexos de mestre!":ms<400?"— muito bom!":"— continue treinando!");}
});

// Minigame: memória com pares.
const memoryBoard=document.querySelector("#memory-board"),memoryResult=document.querySelector("#memory-result"),memoryStart=document.querySelector("#memory-start");
const memorySymbols=["🐉","🍥","⚔️","🌊"];
let memoryFirst=null,memoryLock=false,memoryMatches=0,memoryMoves=0,memoryClock=null,memorySeconds=30;
function startMemory(){
 clearInterval(memoryClock);memoryFirst=null;memoryLock=false;memoryMatches=0;memoryMoves=0;memorySeconds=30;
 const deck=[...memorySymbols,...memorySymbols].sort(()=>Math.random()-.5);memoryBoard.replaceChildren();
 deck.forEach((symbol,index)=>{const card=document.createElement("button");card.className="memory-card";card.type="button";card.textContent="?";card.dataset.symbol=symbol;card.dataset.index=index;card.setAttribute("aria-label","Carta fechada");card.addEventListener("click",()=>flipMemory(card));memoryBoard.append(card);});
 memoryResult.textContent="Tempo: 30s · Pares: 0/4 · Jogadas: 0";
 memoryClock=setInterval(()=>{memorySeconds--;memoryResult.textContent="Tempo: "+memorySeconds+"s · Pares: "+memoryMatches+"/4 · Jogadas: "+memoryMoves;if(memorySeconds<=0){clearInterval(memoryClock);memoryLock=true;memoryResult.textContent="Tempo esgotado! Tente novamente.";memoryBoard.querySelectorAll(".memory-card").forEach(card=>card.disabled=true);}},1000);
}
function flipMemory(card){
 if(memoryLock||card.disabled||card===memoryFirst||card.classList.contains("matched"))return;
 card.textContent=card.dataset.symbol;card.classList.add("flipped");card.setAttribute("aria-label",card.dataset.symbol);
 if(!memoryFirst){memoryFirst=card;return;}
 memoryMoves++;
 if(memoryFirst.dataset.symbol===card.dataset.symbol){memoryFirst.classList.add("matched");card.classList.add("matched");memoryFirst.disabled=true;card.disabled=true;memoryFirst=null;memoryMatches++;memoryResult.textContent="Tempo: "+memorySeconds+"s · Pares: "+memoryMatches+"/4 · Jogadas: "+memoryMoves;if(memoryMatches===4){clearInterval(memoryClock);memoryResult.textContent="Você venceu em "+memoryMoves+" jogadas! Mandou bem!";}}
 else{memoryLock=true;const previous=memoryFirst;memoryFirst=null;setTimeout(()=>{previous.textContent="?";card.textContent="?";previous.classList.remove("flipped");card.classList.remove("flipped");previous.setAttribute("aria-label","Carta fechada");card.setAttribute("aria-label","Carta fechada");memoryLock=false;},650);}
}
memoryStart.addEventListener("click",startMemory);

/* Menu responsivo */
const navToggle=document.querySelector("#nav-toggle"),mainNav=document.querySelector("#main-nav");
if(navToggle&&mainNav){navToggle.addEventListener("click",()=>{const open=mainNav.classList.toggle("open");navToggle.setAttribute("aria-expanded",String(open));navToggle.textContent=open?"✕":"☰";});mainNav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{mainNav.classList.remove("open");navToggle.setAttribute("aria-expanded","false");navToggle.textContent="☰";}));}
/* Minigame: adivinhe o personagem pelas pistas. */
const guessRounds=[
 ["Meu sonho é ser o Rei dos Piratas e adoro carne.","Monkey D. Luffy",["Naruto Uzumaki","Monkey D. Luffy","Son Goku","Tanjiro Kamado"]],
 ["Sou um ninja que nunca desiste e quero ser Hokage.","Naruto Uzumaki",["Naruto Uzumaki","Satoru Gojo","Levi Ackerman","Vegeta"]],
 ["Minha paixão é lutar e ficar cada vez mais forte. Uso roupa laranja e tenho cabelo espetado.","Son Goku",["Ichigo Kurosaki","Son Goku","Luffy","Yuji Itadori"]],
 ["Sou um feiticeiro muito confiante e meus olhos são especiais.","Satoru Gojo",["Satoru Gojo","Sasuke Uchiha","Zenitsu Agatsuma","Eren Yeager"]],
 ["Sou gentil, uso uma katana e protejo minha irmã.","Tanjiro Kamado",["Levi Ackerman","Tanjiro Kamado","Kakashi Hatake","Vegeta"]],
 ["Sou conhecido pela disciplina, limpeza e habilidades com espadas.","Levi Ackerman",["Satoru Gojo","Naruto Uzumaki","Levi Ackerman","Roronoa Zoro"]]
];
const guessStart=document.querySelector("#guess-start"),guessClue=document.querySelector("#guess-clue"),guessOptions=document.querySelector("#guess-options"),guessResult=document.querySelector("#guess-result");
let guessRound=null,guessScore=0,guessCount=0;
if(guessStart){guessStart.addEventListener("click",()=>{guessRound=guessRounds[Math.floor(Math.random()*guessRounds.length)];guessClue.textContent="PISTA: "+guessRound[0];guessOptions.replaceChildren();guessRound[2].forEach(option=>{const b=document.createElement("button");b.type="button";b.textContent=option;b.addEventListener("click",()=>{guessCount++;if(option===guessRound[1]){guessScore++;guessResult.textContent="🎉 Acertou! Pontuação: "+guessScore+"/"+guessCount;}else{guessResult.textContent="Quase! A resposta era "+guessRound[1]+". Pontuação: "+guessScore+"/"+guessCount;}guessOptions.replaceChildren();guessStart.textContent="Próxima pista";});guessOptions.append(b);});guessResult.textContent="Escolha sua resposta!";guessStart.textContent="Nova rodada";});}
