/* ====== EXTRAS: unit tests, final exam, writing, self-check, notebook, progress, reference, about ====== */
let XS=Object.assign({tests:{},final:[],writing:{},cando:{},shadow:{},lchk:{},passed:{},notebook:[],goal:0,theme:'auto',zoom:1,me:'prog',ref:0},store.get('x',{}));
const saveX=()=>store.set('x',XS);
const dateStr=n=>new Date(n*864e5).toISOString().slice(0,10);
const SHADOW='Play any French video or podcast (slow French, news for learners, a vlog). Pause after each sentence and repeat it immediately, copying rhythm, liaisons and melody. Do 10 minutes. Then write 3 new words you heard. This trains your ear and mouth together.';
function applyTheme(){let t=XS.theme;if(t==='auto')t=(window.matchMedia&&matchMedia('(prefers-color-scheme:dark)').matches)?'dark':'light';
 document.documentElement.dataset.theme=t;const a=$('#app');if(a)a.style.zoom=XS.zoom}
function recLchk(id,pct){const o=XS.lchk[id]||{best:0,n:0};o.last=pct;o.best=Math.max(o.best,pct);o.n++;XS.lchk[id]=o;saveX()}
const backTo=()=>`<button class="ghost" id="xback">Back</button>`;
let SUB=null,TS=null,SHT=null;
function goSub(k,u,from){SUB={k,u,from:from||'home'};TS=null;go('work')}
VIEWS.work=()=>{if(!SUB){go('home');return}
 if(SUB.k==='test'||SUB.k==='final')viewTest();else if(SUB.k==='write')viewWrite();else viewCando();
 const b=$('#xback');if(b)b.onclick=()=>{TS=null;go(SUB.from)}};
/* ---- unit test and final exam ---- */
const altAns=e=>e.replace(/\([^)]*\)/g,'').split(/[,;\/]/).map(x=>strip(x).replace(/^to /,'').trim()).filter(Boolean);
const frKey=f=>f.replace(/^(le |la |les |l'|un\/une |un |une )/,'');
function matchAns(typed,e){const t=strip(typed).replace(/^to /,'').trim();if(!t)return false;return altAns(e).some(a=>a===t||(a.length>=5&&t.length>=4&&sim(t,a)>=0.86))}
function viewTest(){const m=main(),fin=SUB.k==='final',items=fin?D.final:D.tests[SUB.u-1],N=items.length,name=fin?'Final exam':'Unit '+SUB.u+' test';
 const pass=fin?36:16,hist=fin?XS.final:(XS.tests[SUB.u]||[]);
 if(!TS){const best=hist.reduce((a,h)=>Math.max(a,h.s),0);
  m.innerHTML=`<div class="card"><h2>${name}</h2><p>${fin?'40 words from the 2,500 most common. Take it after Unit 7, or at any point to see where you stand. 36 or more is excellent; under 28, revisit the units where your lesson checks were weakest.':'20 words from this unit. Close the Student\'s Book and write the English meaning of each word. 16 or more out of 20 (80%) means you may move on.'}</p>
  <p class="mut">Type the meaning. Answers are marked against the Answer Key. If your answer is right but worded differently, you can count it yourself.</p>
  <div class="row"><button id="xgo">Start the ${fin?'exam':'test'}</button>${backTo()}</div></div>
  ${hist.length?`<div class="card"><h2>Your attempts</h2><div class="mut">Best: ${best} / ${N}</div>${hist.slice().reverse().map(h=>`<div class="wl"><div class="a"><b>${h.s} / ${N}</b> <span class="mut">${h.d}</span></div><span class="${h.s>=pass?'ok':'bad'}">${h.s>=pass?(fin?'Excellent':'Passed'):'Below the line'}</span></div>`).join('')}</div>`:''}`;
  $('#xgo').onclick=()=>{TS={i:0,score:0,wrong:[],res:null};viewTest()};return}
 if(TS.i>=N){const s=TS.score,pct=Math.round(s/N*100);
  if(!TS.saved){TS.saved=1;bump('q');const rec={s,d:dateStr(today())};if(fin)XS.final.push(rec);else{(XS.tests[SUB.u]=XS.tests[SUB.u]||[]).push(rec);if(s>=pass&&!XS.passed[SUB.u])XS.passed[SUB.u]=today()}
   TS.wrong.forEach(it=>{const w=byFr.get(frKey(it.f));if(w){const c=ensure(w.n);c.s=1;c.l++;c.r=0;c.i=0;c.d=today()}});saveSrs();saveX()}
  const msg=fin?(s>=36?'Excellent.':s>=28?'Good. Revisit the lessons you missed, then retake it.':'Revisit the units where your lesson checks were weakest, then retake it.'):(s>=pass?'You passed. Tick the can-do list and move on to the next unit.':'Below 80%. Look at the lessons you scored lowest on, revisit them, and retest in a few days.');
  m.innerHTML=`<div class="card" style="text-align:center"><h2>${s} / ${N} (${pct}%)</h2><p>${msg}</p><div class="row" style="justify-content:center"><button id="xre">Try again</button>${!fin&&s>=pass?`<button class="ghost" id="xcd">Can-do check</button>`:''}${backTo()}</div></div>
  ${TS.wrong.length?`<div class="card"><h2>Review these</h2><div class="mut">They are back in your flashcards.</div>${TS.wrong.map(it=>`<div class="wl">${audioBtn(it.f)}<div class="a"><b>${esc(it.f)}</b> · ${esc(it.e)}${it.typed?`<br><span class="mut">You wrote: ${esc(it.typed)}</span>`:''}</div></div>`).join('')}</div>`:''}`;
  $('#xre').onclick=()=>{TS=null;viewTest()};if($('#xcd'))$('#xcd').onclick=()=>{goSub('cando',SUB.u,SUB.from)};return}
 const it=items[TS.i];
 m.innerHTML=`<div class="mut">${name} · ${TS.i+1} / ${N}</div><div class="bar"><i style="width:${TS.i/N*100}%"></i></div>
 <div class="card" style="margin-top:10px"><div class="mut">Write the English meaning</div><h2 style="font-size:28px;margin:4px 0 10px">${esc(it.f)} ${audioBtn(it.f)}</h2>
 <div class="row"><input id="ty" autocomplete="off" autocapitalize="off" placeholder="English meaning"><button id="ck">Check</button></div><div id="qfb"></div></div>`;
 const ty=$('#ty');ty.focus();
 const next=()=>{TS.i++;viewTest()};
 const check=()=>{if(ty.disabled)return;const v=ty.value,ok=matchAns(v,it.e);ty.disabled=true;$('#ck').style.display='none';
  if(ok){TS.score++;$('#qfb').innerHTML=`<div class="fb ok">Correct. <span class="mut">${esc(it.e)}</span></div><button id="nx" style="margin-top:8px;width:100%">Next</button>`;$('#nx').onclick=next;setTimeout(()=>{const n=$('#nx');n&&n.focus()},200)}
  else{const rec={f:it.f,e:it.e,typed:v.trim()};TS.wrong.push(rec);
   $('#qfb').innerHTML=`<div class="fb bad">Answer: <b>${esc(it.e)}</b></div><div class="row" style="margin-top:8px"><button class="ghost" id="xok">My answer is also right</button><button id="nx" class="grow">Next</button></div>`;
   $('#xok').onclick=()=>{TS.score++;TS.wrong=TS.wrong.filter(x=>x!==rec);$('#xok').remove();$('#qfb').firstChild.className='fb ok';$('#qfb').firstChild.innerHTML='Counted as correct. <span class="mut">'+esc(it.e)+'</span>'};
   $('#nx').onclick=next;setTimeout(()=>{const n=$('#nx');n&&n.focus()},200)}};
 $('#ck').onclick=check;ty.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();check()}};say(it.f)}
/* ---- writing task, shadowing, dialogue ---- */
function viewWrite(){const u=SUB.u,w=D.writing[u-1],d=D.days[u-1],m=main();
 const o=XS.writing[u]=XS.writing[u]||{t:'',c:[],done:false},chk=(w.check||'').match(/[^.]+\.?/g).map(s=>s.trim()).filter(Boolean);
 const sh=XS.shadow[u]=XS.shadow[u]||{n:0,d:[0,0,0]};
 const cnt=t=>{const words=(t.trim().match(/\S+/g)||[]).length,sent=(t.match(/[^.!?…]+[.!?…]+|[^.!?…]+$/g)||[]).filter(s=>s.trim()).length;return words+' words · '+sent+' sentences'};
 m.innerHTML=`<div class="card"><h2>Unit ${u}: writing task</h2><p><b>${esc(w.task)}</b></p><div class="mut">Checklist (tick each one when your text does it)</div>
 ${chk.map((c,i)=>`<label class="row" style="margin:6px 0"><input type="checkbox" style="width:auto" data-c="${i}" ${o.c[i]?'checked':''}> <span>${esc(c)}</span></label>`).join('')}
 <textarea id="wt" rows="9" style="margin-top:8px" placeholder="Write here. Your draft is saved on this device.">${esc(o.t)}</textarea>
 <div class="mut" id="wc" style="margin:4px 0 8px">${cnt(o.t)}</div>
 <div class="row"><button class="ghost" id="wl">Listen to my text</button><label class="row"><input type="checkbox" id="wd" style="width:auto" ${o.done?'checked':''}> Writing task done</label></div>
 <p class="mut" style="margin:8px 0 0">Read your text aloud, then copy any mistake into your notebook (Me, Notebook).</p></div>
 <div class="card"><h2>10-minute shadowing routine</h2><p>${esc(SHADOW)}</p>
 <div class="row"><span id="shT" style="font-size:28px;font-weight:700;color:var(--c)">10:00</span><button id="shGo">Start</button><button class="ghost" id="shDone">I did it (${sh.n} so far)</button></div></div>
 <div class="card"><h2>Dialogue practice</h2><p>Read the dialogue aloud 3 times, cover the French and re-say it from the English, then replay it with your own details.</p>
 <div class="row">${[0,1,2].map(i=>`<label class="row"><input type="checkbox" data-r="${i}" style="width:auto" ${sh.d[i]?'checked':''}> Time ${i+1}</label>`).join('')}<button class="ghost" id="xdlg">Open the dialogue</button></div></div>
 <div class="row">${backTo()}<button class="ghost" id="xspk">Speaking task</button></div>`;
 let sv=0;$('#wt').oninput=e=>{o.t=e.target.value;$('#wc').textContent=cnt(o.t);clearTimeout(sv);sv=setTimeout(saveX,400)};
 document.querySelectorAll('[data-c]').forEach(x=>x.onchange=()=>{o.c[+x.dataset.c]=x.checked;saveX()});
 $('#wd').onchange=e=>{o.done=e.target.checked;saveX()};$('#wl').onclick=()=>{if(o.t.trim())say(o.t)};
 document.querySelectorAll('[data-r]').forEach(x=>x.onchange=()=>{sh.d[+x.dataset.r]=x.checked?1:0;saveX()});
 $('#xdlg').onclick=()=>{SPK.mode='dlg';SPK.dlg=u-1;SPK.li=0;go('speak')};$('#xspk').onclick=()=>{SPK.mode='drill';go('speak')};
 clearInterval(SHT);let left=600;$('#shGo').onclick=()=>{clearInterval(SHT);left=600;$('#shGo').textContent='Restart';
  SHT=setInterval(()=>{if(TAB!=='work'||!$('#shT')){clearInterval(SHT);return}left--;$('#shT').textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0');if(left<=0){clearInterval(SHT);$('#shT').textContent='Done'}},1000)};
 $('#shDone').onclick=()=>{sh.n++;saveX();$('#shDone').textContent='I did it ('+sh.n+' so far)'}}
/* ---- can-do self-check ---- */
function viewCando(){const u=SUB.u,d=D.days[u-1],m=main(),a=XS.cando[u]=XS.cando[u]||[];
 const best=(XS.tests[u]||[]).reduce((x,h)=>Math.max(x,h.s),0),yes=d.goals.filter((g,i)=>a[i]===2).length,mostly=d.goals.filter((g,i)=>a[i]>=1).length;
 const adv=best>=16&&yes>=3?'Ready to move on.':best<16?'Score 16 or more on the unit test first, then tick mostly "Yes!".':'Revisit the lessons you are unsure about and test again.';
 m.innerHTML=`<div class="card"><h2>Unit ${u} self-check</h2><p class="mut">Be honest. Score 80% or more on the unit test and tick mostly "Yes!" to move on. Otherwise revisit the lessons you are unsure about.</p>
 <div class="mut">Unit test best: ${best?best+' / 20':'not taken yet'}</div><h3>I can...</h3>
 ${d.goals.map((g,i)=>`<div style="padding:8px 0;border-bottom:1px solid var(--line)"><div>${esc(g)}</div><div class="row" style="margin-top:4px">${['Not yet','Mostly','Yes!'].map((l,k)=>`<span class="chip ${a[i]===k?'on':''}" data-i="${i}" data-k="${k}">${l}</span>`).join('')}</div></div>`).join('')}
 <p style="margin:10px 0 4px"><b>${yes} Yes!, ${mostly-yes} Mostly.</b> ${adv}</p><div class="row">${backTo()}<button class="ghost" id="xut">Take the unit test</button></div></div>`;
 document.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>{a[+x.dataset.i]=+x.dataset.k;saveX();viewCando();const b=$('#xback');if(b)b.onclick=()=>go(SUB.from)});
 $('#xut').onclick=()=>goSub('test',u,SUB.from)}
/* ====== REF (Quick Sheets) ====== */
const REFHEAD=new Set(['Symbol','Masculine','Verb','Tense','Word','Connector','French','Sound-alikes']);
function sheetHTML(s){return `<div class="card"><h2>${esc(s.title)}</h2><div class="mut" style="margin-bottom:6px">${esc(s.sub)}</div>${s.blocks.map(b=>{
 if(b.t==='h')return `<h3>${esc(b.x)}</h3>`;if(b.t==='p')return `<p style="margin:6px 0">${esc(b.x)}</p>`;
 let rows=b.rows,head=null;if(REFHEAD.has(rows[0][0])||(rows[0][0]===''&&0)){head=rows[0];rows=rows.slice(1);const n=Math.max(...rows.map(r=>r.length));if(head.length<n)head=['',...head]}
 else if(rows[0][0]==='Masculine'){}
 const au=c=>head&&['Example','Word','Connector','French','Verb'].includes(head[c]);
 return `<div class="xtw"><table class="xt">${head?`<thead><tr>${head.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead>`:''}<tbody>${rows.map(r=>`<tr>${r.map((c,i)=>`<td class="${!head&&i===0?'k':''}">${esc(c)}${au(i)?' '+audioBtn(c.replace(/ \(.*/,'')):''}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`}).join('')}</div>`}
VIEWS.ref=()=>{const S=D.sheets,i=Math.min(XS.ref,S.length-1),m=main();
 m.innerHTML=`<div class="card"><h2>Quick sheets</h2><div class="mut">One-page references to keep next to you while you study.</div><div style="margin-top:6px">${S.map((s,k)=>`<span class="chip ${k===i?'on':''}" data-s="${k}">${k+1}. ${esc(s.title)}</span>`).join('')}<span class="chip" id="rph">8-9. Survival phrases</span></div></div>${sheetHTML(S[i])}`;
 document.querySelectorAll('[data-s]').forEach(x=>x.onclick=()=>{XS.ref=+x.dataset.s;saveX();VIEWS.ref();window.scrollTo(0,0)});$('#rph').onclick=()=>go('phrases')};
/* ====== ME ====== */
const ME_TABS=[['prog','Progress'],['stats','Stats'],['mist','Notebook'],['log','Log'],['set','Settings'],['about','About']];
const meLessonAvg=u=>{const v=LS.filter(l=>l.u===u&&XS.lchk[l.id]).map(l=>XS.lchk[l.id].best);return v.length?Math.round(v.reduce((a,b)=>a+b,0)/v.length)+'%':'-'};
const tick=x=>x?'Yes':'-';
function bestStreak(){const ks=Object.keys(STAT.log).map(Number).sort((a,b)=>a-b);let b=0,r=0,p=null;for(const k of ks){r=(p!==null&&k===p+1)?r+1:1;b=Math.max(b,r);p=k}return b}
const ME={};
ME.prog=()=>{const c=counts(),doneN=Object.keys(SET.done).length,fin=XS.final,fb=fin.reduce((a,h)=>Math.max(a,h.s),0);
 return `<div class="card"><h2>Progress chart</h2><div class="mut">Tick a lesson when you have studied it and passed its lesson check. Tap a square to tick or untick it.</div>
 ${D.days.map((d,i)=>{const u=i+1,ls=LS.filter(l=>l.u===u);return `<div class="xg"><span class="xgl" style="color:${uc(d.color)}">Unit ${u}</span><div class="xgs">${ls.map(l=>`<button class="sq ${SET.done[l.id]?'on':''}" style="${SET.done[l.id]?'background:'+uc(d.color)+';border-color:'+uc(d.color):''}" data-sq="${l.id}" title="Lesson ${lcode(l)} ${esc(l.name)}" aria-label="Lesson ${lcode(l)}"></button>`).join('')}</div></div>`}).join('')}
 <div class="mut" style="margin-top:8px">${doneN} of ${LS.length} lessons ticked · ${c.seen} of ${W.length} words started · ${c.mature} mastered</div></div>
 <div class="card"><h2>Unit results</h2><div class="xtw"><table class="xt"><thead><tr><th>Unit</th><th>Lessons</th><th>Checks avg.</th><th>Grammar</th><th>Reading</th><th>Speaking</th><th>Writing</th><th>Test /20</th><th>Can-do</th><th>Passed on</th></tr></thead><tbody>
 ${D.days.map((d,i)=>{const u=i+1,ls=LS.filter(l=>l.u===u),t=(XS.tests[u]||[]).reduce((a,h)=>Math.max(a,h.s),0),cd=XS.cando[u]||[],yes=cd.filter(x=>x===2).length;
  return `<tr><td class="k">Unit ${u}</td><td>${ls.filter(l=>SET.done[l.id]).length}/${ls.length}</td><td>${meLessonAvg(u)}</td><td>${tick(SET.steps[u+'-g'])}</td><td>${tick(SET.steps[u+'-r'])}</td><td>${tick(SET.steps[u+'-s'])}</td><td>${tick((XS.writing[u]||{}).done)}</td><td>${t?'<b class="'+(t>=16?'ok':'bad')+'">'+t+'</b>':'-'}</td><td>${cd.length?yes+'/'+d.goals.length:'-'}</td><td>${XS.passed[u]?dateStr(XS.passed[u]):'-'}</td></tr>`}).join('')}</tbody></table></div>
 <div class="row" style="margin-top:8px">${D.days.map((d,i)=>`<button class="ghost" data-ut="${i+1}">Unit ${i+1} test</button>`).join('')}</div></div>
 <div class="card"><h2>Final exam</h2><div class="mut">40 words from the 2,500 most common. ${fin.length?'Best: '+fb+' / 40 ('+fin.length+' attempt'+(fin.length>1?'s':'')+').':'Not taken yet.'}</div><div class="row" style="margin-top:8px"><button id="xfin">Take the final exam</button></div></div>
 <div class="card"><h2>Honest scoring guide</h2><p style="margin:0">90 to 100% on a set: move on and keep it in your reviews. 80 to 89%: fix the mistakes in your notebook, then move on. Below 80% on a unit test: revisit that unit's lessons, then retest. It is faster than rushing ahead and forgetting. After the final exam, re-record your Unit 1 monologue and compare.</p></div>`};
ME.prog.wire=()=>{document.querySelectorAll('[data-sq]').forEach(x=>x.onclick=()=>{const id=x.dataset.sq;if(SET.done[id])delete SET.done[id];else SET.done[id]=1;saveSet();VIEWS.me()});
 document.querySelectorAll('[data-ut]').forEach(x=>x.onclick=()=>goSub('test',+x.dataset.ut,'me'));$('#xfin').onclick=()=>goSub('final',0,'me')};
ME.stats=()=>{const c=counts(),t=today(),lg=STAT.log[t]||{n:0,r:0,q:0},days=[];for(let i=13;i>=0;i--){const k=t-i,l=STAT.log[k];days.push({k,v:l?l.n+l.r:0})}
 const mx=Math.max(1,...days.map(d=>d.v)),started=W.filter(w=>SRS[w.n]&&SRS[w.n].s),learning=started.filter(w=>SRS[w.n].i<21).length;
 const totQ=Object.values(STAT.log).reduce((a,l)=>a+(l.q||0),0),totR=Object.values(STAT.log).reduce((a,l)=>a+(l.r||0)+(l.n||0),0);
 return `<div class="card"><h2>Your numbers</h2><div class="grid"><div class="stat"><b>${STAT.streak}</b>day streak</div><div class="stat"><b>${bestStreak()}</b>best streak</div><div class="stat"><b>${totR}</b>cards studied</div><div class="stat"><b>${totQ}</b>quizzes and tests</div></div></div>
 <div class="card"><h2>Today</h2><div class="mut">${lg.n} new cards · ${lg.r} reviews · ${lg.q} quizzes</div>${XS.goal?`<div class="bar" style="margin-top:6px"><i style="width:${Math.min(100,Math.round(lg.n/XS.goal*100))}%"></i></div><div class="mut">Daily goal: ${Math.min(lg.n,XS.goal)} of ${XS.goal} new cards${lg.n>=XS.goal?'. Goal reached.':''}</div>`:'<div class="mut">No daily goal set. You can set one in Settings. It is optional.</div>'}</div>
 <div class="card"><h2>Last 14 days</h2><div class="xb">${days.map(d=>`<div class="xbc" title="${dateStr(d.k)}: ${d.v}"><i style="height:${Math.round(d.v/mx*100)}%"></i><span>${'SMTWTFS'[new Date(d.k*864e5).getUTCDay()]}</span></div>`).join('')}</div><div class="mut">Cards studied per day (new plus reviews).</div></div>
 <div class="card"><h2>Your words</h2><div class="grid"><div class="stat"><b>${c.seen}</b>started</div><div class="stat"><b>${learning}</b>learning</div><div class="stat"><b>${c.mature}</b>mastered</div><div class="stat"><b>${c.due}</b>due today</div></div>
 <h3>By unit</h3>${D.days.map((d,i)=>{const uw=unitWords(i+1).filter(w=>!w.vul),s=uw.filter(w=>SRS[w.n]&&SRS[w.n].s).length,ma=uw.filter(w=>SRS[w.n]&&SRS[w.n].i>=21).length;return `<div style="margin:6px 0"><div class="row"><b style="color:${uc(d.color)}">Unit ${i+1}</b><span class="mut grow">${s} started · ${ma} mastered · ${uw.length} words</span></div><div class="bar"><i style="width:${Math.round(s/Math.max(1,uw.length)*100)}%;background:${uc(d.color)}"></i></div></div>`}).join('')}</div>`};
ME.mist=()=>{const miss=W.filter(w=>SRS[w.n]&&SRS[w.n].l>0&&!w.vul).sort((a,b)=>SRS[b.n].l-SRS[a.n].l).slice(0,30),nb=XS.notebook,open=nb.filter(x=>!x.fx).length;
 return `<div class="card"><h2>Mistake notebook</h2><div class="mut">Copy every mistake here, say the correct version aloud, and re-read the page weekly.</div>
 <div class="row" style="margin-top:8px"><label class="grow">My sentence or word<input id="nm" autocomplete="off"></label><label class="grow">Correct version<input id="nc" autocomplete="off"></label></div>
 <label style="display:block;margin-top:6px">Why (rule or trap)<input id="nw" autocomplete="off"></label><div class="row" style="margin-top:10px"><button id="na">Add to notebook</button></div></div>
 ${nb.length?`<div class="card"><h2>My notes</h2><div class="mut">${open} to fix · ${nb.length-open} fixed</div>${nb.map((x,i)=>`<div class="wl">${audioBtn(x.c)}<div class="a"><span class="mut">${esc(x.m)}</span><br><b>${esc(x.c)}</b>${x.w?`<br><span class="mut">${esc(x.w)}</span>`:''}</div><label class="mut"><input type="checkbox" style="width:auto" data-nf="${i}" ${x.fx?'checked':''}> fixed</label><button class="ghost" style="padding:3px 9px" data-nd="${i}" aria-label="Delete">x</button></div>`).join('')}</div>`:''}
 <div class="card"><h2>Words I miss most</h2><div class="mut">Collected automatically from your flashcards, quizzes and tests.</div>${miss.length?`<div class="row" style="margin:8px 0"><button id="nq">Quiz my mistakes</button></div>${miss.map(w=>`<div class="wl">${audioBtn(label(w))}<div class="a"><b class="${colClass(w)}">${esc(label(w))}</b> · ${esc(w.en)}</div><span class="mut">${SRS[w.n].l}x</span></div>`).join('')}`:'<p class="mut" style="margin:8px 0 0">Nothing yet. Words you get wrong will show up here.</p>'}</div>`};
ME.mist.wire=()=>{$('#na').onclick=()=>{const m=$('#nm').value.trim(),c=$('#nc').value.trim(),w=$('#nw').value.trim();if(!m&&!c)return;XS.notebook.unshift({m,c:c||m,w,fx:0,d:today()});saveX();VIEWS.me()};
 document.querySelectorAll('[data-nf]').forEach(x=>x.onchange=()=>{XS.notebook[+x.dataset.nf].fx=x.checked?1:0;saveX();VIEWS.me()});
 document.querySelectorAll('[data-nd]').forEach(x=>x.onclick=()=>{XS.notebook.splice(+x.dataset.nd,1);saveX();VIEWS.me()});
 if($('#nq'))$('#nq').onclick=()=>{QSCOPE='mist';store.set('qscope',QSCOPE);startQuiz('mix');go('quiz')}};
ME.log=()=>{const ks=Object.keys(STAT.log).map(Number).sort((a,b)=>b-a).slice(0,60);
 return `<div class="card"><h2>Review log</h2><div class="mut">Your last ${ks.length||0} study days.</div>${ks.length?`<div class="xtw"><table class="xt"><thead><tr><th>Date</th><th>New cards</th><th>Reviews</th><th>Quizzes</th><th>Total</th></tr></thead><tbody>${ks.map(k=>{const l=STAT.log[k];return `<tr><td class="k">${dateStr(k)}</td><td>${l.n||0}</td><td>${l.r||0}</td><td>${l.q||0}</td><td><b>${(l.n||0)+(l.r||0)}</b></td></tr>`}).join('')}</tbody></table></div>`:'<p class="mut" style="margin:8px 0 0">No study days yet.</p>'}</div>`};
ME.set=()=>`<div class="card"><h2>Look and feel</h2>
 <label style="display:block;margin-top:6px">Theme<select id="xth"><option value="auto">Match my device</option><option value="light">Light</option><option value="dark">Dark</option></select></label>
 <label style="display:block;margin-top:10px">Text size<select id="xzm"><option value="0.9">Small</option><option value="1">Normal</option><option value="1.15">Large</option><option value="1.3">Extra large</option></select></label></div>
 <div class="card"><h2>Daily goal (optional)</h2><div class="mut">New cards per day. Leave it at 0 for no goal. There is no timetable.</div><label style="display:block;margin-top:6px"><input id="xgl" type="number" min="0" max="200" value="${XS.goal}"></label></div>
 <div class="card"><h2>Pace and backup</h2><div class="mut">Cards per session, card direction, voice speed, export and import are on the Path tab, under Your pace.</div><div class="row" style="margin-top:8px"><button class="ghost" id="xpace">Open Path</button></div></div>`;
ME.set.wire=()=>{$('#xth').value=XS.theme;$('#xzm').value=String(XS.zoom);$('#xth').onchange=e=>{XS.theme=e.target.value;saveX();applyTheme();shell()};$('#xzm').onchange=e=>{XS.zoom=+e.target.value;saveX();applyTheme()};
 $('#xgl').onchange=e=>{XS.goal=Math.max(0,Math.min(200,+e.target.value||0));saveX()};$('#xpace').onclick=()=>go('home')};
ME.about=()=>`<div class="card"><h2>How the course works</h2><div class="xtw"><table class="xt"><tbody>
 <tr><td class="k">Student's Book</td><td>Lessons, reading and dialogue, grammar reference, verb tables, phrasebook.</td></tr>
 <tr><td class="k">Workbook</td><td>Lesson checks, unit reviews, grammar practice, reading questions, speaking and writing tasks, unit tests, final exam.</td></tr>
 <tr><td class="k">Answer Key</td><td>Answers to every Workbook exercise. Try first, then check.</td></tr>
 <tr><td class="k">Quick Sheets</td><td>Printable one-page references and trackers. The Ref tab has the reference sheets, and Me has the tracker, mistake notebook and review log.</td></tr>
 <tr><td class="k">Study app</td><td>This app: audio, flashcards with spaced repetition, speaking lab, verb trainer, quizzes, unit tests. It follows the same units and lessons.</td></tr>
 <tr><td class="k">Anki deck</td><td>All words in sub-decks that match the units and lessons.</td></tr></tbody></table></div>
 <p class="mut" style="margin:8px 0 0">The books and the Anki deck are separate files that come with the course.</p></div>
 <div class="card"><h2>How a unit works</h2>${[['Open the unit','Read the goals, the memory method and the language focus.'],['Read and listen','Read the text and the dialogue. Listen in the app, then say the dialogue aloud.'],['Study the lessons','Say each word aloud, tick the ones you own, then check the lesson.'],['Language focus','Read the grammar sections listed on the opener, then practise.'],['Speak and write','Do the speaking task and the writing task. Record yourself.'],['Unit test','Score 80% or more, then tick the can-do list. Below 80%: revisit and retest.']].map((s,i)=>`<div class="step"><div class="n">${i+1}</div><div class="grow"><b>${s[0]}</b><div class="mut">${s[1]}</div></div></div>`).join('')}</div>
 <div class="card"><h2>You set the pace</h2><p style="margin:0">This course has no timetable: one lesson a day, three lessons an evening, or a whole unit in a weekend. What matters is the rule at the end of each unit: move on when you score 80% or more on the unit test.</p><h3>Reality check</h3><p style="margin:0">5,000 words is roughly the vocabulary behind most everyday French. Fluency is a skill, not a list: it comes from using these words out loud. Aim to recognise every word, and to truly own the ones you tick in each lesson.</p></div>
 <div class="card"><h2>Honest notes</h2><p style="margin:0">The English meaning is the single most common sense, but many French words have several meanings. Trust the TRAP notes when a word has a big false-friend risk. Gender and verb forms come from a lexicon and were hand-checked for the least certain words; check a dictionary for anything surprising. The grammar guide, texts, tips and exercises were written for this course rather than copied from a published textbook, so if a rule conflicts with your teacher, trust your teacher. A few words in the list are vulgar or slang and are marked.</p></div>
 <div class="card"><h2>Credits</h2><p style="margin:0" class="mut">Word list and frequency: Lexique 3.83 (CC BY-SA 4.0), via linguafolks.com. Pronunciation: Wiktionary (CC BY-SA). Gender, part of speech and verb forms: Lefff lexicon. Font: Roboto Condensed (SIL OFL 1.1).</p></div>`;
VIEWS.me=()=>{const k=ME_TABS.some(t=>t[0]===XS.me)?XS.me:'prog';
 main().innerHTML=`<div class="card" style="padding-bottom:8px"><div>${ME_TABS.map(t=>`<span class="chip ${t[0]===k?'on':''}" data-me="${t[0]}">${t[1]}</span>`).join('')}</div></div>${ME[k]()}`;
 document.querySelectorAll('[data-me]').forEach(x=>x.onclick=()=>{XS.me=x.dataset.me;saveX();VIEWS.me();window.scrollTo(0,0)});if(ME[k].wire)ME[k].wire()};
/* ====== init ====== */
applyTheme();try{matchMedia('(prefers-color-scheme:dark)').addEventListener('change',()=>{if(XS.theme==='auto'){applyTheme();shell()}})}catch(e){}
shell();
