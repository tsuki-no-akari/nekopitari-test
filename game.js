'use strict';
const supportedLanguages=['ja','en'];
function normalizeLanguage(value){
 if(typeof value!=='string')return 'ja';
 const primary=value.trim().toLowerCase().replaceAll('_','-').split('-')[0];
 return supportedLanguages.includes(primary)?primary:'ja';
}
function cardLabel({language,rank,suit}){
 const lang=normalizeLanguage(language);
 const suits={spades:['スペード','Spades'],hearts:['ハート','Hearts'],diamonds:['ダイヤ','Diamonds'],clubs:['クラブ','Clubs']};
 const r=String(rank);
 if(r==='JOKER'&&suit==null)return lang==='en'?'Joker':'ジョーカー';
 if(!/^(A|[2-9]|10|J|Q|K)$/.test(r)||!Object.hasOwn(suits,suit))return '';
 return lang==='en'?`${r} of ${suits[suit][1]}`:`${suits[suit][0]}の${r}`;
}

const suits=Object.freeze({S:'spades',H:'hearts',D:'diamonds',C:'clubs'});
function memoryCardLabel({cardId,index,face='down',language}={}){
 const lang=normalizeLanguage(language);
 const numbered=Number.isSafeInteger(index)&&index>=0;
 const prefix=(lang==='en'?'Card':'カード')+(numbered?' '+(index+1):'');
 if(face==='down')return prefix;
 if(face!=='up'&&face!=='matched')return prefix;
 if(typeof cardId!=='string')return prefix;
 const m=/^(A|[2-9]|10|J|Q|K)([SHDC])$/.exec(cardId);
 if(!m)return prefix;
 const label=cardLabel({rank:m[1],suit:suits[m[2]],language:lang});
 return face==='matched'?(lang==='en'?`${prefix}: ${label}, matched`:`${prefix}：${label}、揃いました`):(lang==='en'?`${prefix}: ${label}`:`${prefix}：${label}`);
}

// Only called for the isolated language preview. Keep canonical UI strings reversible.
const cardsUiDictionary=new Map([
 ['ねこぴたり｜猫の神経衰弱','Nekopitari | Cat Memory Game'],
 ['スタート画面','Start screen'],['ねこぴたり。めくって、覚えて、ぴたり。猫と楽しむ、小さな記憶のゲーム。','Nekopitari. Flip, remember, match. A little memory game with cats.'],
 ['スタート','Start'],['設定','Settings'],['遊び方','How to play'],['戻る','Back'],
 ['プライバシー・お問い合わせ','Privacy & contact'],['プライバシーについて','About privacy'],
 ['本ゲームはログイン不要です。難易度・挑戦条件別のベスト記録と音・拡大の設定は、お使いのブラウザ内に保存します。ゲーム独自の分析ツールや広告は現在使用しておらず、記録を運営者へ送信する機能はありません。','No sign-in is required. Best scores by difficulty and challenge options, sound settings and zoom preferences are saved in your browser. The game currently uses no game-specific analytics or advertising and does not send your scores to the operator.'],
 ['ブラウザのサイトデータを削除すると記録や設定も消える場合があります。配信サービス（GitHub Pages）では、アクセスに伴いIPアドレス等が処理される場合があります。','Deleting browser site data may remove scores and settings. The hosting service (GitHub Pages) may process IP addresses and other information when you access the site.'],
 ['広告を導入する際は、利用するサービスに合わせて本案内を更新します。','This notice will be updated for any advertising services introduced in the future.'],
 ['制作・運営：月の小さな灯り','Created and operated by Moon Akari'],
 ['ご意見・不具合のご連絡は公式ホームページのお問い合わせ窓口へお願いします。','Please use the contact page on our official website for feedback or bug reports.'],
 ['公式ホームページ・お問い合わせ','Official website & contact'],
 ['難易度を選び、裏向きのカードを2枚めくります。','Choose a difficulty and flip two face-down cards.'],
 ['数字とマークが同じカードを揃えましょう。違ったら裏に戻ります。全部揃えばクリアです。','Match cards with the same rank and suit. A mismatch turns face down again. Match every pair to win.'],
 ['2枚で1手。通常モードは時間制限なし。挑戦モードでは5分制限、お手つき制限、開始前公開を選べます。5分制限はカードを選べるようになった時点から始まります。計時開始後は長押し・拡大・設定画面でも時間が進みます。旧バージョンの最短時間は参考記録として保存し、新しい計測方法で最短時間を記録します。','Two flips count as one move. Normal mode has no time limit. Challenge mode offers a five-minute timer, a mistake limit and a starting preview. The countdown begins when cards become selectable. Once timing starts, it continues during long presses, zoom and settings. Old best times remain as reference records; new best times use the updated timer.'],
 ['ホーム','Home'],['月の小さな灯り','Moon Akari'],['ねこぴたり','Nekopitari'],['めくって、覚えて、ぴたり。','Flip, remember, match.'],['猫と楽しむ、小さな記憶のゲーム。','A little memory game with cats.'],
 ['難易度','Difficulty'],['初級・12枚','Easy · 12 cards'],['中級・20枚','Medium · 20 cards'],['上級・30枚','Hard · 30 cards'],['挑戦・40枚','Challenge · 40 cards'],['挑戦・52枚','Challenge · 52 cards'],
 ['はじめる','Play'],['制限時間5分','5-minute limit'],['お手つき制限','Mistake limit'],['回数','Limit'],['開始前に5秒公開','5-second preview'],['同じ数字・マークのカードを2枚見つけよう。','Find two cards with the same rank and suit.'],['組','Pairs'],['手数','Moves'],['時間','Time'],['残り','Left'],['拡大表示を閉じる','Close enlarged card'],['カード盤面','Card board'],['もう一度','Play again'],['難易度選択','Choose difficulty'],
 ['カードを2枚選んでね。','Choose two cards.'],['5秒間、カードを覚えてね。','Memorize the cards for 5 seconds.'],['もう一度、探してみよう。','Try another pair.'],['はじめるを押してね。','Tap Play to begin.'],['難易度を選んで、はじめよう。','Choose a difficulty to begin.']
]);
const cardsUiReverse=new Map([...cardsUiDictionary].map(([ja,en])=>[en,ja]));
function cardUi(ja,en){return cardPreviewEnabled()&&cardPreviewLang==='en'?en:ja}
function cardsUiTranslate(raw,lang){const trimmed=raw.trim(),ja=cardsUiReverse.get(trimmed)??trimmed,value=lang==='en'?cardsUiDictionary.get(ja):cardsUiDictionary.has(ja)?ja:undefined;return value===undefined?raw:raw.replace(trimmed,value)}
function cardsApplyStatic(lang){
 if(!cardPreviewEnabled()||!document.body||!document.createTreeWalker)return;
 document.documentElement.lang=lang;
 document.documentElement.classList.toggle('cards-preview-en',lang==='en');
 document.title=cardsUiTranslate(document.title,lang);
 const walker=document.createTreeWalker(document.body,4);
 while(walker.nextNode()){const n=walker.currentNode,p=n.parentElement;if(p&&!p.closest('script,style,#board,#zoom-card,#card-language-preview'))n.nodeValue=cardsUiTranslate(n.nodeValue,lang)}
 for(const el of document.querySelectorAll('[aria-label],img[alt]')){
  if(el.closest('#board,#zoom-card img,#card-language-preview'))continue;
  for(const attr of ['aria-label','alt'])if(el.hasAttribute(attr))el.setAttribute(attr,cardsUiTranslate(el.getAttribute(attr),lang));
 }
}

const $=id=>document.getElementById(id), deck=[...['A','2','3','4','5','6','7','8','9','10','J','Q','K'].flatMap(r=>['S','H','D','C'].map(s=>r+s))];
const key='moon-cards-v1';let saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{};let sound=saved.sound!==false,items=[],first=null,locked=false,moves=0,matched=0,started=0,elapsed=0,timer=null,pending=null,active=false,audio,startedWall=null, maxClockMs=0;
function persist(){try{localStorage.setItem(key,JSON.stringify(saved))}catch{}}
const cardLanguageKey='moon-cards-language-v1';let cardPreviewLang='ja',cardLanguageWriteFailed=false;try{if(localStorage.getItem(cardLanguageKey)==='en')cardPreviewLang='en'}catch{}
function cardPreviewEnabled(){return true}
function cardLabelPreview(b,face){return cardPreviewEnabled()?memoryCardLabel({cardId:b.dataset.card,index:Number(b.dataset.previewIndex),face,language:cardPreviewLang}):null}
function previewLabel(b,face,fallback){b.setAttribute('aria-label',cardLabelPreview(b,face)??fallback)}
function syncCardPreviewControls(){
 if(!cardPreviewEnabled())return;
 for(const lang of ['ja','en']){const b=$('card-lang-'+lang);b.disabled=active;b.setAttribute('aria-pressed',String(cardPreviewLang===lang));}
 const caption=$('card-language-caption');if(caption)caption.textContent=active?cardUi('ゲーム終了後に言語を変更できます。','Language can be changed after this game.'):cardLanguageWriteFailed?cardUi('言語設定を保存できませんでした。','Language preference could not be saved.'):cardUi('表示言語：日本語','Language: English');
}
function updateCardPreviewLanguage(lang){
 if(!cardPreviewEnabled()||!['ja','en'].includes(lang))return false;
 if(active){syncCardPreviewControls();return false;}
 try{localStorage.setItem(cardLanguageKey,lang);if(localStorage.getItem(cardLanguageKey)!==lang)throw Error('language save failed');cardLanguageWriteFailed=false;}catch{cardLanguageWriteFailed=true;syncCardPreviewControls();return false;}
 cardPreviewLang=lang;cardsApplyStatic(lang);zoomUI();soundUI();update();best();
 syncCardPreviewControls();
 return true
}

function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function fmt(t){return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')}
let challenge={timed:false,limit:0,preview:false}, misses=0,maxStreak=0,previewing=false,zoom=saved.zoom===true,zoomTimer=null,zoomAt=null;
function isHard(){return Number($('level').value)>=20}
function options(){return isHard()?{timed:$('timed').checked===true,limit:$('limited').checked?Number($('miss-limit').value):0,preview:$('preview').checked===true}:{timed:false,limit:0,preview:false}}
function recordKey(){const c=options();return 'best'+$('level').value+(isHard()?`-t${+c.timed}-m${c.limit}-p${+c.preview}`:'')}
function challengeUI(){$('challenge').hidden=!isHard();$('miss-limit').disabled=!$('limited').checked;if(!active){challenge=options();update()}best()}
function zoomUI(){$('zoom-toggle').textContent=cardUi('拡大：','Zoom: ')+(zoom?'ON':'OFF');$('zoom-toggle').setAttribute('aria-pressed',String(zoom))}
function closeZoom(){clearTimeout(zoomTimer);zoomTimer=null;$('zoom-card').hidden=true;if(cardPreviewEnabled()){$('zoom-image').alt='';$('zoom-caption').hidden=true;$('zoom-caption').textContent='';}zoomAt=null}
function showZoom(b){if(!zoom)return;closeZoom();$('zoom-image').src='game-assets/'+b.dataset.card+'.webp';$('zoom-card').hidden=false;if(cardPreviewEnabled()){const label=cardLabelPreview(b,'up')||'';$('zoom-image').alt=label;$('zoom-caption').textContent=label;$('zoom-caption').hidden=false;}zoomAt=performance.now();zoomTimer=setTimeout(closeZoom,1200)}
// Measure real elapsed time, including zoom, settings and suspended callbacks.
function clockMs(){if(startedWall===null)return 0;maxClockMs=Math.max(maxClockMs,performance.now()-started,Date.now()-startedWall,0);return maxClockMs}
function tick(){if(!active||startedWall===null)return;elapsed=Math.floor(clockMs()/1000);update();if(challenge.timed&&elapsed>=300)finish(false,'時間切れ')}
function beginClock(){if(startedWall===null){started=performance.now();startedWall=Date.now();maxClockMs=0;timer=setInterval(tick,250)}}
function update(){ $('mode-label').textContent=isHard()?cardUi('挑戦モード・'+Number($('level').value)*2+'枚','Challenge · '+Number($('level').value)*2+' cards'):'';$('mode-label').hidden=!isHard();$('pairs').textContent=matched+' / '+Number($('level').value);$('moves').textContent=moves;$('time').textContent=fmt(challenge.timed?Math.max(0,300-elapsed):elapsed);$('miss-stat').hidden=!challenge.limit;$('miss-left').textContent=Math.max(0,challenge.limit-misses)}
function best(){const b=saved[recordKey()];if(cardUi(false,true)){$('best').textContent=b?'Fewest moves: '+b.moves+' · Best time: '+(b.clockVersion===2?fmt(b.time):'Not recorded (old '+fmt(b.time)+')')+(isHard()?' · Best streak: '+(b.streak||0)+(b.perfect?' · No mistakes':''):''):'No records yet';return;}$('best').textContent=b?'最少手数 '+b.moves+' 回 ・ 最短時間 '+(b.clockVersion===2?fmt(b.time):'未記録（旧 '+fmt(b.time)+'）')+(isHard()?' ・ 最大連続 '+(b.streak||0)+(b.perfect?' ・ ノーミス達成':''):''):'まだ記録はありません'}
let music=saved.music!==false, streak=0, musicTimer=null, musicBus=null, musicStep=0, musicNext=0;
function soundUI(){$('sound').textContent=cardUi('効果音 ','Sound ')+(sound?'ON':'OFF');$('sound').setAttribute('aria-pressed',String(sound));$('music').textContent=cardUi('BGM ','Music ')+(music?'ON':'OFF');$('music').setAttribute('aria-pressed',String(music))}
function initAudio(){try{audio ||= new (window.AudioContext||window.webkitAudioContext)();audio.resume().catch(()=>{});return audio}catch{return null}}
function note(freq,t,d,volume,out,type='sine'){const o=audio.createOscillator(),g=audio.createGain();o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(volume,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(out);o.start(t);o.stop(t+d+.02)}
function tune(notes){if(!sound)return;try{if(!initAudio())return;const t=audio.currentTime;notes.forEach(([f,delay,d,v])=>note(f,t+delay,d,v,audio.destination))}catch{}}
function tone(f){tune([[f,0,.18,.035]])}
function flipSound(){tune([[392,0,.16,.045],[587.33,.045,.18,.045],[783.99,.09,.24,.035]])}
function matchSound(n){const k=Math.pow(2,Math.min(n-1,4)/12);tune([[523.25*k,0,.24,.055],[659.25*k,.075,.28,.05],[783.99*k,.15,.38,.045]])}
function winSound(){tune([[523.25,0,.18,.05],[523.25,.14,.18,.05],[659.25,.28,.2,.055],[783.99,.42,.65,.06],[1046.5,.42,.7,.035]])}
// Original eight-bar music-box loop, generated locally with Web Audio.
const melody=[[72,76,79,76,74,76,72,0],[71,74,79,74,76,74,71,0],[69,72,76,79,76,72,69,0],[67,72,76,74,72,69,67,0],[69,74,77,74,72,74,69,0],[71,74,79,81,79,74,71,0],[72,76,79,84,79,76,74,0],[71,74,77,79,76,74,72,0]], roots=[48,55,45,48,50,55,48,55];
function stopMusic(){clearInterval(musicTimer);musicTimer=null;if(musicBus&&audio){try{musicBus.gain.cancelScheduledValues(audio.currentTime);musicBus.gain.setTargetAtTime(0,audio.currentTime,.025)}catch{}}musicBus=null}
function startMusic(){if(!music||musicTimer!==null)return;try{if(!initAudio())return;musicBus=audio.createGain();musicBus.gain.value=.38;musicBus.connect(audio.destination);musicStep=0;musicNext=audio.currentTime+.08;const hz=n=>440*Math.pow(2,(n-69)/12);const tick=()=>{if(!musicBus||audio.state==='suspended')return;if(musicNext<audio.currentTime)musicNext=audio.currentTime+.04;while(musicNext<audio.currentTime+.2){const bar=Math.floor(musicStep/8)%8,i=musicStep%8,n=melody[bar][i];if(n)note(hz(n),musicNext,.34,.045,musicBus);if(i===0||i===4){note(hz(roots[bar]),musicNext,.65,.034,musicBus);note(hz(roots[bar]+7),musicNext+.04,.57,.019,musicBus)}musicStep++;musicNext+=.34}};tick();musicTimer=setInterval(tick,100)}catch{stopMusic()}}
function feedback(a,b){const label=streak>1?cardUi(streak+'連続！',streak+' in a row!'):cardUi('ぴたり！','Match!');$('status').textContent=label;for(const el of [a,b]){const fx=document.createElement('span');fx.className='pair-spark';fx.setAttribute('aria-hidden','true');fx.textContent='✧ ✦ ✧';el.append(fx)}const pop=$('match-pop');pop.textContent=label;pop.classList.remove('celebrate');void pop.offsetWidth;pop.classList.add('celebrate');}
function resultLock(on){for(const el of [$('board'),$('go-home'),$('zoom-toggle'),$('play-settings'),$('start'),$('level'),$('timed'),$('limited'),$('miss-limit'),$('preview')])el.inert=on}
function stop(){closeZoom();resultLock(false);previewing=false;clearInterval(timer);clearTimeout(pending);timer=pending=null;active=false;first=null;locked=false;started=0;startedWall=null;maxClockMs=0}
function start(){stop();$('play').classList.add('in-game');windowScroll();moves=matched=elapsed=streak=misses=maxStreak=0;challenge=options();$('match-pop').textContent='';$('match-pop').classList.remove('celebrate');startMusic();tune([[440,0,.18,.04],[659.25,.08,.25,.04],[880,.16,.3,.035]]);const n=Number($('level').value);items=shuffle(shuffle(deck.slice()).slice(0,n).flatMap(id=>[id,id]));const board=$('board');board.replaceChildren();board.dataset.level=String(n);board.style.setProperty('--cols',n===6?4:n===26?7:n===20?6:5);board.style.setProperty('--rows',n===6?3:n===10?4:n===26?8:n===20?7:6);board.style.setProperty('--wide-cols',n===6?6:n===10?10:n===15?10:n===20?10:13);board.style.setProperty('--wide-rows',n===6||n===10?2:n===15?3:4);$('level').disabled=true;$('result').hidden=true;$('status').textContent=cardUi('カードを2枚選んでね。','Choose two cards.');active=true;items.forEach((id,i)=>{const b=document.createElement('button');b.className='tile';b.style.setProperty('--deal',Math.min(i*23,600)+'ms');b.type='button';b.dataset.card=id;if(cardPreviewEnabled())b.dataset.previewIndex=String(i);previewLabel(b,'down',`カード ${i+1} 裏面`);const flip=document.createElement('span');flip.className='flip';for(const [file,cls] of [['back','back'],[id,'front']]){const im=document.createElement('img');im.src='game-assets/'+file+'.webp';im.className=cls;im.alt='';im.draggable=false;flip.append(im)}b.append(flip);b.addEventListener('click',()=>pick(b,i));board.append(b)});if(challenge.preview){previewing=true;locked=true;for(const b of board.children){b.classList.add('open');if(cardPreviewEnabled())previewLabel(b,'up','カード');}$('status').textContent=cardUi('5秒間、カードを覚えてね。','Memorize the cards for 5 seconds.');pending=setTimeout(()=>{for(const b of board.children){b.classList.remove('open');if(cardPreviewEnabled())previewLabel(b,'down','裏面のカード');}previewing=false;locked=false;pending=null;$('status').textContent=cardUi('カードを2枚選んでね。','Choose two cards.');if(challenge.timed)beginClock()},5000)}else if(challenge.timed)beginClock();update();best()}
function pick(b,i){if(!active||zoomAt!==null||locked||b.disabled||b===first)return;beginClock();if(challenge.timed&&clockMs()>=300000){finish(false,'時間切れ');return}b.classList.add('open');previewLabel(b,'up',`カード ${i+1} ${b.dataset.card}`);flipSound();if(!first){first=b;showZoom(b);return}const a=first;first=null;moves++;locked=true;update();if(a.dataset.card===b.dataset.card){matched++;streak++;maxStreak=Math.max(maxStreak,streak);for(const el of [a,b]){el.classList.add('matched');el.disabled=true;previewLabel(el,'matched',el.dataset.card+' 揃いました')}matchSound(streak);feedback(a,b);locked=false;update();if(matched===Number($('level').value))finish();else showZoom(b)}else{streak=0;misses++;update();if(challenge.limit&&misses>=challenge.limit){finish(false,'お手つき制限に到達');return}showZoom(b);$('status').textContent=cardUi('もう一度、探してみよう。','Try another pair.');pending=setTimeout(()=>{for(const el of [a,b]){el.classList.remove('open');previewLabel(el,'down','裏面のカード')}locked=false;pending=null},zoom?1450:1100)}}
function finish(won=true,reason=""){closeZoom();elapsed=Math.floor(clockMs()/1000);if(challenge.timed&&elapsed>=300){won=false;reason='時間切れ';elapsed=300}stop();resultLock(true);update();$('match-pop').classList.remove('celebrate');$('match-pop').textContent='';$('result-title').textContent=won?cardUi('CLEAR！','CLEAR!'):cardUi('挑戦終了','Challenge ended');if(!won){$('level').disabled=false;$('summary').textContent=cardUi(reason+`・${matched}組 / ${$('level').value}組・${moves}手`,(reason==='時間切れ'?'Time is up':reason==='お手つき制限に到達'?'Mistake limit reached':reason)+` · ${matched}/${$('level').value} pairs · ${moves} moves`);$('new-best').textContent='';$('result').hidden=false;$('status').textContent='';stopMusic();return}const k=recordKey(),b=saved[k];saved[k]={moves:b?Math.min(b.moves,moves):moves,time:b?.clockVersion===2?Math.min(b.time,elapsed):elapsed,clockVersion:2,...(b?.clockVersion===2&&b.legacyTime!==undefined?{legacyTime:b.legacyTime}:b&&b.clockVersion!==2?{legacyTime:b.time}:{}),...(isHard()?{streak:Math.max(b?.streak||0,maxStreak),perfect:(b?.perfect||false)||misses===0}: {})};persist();best();$('level').disabled=false;$('summary').textContent=cardUi(`${moves} 手・${fmt(elapsed)} でクリア！`,`Cleared in ${moves} moves · ${fmt(elapsed)}!`);$('new-best').textContent=(!b||moves<b.moves||b.clockVersion!==2||elapsed<b.time)?cardUi('自己ベスト更新！','New personal best!'):'';$('result').hidden=false;$('status').textContent='';$('match-pop').classList.remove('celebrate');$('match-pop').textContent='';stopMusic();winSound()}
$('start').onclick=()=>{if(!active||confirm(cardUi('今のゲームを終了して、新しく始めますか？','End this game and start a new one?')))start()};$('again').onclick=start;$('sound').onclick=()=>{sound=!sound;saved.sound=sound;persist();soundUI();if(sound)tone(600)};$('music').onclick=()=>{music=!music;saved.music=music;persist();soundUI();if(music)startMusic();else stopMusic()};$('level').onchange=()=>{stop();challenge=options();misses=0;challengeUI();$('board').replaceChildren();$('result').hidden=true;matched=moves=elapsed=0;update();best();$('status').textContent=cardUi('はじめるを押してね。','Tap Play to begin.')};soundUI();challengeUI();zoomUI();update();

let menuFrom='home';function windowScroll(){if(typeof window!=='undefined'&&window.scrollTo)window.scrollTo(0,0)}function showView(id){windowScroll();for(const v of ['home','play','settings-panel','help-panel'])$(v).hidden=v!==id}function openMenu(id,from){menuFrom=from;if(from==='play'){closeZoom();tick()}stopMusic();showView(id);syncCardPreviewControls()}$('enter').onclick=()=>{tone(659);startMusic();showView('play')};$('home-settings').onclick=()=>openMenu('settings-panel','home');$('home-help').onclick=()=>openMenu('help-panel','home');$('play-settings').onclick=()=>openMenu('settings-panel','play');$('settings-close').onclick=()=>{showView(menuFrom);if(menuFrom==='play'){tick();if($('result').hidden)startMusic()}};$('help-close').onclick=()=>showView(menuFrom);$('go-home').onclick=()=>{if(active&&!confirm(cardUi('今のゲームを終了してホームに戻りますか？','End this game and return home?')))return;stop();$('level').disabled=false;challenge=options();misses=0;$('board').replaceChildren();$('result').hidden=true;matched=moves=elapsed=0;update();best();$('status').textContent=cardUi('難易度を選んで、はじめよう。','Choose a difficulty to begin.');$('play').classList.remove('in-game');showView('home');stopMusic()};

if(typeof document.addEventListener==='function'){document.addEventListener('visibilitychange',()=>{tick();if(document.hidden)stopMusic();else if(!$('play').hidden&&$('result').hidden)startMusic()});}

$('result-home').onclick=()=>$('go-home').onclick();$('choose-level').onclick=()=>{stop();$('play').classList.remove('in-game');challenge=options();misses=0;$('board').replaceChildren();$('result').hidden=true;matched=moves=elapsed=0;update();best();$('status').textContent=cardUi('難易度を選んで、はじめよう。','Choose a difficulty to begin.');startMusic();windowScroll()};

$('zoom-toggle').onclick=()=>{zoom=!zoom;saved.zoom=zoom;persist();closeZoom();zoomUI()};$('zoom-card').onclick=closeZoom;for(const id of ['timed','limited','miss-limit','preview'])$(id).onchange=challengeUI;

// Disable native hold menus and image dragging on the game surface only.
for(const el of [$('board'),$('zoom-card')]){for(const type of ['contextmenu','dragstart','selectstart'])el.addEventListener(type,event=>event.preventDefault());}

if(cardPreviewEnabled()){const panel=$('card-language-preview');panel.hidden=false;cardsApplyStatic(cardPreviewLang);zoomUI();soundUI();update();best();syncCardPreviewControls();$('card-lang-ja').onclick=()=>updateCardPreviewLanguage('ja');$('card-lang-en').onclick=()=>updateCardPreviewLanguage('en');}
