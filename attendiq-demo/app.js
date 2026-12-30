
const R=(t,d,i)=>`<div class="row in" style="--i:${i}"><strong>${t}</strong><p>${d}</p></div>`;
const list=(h,a)=>`<h2>${h}</h2>`+a.map((x,i)=>R(x[0],x[1],i)).join('');
const seats='<div id="seats">'+'<i></i>'.repeat(100)+'</div>';
let timers=[];const later=(f,ms)=>timers.push({t:ms/1000,f});
function run(now){timers.sort((a,b)=>a.t-b.t);while(timers.length&&timers[0].t<=now)timers.shift().f()}
const fill=(n,over)=>document.querySelectorAll('#seats i').forEach((e,i)=>later(()=>e.className=i<n?(over?'o':'f'):'',i*18));
const B=(h,a)=>`<p>${h}</p>`+a.map((x,i)=>`<div class="hb in" style="--i:${i}"><span>${x[0]}</span><em style="width:${x[1]*.6}%"></em><b>${x[1]}%</b></div>`).join('');
const scenes=[
[8,`<h1>AttendIQ</h1><p>Event drop-off and capacity optimization engine, by Jahnvi Srivastava</p>${seats}`,()=>fill(100)],
[9,`<h2>Full registration, empty seats</h2>${seats}<p>Free workshops often see 35% to 40% of RSVPs not show up. Capping sign-ups at 100 leaves seats unused.</p>`,()=>{fill(100);later(()=>fill(63),3200)}],
[10,list('Three questions for organizers',[['Why do people drop off?','Lead time, day of week, free or paid ticket'],['What gets them to attend?','WhatsApp, LinkedIn, Instagram, posters, 24-hour reminder'],['How many extra RSVPs are safe?','Overbooking limit for a 100-seat venue']])],
[11,`<h2>Cleaning the registrations</h2><div class="dots">${'<i></i>'.repeat(60)}</div><p id="st">5,948 raw registrations (each dot is a sample)</p>`+R('Python, Pandas, NumPy','45 duplicates and 1 bad timestamp removed, leaving 5,902 rows',1),()=>{const d=[...document.querySelectorAll('.dots i')],st=document.getElementById('st');
const step=(m,msg,t)=>{later(()=>{d.filter((e,i)=>i%m==3).forEach(e=>e.className='x');st.textContent=msg},t);later(()=>d.filter(e=>e.className=='x').forEach(e=>e.className='gone'),t+1600)};
step(9,'Removing duplicate event and attendee pairs, keeping the earliest sign-up',1500);step(13,'Removing sign-ups timestamped after the event',5000)}],
[12,`<h2>SQL analysis in DuckDB</h2><p>Lead-time buckets before the event</p><div class="bars">${['0–2 days','3–7 days','8–14 days','15+ days'].map((x,i)=>`<span class="in" style="--i:${i}">${x}</span>`).join('')}</div>`+R('Channel attribution and reminder lift','Check-in conversion per channel, and the lift linked to opening the reminder',5)+R('Repeat attendees','ROW_NUMBER() and LAG() track return visits and days between them',7)],
[16,'<h2>Show-up rates</h2>'+B('By registration lead time',[['0–2 days',72.8],['3–7 days',62.1],['8–14 days',62.6],['15+ days',48.0]])+B('By reminder',[['Opened',72.4],['Not opened',54.2]])+B('By ticket',[['Paid',84.9],['Free',55.5]])+B('By channel (almost no difference)',[['LinkedIn',64.7],['Poster',64.2],['WhatsApp',64.1],['Instagram',63.8]])+'<p>Synthetic data generated in the notebook.</p>'],
[12,list('Predicting who shows up',[['Inputs','Lead time, reminder opened, ticket tier, weekend, channel'],['Model','Logistic Regression in Scikit-Learn'],['Output','Show-up probability for each registrant']])+'<div class="big in" style="--i:4">0.700</div><p>ROC-AUC. Average predicted show-up rate: 63.2%</p>'],
[16,`<h2>Overbooking simulator</h2><div class="big" id="n"></div>${seats}<input type="range" id="r" min="100" max="170" aria-label="Tickets released"><p id="o"></p><p>Assumes each person attends independently at 63.2%.</p>`,()=>{const r=document.getElementById('r');
const show=(n)=>{const p=.632;let q=Math.pow(1-p,n),over=0;for(let k=0;k<=n;k++){if(k>100)over+=q;q*=(n-k)/(k+1)*p/(1-p)}
const e=Math.round(n*p);document.getElementById('n').textContent=n+' tickets';document.getElementById('o').textContent=`Expected arrivals: ${e}. Chance of more than 100 people: ${Math.round(over*100)}%.`;
document.querySelectorAll('#seats i').forEach((s,i)=>s.className=i<e?(over>.2?'o':'f'):'')};
r.value=100;show(100);[120,135,145,150,158].forEach((n,i)=>later(()=>{r.value=n;show(n)},1500+i*2200));r.oninput=()=>{stop();timers=[];show(+r.value)}}],
[11,list('What organizers should do',[['Cap free and paid separately','For 95 expected arrivals: 173 free or 113 paid tickets (150 if pooled)'],['Send a 24-hour reminder','Show-up was 72.4% when opened and 54.2% when not'],['Promote late','Sign-ups in the last 2 days showed up most: 72.8%']])],
[10,list('Built with',[['Data and SQL','Python, Pandas, NumPy, DuckDB'],['Charts and model','Matplotlib, Seaborn, Scikit-Learn'],['Code','github.com/jahnvisrivastava01/attendiq-event-analytics']])]];
let c=0,play=true,el=0,last=0;const $=id=>document.getElementById(id);
$('bar').innerHTML='<i><b></b></i>'.repeat(scenes.length);
function go(n){timers=[];c=(n+scenes.length)%scenes.length;el=0;$('s').innerHTML=scenes[c][1];scenes[c][2]&&scenes[c][2]();mark();if(!play)run(Infinity);document.querySelector('main').scrollTop=0}
const names=['Home','Problem','Questions','Data','SQL','Results','Model','Simulator','Actions','Stack'];
names.forEach((n,i)=>{const b=document.createElement('button');b.textContent=n;b.onclick=()=>go(i);$('tabs').append(b)});
function mark(){[...$('tabs').children].forEach((b,i)=>{if(i==c){b.setAttribute('aria-current','page');$('tabs').scrollLeft=b.offsetLeft-$('tabs').offsetLeft-40}else b.removeAttribute('aria-current')})}
const root=document.documentElement;
function theme(t){root.dataset.theme=t;$('th').textContent=t=='dark'?'Light mode':'Dark mode';try{localStorage.setItem('theme',t)}catch(e){}}
let saved;try{saved=localStorage.getItem('theme')}catch(e){}
theme(saved||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
$('th').onclick=()=>theme(root.dataset.theme=='dark'?'light':'dark');
function stop(){play=false;document.body.classList.add('paused');$('pl').textContent='Play'}
function tick(t){if(play)el+=Math.min(t-last,100)/1000;last=t;if(play)run(el);document.querySelectorAll('#bar b').forEach((b,i)=>b.style.width=(i<c?100:i>c?0:Math.min(100,el/scenes[c][0]*100))+'%');
if(el>=scenes[c][0]){if(c<scenes.length-1)go(c+1);else stop()}requestAnimationFrame(tick)}
$('nx').onclick=()=>go(c+1);$('pv').onclick=()=>go(c-1);
$('pl').onclick=()=>{if(play)return stop();play=true;document.body.classList.remove('paused');$('pl').textContent='Pause';if(c==scenes.length-1&&el>=scenes[c][0])go(0)};
$('fs').onclick=()=>{const d=document;(d.fullscreenElement?d.exitFullscreen():d.documentElement.requestFullscreen?.())?.catch(()=>{})};
addEventListener('keydown',e=>{if(e.target.type=='range')return;if(e.key=='ArrowRight')go(c+1);if(e.key=='ArrowLeft')go(c-1)});
go(0);requestAnimationFrame(tick);
