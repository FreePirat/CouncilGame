// Optional clue format:
// [value, "Question text", "Answer text", {
//   questionMedia: "media/question.jpg" or "media/question.mp4",
//   answerMedia: "media/answer.jpg" or "media/answer.mp4",
//   replaceQuestionText: true,
//   replaceAnswerText: true,
//   hints: ["Turtle", "GMB"]
// }]

const categories = [
  { name: "Who Said It?", clues: [
    [200,"I only like water from the Nile!","The Pharaoh (Pider)"],
    [400,"Yurrr","Cloud"],
    [600,"Next round everyboday!","Turtle"],
    [800,"Plead for your life! :D","Chd"],
    [1000,"THE FIRST to say Mallow on the way!","Pider"]]},
  { name: "Guess the Text", clues: [
    [200,"Who does this belong to?","Gmb", {questionMedia: "images/gmb3.png", replaceQuestionText: true}],
    [400,"Who does this belong to?","Mech", {questionMedia: "images/mech.png", replaceQuestionText: true}],
    [600,"Who does this belong to?","Chd", {questionMedia: "images/chd.png", replaceQuestionText: true}],
    [800,"Who does this belong to?","Gmb" ,{questionMedia: "images/gmb.png", replaceQuestionText: true}],
    [1000,"Who does this belong to?","Gmb", {questionMedia: "images/gmb2.png", replaceQuestionText: true}]]},
  { name: "Where's THAT From?", clues: [
    [200,"D'OH! D'OHHHH! D'OH!","Big Walk is a Gem", {answerMedia: "images/0.jpg"}],
    [400,"I want to make you creeeepy Jake..","The SLOWEST Mario Party Game..", {answerMedia: "images/1.jpg"}],
    [600,"Mondatta shot dead in King's Row'","Anran is CRACKED in Overwatch..", {answerMedia: "images/2.jpg"}],
    [800,"2. I have a giant ego","Playing Happy Chaos Without Using Bullets", {answerMedia: "images/3.jpg"}],
    [1000,"doughnut...","The REPO curse is coming for you", {answerMedia: "images/4.jpg"}]]},
  { name: "Credits Clip", clues: [
    [200,"Oh","Competitive Who's Your Daddy is Crazy", {questionMedia: "images/baby.mp4", replaceQuestionText: true, answerMedia: "images/5.jpg"}],
    [400,"Oh","This Game Show is RIGGED", {questionMedia: "images/mol.png", replaceQuestionText: true, answerMedia: "images/6.jpg"}],
    [600,"Oh","DEADLY REPO CRASHES COMPLIATION - BEST CLIPS 2026", {questionMedia: "images/verity.mp4", replaceQuestionText: true, answerMedia: "images/7.jpg"}],
    [800,"Oh","Purple Place has Steam's MOST EVIL Achivement...", {questionMedia: "images/jam.mp4", replaceQuestionText: true, answerMedia: "images/8.jpg"}],
    [1000,"Oh","He Was LATE, Your Honor!", {questionMedia: "images/seven.mp4", replaceQuestionText: true, answerMedia: "images/9.jpg"}]]},
  { name: "Anything Goes", clues: [
    [200,"What does this make?","Fightstick", {questionMedia: "images/pider.png", replaceQuestionText: false}],
    [400,"Who randomly showed up during the end of RV There Yet? ","Alien"],
    [600,"Who drafted this dude?","Mech", {questionMedia: "images/mrmime.png", replaceQuestionText: false}],
    [800,"How many REVERSALS did Gmb spam on Mech?","9"],
    [1000,"Name all games featured in A Bunch of Council Bits","Buckshot Roulette, Left 4 Dead, Marvel Rivals, Minecraft, Roboquest, TCG Card Simulator and Guilty Gear Strive", {dailyDouble:true}]]}
];

const finalClue = {
  question:"Name all Gamer_Man09's alt accounts that were listed by Zombie in the video.",
  answer:"Ace of G4m3rs, Sussy, Ember, IShowSpeed, Bitch",
  questionMedia:null,
  answerMedia:null,
  hints:[],
  replaceQuestionText:false,
  replaceAnswerText:false
};

const items = [
  {id:"shrine-cloud",name:"Shrine of the Cloud People",description:"You cannot be targeted by player effects while you keep this item.",image:"images/items/mallow.png",effect:"protected"},
  {id:"red-19",name:"Red 19",description:"Double your next winnings, and also double your next loss. Use only before a question is chosen. It lasts one turn.",image:"images/items/red19.jpg",effect:"doubleNextTurn"},
  {id:"money-back",name:"Money Back",description:"Steal 300 points from a player, except Turtle. This can only be used after losing points.",image:"images/items/money.png",effect:"steal300"},
  {id:"labubu-curse",name:"The Killer Labubu's Curse",description:"Replace an enemy's item with this. Use on your turn before selecting a question.",image:"images/items/labuby.png",effect:"replaceEnemyItem"},
  {id:"intimidate",name:"Intimidate",description:"Force a player to answer the next question. Use on your turn before selecting a question.",image:"images/items/intimidate.png",effect:"forceAnswer"},
  {id:"fan",name:"The Fan",description:"Make an enemy's turn become your turn.",image:"images/items/Fan.png",effect:"stealTurn"}
];

let players = [
  {name:"Player 1",score:0,avatar:"",item:null},
  {name:"Player 2",score:0,avatar:"",item:null},
  {name:"Player 3",score:0,avatar:"",item:null},
  {name:"Player 4",score:0,avatar:"",item:null}
];
let currentClue = null;
let missedContestants = new Set();
let completedClues = 0;
let finalClueCompleted = false;
let draftingPlayer=0;

const board = document.getElementById("board");
const playersEl = document.getElementById("players");
const modal = document.getElementById("clueModal");

function renderBoard() {
  board.innerHTML = "";
  categories.forEach(cat => {
    const h = document.createElement("div"); h.className="category"; h.textContent=cat.name; board.appendChild(h);
  });
  categories[0].clues.forEach((_, row) => categories.forEach((cat, col) => {
    const clue = cat.clues[row];
    const button=document.createElement("button"); button.className=`clue cost-${clue[0]}`;
    button.dataset.category=col; button.dataset.row=row; button.textContent="$"+clue[0];
    button.onclick=()=>openClue(col,row,button);
    board.appendChild(button);
  }));
}

function renderPlayers() {
  playersEl.innerHTML="";
  players.forEach((p,i)=>{
    const el=document.createElement("div"); el.className="player";
    el.innerHTML=`
      <button class="avatar-button" type="button" title="Choose avatar">
        <span class="avatar-placeholder">${i+1}</span>
        <img alt="Player ${i+1} avatar">
      </button>
      <input class="avatar-input" type="file" accept="image/*" aria-label="Upload Player ${i+1} avatar">
      <div class="player-name">
        <input value="${p.name}" aria-label="Player ${i+1} name">
        ${p.item ? `<button class="held-item-button" type="button" title="${p.item.name}: ${p.item.description}"><img src="${p.item.image}" alt="${p.item.name}"></button>` : ""}
      </div>
      <div class="player-score">$${p.score}</div>`;

    const nameInput=el.querySelector(".player-name input");
    nameInput.oninput=e=>p.name=e.target.value||`Player ${i+1}`;

    const heldItemButton=el.querySelector(".held-item-button");
    if (heldItemButton) {
      heldItemButton.onclick=()=>useItem(i);
    }

    const avatarButton=el.querySelector(".avatar-button");
    const fileInput=el.querySelector(".avatar-input");
    const image=el.querySelector("img");
    const placeholder=el.querySelector(".avatar-placeholder");

    if (p.avatar) {
      image.src=p.avatar;
      image.classList.add("visible");
      placeholder.classList.add("hidden");
    }

    avatarButton.onclick=()=>fileInput.click();
    fileInput.onchange=e=>{
      const file=e.target.files[0];
      if (!file) return;
      const reader=new FileReader();
      reader.onload=event=>{
        p.avatar=event.target.result;
        image.src=p.avatar;
        image.classList.add("visible");
        placeholder.classList.add("hidden");
      };
      reader.readAsDataURL(file);
    };

    playersEl.appendChild(el);
  });
}

function pickRandomPrize() {
  if (Math.random() >= 0.12) return null;
  const possible=items.filter(item=>item.id!== "shrine-cloud" || Math.random()<0.5);
  return {...possible[Math.floor(Math.random()*possible.length)]};
}

function openItemDiscard(playerIndex,newItem,onComplete) {
  const modal=document.getElementById("itemDiscardModal");
  const oldItem=players[playerIndex].item;
  if (!oldItem) {
    players[playerIndex].item={...newItem};
    onComplete();
    return;
  }

  document.getElementById("itemDiscardTitle").textContent=`${players[playerIndex].name}: Keep or discard?`;
  const choices=document.getElementById("itemDiscardChoices");
  choices.innerHTML="";

  [oldItem,newItem].forEach((item,keepIndex)=>{
    const button=document.createElement("button");
    button.type="button";
    button.className="item-discard-choice";
    button.innerHTML=`<img src="${item.image}" alt="${item.name}"><strong>${item.name}</strong><span>${item.description}</span><em>${keepIndex===0 ? "Keep existing" : "Keep prize"}</em>`;
    button.onclick=()=>{
      players[playerIndex].item={...(keepIndex===0 ? oldItem : newItem)};
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden","true");
      renderPlayers();
      showToast(`${players[playerIndex].name} kept ${players[playerIndex].item.name}`);
      onComplete();
    };
    choices.appendChild(button);
  });

  modal.classList.add("open");
  modal.setAttribute("aria-hidden","false");
}

function openClue(col,row,button) {
  const clue=categories[col].clues[row];
  const options=clue[3] || {};
  currentClue={
    col,row,button,value:clue[0],question:clue[1],answer:clue[2],
    questionMedia:options.questionMedia || null,
    answerMedia:options.answerMedia || null,
    hints:options.hints || [],
    replaceQuestionText:options.replaceQuestionText || false,
    replaceAnswerText:options.replaceAnswerText || false,
    dailyDouble:options.dailyDouble || false,
    scoreValue:options.dailyDouble ? 200 : clue[0]
  };
  missedContestants = new Set();
  currentClue.prize=pickRandomPrize();

  const prizeArea=document.getElementById("bonusPrizeArea");
  prizeArea.innerHTML="";
  prizeArea.hidden=!currentClue.prize;
  if (currentClue.prize) {
    prizeArea.innerHTML=`<span>BONUS PRIZE</span><img src="${currentClue.prize.image}" alt="${currentClue.prize.name}"><strong>${currentClue.prize.name}</strong>`;
  }

  document.getElementById("clueCategory").textContent=categories[col].name;
  document.getElementById("clueValue").textContent=currentClue.dailyDouble ? "DAILY DOUBLE • +/−200" : "$"+clue[0];
  document.querySelector(".clue-card").classList.toggle("daily-double",currentClue.dailyDouble);
  document.getElementById("clueText").textContent=currentClue.replaceQuestionText && currentClue.questionMedia ? "" : currentClue.question;
  document.getElementById("answerText").textContent="";
  document.getElementById("answerText").classList.remove("visible");
  document.getElementById("revealAnswer").style.display="";
  document.getElementById("scoreControls").classList.remove("visible");
  document.getElementById("skipClue").style.display="";
  document.getElementById("questionMedia").innerHTML="";
  document.getElementById("answerMedia").innerHTML="";
  renderMedia("questionMedia",currentClue.questionMedia);
  renderHints();
  modal.classList.add("open"); modal.setAttribute("aria-hidden","false");
}

function closeModal() {
  players.forEach(player=>{player.red19Armed=false;});
  modal.classList.remove("open"); modal.setAttribute("aria-hidden","true");
  document.querySelector(".clue-card").classList.remove("daily-double","final-clue");
  document.getElementById("skipClue").textContent="Skip clue";
}

function renderMedia(containerId, media) {
  if (!media) return;
  const container=document.getElementById(containerId);
  container.innerHTML="";
  const isVideo=typeof media === "string" ? /\.(mp4|webm|ogg)(\?|$)/i.test(media) : media.type?.startsWith("video/");
  const element=document.createElement(isVideo ? "video" : "img");
  element.src=typeof media === "string" ? media : media.src;
  element.className="clue-media";
  if (isVideo) { element.controls=true; element.playsInline=true; }
  container.appendChild(element);
}

function renderHints() {
  const visible=document.getElementById("visibleHints");
  if (!visible) return;
  visible.innerHTML="";

  if (!currentClue || !Array.isArray(currentClue.hints)) return;
  currentClue.hints.forEach((hint,index)=>{
    const item=document.createElement("span");
    item.className="visible-hint";
    item.textContent=`${String.fromCharCode(65+index)}) ${hint}`;
    visible.appendChild(item);
  });
}

document.getElementById("revealAnswer").onclick=()=>{
  const answerText=document.getElementById("answerText");
  answerText.textContent=currentClue.replaceAnswerText && currentClue.answerMedia ? "" : currentClue.answer;
  answerText.classList.add("visible");
  document.getElementById("revealAnswer").style.display="none";
  document.getElementById("skipClue").style.display="";
  renderMedia("answerMedia",currentClue.answerMedia);
  if (currentClue.finalClue) {
    return;
  }
  const controls=document.getElementById("scoreControls"); controls.innerHTML="";

  players.forEach((p,i)=>{
    const group=document.createElement("div"); group.className="contestant-controls";
    group.innerHTML=`<span>${p.name}</span>`;

    const correct=document.createElement("button");
    correct.className="score-button correct";
    correct.textContent="Correct +"+currentClue.scoreValue;
    correct.onclick=()=>award(i,currentClue.scoreValue,true);

    const incorrect=document.createElement("button");
    incorrect.className="score-button incorrect";
    incorrect.textContent="Miss −"+currentClue.scoreValue;
    incorrect.onclick=()=>award(i,currentClue.scoreValue,false);

    if (missedContestants.has(i)) {
      correct.disabled=true;
      incorrect.disabled=true;
      group.classList.add("already-missed");
    }

    group.append(correct,incorrect); controls.appendChild(group);
  });
  controls.classList.add("visible");
};

function award(i,value,correct) {
  if (correct && players[i].nextCorrectDouble) {
    value*=2;
    players[i].nextCorrectDouble=false;
  }

  if (players[i].red19Armed) {
    value*=2;
    players[i].red19Armed=false;
  }

  if (!correct && players[i].nextMissShield) {
    players[i].nextMissShield=false;
    renderPlayers();
    showToast(`${players[i].name}'s Safety Net prevented a point loss`);
    return;
  }

  players[i].score += correct ? value : -value;
  if (!correct) players[i].hasLostPoints=true;
  renderPlayers();

  if (correct) {
    if (currentClue.prize) {
      const prize={...currentClue.prize};
      openItemDiscard(i,prize,()=>showToast(`${players[i].name} won ${prize.name}`));
      currentClue.prize=null;
    }
    if (currentClue.dailyDouble) {
      if (!currentClue.completed) {
        currentClue.completed=true;
        currentClue.button.disabled=true;
        maybeShowFinalClue();
      }
      showToast(`${players[i].name} wins $${value}`);
      return;
    }
    currentClue.button.disabled=true;
    closeModal();
    maybeShowFinalClue();
  } else {
    missedContestants.add(i);
    const controls=document.getElementById("scoreControls");
    const contestantGroups=controls.querySelectorAll(".contestant-controls");
    const group=contestantGroups[i];
    if (group) {
      group.classList.add("already-missed");
      group.querySelectorAll("button").forEach(button=>button.disabled=true);
    }
  }

  showToast(`${players[i].name} ${correct?"wins":"loses"} $${value}`);
}

function showToast(message) {
  const toast=document.getElementById("toast");
  toast.textContent=message;
  toast.classList.add("show");
  setTimeout(()=>toast.classList.remove("show"),1800);
}

document.getElementById("closeModal").onclick=closeModal;
document.querySelector(".modal-backdrop").onclick=closeModal;
document.getElementById("skipClue").onclick=()=>{
  if (!currentClue) return;
  if (currentClue.finalClue) {
    finalClueCompleted=true;
    document.getElementById("finalClueButton").hidden=true;
    closeModal();
    showToast("Final clue complete");
    return;
  }
  currentClue.button.disabled=true;
  players.forEach(player=>{player.red19Armed=false;});
  closeModal();
  maybeShowFinalClue();
};

document.getElementById("finalClueButton").onclick=()=>{
  currentClue={
    finalClue:true,
    question:finalClue.question,
    answer:finalClue.answer,
    questionMedia:finalClue.questionMedia || null,
    answerMedia:finalClue.answerMedia || null,
    hints:finalClue.hints || [],
    replaceQuestionText:finalClue.replaceQuestionText || false,
    replaceAnswerText:finalClue.replaceAnswerText || false
  };

  document.getElementById("clueCategory").textContent="FINAL CLUE";
  document.getElementById("clueValue").textContent="DOUBLE OR NOTHING";
  document.getElementById("clueText").textContent=currentClue.replaceQuestionText && currentClue.questionMedia ? "" : currentClue.question;
  document.getElementById("answerText").textContent="";
  document.getElementById("answerText").classList.remove("visible");
  document.getElementById("revealAnswer").style.display="";
  document.getElementById("questionMedia").innerHTML="";
  document.getElementById("answerMedia").innerHTML="";
  renderMedia("questionMedia",currentClue.questionMedia);
  renderHints();

  document.getElementById("skipClue").textContent="Finish final clue";
  document.getElementById("skipClue").style.display="";

  const controls=document.getElementById("scoreControls");
  controls.innerHTML="";
  players.forEach((p,i)=>{
    const group=document.createElement("div");
    group.className="contestant-controls";
    group.innerHTML=`<span>${p.name} ($${p.score})</span>`;

    const doubleButton=document.createElement("button");
    doubleButton.className="score-button correct";
    doubleButton.textContent="Correct — x2";
    doubleButton.onclick=()=>{
      p.score*=2;
      doubleButton.disabled=true;
      renderPlayers();
      showToast(`${p.name} doubled to $${p.score}`);
    };

    const zeroButton=document.createElement("button");
    zeroButton.className="score-button incorrect";
    zeroButton.textContent="Wrong — x0";
    zeroButton.onclick=()=>{
      p.score=0;
      zeroButton.disabled=true;
      renderPlayers();
      showToast(`${p.name} lost all points`);
    };

    group.append(doubleButton,zeroButton);
    controls.appendChild(group);
  });
  controls.classList.add("visible");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden","false");
};

function maybeShowFinalClue() {
  const completedButtons=document.querySelectorAll(".clue:disabled").length;
  if (completedButtons >= 25 && !finalClueCompleted) {
    document.getElementById("finalClueButton").hidden=false;
  }
}

function useItem(playerIndex) {
  const player=players[playerIndex];
  if (!player.item) return;
  const effect=player.item.effect;

  if (effect=== "protected") {
    player.protected=true;
    showToast(`${player.name}'s Shrine of the Cloud People remains active`);
    return;
  } else if (effect=== "doubleNextTurn") {
    player.red19Armed=true;
    showToast(`${player.name} armed Red 19 for the next question`);
    player.item=null;
    renderPlayers();
  } else if (effect=== "steal300") {
    if (!player.hasLostPoints) {
      showToast("Money Back can only be used after losing points");
      return;
    }
    openItemTarget(playerIndex,"Money Back","Choose a player",targetIndex=>{
      players[targetIndex].score-=300;
      player.score+=300;
      player.item=null;
      renderPlayers();
      showToast(`${player.name} stole 300 points`);
    });
    return;
  } else {
    openItemTarget(playerIndex,player.item.name,"Choose a target",targetIndex=>{
      const target=players[targetIndex];
      if (isShrineProtected(target)) {
        showToast(`${target.name} is protected`);
        return;
      }
      if (effect=== "replaceEnemyItem") {
        target.item={...items.find(item=>item.id=== "labubu-curse")};
      } else if (effect=== "forceAnswer") {
        target.forcedAnswer=true;
      } else if (effect=== "stealTurn") {
        player.stolenTurn=true;
      }
      const itemName=player.item.name;
      player.item=null;
      renderPlayers();
      showToast(`${player.name} used ${itemName}`);
    });
    return;
  }

  player.item=null;
  renderPlayers();
}

function isShrineProtected(player) {
  return Boolean(player.protected || (player.item && player.item.id=== "shrine-cloud"));
}

function openItemTarget(sourceIndex,itemName,title,onChoose) {
  const targetModal=document.getElementById("itemTargetModal");
  document.getElementById("itemTargetTitle").textContent=`${itemName} — ${title}`;
  const choices=document.getElementById("itemTargetChoices");
  choices.innerHTML="";
  players.forEach((p,i)=>{
    if (i===sourceIndex) return;
    const button=document.createElement("button");
    button.type="button";
    button.className="item-target-choice";
    const protectedByShrine=isShrineProtected(p);
    const isTurtle=itemName=== "Money Back" && p.name.trim().toLowerCase()==="turtle1";
    button.textContent=`${p.name} ($${p.score})${protectedByShrine ? " — protected" : isTurtle ? " — unavailable" : ""}`;
    button.disabled=Boolean(protectedByShrine || isTurtle);
    button.onclick=()=>{
      targetModal.classList.remove("open");
      targetModal.setAttribute("aria-hidden","true");
      onChoose(i);
    };
    choices.appendChild(button);
  });
  targetModal.classList.add("open");
  targetModal.setAttribute("aria-hidden","false");
}

document.getElementById("cancelItemTarget").onclick=()=>{
  const targetModal=document.getElementById("itemTargetModal");
  targetModal.classList.remove("open");
  targetModal.setAttribute("aria-hidden","true");
};

function openItemDraft() {
  draftingPlayer=0;
  renderItemDraft();
  const draftModal=document.getElementById("itemDraftModal");
  draftModal.classList.add("open");
  draftModal.setAttribute("aria-hidden","false");
}

function renderItemDraft() {
  const title=document.getElementById("itemDraftTitle");
  const turn=document.querySelector(".item-draft-turn");
  const choices=document.getElementById("itemChoices");
  title.textContent=players[draftingPlayer].name;
  turn.textContent=`${players[draftingPlayer].name} is choosing`;
  choices.innerHTML="";

  items.slice(0,3).forEach(item=>{
    const card=document.createElement("button");
    card.type="button";
    card.className="item-choice";
    card.innerHTML=`<img src="${item.image}" alt="${item.name}"><strong>${item.name}</strong><span>${item.description}</span>`;
    card.onclick=()=>{
      players[draftingPlayer].item={...item};
      renderPlayers();
      draftingPlayer++;
      if (draftingPlayer>=players.length) {
        const draftModal=document.getElementById("itemDraftModal");
        draftModal.classList.remove("open");
        draftModal.setAttribute("aria-hidden","true");
        showToast("Starting items chosen");
        return;
      }
      renderItemDraft();
    };
    choices.appendChild(card);
  });
}

function skipAllForTroubleshooting() {
  if (finalClueCompleted) return;
  document.querySelectorAll(".clue").forEach(button=>button.disabled=true);
  closeModal();
  maybeShowFinalClue();
  showToast("Test mode: all 25 clues skipped");
}

document.addEventListener("keydown",event=>{
  if (event.key === "\\") {
    event.preventDefault();
    skipAllForTroubleshooting();
  }
});

renderBoard();
renderPlayers();
openItemDraft();
