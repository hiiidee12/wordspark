// WordSpark - Daily Vocabulary Builder
// Compact word bank: [word, pronunciation, partOfSpeech, definition, example, difficulty]
const W = [
["ephemeral","ih-FEM-uh-rul","adj","Lasting for a very short time","The ephemeral beauty of cherry blossoms reminds us to appreciate the moment.",2],
["ubiquitous","yoo-BIK-wih-tus","adj","Present, appearing, or found everywhere","Smartphones have become ubiquitous in modern society.",2],
["pragmatic","prag-MAT-ik","adj","Dealing with things sensibly and realistically","She took a pragmatic approach to solving the budget crisis.",1],
["eloquent","EL-uh-kwont","adj","Fluent or persuasive in speaking or writing","The senator delivered an eloquent speech that moved the audience to tears.",2],
["pernicious","per-NISH-us","adj","Having a harmful effect, especially gradually","The pernicious influence of misinformation erodes public trust.",3],
["resilient","rih-ZIL-yunt","adj","Able to recover quickly from difficulties","Children are remarkably resilient in the face of adversity.",1],
["mercurial","mer-KYUR-ee-ul","adj","Subject to sudden changes of mood or mind","Her mercurial temperament made it hard to predict her reactions.",2],
["esoteric","es-uh-TER-ik","adj","Intended for a small number with special knowledge","The professor's esoteric lectures left most students confused.",3],
["voracious","voh-RAY-shus","adj","Wanting or devouring great quantities","She was a voracious reader, finishing three books a week.",2],
["magnanimous","mag-NAN-ih-mus","adj","Very generous or forgiving","The magnanimous winner congratulated his opponent warmly.",3],
["taciturn","TASS-ih-turn","adj","Reserved or uncommunicative in speech","The taciturn stranger sat in the corner without saying a word.",3],
["recalcitrant","rih-KAL-sih-trant","adj","Having an obstinately uncooperative attitude","The recalcitrant student refused to follow classroom rules.",3],
["ineffable","in-EF-uh-bul","adj","Too great to be expressed in words","The ineffable beauty of the sunset left us speechless.",3],
["quintessential","kwin-tih-SEN-shul","adj","Representing the most perfect example","Paris is the quintessential romantic city.",2],
["penumbreh","puh-NUM-bruh","noun","The partial shadow during an eclipse","The penumbra of the moon cast a soft grey light across the field.",3],
["ameliorate","uh-MEEL-yuh-rayt","verb","To make something bad better","Steps were taken to ameliorate the living conditions.",3],
["enervate","EN-er-vayt","verb","To cause to feel drained of energy","The sweltering heat seemed to enervate everyone in the room.",3],
["circumlocution","ser-kum-loh-KYOO-shun","noun","The use of many words where fewer would do","His circumlocution made the simple idea sound complicated.",3],
["sycophant","SIK-uh-fant","noun","A person who flatters to gain advantage","The king surrounded himself with sycophants who never challenged him.",3],
["plethora","PLETH-uh-ruh","noun","An excess of something","A plethora of options made choosing a restaurant difficult.",2],
["enigma","ih-NIG-muh","noun","A person or thing that is mysterious","The disappearance of the ship remains an enigma to this day.",2],
["debacle","dih-BAH-kul","noun","A sudden and complete disaster","The product launch turned into a debacle when the servers crashed.",2],
["serendipity","ser-un-DIP-ih-tee","noun","The occurrence of events by chance happily","Finding that bookshop was pure serendipity.",2],
["verisimilitude","ver-ih-sih-MIL-ih-tood","noun","The appearance of being true or real","The novel's verisimilitude made readers believe it was autobiography.",3],
["acumen","uh-KYOO-men","noun","Keenness of mind in business or practical matters","Her business acumen helped the startup become profitable in its first year.",2],
["sagacious","suh-GAY-shus","adj","Having keen mental discernment and good judgment","The sagacious investor foresaw the market crash months in advance.",3],
["insipid","in-SIP-id","adj","Lacking flavor, vigor, or interest","The insipid dialogue made the movie nearly unwatchable.",2],
["tenacious","tih-NAY-shus","adj","Holding firmly to something; persistent","Her tenacious spirit helped her overcome every obstacle.",2],
["ebullient","ih-BUL-yunt","adj","Cheerful and full of energy","His ebullient personality lit up every room he entered.",3],
["altruistic","al-troo-IS-tik","adj","Showing selfless concern for others","The altruistic donation funded the construction of a new school.",2],
["gregarious","greh-GAIR-ee-us","adj","Fond of company; sociable","The gregarious host made every guest feel welcome.",2],
["capricious","kuh-PRISH-us","adj","Given to sudden changes of mood","The capricious weather changed from sunshine to rain in minutes.",2],
["perfunctory","per-FUNK-tuh-ree","adj","Carried out with minimal effort","He gave a perfunctory nod and returned to his work.",3],
["superfluous","soo-PER-floo-us","adj","Unnecessary, especially through excess","The editor removed all superfluous words from the essay.",2],
["evanescent","ev-uh-NESS-unt","adj","Soon passing out of sight, memory, or existence","The evanescent glow of the sunset faded within minutes.",2],
["dogmatic","dog-MAT-ik","adj","Inclined to lay down principles as truths","His dogmatic views left no room for debate.",2],
["surreptitious","sur-uhp-TISH-us","adj","Kept secret because disapproved of","She cast a surreptitious glance at the answer sheet.",3],
["laconic","luh-KON-ik","adj","Using very few words","His laconic reply—'Fine'—revealed nothing of his feelings.",3],
["prodigious","pruh-DIJ-us","adj","Remarkably great in extent or degree","The child displayed prodigious talent at the piano.",2],
["innocuous","ih-NOK-yoo-us","adj","Not harmful or offensive","The innocuous comment sparked an unexpected debate.",2],
["precocious","prih-KOH-shus","adj","Having developed abilities at an earlier age","The precocious child was reading novels by age five.",2],
["reticent","RET-ih-sunt","adj","Not revealing one's thoughts readily","She was reticent about her plans for the future.",2],
["erudite","ER-uh-dite","adj","Having or showing great knowledge","The erudite professor could speak on any topic with authority.",2],
["obsequious","uhb-SEE-kwee-us","adj","Excessively compliant or deferential","The obsequious waiter hovered over every table.",3],
["parsimonious","par-sih-MOH-nee-us","adj","Excessively unwilling to spend money","The parsimonious landlord refused to fix the broken heater.",3],
["lugubrious","loo-GOO-bree-us","adj","Looking or sounding sad and dismal","The lugubrious melody perfectly captured the mood of loss.",3],
["pulchritude","PUL-krih-tood","noun","Beauty","The pulchritude of the Italian coastline is legendary.",3],
["confluence","KON-floo-uns","noun","A junction where two rivers meet","The confluence of ideas from both teams led to an innovative solution.",2],
["brevity","BREV-ih-tee","noun","Concise and exact use of words","The brevity of his speech made it all the more powerful.",1],
["loquacious","loh-KWAY-shus","adj","Tending to talk a great deal","The loquacious tour guide shared every detail of the building's history.",2],
["magniloquent","mag-NIL-oh-kwont","adj","Using high-flown or bombastic language","His magniloquent speeches were full of grandiose promises.",3],
["vitriolic","vit-ree-OL-ik","adj","Filled with bitter criticism","The vitriolic review destroyed the author's confidence.",3],
["winsome","WIN-sum","adj","Attractive or appealing in appearance or character","Her winsome smile charmed everyone at the party.",2],
["zealous","ZEL-us","adj","Having great energy or enthusiasm for a cause","The zealous volunteers worked through the night.",1],
["cacophony","kuh-KOF-uh-nee","noun","A harsh mixture of sounds","The cacophony of car horns filled the busy intersection.",2],
["dichotomy","dye-KOT-uh-mee","noun","A division into two contrasting things","There is a clear dichotomy between his public and private persona.",2],
["hubris","HYOO-bris","noun","Excessive pride or self-confidence","His hubris led him to underestimate his competitors.",3],
["juxtaposition","juks-tuh-puh-ZISH-un","noun","Placing things side by side for contrast","The juxtaposition of poverty and wealth in the city was striking.",2],
["kismet","KIZ-met","noun","Destiny; fate","Meeting her in Paris felt like kismet.",2],
["labyrinth","LAB-uh-rinth","noun","A complicated irregular network of passages","The old city streets formed a labyrinth for newcomers.",2],
["malfeasance","mal-FEE-zuns","noun","Wrongdoing, especially by a public official","The mayor was investigated for malfeasance in office.",3],
["nascent","NAY-sunt","adj","Just beginning to develop","The nascent technology shows great promise for the future.",3],
["ossify","OS-uh-fye","verb","To become rigid or fixed in attitude","Without reform, institutions tend to ossify over time.",3],
["propensity","pruh-PEN-sih-tee","noun","An inclination or natural tendency","He has a propensity for taking unnecessary risks.",2],
["recondite","REK-un-dite","adj","Little known; abstruse","The paper dealt with recondite aspects of quantum mechanics.",3],
["sanguine","SANG-gwin","adj","Optimistic, especially in a difficult situation","Despite the setback, she remained sanguine about the project's success.",3],
["temerity","tuh-MER-ih-tee","noun","Excessive confidence or boldness","She had the temerity to challenge the CEO in front of the board.",3],
["vicarious","vye-KAIR-ee-us","adj","Experienced through someone else","She lived vicariously through her daughter's adventures.",2],
["wistful","WIST-ful","adj","Having a feeling of vague longing","He cast a wistful glance at the old photographs.",1],
["zenith","ZEE-nith","noun","The highest point reached by a celestial body; peak","Her career reached its zenith when she won the award.",2],
["acrimony","AK-rih-moh-nee","noun","Bitterness or ill feeling","The divorce was filled with acrimony on both sides.",2],
["bellicose","BEL-ih-kohs","adj","Demonstrating aggression and willingness to fight","The bellicose rhetoric raised fears of conflict.",3],
["clandestine","klan-DES-tin","adj","Kept secret or done secretively","The agents conducted a clandestine operation overseas.",2],
["deleterious","del-uh-TEER-ee-us","adj","Causing harm or damage","Smoking has deleterious effects on health.",3],
["fortuitous","for-TOO-ih-tus","adj","Happening by chance, often lucky","A fortuitous meeting at the airport changed her career.",2],
["garrulous","GAR-uh-lus","adj","Excessively talkative, especially about trivial things","The garrulous neighbor talked for hours about her garden.",3],
["hegemony","hih-JEM-uh-nee","noun","Leadership or dominance, especially by one state","The empire's hegemony over the region lasted for centuries.",3],
["idiosyncrasy","id-ee-oh-SING-kruh-see","noun","A distinctive individual characteristic","One of his idiosyncrasies was always wearing mismatched socks.",2],
["juxtapose","juks-tuh-POHZ","verb","To place close together for contrast","The artist juxtaposed light and shadow to create depth.",2],
["palimpsest","PAL-imp-sest","noun","A manuscript on which text has been written over earlier text","The archaeologist discovered a palimpsest beneath the medieval painting.",2],
["luminary","LOO-mih-ner-ee","noun","A person who inspires or influences others","The conference featured luminaries from the world of science.",2],
["mundane","mun-DAYN","adj","Lacking interest or excitement; ordinary","She longed for adventure to escape her mundane routine.",1],
["nonchalant","NON-shuh-lont","adj","Feeling calm and relaxed; casually unconcerned","He gave a nonchalant shrug when asked about the mistake.",2],
["obtuse","uhb-TOOS","adj","Annoyingly slow to understand","He was being deliberately obtuse about the problem.",2]
];

// Simple hash for date-based seeding
function dateSeed() {
  const d = new Date();
  return d.getFullYear() * 10000 + (d.getMonth()+1) * 100 + d.getDate();
}

function getWordIndex() {
  const seed = dateSeed();
  // Simple hash: multiply by primes and mod
  return ((seed * 2654435761) >>> 0) % W.length;
}

// State
const LS = 'wordspark_';
function load(k, d) { try { return JSON.parse(localStorage.getItem(LS+k)) ?? d; } catch { return d; } }
function save(k, v) { localStorage.setItem(LS+k, JSON.stringify(v)); }

let state = {
  learned: load('learned', []),
  streak: load('streak', 0),
  lastDate: load('lastDate', ''),
  dark: load('dark', false)
};

const todayIdx = getWordIndex();
const today = new Date().toISOString().slice(0, 10);

// DOM
const $ = s => document.querySelector(s);
const flashcard = $('#flashcard');
const btnLearned = $('#btn-learned');
const btnShare = $('#btn-share');
const btnReview = $('#btn-review');
const btnBack = $('#btn-back');
const btnDark = $('#btn-dark');
const main = $('#main');
const review = $('#review');

function getWord(i) {
  const w = W[i];
  return { word: w[0], pron: w[1], pos: w[2], def: w[3], example: w[4], diff: w[5] };
}

function stars(n) { return '★'.repeat(n) + '☆'.repeat(3-n); }

function renderCard() {
  const w = getWord(todayIdx);
  $('#card-word').textContent = w.word;
  $('#card-pron').textContent = `/${w.pron}/`;
  $('#card-pos').textContent = w.pos;
  $('#card-def').textContent = w.def;
  $('#card-example').textContent = `"${w.example}"`;
  $('#card-diff').textContent = stars(w.diff);
  
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const d = new Date();
  $('#date-label').textContent = `${months[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
  
  updateLearnedBtn();
  updateStats();
}

function updateLearnedBtn() {
  const isLearned = state.learned.includes(todayIdx);
  btnLearned.textContent = isLearned ? '✓ Learned' : '✓ Mark as Learned';
  btnLearned.classList.toggle('learned', isLearned);
}

function updateStats() {
  $('#stat-learned').textContent = state.learned.length;
  $('#stat-streak').textContent = state.streak;
}

function updateStreak() {
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  if (state.lastDate === today) return;
  if (state.lastDate === yesterday) {
    state.streak++;
  } else if (state.lastDate !== today) {
    state.streak = 1;
  }
  state.lastDate = today;
  save('streak', state.streak);
  save('lastDate', state.lastDate);
}

// Flip card
flashcard.addEventListener('click', () => {
  flashcard.classList.toggle('flipped');
});

// Mark learned
btnLearned.addEventListener('click', () => {
  if (!state.learned.includes(todayIdx)) {
    state.learned.push(todayIdx);
    updateStreak();
  } else {
    state.learned = state.learned.filter(i => i !== todayIdx);
  }
  save('learned', state.learned);
  updateLearnedBtn();
  updateStats();
});

// Share
btnShare.addEventListener('click', () => {
  const w = getWord(todayIdx);
  const text = `✨ WordSpark — ${today}\n\n📖 ${w.word} (${w.pos})\n📖 ${w.def}\n\n💡 "${w.example}"\n\n${stars(w.diff)}`;
  navigator.clipboard.writeText(text).then(() => showToast('Copied to clipboard!')).catch(() => showToast('Could not copy'));
});

function showToast(msg) {
  let t = document.querySelector('.toast');
  if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2000);
}

// Review mode
btnReview.addEventListener('click', () => {
  main.classList.add('hidden');
  review.classList.remove('hidden');
  renderReview();
});

btnBack.addEventListener('click', () => {
  review.classList.add('hidden');
  main.classList.remove('hidden');
});

function renderReview() {
  const list = $('#review-list');
  if (state.learned.length === 0) {
    list.innerHTML = '<p style="text-align:center;color:var(--text2)">No words learned yet. Start with today\'s word!</p>';
    return;
  }
  list.innerHTML = state.learned.map(i => {
    const w = getWord(i);
    return `<div class="review-card" data-idx="${i}">
      <span class="w">${w.word}</span>
      <span class="d">${w.def}</span>
      <span class="stars">${stars(w.diff)}</span>
    </div>`;
  }).join('');
  
  list.querySelectorAll('.review-card').forEach(card => {
    card.addEventListener('click', () => {
      const idx = parseInt(card.dataset.idx);
      const w = getWord(idx);
      showToast(`${w.word}: ${w.def}`);
    });
  });
}

// Dark mode
function applyDark() {
  document.body.classList.toggle('dark', state.dark);
  btnDark.textContent = state.dark ? '☀️' : '🌙';
}
btnDark.addEventListener('click', () => {
  state.dark = !state.dark;
  save('dark', state.dark);
  applyDark();
});

// Init
applyDark();
renderCard();
