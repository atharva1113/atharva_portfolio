'use strict';
// Portfolio content is kept in one editable array. Only confirmed public details belong here.
const projects = [
  {
    id:'amazon',title:'Making metrics make sense',kind:'Amazon / Business Intelligence',category:['data','cloud'],number:'01',art:'amazon',artText:'438→93',subtitle:'A better source of truth for last-mile operations.',tags:['SQL','Redshift','QuickSight','AWS S3'],
    overview:'Reporting across Last Mile Central Flow involved hundreds of fragmented metrics and multiple reporting workflows. I worked on consolidation, validation, and repeatable reporting so teams could spend less time reconciling data and more time acting on it.',
    challenge:'Different metric definitions and datasets made weekly reporting harder to maintain. A trustworthy single source of truth was the foundation for useful dashboards and operational reviews.',
    approach:'Consolidated 438 reporting metrics into a governed set of 93; supported SQL/Redshift extraction and ETL validation, S3 data organization, and QuickSight reporting for weekly business reviews.',
    outcome:'Reported project impact included approximately 128 hours of manual work saved per month and an estimated $300K in operational savings.',
    stats:['438 → 93 metrics','~128h/month saved','~$300K estimated impact'],stack:['SQL','Amazon Redshift','AWS S3','Amazon QuickSight','Python']
  },
  {
    id:'twin',title:'A factory with a digital shadow',kind:'Cloud / AWS Architecture',category:['cloud','data'],number:'02',art:'twin',artText:'◉',subtitle:'Connecting IoT events to a digital factory twin.',tags:['AWS IoT','TwinMaker','Lambda','Kinesis'],
    overview:'An academic cloud-computing project exploring how telemetry from industrial assets can become a connected, monitorable representation of factory operations.',
    challenge:'Industrial telemetry is scattered across devices and time series. A digital twin needs an ingestion pathway, context for the data, and a meaningful operational view.',
    approach:'Designed an AWS-based architecture combining IoT Core, Kinesis, Lambda, SiteWise, TwinMaker and SNS to model industrial signals and notifications.',
    outcome:'Demonstrated an end-to-end architecture for telemetry ingestion, asset context, digital-twin visualization and operational alerts in an academic project.',
    stats:['IoT → cloud','AWS digital twin','Academic project'],stack:['AWS IoT Core','AWS Kinesis','AWS Lambda','AWS IoT SiteWise','AWS IoT TwinMaker','Amazon SNS']
  },
  {
    id:'agent',title:'Ask the data, not a dashboard',kind:'Applied AI / Natural Language to SQL',category:['ai','data'],number:'03',art:'agent',artText:'{ ? }',subtitle:'Exploring how agents turn business questions into queries.',tags:['LLMs','Python','SQL','Agents'],
    overview:'An applied-AI project focused on making structured data more approachable through natural-language questions and SQL generation.',
    challenge:'People with valuable business questions often need technical intermediaries to write and validate database queries.',
    approach:'Explored a multi-agent workflow for interpreting user questions, generating SQL, and checking results before presenting answers.',
    outcome:'A technical exploration of natural-language analytics and the guardrails required for trustworthy generated queries. No production deployment is claimed.',
    stats:['Natural language','SQL generation','Validation-first'],stack:['Python','SQL','LLMs','Agent workflows']
  },
  {
    id:'carbon',title:'Making carbon data useful',kind:'Applied AI / Sustainability',category:['ai','data'],number:'04',art:'carbon',artText:'CO₂',subtitle:'Exploring retrieval-augmented sustainability intelligence.',tags:['RAG','Python','Streamlit','Analytics'],
    overview:'A carbon intelligence application concept and build exploration combining sustainability information with retrieval-augmented question answering.',
    challenge:'Environmental reporting is often text-heavy and fragmented, making it difficult to find the right evidence quickly.',
    approach:'Used a Streamlit-style interactive interface and RAG-oriented processing approach to connect natural-language questions with relevant carbon and sustainability context.',
    outcome:'Showcases how applied AI can support explainable exploration of sustainability information; not presented as a deployed enterprise product.',
    stats:['Retrieval-aware','Explainable answers','Sustainability focus'],stack:['Python','Streamlit','Retrieval-augmented generation','Analytics']
  }
];

const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const cardHTML = p => `<button class="project-card" type="button" data-project="${p.id}" aria-label="Open ${p.title} case study"><div class="project-art art-${p.art}"><span class="art-label">${p.number} / ${p.kind.toUpperCase()}</span><div class="art-artifact"></div><div class="art-artifact two"></div><div class="art-deco">${p.artText}</div><span class="art-right">↗</span></div><div class="project-content"><div><h3>${p.title}</h3><p>${p.subtitle}</p><div class="project-tags">${p.tags.join(' · ')}</div></div><span class="project-open" aria-hidden="true">↗</span></div></button>`;
function renderProjects(filter='all'){
  const matches=projects.filter(p=>filter==='all'||p.category.includes(filter));
  $('#projectGrid').innerHTML=matches.map(cardHTML).join('');
  $$('#projectGrid [data-project]').forEach(button=>button.addEventListener('click',()=>openProject(button.dataset.project)));
}
function openProject(id){
  const p=projects.find(project=>project.id===id);if(!p)return;
  $('#dialogContent').innerHTML=`<span class="dialog-kicker">${p.number} / ${p.kind.toUpperCase()}</span><h2>${p.title}</h2><p class="dialog-summary">${p.overview}</p><div class="dialog-stats">${p.stats.map(x=>`<span>${x}</span>`).join('')}</div><section class="dialog-section"><h3>THE CHALLENGE</h3><p>${p.challenge}</p></section><section class="dialog-section"><h3>WHAT I DID</h3><p>${p.approach}</p></section><section class="dialog-section"><h3>THE OUTCOME</h3><p>${p.outcome}</p></section><section class="dialog-section"><h3>TOOLS & IDEAS</h3><div class="dialog-stack">${p.stack.map(x=>`<span>${x}</span>`).join('')}</div></section><p class="dialog-footnote">Architecture and content are concise portfolio-level explanations; proprietary Amazon implementation details are intentionally excluded.</p>`;
  const dialog=$('#projectDialog');if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');
}
renderProjects();
$$('.filter').forEach(button=>button.addEventListener('click',()=>{
  $$('.filter').forEach(b=>{b.classList.remove('active');b.setAttribute('aria-pressed','false')});
  button.classList.add('active');button.setAttribute('aria-pressed','true');renderProjects(button.dataset.filter);
}));
$('#closeDialog').addEventListener('click',()=>$('#projectDialog').close());
$('#projectDialog').addEventListener('click',event=>{if(event.target===$('#projectDialog'))$('#projectDialog').close()});

const orbitContent={data:['01 / DATA SYSTEMS','From scattered sources to decisions you can trust.'],cloud:['02 / CLOUD ENGINEERING','Connecting infrastructure, pipelines and operations.'],ai:['03 / APPLIED AI','Making powerful models useful in real workflows.'],impact:['04 / BUSINESS IMPACT','The point is not the model. It is what changes.']};
$$('[data-orbit]').forEach(button=>button.addEventListener('click',()=>{
  $$('[data-orbit]').forEach(x=>x.classList.remove('selected'));button.classList.add('selected');
  const [heading,description]=orbitContent[button.dataset.orbit];$('#orbitNote').innerHTML=`<b>${heading}</b><span>${description}</span>`;
}));

const labStages=[
  {tag:'STEP 01 / THE PROBLEM',title:'Too many numbers. Not enough clarity.',description:'Hundreds of fragmented reporting metrics made recurring reviews harder to maintain and trust.',visual:()=>`<div class="visual-scatter" aria-label="Many scattered reporting metrics">${Array.from({length:45},()=>'<span class="scatter-block"></span>').join('')}</div>`},
  {tag:'STEP 02 / CONSOLIDATE',title:'One governed source of truth.',description:'Consolidating 438 reporting metrics into 93 made ownership, consistency and maintenance easier.',visual:()=>`<div class="visual-consolidate"><div class="visual-big-number">438<small>FRAGMENTED METRICS</small></div><span class="visual-arrow">→</span><div class="visual-big-number visual-pill">93<small>GOVERNED METRICS</small></div></div>`},
  {tag:'STEP 03 / BUILD THE FLOW',title:'Build a repeatable data path.',description:'Bring together SQL, storage, validation and visualization so a business review does not depend on manual heroics.',visual:()=>`<div class="visual-graph"><div class="graph-node"><b>⌁</b>SQL</div><span class="graph-arrow">→</span><div class="graph-node"><b>▤</b>S3 + ETL</div><span class="graph-arrow">→</span><div class="graph-node"><b>▥</b>QuickSight</div><span class="graph-arrow">→</span><div class="graph-node"><b>↗</b>WBR</div></div>`},
  {tag:'STEP 04 / BUSINESS IMPACT',title:'Give people their time back.',description:'Reliable reporting lets operational teams use their energy on decisions instead of spreadsheet reconciliation.',visual:()=>`<div class="visual-impact"><div><strong>~128h</strong><small>monthly effort saved</small></div><div><strong>+67%</strong><small>WBR reporting improvement</small></div><div><strong>~$300k</strong><small>estimated operational savings</small></div></div>`}
];
let activeStage=0;
function setLabStage(n){activeStage=(n+labStages.length)%labStages.length;const stage=labStages[activeStage];$('#labStepTag').textContent=stage.tag;$('#labTitle').textContent=stage.title;$('#labDescription').textContent=stage.description;$('#labVisual').innerHTML=stage.visual();$('#labIndex').textContent=`0${activeStage+1} / 04`;$$('.pipeline-step').forEach((button,index)=>{button.classList.toggle('active',index===activeStage);button.setAttribute('aria-pressed',String(index===activeStage))})}
$$('.pipeline-step').forEach(button=>button.addEventListener('click',()=>setLabStage(Number(button.dataset.step))));
$('#labPrev').addEventListener('click',()=>setLabStage(activeStage-1));$('#labNext').addEventListener('click',()=>setLabStage(activeStage+1));setLabStage(0);

function toggleTheme(){document.body.classList.toggle('dark');$('#themeBtn').textContent=document.body.classList.contains('dark')?'☼':'☾';$('#themeBtn').setAttribute('aria-label',document.body.classList.contains('dark')?'Switch to light mode':'Switch to dark mode')}
$('#themeBtn').addEventListener('click',toggleTheme);
$('#menuBtn').addEventListener('click',()=>{const open=$('.nav-links').classList.toggle('open');$('#menuBtn').setAttribute('aria-expanded',String(open))});
$$('.nav-links a').forEach(a=>a.addEventListener('click',()=>{$('.nav-links').classList.remove('open');$('#menuBtn').setAttribute('aria-expanded','false')}));
$('#copyIntro').addEventListener('click',async()=>{
  const intro='Hi Atharva, I saw your portfolio and would love to connect about a data, BI, cloud, or applied AI opportunity.';
  try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(intro);$('#copyFeedback').textContent='Copied! Paste this into LinkedIn or an email.';}else{const input=document.createElement('textarea');input.value=intro;input.style.cssText='position:absolute;left:-9999px;';document.body.append(input);input.select();const worked=document.execCommand('copy');input.remove();$('#copyFeedback').textContent=worked?'Copied! Paste this into your message.':intro}}catch(error){$('#copyFeedback').textContent=intro}
});
$('#year').textContent=new Date().getFullYear();
const prefersReduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!prefersReduced){const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}})},{threshold:.12});$$('.reveal').forEach(el=>observer.observe(el));
  const counterObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(!entry.isIntersecting)return;const el=entry.target,end=Number(el.dataset.target),duration=1100,start=performance.now();function frame(now){const t=Math.min(1,(now-start)/duration),e=1-Math.pow(1-t,3);el.textContent=(el.dataset.prefix||'')+Math.round(end*e)+(el.dataset.suffix||'');if(t<1)requestAnimationFrame(frame)}requestAnimationFrame(frame);counterObserver.unobserve(el)})},{threshold:.55});$$('.count').forEach(el=>counterObserver.observe(el));
  let pending=false;document.addEventListener('pointermove',event=>{if(event.pointerType==='touch')return;const x=event.clientX,y=event.clientY;if(!pending){pending=true;requestAnimationFrame(()=>{$('.cursor-glow').style.left=x+'px';$('.cursor-glow').style.top=y+'px';pending=false})}});
}else{$$('.reveal').forEach(el=>el.classList.add('visible'))}
function updateProgress(){const max=document.documentElement.scrollHeight-window.innerHeight;$('#readProgress').style.width=(max>0?Math.min(100,window.scrollY/max*100):0)+'%'}window.addEventListener('scroll',updateProgress,{passive:true});updateProgress();
