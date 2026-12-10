// One interactive shell; existing SOP components remain the source of step content.
const guideMethods={ui:['用 SPS 介面','Use SPS interface','mouse-pointer-2'],codex:['用 Codex / 其他Agent','Use Codex / other agents','bot'],chatgpt:['用 ChatGPT 網頁版','Use ChatGPT on the web','messages-square']};
let guideWorkflow='publish',guideMethod='ui',guideSeenHash=null,guideFollowUp='';
function canonicalGuideHash(hash){
 const parts=hash.split('/'),root=parts.shift();
 if(!['#sop','#flow'].includes(root))return hash;
 if(parts[0]==='composer')return ['#flow','composer',Object.hasOwn(composerMenus,parts[1])?parts[1]:'overview'].join('/');
 let workflow='publish',method='ui',tail=[];
 if(parts[0]==='create'){
  workflow='create';parts.shift();
  method=Object.hasOwn(guideMethods,parts[0])?parts.shift():'codex';
  tail=parts;
  if(!tail.length&&method!=='ui')tail=[method==='chatgpt'?'jezz':'connection'];
 }else if(parts[0]==='automation'){
  workflow='automation';method='codex';tail=['automation'];
 }else{
  if(parts[0]==='publish')parts.shift();
  if(parts[0]==='agent')parts[0]='codex';
  method=Object.hasOwn(guideMethods,parts[0])?parts.shift():root==='#sop'?'codex':'ui';
  tail=parts;
  if(!tail.length)tail=method==='ui'?['fbSingle','publish']:[root==='#sop'?(method==='codex'?'connection':'access'):'publish'];
 }
 return ['#flow',workflow,method,...tail].join('/');
}
function readGuideRoute(hash){
 const parts=hash.split('/');
 if(parts[0]!=='#flow')return;
 if(parts[1]==='composer'){page='flow';guideWorkflow='composer';composerMenu=Object.hasOwn(composerMenus,parts[2])?parts[2]:'overview';guideFollowUp='';return;}
 page='flow';guideWorkflow=parts[1];guideMethod=parts[2];start=guideWorkflow==='create'?'create':'publish';route=guideMethod==='codex'?'agent':guideMethod;creationMethod=guideMethod;guideFollowUp='';
 if(guideWorkflow==='publish'){
  if(guideMethod==='ui'){
   uiCase=Object.hasOwn(uiCases,parts[3])?parts[3]:'fbSingle';uiPlatform=uiCases[uiCase].platform;
   guideFollowUp=['edit','cancel'].includes(parts[4])?parts[4]:'';
   uiDeliveryMode=guideFollowUp?'schedule':parts[4]||'publish';deliverySelection();
  }else if(guideMethod==='codex')agentFlowStage=agentStages.includes(parts[3])?parts[3]:'publish';
  else chatgptFlowStage=Object.hasOwn(chatgptStages,parts[3])?parts[3]:'publish';
 }else if(guideWorkflow==='create'){
  creationFlowModule=Object.hasOwn(creationModules,parts[3])?parts[3]:'connection';
  creationConnectionStage=['connection','codex','verify'].includes(parts[4])?parts[4]:'connection';
  gptCreationSection=parts[3]==='connection'?'connection':'jezz';
  chatgptFlowStage=['access','connect','verify'].includes(parts[4])?parts[4]:'access';
 }
}
function currentGuideHash(){
 if(guideWorkflow==='composer')return '#flow/composer/'+composerMenu;
 if(guideWorkflow==='automation')return '#flow/automation/codex/automation';
 let tail;
 if(guideWorkflow==='create')tail=guideMethod==='codex'?[creationFlowModule,...(creationFlowModule==='connection'?[creationConnectionStage]:[])]:guideMethod==='chatgpt'?[gptCreationSection,...(gptCreationSection==='connection'?[chatgptFlowStage]:[])]:[];
 else tail=guideMethod==='ui'?[uiCase,guideFollowUp||uiDeliveryMode]:[guideMethod==='codex'?agentFlowStage:chatgptFlowStage];
 return ['#flow',guideWorkflow,guideMethod,...tail].join('/');
}
function guideSetupTabs(){
 const setup=guideMethod==='codex'?agentFlowStage!=='publish':chatgptFlowStage!=='publish';
 return `<nav class="guide-task-tabs" aria-label="${uiWord('設定或發布','Setup or delivery')}">${[['setup','plug','首次設定','First-time setup'],['publish','send','開始發布','Start publishing']].map(([key,icon,zh,en])=>`<button class="route-tab ${(key==='setup')===setup?'active':''}" data-guide-task="${key}" aria-pressed="${(key==='setup')===setup}">${I(icon)}${uiWord(zh,en)}</button>`).join('')}</nav>`;
}
function guidePublishContent(){
 if(guideMethod==='ui')return uiExplorer();
 const recovery=typeof deliveryRecoveryGuide==='function'?`<p>${uiWord('交付後開啟助手提供的原 SPS 內容連結，再按以下步驟核對。','After delivery, open the original SPS content link supplied by the assistant and follow the checks below.')}</p>${deliveryRecoveryGuide({state:'available'},{platform:'instagram'})}`:'';
 if(guideMethod==='codex')return guideSetupTabs()+(agentFlowStage==='publish'?`<section class="agent-section" data-agent-stage="publish"><h2>${agentPublishingCopy[lang].title}</h2>${agentPublishingGuide()}</section>${recovery}`:agentSetupGuide(true,{stages:['connection','codex','verify']}));
 return guideSetupTabs()+(chatgptFlowStage==='publish'?`<section class="agent-section" data-web-section="publish"><h2>${chatgptStages.publish[lang==='zh'?0:1]}</h2>${chatgptPublishingSkillGuide()}</section>${recovery}`:chatgptConnectionGuide(true,{nested:true}));
}
flow=function(){
 const zh=lang==='zh';
 if(guideWorkflow==='composer')return header(t().nav[0],uiWord('內容編輯器使用說明','Composer menu guide'),'')+composerSectionNav(true)+composerGuide();
 const workflows=[['publish','send',t().publish,t().publishSub],['create','wand-sparkles',t().create,t().createSub],['automation','calendar-clock',uiWord('建立自動化流程','Set up automation'),uiWord('讓內容按計劃定期製作','Run content production on a schedule')]];
 const methods=`<nav class="route-tabs guide-methods" aria-label="${uiWord('選擇操作方式','Choose a method')}">${Object.entries(guideMethods).map(([key,labels])=>`<button class="route-tab ${guideMethod===key?'active':''}" data-guide-method="${key}" aria-pressed="${guideMethod===key}" ${guideWorkflow==='automation'&&key!=='codex'?'disabled':''}>${I(labels[2])}${labels[zh?0:1]}</button>`).join('')}</nav>`;
 const body=guideWorkflow==='automation'?creationGuide(true,'automation'):guideWorkflow==='create'?creationPathContent(true):guidePublishContent();
 return header(t().nav[0],uiWord('你想怎樣使用 SPS？','How would you like to use SPS?'),'')+composerSectionNav(false)+`<section class="flow-stage operation-guide" aria-label="${t().nav[0]}"><div class="start-node">${I('circle-play')}${t().start}</div><div class="stem"></div><div class="choices">${workflows.map(([key,icon,label,sub])=>`<button class="choice ${guideWorkflow===key?'selected':''}" data-guide-workflow="${key}" aria-pressed="${guideWorkflow===key}"><span class="choice-icon">${I(icon)}</span><span><strong>${label}</strong><small>${sub}</small></span>${guideWorkflow===key?`<span class="selection-check">${I('circle-check')}</span>`:''}</button>`).join('')}</div>${methods}<div class="guide-content" id="guide-content">${body}</div><div class="flow-bottom"><button class="text-button" data-guide-reset>${I('rotate-ccw')}${t().reset}</button><a class="text-button" href="assets/SPS-Onboarding-Training-Pack.zip" download>${I('download')}${uiWord('下載培訓素材','Download training materials')}</a></div></section>`;
};
const beforeUnifiedRender=render,beforeUnifiedHash=openHash,beforeUnifiedSearch=search;
function rewriteGuideLinks(){
 document.querySelectorAll('a[href^="#sop"],a[href^="#flow"]').forEach(a=>a.setAttribute('href',canonicalGuideHash(a.getAttribute('href'))));
}
render=function(){
 const next=canonicalGuideHash(location.hash);
 if(next.startsWith('#flow')){
  if(next!==guideSeenHash)readGuideRoute(next);
  page='flow';const path=currentGuideHash();
  if(location.hash!==path)history.replaceState(null,'',path);
  guideSeenHash=path;
 }else guideSeenHash=null;
 beforeUnifiedRender();
 document.querySelector('#nav a[href="#sop"]')?.remove();
 rewriteGuideLinks();
};
openHash=function(){
 if(location.hash==='#portal/support'||location.hash==='#portal/agenda'){
  const target=location.hash.endsWith('/support')?'onboarding-support':'onboarding-heading';
  document.getElementById(target)?.scrollIntoView({block:'start'});
  return;
 }
 if(/^#(?:flow|sop)(?:\/|$)/.test(location.hash)){
  const path=canonicalGuideHash(location.hash);readGuideRoute(path);guideSeenHash=path;history.replaceState(null,'',currentGuideHash());render();
  if(guideFollowUp)document.querySelector('.delivery-follow-up')?.scrollIntoView({block:'start'});
  return;
 }
 beforeUnifiedHash();
};
search=function(){
 beforeUnifiedSearch();rewriteGuideLinks();
 const query=input.value.trim().toLowerCase();if(!query)return;
 const found=[
  {title:uiWord('SPS 支援哪些操作？','What does SPS support?'),text:'支援 不支援 維護中 排程 草稿 onboarding supported unavailable maintenance capabilities',href:'#portal/support',label:'SPS'},
  ...composerSearchItems()
 ].filter(item=>(item.title+' '+item.text).toLowerCase().includes(query));
 if(!found.length)return;
 const results=document.querySelector('#search-results');if(!results)return;
 results.querySelector('.empty-result')?.remove();
 results.insertAdjacentHTML('afterbegin',found.map(item=>`<a class="search-result" href="${item.href}"><small>${item.label||'Composer'}</small><strong>${esc(item.title)}</strong></a>`).join(''));
};
for(const code of ['zh','en']){
 content[code].nav[0]=content[code].nav[1]=code==='zh'?'操作指南':'Operations guide';
 content[code].toFlow=code==='zh'?'開啟操作指南':'Open operations guide';
 content[code].date=code==='zh'?'更新於 2026年12月7日':'Updated 7 Dec 2026';
 content[code].faqs[3]=code==='zh'?['從頭創作的流程在哪裡？','在操作指南選「從頭開始創作」，再選 SPS 介面、Codex 或 ChatGPT。可使用現有 Pillar、建立新 Pillar；定期執行則選「建立自動化流程」。']:['Where is the create-from-scratch workflow?','In Operations guide choose Create from scratch, then SPS interface, Codex or ChatGPT. Use an existing Pillar or create a new one. Choose Set up automation for recurring work.'];
}
document.addEventListener('click',e=>{
 if(page!=='flow')return;
 const b=e.target.closest('button');if(!b)return;let handled=true;
 if(b.dataset.guideWorkflow){guideWorkflow=b.dataset.guideWorkflow;start=guideWorkflow==='create'?'create':'publish';if(guideWorkflow==='automation')guideMethod='codex';}
 else if(b.dataset.guideMethod){guideMethod=b.dataset.guideMethod;creationMethod=guideMethod;route=guideMethod==='codex'?'agent':guideMethod;}
 else if(b.dataset.guideTask){if(guideMethod==='codex')agentFlowStage=b.dataset.guideTask==='setup'?'connection':'publish';else chatgptFlowStage=b.dataset.guideTask==='setup'?'access':'publish';}
 else if(b.hasAttribute('data-guide-reset')){guideWorkflow='publish';guideMethod='ui';guideFollowUp='';}
 else if(b.dataset.uiPlatform){uiPlatform=b.dataset.uiPlatform;uiCase=Object.keys(uiCases).find(key=>uiCases[key].platform===uiPlatform);guideFollowUp='';}
 else if(b.dataset.uiCase){uiCase=b.dataset.uiCase;uiPlatform=uiCases[uiCase].platform;guideFollowUp='';}
 else if(b.dataset.deliveryMode){uiDeliveryMode=b.dataset.deliveryMode;guideFollowUp='';}
 else if(b.dataset.agentFlowStage)agentFlowStage=b.dataset.agentFlowStage;
 else if(b.dataset.creationModule){creationFlowModule=b.dataset.creationModule;if(guideWorkflow==='automation'&&creationFlowModule!=='automation')guideWorkflow='create';}
 else if(b.dataset.creationConnectionStage)creationConnectionStage=b.dataset.creationConnectionStage;
 else if(b.dataset.webStage)chatgptFlowStage=b.dataset.webStage;
 else if(b.dataset.creationMethod){creationMethod=guideMethod=b.dataset.creationMethod;}
 else if(b.dataset.gptCreationSection)gptCreationSection=b.dataset.gptCreationSection;
 else handled=false;
 if(!handled)return;
 e.preventDefault();e.stopImmediatePropagation();
 creationMethod=guideMethod;deliverySelection();
 const path=currentGuideHash();history.pushState(null,'',path);guideSeenHash=path;render();
},true);
openHash();render();
