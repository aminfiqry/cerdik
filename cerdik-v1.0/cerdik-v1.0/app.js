(() => {
  'use strict';
  const STORAGE_KEY = 'cerdik-progress';
  const PROFILE_LIMIT = 4;
  const $ = id => document.getElementById(id);
  const subjectNames = ['Matematik','Bahasa Melayu','Bahasa Inggeris','Sains','Pendidikan Islam','Bahasa Arab','Sejarah','Reka Bentuk dan Teknologi (RBT)'];
  const subjectToPilot = {'Bahasa Inggeris':'English','Sains':'Science','Pendidikan Islam':'Pendidikan Islam','Bahasa Arab':'Bahasa Arab','Sejarah':'History','Reka Bentuk dan Teknologi (RBT)':'RBT'};
  const subjectEmoji = {'Matematik':'🔢','Bahasa Melayu':'📖','Bahasa Inggeris':'🔤','Sains':'🔬','Pendidikan Islam':'🌙','Bahasa Arab':'🕌','Sejarah':'🏛️','Reka Bentuk dan Teknologi (RBT)':'🧩'};
  const state = {year:1,subject:'Matematik',topic:'',deck:[],index:0,correct:0,sessionStarted:0,sessionAttempts:[],mode:'practice',lastMode:'practice',wrongOnly:[]};
  const todayKey = () => {const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;};
  const clone = value => JSON.parse(JSON.stringify(value));
  const makeProfile = (id,name) => ({id,name,createdAt:new Date().toISOString(),xp:0,stars:0,played:0,last:'',attempts:[],sessions:[],wrong:[],achievements:[]});
  function readStore(){
    try {
      const old=JSON.parse(localStorage.getItem(STORAGE_KEY)||'null');
      if(old && old.profiles && old.activeProfile){
        old.profiles=old.profiles||{};
        if(!old.profiles[old.activeProfile]) old.activeProfile=Object.keys(old.profiles)[0]||'anak-1';
        Object.values(old.profiles).forEach(p=>{p.attempts=p.attempts||[];p.sessions=p.sessions||[];p.wrong=p.wrong||[];p.achievements=p.achievements||[];p.xp=Number(p.xp)||0;p.stars=Number(p.stars)||0;p.played=Number(p.played)||0;});
        return old;
      }
      const migrated=makeProfile('anak-1','Anak 1');
      if(old){migrated.xp=Number(old.xp)||0;migrated.stars=Number(old.stars)||0;migrated.played=Number(old.played)||0;migrated.last=old.last||'';}
      return {schema:1,activeProfile:'anak-1',profiles:{'anak-1':migrated}};
    } catch { return {schema:1,activeProfile:'anak-1',profiles:{'anak-1':makeProfile('anak-1','Anak 1')}}; }
  }
  let store=readStore();
  const profile=()=>store.profiles[store.activeProfile];
  function save(){localStorage.setItem(STORAGE_KEY,JSON.stringify(store));}
  function stableId(q){return q.id||`${q.subject||state.subject}-${q.year||state.year}-${q.topic||'umum'}-${q.prompt}`.normalize('NFC');}
  function normalizeQuestion(q,subject,year,i){
    const options=Array.isArray(q.options)?q.options:[q.answer,...(q.distractors||[])];
    const answerIndex=Number.isInteger(q.answerIndex)?q.answerIndex:options.indexOf(q.answer);
    return {...q,id:q.id||`${subject}-${year}-${i}-${String(q.prompt||'').slice(0,32)}`,subject,year,options,answerIndex,answer:q.answer??options[answerIndex],topic:q.topic||'Latihan asas',level:q.level||'Latihan',explanation:q.explanation||'Semak semula kata kunci dan fikirkan sebab jawapan ini paling sesuai.',sourceStatus:q.sourceStatus||'legacy'};
  }
  function mathQuestions(year){
    let bank=year===1?mathTopics.flatMap(t=>t.items.map(q=>({...q,topic:q.topic||t.topic}))):(extraBanks[year]||[]);
    return bank.map((q,i)=>normalizeQuestion(q,'Matematik',year,i));
  }
  function bmQuestions(year){
    const bank=(bmBanks[String(year)]||[]).map((q,i)=>normalizeQuestion(q,'Bahasa Melayu',year,i));
    if(year===1) yearOneBMBase.forEach((q,i)=>bank.push(normalizeQuestion({topic:'Asas bahasa',prompt:q[0],options:q[1],answerIndex:q[2],explanation:q[3],level:'Mudah'},'Bahasa Melayu',year,1000+i)));
    return bank;
  }
  function questions(subject,year){
    if(subject==='Matematik') return mathQuestions(year);
    if(subject==='Bahasa Melayu') return bmQuestions(year);
    const key=subjectToPilot[subject];
    return key?cerdikQuestions(key,year).map((q,i)=>normalizeQuestion(q,subject,year,i)):[];
  }
  function subjectsFor(year){return subjectNames.filter(s=>year>=4||!['Sejarah','Reka Bentuk dan Teknologi (RBT)'].includes(s));}
  function accuracy(attempts){const n=attempts.length;return n?Math.round(100*attempts.filter(a=>a.correct).length/n):0;}
  function profilePicker(){
    const sel=$('profile-select'), active=store.activeProfile;
    sel.replaceChildren();
    Object.values(store.profiles).forEach(p=>sel.add(new Option(p.name,p.id)));
    sel.value=active;
    $('remove-profile').disabled=Object.keys(store.profiles).length<2;
  }
  function updateSubjectOptions(){
    const sel=$('subject-select'), options=subjectsFor(state.year);
    sel.replaceChildren(...options.map(s=>new Option(`${subjectEmoji[s]} ${s}`,s)));
    if(!options.includes(state.subject)) state.subject=options[0];
    sel.value=state.subject;
    updateTopics();
  }
  function topicNames(subject,year){return [...new Set(questions(subject,year).map(q=>q.topic))];}
  function updateTopics(){
    state.subject=$('subject-select').value||state.subject;
    const topics=topicNames(state.subject,state.year), sel=$('topic-select');
    sel.replaceChildren(new Option('Semua topik',''),...topics.map(t=>new Option(t,t)));
    state.topic=''; $('topic-count').textContent=`${questions(state.subject,state.year).length} soalan tersedia dalam bank ini.`;
    const yearOk=state.year>=4;
    $('exam-button').classList.toggle('hidden',!yearOk);
    $('coverage-label').textContent=(state.subject==='Matematik'&&state.year===1)?'Pemetaan terpilih warisan v0.4; belum disemak silang penuh dengan dokumen rasmi KPM/DPK Edisi 3.':'Kandungan rintis; pemetaan DSKP belum disahkan.';
  }
  const noteBook={
    'Nombor Bulat hingga 100':'Baca nombor mengikut nilai tempat puluh dan sa. Gunakan garis nombor atau objek untuk membandingkan nombor.',
    'Operasi Asas':'Untuk tambah dan tolak, susun nilai tempat. Semak jawapan menggunakan operasi songsang.',
    'Pecahan':'Penyebut menunjukkan bilangan bahagian sama besar. Pengangka menunjukkan bilangan bahagian yang dipilih.',
    'Wang':'Kenal pasti nilai setiap wang, jumlahkan nilai yang dibayar dan tolak jumlah harga untuk mencari baki.',
    'Masa dan Waktu':'Baca jam dan minit dengan teliti. Bezakan waktu pagi, tengah hari, petang dan malam.',
    'Ukuran dan Sukatan':'Gunakan unit yang sesuai. Tukar unit hanya menggunakan hubungan yang diketahui dalam soalan.',
    'Ruang':'Perhatikan bilangan sisi, bucu dan permukaan untuk mengenal bentuk dua dimensi atau tiga dimensi.',
    'Pengurusan Data':'Baca tajuk, label dan skala graf dahulu. Bandingkan data sebelum membuat kesimpulan.',
    'Antonim':'Antonim ialah perkataan yang berlawanan makna. Baca seluruh ayat untuk memastikan pilihan sesuai.',
    'Kata nama':'Kata nama menamakan orang, haiwan, benda atau tempat.',
    'Kata kerja':'Kata kerja menerangkan perbuatan atau keadaan dalam ayat.',
    'Tanda baca':'Gunakan tanda noktah untuk ayat penyata, tanda soal untuk soalan dan tanda seru untuk seruan.',
    'Pemahaman':'Cari maklumat yang disebut dalam petikan. Bezakan jawapan yang tersurat daripada tekaan sendiri.'
  };
  function showNotes(){
    const topics=topicNames(state.subject,state.year);
    const selector=$('learning-topic');
    selector.replaceChildren(...topics.map(topic=>new Option(topic,topic)));
    selector.value=state.topic||topics[0]||'';
    renderLesson();
    showPanel('learning-panel');
  }
  function renderLesson(){
    const subject=state.subject, topic=$('learning-topic').value;
    const examples=questions(subject,state.year).filter(q=>q.topic===topic);
    const lesson=subject==='Matematik'&&state.year===1?mathLessons[topic]:undefined;
    const example=examples[0];
    $('learning-context').textContent=`${subject} · Tahun ${state.year}`;
    $('learning-note').textContent=noteBook[topic]||example?.explanation||'Pilih topik untuk mula belajar.';
    const visual=lesson?.visual||[topic,example?.answer].filter(Boolean);
    $('learning-visual').replaceChildren(...visual.map(text=>{
      const tile=document.createElement('span');tile.textContent=text;return tile;
    }));
    $('learning-example').textContent=lesson?.prompt||example?.prompt||'';
    const steps=lesson?.steps||(example?[example.explanation,`Jawapan: ${example.answer}`]:[]);
    $('learning-examples').replaceChildren(...steps.map(text=>{
      const step=document.createElement('li');step.textContent=text;return step;
    }));
    $('learning-practice').disabled=!examples.length;
  }
  function shuffle(a){const x=[...a];for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]];}return x;}
  function startQuiz(mode='practice',onlyWrong=false,topic=state.topic){
    state.mode=mode;state.lastMode=mode;state.sessionStarted=Date.now();state.correct=0;state.index=0;state.sessionAttempts=[];
    let pool;
    if(mode==='challenge'){
      pool=shuffle(subjectsFor(state.year).flatMap(s=>questions(s,state.year))).slice(0,5);
    }else if(onlyWrong){
      const ids=new Set(profile().wrong); pool=subjectsFor(state.year).flatMap(s=>questions(s,state.year)).filter(q=>ids.has(stableId(q)));
      if(!pool.length){alert('Tiada soalan salah untuk tahun ini. Bagus! Cuba latihan biasa.');return;}
    }else pool=questions(state.subject,state.year).filter(q=>!topic||q.topic===topic);
    state.deck=shuffle(pool).slice(0,mode==='exam'?Math.min(20,pool.length):mode==='challenge'?5:10);
    if(!state.deck.length){alert('Bank soalan untuk pilihan ini belum tersedia.');return;}
    $('quiz-kind').textContent=mode==='exam'?'Latihan format UASA (ringkas)':mode==='challenge'?'Cabaran harian':'Latihan';
    showPanel('quiz-panel');renderQuestion();
  }
  function renderQuestion(){
    const q=state.deck[state.index];
    $('quiz-subject').textContent=`${subjectEmoji[q.subject]} ${q.subject} · Tahun ${q.year}`;
    $('quiz-topic').textContent=`${q.topic} · ${q.level}`;
    $('quiz-count').textContent=`Soalan ${state.index+1} daripada ${state.deck.length}`;
    $('quiz-progress').style.width=`${state.index/state.deck.length*100}%`;
    $('quiz-prompt').textContent=q.prompt;
    const options=shuffle(q.options.map((text,index)=>({text,correct:index===q.answerIndex})));
    const box=$('quiz-options');
    delete box.dataset.answered;
    box.replaceChildren();
    options.forEach(opt=>{const b=document.createElement('button');b.className='answer-option';b.type='button';b.textContent=opt.text;b.addEventListener('click',()=>answerQuestion(opt.correct,opt.text,b));box.append(b);});
    $('quiz-feedback').classList.add('hidden');$('quiz-next').classList.add('hidden');
  }
  function answerQuestion(isCorrect,chosen,button){
    if($('quiz-options').dataset.answered==='yes')return;
    $('quiz-options').dataset.answered='yes';
    const q=state.deck[state.index],record={id:stableId(q),subject:q.subject,year:q.year,topic:q.topic,correct:isCorrect,chosen,at:new Date().toISOString()};
    state.sessionAttempts.push(record);profile().attempts.push(record);
    if(isCorrect){state.correct++;profile().wrong=profile().wrong.filter(id=>id!==record.id);}
    else if(!profile().wrong.includes(record.id))profile().wrong.push(record.id);
    [...$('quiz-options').children].forEach(b=>{b.disabled=true;if(b===button)b.classList.add(isCorrect?'answer-correct':'answer-wrong');});
    const fb=$('quiz-feedback');fb.textContent=isCorrect?`Betul! ${q.explanation}`:`Belum tepat. Jawapan yang betul: ${q.answer}. ${q.explanation}`;fb.classList.remove('hidden');
    $('quiz-next').textContent=state.index===state.deck.length-1?'Lihat keputusan':'Soalan seterusnya';$('quiz-next').classList.remove('hidden');
    save();
  }
  function nextQuestion(){state.index++;if(state.index<state.deck.length)renderQuestion();else finishQuiz();}
  function updateAchievements(p){
    const rules=[['mula-10','Jawab 10 soalan',p.attempts.length>=10],['tepat-25','25 jawapan betul',p.attempts.filter(a=>a.correct).length>=25],['konsisten-5','Lengkapkan 5 sesi',p.played>=5]];
    rules.forEach(([id,label,yes])=>{if(yes&&!p.achievements.some(a=>a.id===id))p.achievements.push({id,label,at:new Date().toISOString()});});
  }
  function finishQuiz(){
    const p=profile(),total=state.deck.length,stars=state.correct===total?3:state.correct>=Math.ceil(total*.7)?2:1,seconds=Math.max(1,Math.round((Date.now()-state.sessionStarted)/1000));
    p.xp+=state.correct*10;p.stars+=stars;p.played++;p.last=todayKey();
    p.sessions.unshift({at:new Date().toISOString(),year:state.year,mode:state.mode,total,correct:state.correct,seconds,subjects:[...new Set(state.deck.map(q=>q.subject))]});p.sessions=p.sessions.slice(0,100);
    updateAchievements(p);save();$('finish-score').textContent=`${state.correct} / ${total} jawapan betul`;$('finish-reward').textContent=`+${state.correct*10} XP · +${stars} bintang · ${formatTime(seconds)}`;
    $('finish-message').textContent=state.correct===total?'Hebat! Semua jawapan betul.':state.correct>=Math.ceil(total*.7)?'Bagus! Teruskan latihan untuk lebih yakin.':'Cuba semak jawapan yang salah dan ulang kaji nota.';
    showPanel('finish-panel');
  }
  function formatTime(s){return s<60?`${s} saat`:`${Math.floor(s/60)} minit ${s%60} saat`;}
  function showPanel(id){document.querySelectorAll('.screen').forEach(e=>e.classList.add('hidden'));$(id).classList.remove('hidden');window.scrollTo({top:0,behavior:'smooth'});}
  function updateHome(){
    const p=profile();profilePicker();$('kid-name').textContent=p.name;$('stat-xp').textContent=p.xp;$('stat-level').textContent=Math.floor(p.xp/100)+1;$('stat-stars').textContent=p.stars;$('stat-answered').textContent=p.attempts.length;
    $('mission-state').textContent=p.last===todayKey()?'Cabaran hari ini selesai. Syabas!':'Jawab 5 soalan dalam Cabaran Harian untuk mengumpul XP.';
    $('review-button').textContent=`Ulang kaji jawapan salah (${p.wrong.length})`;$('review-button').disabled=p.wrong.length===0;
    $('achievement-count').textContent=p.achievements.length;
  }
  function showParent(){
    const p=profile(),a=p.attempts,correct=a.filter(x=>x.correct).length;
    $('dashboard-name').textContent=`Kemajuan setempat untuk ${p.name}.`;
    $('parent-total').textContent=a.length;$('parent-accuracy').textContent=a.length?`${Math.round(correct/a.length*100)}%`:'—';
    $('parent-time').textContent=formatTime(p.sessions.reduce((sum,s)=>sum+s.seconds,0));$('parent-sessions').textContent=p.played;
    const bySubject=new Map();a.forEach(x=>{const b=bySubject.get(x.subject)||{total:0,correct:0};b.total++;b.correct+=Number(x.correct);bySubject.set(x.subject,b);});
    const sub=$('subject-performance');sub.replaceChildren();
    [...bySubject.entries()].sort((x,y)=>x[0].localeCompare(y[0],'ms')).forEach(([name,b])=>{const li=document.createElement('li');li.innerHTML=`<span>${subjectEmoji[name]||'📘'} ${name}</span><strong>${Math.round(b.correct/b.total*100)}% (${b.correct}/${b.total})</strong>`;sub.append(li);});
    const byTopic=new Map();a.forEach(x=>{const key=`Tahun ${x.year} · ${x.subject} · ${x.topic}`;const b=byTopic.get(key)||{total:0,correct:0};b.total++;b.correct+=Number(x.correct);byTopic.set(key,b);});
    const tops=[...byTopic.entries()].map(([name,b])=>({name,...b,score:b.correct/b.total}));
    $('mastered-topics').replaceChildren(...tops.filter(t=>t.total>=3&&t.score>=.8).slice(0,8).map(t=>{const li=document.createElement('li');li.textContent=`${t.name} — ${Math.round(t.score*100)}%`;return li;}));
    $('practice-topics').replaceChildren(...tops.filter(t=>t.total>=2&&t.score<.7).sort((x,y)=>x.score-y.score).slice(0,8).map(t=>{const li=document.createElement('li');li.textContent=`${t.name} — ${Math.round(t.score*100)}%`;return li;}));
    $('recommendation').textContent=tops.filter(t=>t.total>=2).sort((x,y)=>x.score-y.score)[0]?.name||'Teruskan mencuba topik yang belum banyak dijawab.';
    const hist=$('history-list');hist.replaceChildren(...p.sessions.slice(0,10).map(s=>{const li=document.createElement('li');li.textContent=`${new Date(s.at).toLocaleDateString('ms-MY')} · Tahun ${s.year} · ${s.correct}/${s.total} betul · ${formatTime(s.seconds)}`;return li;}));
    $('achievement-list').replaceChildren(...p.achievements.map(x=>{const li=document.createElement('li');li.textContent=`🏅 ${x.label}`;return li;}));
    showPanel('parent-panel');
  }
  function showReview(){
    const p=profile(),ids=new Set(p.wrong);let list=[];
    for(let y=1;y<=6;y++)for(const s of subjectsFor(y))list.push(...questions(s,y).filter(q=>ids.has(stableId(q))));
    $('review-list').replaceChildren(...list.map(q=>{const article=document.createElement('article');article.className='review-card';const h=document.createElement('h3');h.textContent=q.prompt;const detail=document.createElement('p');detail.textContent=`${q.subject} · Tahun ${q.year} · ${q.topic}`;const ans=document.createElement('p');ans.textContent=`Jawapan: ${q.answer}. ${q.explanation}`;const remove=document.createElement('button');remove.textContent='Tandakan sudah ulang kaji';remove.addEventListener('click',()=>{p.wrong=p.wrong.filter(x=>x!==stableId(q));save();updateHome();showReview();});article.append(h,detail,ans,remove);return article;}));
    showPanel('review-panel');
  }
  function createProfile(){
    if(Object.keys(store.profiles).length>=PROFILE_LIMIT){alert('Maksimum empat profil dalam peranti ini.');return;}
    const name=prompt('Nama panggilan profil (jangan masukkan maklumat peribadi):','Anak baharu');if(!name)return;
    const clean=name.trim().slice(0,24);if(!clean)return;
    const id=`anak-${Date.now()}`;store.profiles[id]=makeProfile(id,clean);store.activeProfile=id;save();updateHome();
  }
  function removeProfile(){
    if(Object.keys(store.profiles).length<2)return;
    const p=profile();if(!confirm(`Padam profil “${p.name}” dan kemajuannya daripada peranti ini?`))return;
    delete store.profiles[p.id];store.activeProfile=Object.keys(store.profiles)[0];save();updateHome();
  }
  function resetProfile(){
    if(!confirm(`Tetapkan semula semua kemajuan profil “${profile().name}” pada peranti ini?`))return;
    const p=profile();store.profiles[p.id]=makeProfile(p.id,p.name);save();updateHome();showPanel('home-panel');
  }
  function exportProgress(){
    const blob=new Blob([JSON.stringify(store,null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`cerdik-kemajuan-${profile().id}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  }
  $('year-select').addEventListener('change',()=>{state.year=Number($('year-select').value);updateSubjectOptions();});
  $('subject-select').addEventListener('change',updateTopics);
  $('topic-select').addEventListener('change',()=>{state.topic=$('topic-select').value;});
  $('profile-select').addEventListener('change',()=>{store.activeProfile=$('profile-select').value;save();updateHome();});
  $('learn-button').addEventListener('click',showNotes);
  $('learning-topic').addEventListener('change',renderLesson);
  $('learning-practice').addEventListener('click',()=>startQuiz('practice',false,$('learning-topic').value));
  $('settings-button').addEventListener('click',()=>{
    $('settings-profile-name').textContent=profile().name;
    showPanel('settings-panel');
  });
  $('practice-button').addEventListener('click',()=>startQuiz('practice'));
  $('exam-button').addEventListener('click',()=>startQuiz('exam'));
  $('challenge-button').addEventListener('click',()=>startQuiz('challenge'));
  $('quiz-next').addEventListener('click',nextQuestion);
  $('review-button').addEventListener('click',showReview);
  $('parent-button').addEventListener('click',showParent);
  $('create-profile').addEventListener('click',createProfile);
  $('remove-profile').addEventListener('click',removeProfile);
  $('reset-profile').addEventListener('click',resetProfile);
  $('export-progress').addEventListener('click',exportProgress);
  document.querySelectorAll('[data-home]').forEach(b=>b.addEventListener('click',()=>{updateHome();showPanel('home-panel');}));
  state.year=Number($('year-select').value);updateSubjectOptions();updateHome();save();
  if('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(()=>{});
})();
