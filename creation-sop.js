const creationModules={
 connection:{label:['連接與確認','Connect & verify'],title:['連接並確認 SPS','Connect to SPS and verify access'],intro:['需要設定或重新核對連接時，使用以下三步。已有正確連接便不需要重做。','Use these three steps to set up or recheck access. There is no need to repeat them if the correct connection is already verified.']},
 existing:{label:['使用現有 Pillar','Use an existing Pillar'],title:['用現成技能製作內容','Create content with an existing skill'],intro:['沿用現有 Pillar 的內容方向及品牌規則，由 Codex 完成這次製作。不需要另建 Pillar，也不是使用「內容發布」Pillar 上傳內容。','Use the existing Pillar’s direction and brand rules for this production task. Do not create another Pillar or use the Content Publishing Pillar for research and creation.']},
 pillar:{label:['建立新 Pillar','Create a new Pillar'],title:['把內容做法變成可重複使用的 Pillar','Turn your content approach into a reusable Pillar'],intro:['提供內容例子、規則或完整流程包，讓 Codex 整理設定、試做一篇，再按你的回饋調整。','Provide examples, rules or a complete workflow package. Codex prepares the settings, tests one item and revises it from your feedback.']},
 automation:{label:['建立自動化','Set up automation'],title:['讓已驗收的 Pillar 定期執行','Run a tested Pillar on a schedule'],intro:['先完成一次內容製作及驗收，再設定定期工作。執行時間和內容的發布時間是兩件事，必須分開交代。','Complete and review one content test first. The task’s run time and the content’s publication time are separate decisions.']}
};
const creationProductionSkills=['spa-brief-to-draft','spa-jezz-client-campaign','spa-gotrip-restaurant-ranking','spa-ww-food-facts-automation','spa-healthday-ig-carousel-ranking','spa-gotrip-new-product-video','spa-mf-brand-story-carousel'];
const creationModuleIcons={connection:'plug',existing:'sparkles',pillar:'list-plus',automation:'calendar-clock'};
let creationSkill='spa-brief-to-draft',creationFlowModule='connection',creationConnectionStage='connection';
function creationModuleKey(){
 const parts=location.hash.split('/');
 if(parts[0]==='#flow')return creationFlowModule;
 if(parts[1]==='automation')return 'automation';
 return Object.hasOwn(creationModules,parts[2])?parts[2]:'connection';
}
function creationPrompt(key){
 const prompts={
  target:[
   '請透過已連接的 SPS，唯讀核對 [Workspace]、[Page]、[現有 Pillar]，讀取目前啟用的內容規則及 workflow。告訴我這個 Pillar 可製作哪些格式、需要哪些技能或素材。先不要修改設定、建立內容、排程或發布。',
   'Through the connected SPS, read and verify [Workspace], [Page] and [existing Pillar], including its active content rules and workflow. Tell me the supported formats and required skills or assets. Do not change settings, create content, schedule or publish yet.'
  ],
  install:[
   `請檢查並安裝附件中的 ${creationSkill} 完整技能包。若已安裝，先核對是否需要更新；保留其他技能。確認可使用後回覆，現在不要建立內容、改 SPS 設定、排程或發布。`,
   `Inspect and install the attached complete ${creationSkill} skill package. If already installed, check whether an update is needed and preserve other skills. Confirm availability without creating content, changing SPS settings, scheduling or publishing.`
  ],
  produce:[
   `請使用 $${creationSkill}，在 [Workspace] 的 [Page]／[現有 Pillar] 製作 [所需格式及數量]。\n這次的題目、來源或 brief：[貼上題目、網址、文件或 Sheet 位置；需要搵題則說明範圍]。\n素材及要求：[附件、模板、品牌、次序及特別限制]。\n先讀取此 Pillar 目前啟用的規則及 workflow，依技能支援範圍製作；有衝突或欠缺必要資料先告訴我，不要改其他 Pillar。沿用我指定的既有草稿；沒有指定才建立本次內容。\n按既定流程讓我確認研究摘要或題目（如需要），完成文案及圖片／影片檢查，保存支援的 SPS 草稿並回報連結及待確認項目。不要批准對外發布、排程或發布。`,
   `Use $${creationSkill} to produce [formats and quantity] for [Workspace] / [Page] / [existing Pillar].\nTopic, sources or brief: [topic, URL, document or Sheet location; give a scope if research is needed].\nAssets and requirements: [attachments, template, brand, order and constraints].\nRead this Pillar’s active rules and workflow, then work within the skill’s scope. Report conflicts or missing prerequisites; do not change other Pillars. Continue my specified draft, or create the task’s content if none is specified.\nFollow any required topic or research-summary review, inspect copy and actual images/video, save supported SPS drafts and return links and unresolved items. Do not approve external delivery, schedule or publish.`
  ],
  revise:[
   '請繼續同一筆 SPS 草稿 [連結]，修改：[具體頁面／文案／圖片及要求]。保留已確認的部分、原素材身份及次序，只重做受影響內容。修改後重新核對並保存，回報最新草稿；不要改 Pillar 的長期規則、排程或發布。',
   'Continue the same SPS draft [link]. Change [specific slides, copy or media and requirements]. Preserve approved parts, media identity and order; rerun only affected work. Recheck and save the revised draft. Do not change the Pillar’s standing rules, schedule or publish.'
  ],
  pillarInstall:[
   '請檢查並安裝附件中的 spa-onboard-pillar 完整技能包。確認可使用即可，現在不要建立或啟用 Pillar。',
   'Inspect and install the attached complete spa-onboard-pillar package. Confirm availability without creating or activating a Pillar yet.'
  ],
  pillar:[
   '請使用 $spa-onboard-pillar，為 [Workspace] 的 [Page] 建立一個新 Pillar。\n內容方向及受眾：[說明想做甚麼、給誰看]。\n所需輸出：[Facebook／IG 單圖、Carousel、Reel／Article 等]。\n參考資料：[附上例子、文字規則、設計參考、模板或完整 workflow ZIP；沒有的項目請標示待補]。\n平時開始方式：[我每次提供題目／先搵題給我選／直接搵題製作／處理 Sheet 已選項目]。\n先檢查現有 Pillar，理解附件並提出方向；只問無法從資料推斷的重要問題。確認方向後建立可審閱的草稿設定，試做一篇並按我的回饋修正。待我確認測試與固定做法後才啟用，不覆蓋或刪除其他 Pillar，不建立定期任務，不排程或發布。',
   'Use $spa-onboard-pillar to set up a new Pillar for [Workspace] / [Page].\nPurpose and audience: [what to create and for whom].\nOutputs: [Facebook / IG image, Carousel, Reel / Article, etc.].\nReferences: [examples, writing rules, design references, templates or a full workflow ZIP; mark missing inputs as pending].\nTask start: [I provide a topic / research options for my selection / research and produce directly / process selected Sheet rows].\nInspect existing Pillars and the supplied materials, propose a direction and ask only important unresolved questions. After direction is confirmed, prepare reviewable draft settings, test one item and revise from my feedback. Activate only after I approve the test and repeatable approach. Do not replace or delete other Pillars, create recurring tasks, schedule or publish.'
  ],
  pillarFeedback:[
   '請按以下回饋修改這個新 Pillar 的草稿設定：[內容／語氣／圖片／製作次序的修改]。只重做受影響部分，重新展示測試結果及之後的固定做法；待我確認才啟用。',
   'Revise this new Pillar’s draft settings using this feedback: [content, tone, media or production-order changes]. Rerun only affected parts and show the revised test and repeatable approach. Wait for my approval before activation.'
  ],
  automationInstall:[
   '請檢查並安裝附件中的 spa-automate-pillar 完整技能包。先不要修改 SPS workflow 或建立定期任務。',
   'Inspect and install the attached complete spa-automate-pillar package. Do not change SPS workflows or create recurring tasks yet.'
  ],
  automation:[
   '請使用 $spa-automate-pillar，為已啟用並通過內容測試的 [Workspace]／[Page]／[Pillar] 準備自動化。\n每次輸出及數量：[例如一篇 IG Carousel]。\n完成後：[保留草稿／立即發布／安排指定時間發布]。\n執行頻率與開始時間：[例如逢工作日 09:00，Asia/Hong_Kong]。\n如要發布：目的地 [帳戶／專頁／網站名稱]；出街時間 [日期規則及時間]；錯過時間 [跳過／下一個指定時段]。\n先唯讀核對 Pillar、最近成功測試、必要技能和現有定期任務，避免重複。讀取既有規則，整理流程卡給我確認。未確認前不要寫 workflow、建立或修改定期任務。確認後先建立 Paused 任務並手動測試；首次對外發布／排程測試及正式啟用都要再取得我的確認。',
   'Use $spa-automate-pillar to prepare automation for the active, tested [Workspace] / [Page] / [Pillar].\nOutputs and quantity per run: [e.g. one IG Carousel].\nDelivery: [keep drafts / publish immediately / publish at a specified time].\nRun frequency and start time: [e.g. weekdays at 09:00, Asia/Hong_Kong].\nIf publishing: destination [account, Page or site name]; publication time [date rule and time]; missed time [skip / next specified slot].\nFirst read the Pillar, latest successful test, runtime requirements and existing recurring tasks to avoid duplicates. Present a workflow card using the existing rules. Do not write the workflow or create or modify tasks before I confirm. Afterwards create a Paused task and run a manual test. Obtain separate confirmation for the first external publish/schedule test and for activation.'
  ]
 };
 return prompts[key][lang==='zh'?0:1];
}
function creationPromptBox(key){return `<div class="agent-prompt"><div class="prompt-head"><button class="text-button" data-creation-copy="${key}">${I('copy')}${t().copy}</button></div><pre>${esc(creationPrompt(key))}</pre></div>`;}
function creationSkillPackage(id){
 const skill=skillCatalog.find(x=>x.id===id);
 if(!skill)return '';
 return `<div class="creation-skill-package"><code>${esc(id)}</code><p>${esc(skill.desc[lang==='zh'?0:1])}</p>${skill.file?`<a class="text-button" href="https://drive.google.com/file/d/${skill.file}/view" target="_blank" rel="noopener">${I('download')}${uiWord('下載完整技能包','Download the complete package')}</a>`:`<p class="knowledge-note">${uiWord('尚未提供公開下載包，請向 NML 索取這個技能；未安裝前不要開始製作。','No public package is available yet. Ask NML for this skill before starting production.')}</p>`}</div>`;
}
function creationSkillSelector(){return `<label class="creation-skill-label" for="creation-skill">${uiWord('選擇這次製作使用的技能','Choose the skill for this task')}</label><select id="creation-skill">${creationProductionSkills.map(id=>skillCatalog.find(x=>x.id===id)).filter(Boolean).map(skill=>`<option value="${skill.id}" ${skill.id===creationSkill?'selected':''}>${esc(skill.title[lang==='zh'?0:1])}</option>`).join('')}</select>${creationSkillPackage(creationSkill)}`;}
function creationSteps(key){
 const step=(zh,en,text,textEn,extra='')=>({title:uiWord(zh,en),text:uiWord(text,textEn),extra});
 if(key==='existing')return [
  step('確認現有 Page 與 Pillar','Identify the existing Page and Pillar','在 SPS 項目開一個「內容製作」對話。告訴 Codex 這次的 Workspace、Page 及 Pillar 名稱，先核對內容規則、支援格式及需要的素材。不要把其他品牌的做法套進來。','Open a “Content production” chat in your SPS project. Give the Workspace, Page and Pillar names and verify their rules, supported formats and required assets. Do not import another brand’s approach.',creationPromptBox('target')),
  step('選擇、下載及安裝技能','Choose, download and install a skill','選擇符合這個 Pillar 的技能，下載完整 ZIP 並附到 Codex。只需安裝一次；技能已存在時，先讓 Codex 核對版本。技能名稱相近不代表適用，先核對下方用途。','Choose a skill suited to this Pillar, download the complete ZIP and attach it in Codex. Install once; if it is already installed, have Codex check its version. Similar names do not guarantee compatibility; check the scope below.',creationSkillSelector()+creationPromptBox('install')),
  step('交代這次要做的內容','Give the task and source material','附上題目、來源網址、brief、文件或已選好的 Sheet 項目，說明格式及數量。想先搵題就交代範圍；需要確認題目或研究摘要時，確認後再繼續製作。','Provide a topic, source URL, brief, document or selected Sheet row, plus the formats and quantity. Give a research scope if a topic is needed. Review the topic or research summary when the chosen workflow requires it.',creationPromptBox('produce')),
  step('核對內容並在同一草稿修改','Review and revise the same draft','查看實際文案、圖片或影片，核對事實、品牌、中文字、素材身份、頁序及連結。直接指出哪一頁、哪一句要改；已確認的部分保留，不要每次重建整篇。','Inspect the actual copy, images or video for facts, branding, Chinese text, media identity, order and links. Name the slide or sentence to change. Keep confirmed parts instead of rebuilding the whole item.',creationPromptBox('revise')),
  step('保存並確認草稿','Save and verify the draft','讓 Codex 回報 SPS 草稿連結、實際完成的格式及待確認項目；有額外要求的 Canva、文件或 PDF，也要開啟核對。本模塊到內容草稿完成為止。','Ask Codex for SPS draft links, completed formats and unresolved items. Open any requested Canva design, document or PDF to check it. This module ends with the completed content drafts.')
 ];
 if(key==='pillar')return [
  step('準備方向及參考','Prepare the direction and references','說明 Page、內容方向、受眾及想做的格式，附上幾個代表性的圖文例子、寫作規則、設計參考或完整 workflow ZIP。資料未齊也可以先整理方向；例子裡的價錢、人物或產品不是新內容的事實。','Specify the Page, purpose, audience and formats. Attach representative examples, writing rules, design references or a full workflow ZIP. Start with direction even if some inputs are pending; example prices, people and products are not evidence for a new item.'),
  step('安裝 Pillar 建立技能','Install the Pillar setup skill','下載完整技能包，附到 Codex 並安裝。這個技能負責建立及測試 Pillar，不會同時啟動自動化或發布內容。','Download and attach the complete package for installation. This skill sets up and tests a Pillar; it does not start automation or publish content.',creationSkillPackage('spa-onboard-pillar')+creationPromptBox('pillarInstall')),
  step('確認想建立的固定做法','Agree the repeatable approach','貼上指令並補齊資料。Codex 先檢查有沒有相同 Pillar，根據例子提出內容方向及製作方法，只追問真正欠缺的資料。若提供 ZIP，先看流程整理及需要你決定的事項，不直接執行壓縮包裡的程式。','Complete the prompt. Codex checks for an existing Pillar, proposes direction and production methods from the examples, and asks only for missing decisions. With a ZIP, review its proposed workflow and open decisions before any bundled program is run.',creationPromptBox('pillar')),
  step('建立可審閱的草稿設定','Prepare reviewable draft settings','方向確認後，讓 Codex 分開整理研究、文案、圖片／設計及工作流程。新設定先保留草稿或未啟用；如系統不能安全試用未啟用設定，先由 Codex 說明可行測試方式，再決定。','After direction is agreed, Codex separates research, writing, image/design and workflow rules. Keep new settings in draft or inactive form. If the system cannot safely test inactive settings, have Codex explain the safe test option before proceeding.'),
  step('試做一篇並調整','Test one item and refine it','用一個實際題目、來源或清單項目走完整製作流程。查看文案及實際圖片／影片，按回饋只重做受影響部分。題目確定後，Codex 會自動建立內容並開始製作，不需要你處理系統編號。','Run one real topic, source or eligible list item through production. Inspect copy and actual media; rerun only affected work from your feedback. Once the topic is settled, Codex creates the content and proceeds without asking you for system IDs.',creationPromptBox('pillarFeedback')),
  step('確認測試及啟用 Pillar','Approve the test and activate the Pillar','確認「這篇測試及之後的固定做法都可以」，才讓 Codex 啟用已確認的設定。保留設定版本和測試草稿；這不代表已批准公開發布，也不會自動建立定期任務。','Approve both the test item and the repeatable approach before Codex activates the confirmed settings. Keep settings history and the test draft. This does not authorise publication or create recurring tasks.')
 ];
 return [
  step('確認 Pillar 已可正常製作','Start with an active, tested Pillar','先完成一篇內容製作並驗收，確認 Pillar 已啟用。若尚未建立或沒有成功測試，先完成「建立新 Pillar」；不要直接用定期任務當作第一次試做。','Complete and approve one content test and confirm the Pillar is active. If setup or testing is incomplete, finish “Create a new Pillar” first rather than using a recurring task as the first trial.'),
  step('安裝自動化設定技能','Install the automation setup skill','下載並安裝 spa-automate-pillar。它用來設定和維護流程，不是每次執行時都重新安裝或建立任務。','Download and install spa-automate-pillar. It sets up and maintains the workflow; it is not reinstalled or used to recreate the task on every run.',creationSkillPackage('spa-automate-pillar')+creationPromptBox('automationInstall')),
  step('交代頻率、內容及交付方式','Specify cadence, outputs and delivery','說明每次做甚麼、做多少、幾點開始，以及完成後留草稿還是發布。需要發布時，另填目的地、出街時間和錯過時間的處理方式。時間以香港時間為預設；不要把「開始製作」當成「發布」。','State what to create, how many items, when to start and whether to keep drafts or publish. For publishing, specify destination, publication time and missed-time handling separately. Hong Kong time is the default; production start is not publication.',creationPromptBox('automation')),
  step('核對流程卡後才保存','Review the workflow card before saving','核對 Page／Pillar、資料來源、研究及製作次序、品質檢查、每次數量、時間、交付及失敗處理。你確認後，Codex 才保存 Pillar 的 workflow.md，並建立或更新對應任務，初始狀態為 Paused。若已有同一任務，更新原任務，不另建重複項目。','Review Page/Pillar, sources, production order, QA, item limits, times, delivery and failure handling. Only after confirmation does Codex save the Pillar workflow.md and create or update its matching task in Paused state. Update an existing matching task instead of duplicating it.'),
  step('保持暫停，手動測試一次','Keep it paused and run one manual test','測試要實際讀取 SPS 最新 workflow.md 及規則，檢查內容、素材及草稿。測試先停在對外操作之前；如要做一次真正的發布或排程測試，需另外明確確認。','The test must read the latest SPS workflow.md and rules and check the content, assets and drafts. Stop before external action. A real publish or schedule test needs separate explicit confirmation.'),
  step('測試通過後正式啟用','Activate only after the test passes','確認測試結果及之後的交付方式後，才讓 Codex 啟用任務。之後修改頻率、目的地或發布方式，也要重新確認並同步更新。若本機任務需要指定電腦、檔案或瀏覽器，請先讓 Codex 核對執行環境；保存 workflow 不等於任務已開始執行。','After reviewing the test and ongoing delivery behaviour, explicitly confirm activation. Reconfirm changes to cadence, destination or publishing mode and update them together. Have Codex verify the required computer, files and browser for local tasks. Saving a workflow does not start a recurring task.')
 ];
}
function creationGuide(embedded=false,moduleOverride){
 const key=moduleOverride||creationModuleKey(),item=creationModules[key];
 const control=(module,label,current=false)=>embedded?`<button class="route-tab ${current?'active':''}" data-creation-module="${module}" aria-pressed="${current}">${label}</button>`:`<a class="route-tab ${current?'active':''}" href="#sop/create/${module}" ${current?'aria-current="page"':''}>${label}</a>`;
 const connectionStage=embedded?creationConnectionStage:location.hash.split('/')[3];
 const projectSteps=[agentSetupCopy[lang].projectSteps[0],[uiWord('開啟內容製作對話','Open a content-production chat'),uiWord('在 SPS 項目開啟新對話，命名為「內容製作」。已有本次製作對話便繼續使用。','Open a new chat in your SPS project and name it “Content production”, or continue the chat for this task.')]];
 const connection=()=>agentSetupGuide(embedded,{nested:true,stages:['connection','codex','verify'],stage:['connection','codex','verify'].includes(connectionStage)?connectionStage:'connection',hrefPrefix:'#sop/create/connection',flowAttribute:'data-creation-connection-stage',projectSteps});
 const steps=key==='connection'?'':`<ol class="ui-steps creation-steps">${creationSteps(key).map((step,i)=>`<li><span class="ui-index">${i+1}</span><div><h3>${step.title}</h3><p>${step.text}</p>${step.extra}</div></li>`).join('')}</ol>`;
 return `<div class="creation-guide"><nav class="creation-module-nav" aria-label="${uiWord('創作模塊','Creation modules')}">${Object.entries(creationModules).map(([module,value])=>control(module,`${I(creationModuleIcons[module])}<span>${value.label[lang==='zh'?0:1]}</span>`,module===key)).join('')}</nav><section class="creation-module" data-creation-section="${key}"><h2>${item.title[lang==='zh'?0:1]}</h2><p class="knowledge-intro">${item.intro[lang==='zh'?0:1]}</p>${key==='connection'?connection():steps}</section></div>`;
}
const beforeCreationSop=sop,beforeCreationFlow=flow,beforeCreationHash=openHash;
sop=function(){
 const workflow=sopWorkflowKey();
 if(!['create','automation'].includes(workflow))return beforeCreationSop();
 return header(t().nav[1],sopWorkflows[workflow].title[lang==='zh'?0:1],'')+sopWorkflowNav(workflow)+`<p class="creation-method">${I('bot')}${uiWord('用 Codex 製作內容','Create content with Codex')}</p>`+creationGuide(false,workflow==='automation'?'automation':undefined);
};
flow=function(){
 const html=beforeCreationFlow();
 if(start!=='create')return html;
 return html.replace(/<div class="pending">[\s\S]*?(?=<\/section><section class="next-actions">)/,`<p class="creation-method">${I('bot')}${uiWord('用 Codex 製作內容','Create content with Codex')}</p>${creationGuide(true)}<div class="flow-bottom"><button class="text-button" data-reset>${I('rotate-ccw')}${t().reset}</button><a class="text-button" href="#sop/create/${creationModuleKey()}">${t().readSop}</a></div>`);
};
openHash=function(){
 const parts=location.hash.split('/');
 if(parts[0]==='#flow'&&parts[1]==='create'){
  start='create';route='agent';
  creationFlowModule=Object.hasOwn(creationModules,parts[2])?parts[2]:'connection';
  creationConnectionStage=['connection','codex','verify'].includes(parts[3])?parts[3]:'connection';
 }
 beforeCreationHash();
 if(parts[0]==='#flow'&&parts[1]==='create')render();
};
for(const code of ['zh','en'])content[code].faqs[3]=code==='zh'?['從頭創作的流程在哪裡？','在互動流程選「從頭開始創作」，或到操作 SOP 的同名分頁，可選連接與確認、使用現有 Pillar、建立新 Pillar及建立自動化。']:['Where is the create-from-scratch workflow?','Select Create from scratch in Workflow or its SOP tab, then choose connection, existing Pillar production, new Pillar setup or automation.'];
document.addEventListener('change',e=>{if(e.target.id==='creation-skill'&&creationProductionSkills.includes(e.target.value)){creationSkill=e.target.value;render();}});
document.addEventListener('click',async e=>{
 const module=e.target.closest('[data-creation-module]'),stage=e.target.closest('[data-creation-connection-stage]'),copy=e.target.closest('[data-creation-copy]');
 if(module&&Object.hasOwn(creationModules,module.dataset.creationModule)){creationFlowModule=module.dataset.creationModule;render();document.querySelector('.creation-module-nav')?.scrollIntoView({block:'start'});}
 if(stage&&['connection','codex','verify'].includes(stage.dataset.creationConnectionStage)){creationConnectionStage=stage.dataset.creationConnectionStage;render();}
 if(copy){try{await staticWriteClipboard(creationPrompt(copy.dataset.creationCopy));toast(t().copied);}catch{toast(t().copyError);}}
});
openHash();render();
