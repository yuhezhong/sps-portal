const agentSetupCopy={
 zh:{
  title:'先把 Codex 連接到 SPS',intro:'NML 已替你建立 Agent。你只需建立自己的 connection，毋須新增 Agent 或修改權限。',
  steps:[['在 SPS 建立連接','選擇自己的 Agent，建立並啟用 connection。','plug'],['在 Codex 完成 MCP 連接','按 SPS 設定頁的指示加入 MCP server。','settings'],['在 Codex 確認連接到 SPS','在 SPS 項目開新對話，確認能讀取正確 Team 和 Page。','circle-check']],
  spsTitle:'在 SPS 建立你的 connection',
  actions:[
   ['選擇自己的 Agent','登入 SPS，先切換到所屬 Team。在 Agents 找到 NML 已替你建立的 Agent，按 Open。','01-agents.jpg','Open',[93.5,68.6,4.8,5.4]],
   ['開啟 Connections','在 Agent 詳細資料選擇 Connections。','01b-connections-tab.jpg','Connections',[91.1,30.4,6.5,3.9]],
   ['建立新連接','展開 Create client invite，填 Connection label，Client 選 Codex，按 Create invite。名稱可用「SPS Jetso」，稍後會用到。','02-create-invite.jpg','Create invite',[78.8,70,18.8,5.5]],
   ['啟用連接','按 Open connection link，再於設定頁按 Activate connection。連結只可使用一次；不要轉發給其他人。','03-activate.jpg','Activate connection',[34.4,68.4,31.3,5.8]],
   ['確認已啟用','回到 Connections，自己的連接應顯示 active。這只代表 SPS 已啟用，仍要在 Codex 完成設定。','05-active.jpg','active',[78.8,55,18.8,4.5]]
  ],
  codexTitle:'在 Codex 加入這個連接',codexText:'按以下步驟，把自己的 SPS connection 加入 Codex。截圖只示範位置；網址及金鑰必須從你自己的同一個 connection 複製。',
  codexActions:[
   ['找到網址及 connection key','保留 SPS 啟用後的設定頁。Hosted MCP endpoint 是要填入的網址；Authorization header value 是 connection key，稍後整段複製。','06-values-redacted.png','Hosted MCP endpoint / Authorization',[[35.2,55.5,29.3,4.7],[35.2,69.6,29.3,4.7]],'codex-connect'],
   ['開啟 Codex 設定','按左下角頭像，再選「設定」。','01-settings.png','設定',[[0.7,94.5,2.5,4.6],[4.2,85.4,6,4.2]],'codex-connect'],
   ['進入外掛程式','在設定搜尋「外掛」，選擇最上方的「外掛程式」。不用改動「一般」或「完整存取權限」。','02-plugins.png','外掛程式',[[4.1,13.2,23.3,5],[4.4,19.7,9,4.1]],'codex-connect'],
   ['加入 MCP 伺服器','按右上角「加入」，再選「加入 MCP 伺服器」。','03-add-mcp.png','加入 MCP 伺服器',[[84.2,11.5,5.5,5],[78.8,25,10.2,4.5]],'codex-connect'],
   ['設定名稱及類型','填入方便辨認的名稱，例如「SPS Jetso」，並選「可串流 HTTP」。稍後的確認指令要使用這個名稱。','04-empty-form.png','名稱 / 可串流 HTTP',[[39.2,44.5,49.5,5.5],[81,52.2,7,4.7]],'codex-connect'],
   ['填入網址','從 SPS 設定頁複製 Hosted MCP endpoint，貼到「網址」。核對是 staging 還是 production，以及網址內的 teamSlug；不要照抄截圖的網址。','04-empty-form.png','網址',[39.2,63.6,49.5,5.6],'codex-connect'],
   ['加入 Authorization 標頭','「承載 token env var」留空。在「標頭」左欄填 Authorization，右欄貼上 SPS 的完整 Authorization header value，包含開頭的 Bearer 和一個空格；不要重複加 Bearer。','05-headers-redacted.png','Authorization / 值',[[39.2,63.2,23.5,5.5],[62.8,63.2,23.8,5.5]],'codex-connect'],
   ['儲存連接','按「儲存」。如 Codex 提示重新載入連接，按畫面指示完成，再到下一步「在 Codex 確認連接到 SPS」。儲存不等於已驗證成功。','05-headers-redacted.png','儲存',[85.7,92.4,3.8,4.5],'codex-connect']
  ],
  secret:'Authorization 只會在啟用時顯示一次。完成設定前不要刷新或離開；不要把它貼到對話、文件或網站。',
  projectTitle:'在 Codex 確認連接到 SPS',projectSteps:[['建立或開啟 SPS 項目','在 Codex 建立名為 SPS 的項目；已有項目便直接開啟。'],['開啟新對話','在 SPS 項目內開啟一個新對話，並命名為「發布專用」。']],
  label:'MCP 名稱',placeholder:'例如：SPS Jetso',nameNote:'填入你在上一個環節自行設定的 MCP 名稱，再複製指令貼到新對話。',pasteTitle:'在新對話貼上這段指令',
  prompt:name=>`請確認是否連接到 ${name} MCP。請實際呼叫唯讀工具，回報環境、Team、Agent 及 Page；不要修改內容。`,
  missing:'請先填寫連接名稱。',successTitle:'怎樣才算連接成功？',
  success:['Codex 有實際呼叫該 MCP 的唯讀工具，並成功取得回覆。','回報的環境、Team 及 Page 與你要使用的相符；工具有提供 Agent 身份時，也要核對。','只顯示 Connected、列出工具或重複你的連接名稱，仍不足以確認。'],
  example:'成功回覆示例（不是本次 Codex 測試結果）',exampleText:'已透過指定 MCP 成功讀取：Production ／ Team：Jetso（nmg-jetso）／ Agent：yuhe_agent ／ Page：NMG Jetso。未建立或修改內容。',
  problem:'如果沒有成功',problemText:'把完整錯誤及 request ID（如有）交給 NML；不要自行改權限或新增其他帳號。SPS 的 active 不代表 Codex 已連接。',
  checkNote:'本次 Jetso 示例已建立及啟用。SPS 設定頁的 Run connection check 回傳「Not Acceptable: Client must accept both application/json and text/event-stream」，不作連線成功證據。',
  stop:'本段到確認連接為止，尚未建立、審批、排程或發布貼文。',show:'看操作位置',route:'選擇操作方式'
 },
 en:{
  title:'Connect Codex to SPS first',intro:'NML has already created your Agent. Create your own connection; there is no need to add an Agent or change permissions.',
  steps:[['Create an SPS connection','Select your assigned Agent, then create and activate a connection.','plug'],['Connect MCP in Codex','Follow the SPS setup page to add the MCP server.','settings'],['Verify SPS access in Codex','Open a chat in your SPS project and read the intended Team and Page.','circle-check']],
  spsTitle:'Create your connection in SPS',
  actions:[
   ['Select your assigned Agent','Sign in to SPS and switch to your Team. In Agents, find the Agent NML created for you and select Open.','01-agents.jpg','Open',[93.5,68.6,4.8,5.4]],
   ['Open Connections','Select Connections in the Agent details.','01b-connections-tab.jpg','Connections',[91.1,30.4,6.5,3.9]],
   ['Create a connection','Expand Create client invite. Enter a Connection label, choose Codex as the Client, then select Create invite. Use a name such as SPS Jetso; you will need it later.','02-create-invite.jpg','Create invite',[78.8,70,18.8,5.5]],
   ['Activate the connection','Select Open connection link, then Activate connection on the setup page. The link works once; do not forward it to others.','03-activate.jpg','Activate connection',[34.4,68.4,31.3,5.8]],
   ['Check activation','Return to Connections and check that your connection is active. This confirms SPS activation only; Codex setup is still required.','05-active.jpg','active',[78.8,55,18.8,4.5]]
  ],
  codexTitle:'Add the connection in Codex',codexText:'Add your own SPS connection using the steps below. Screenshots show field locations only; copy the URL and key from the same connection on your own SPS setup page.',
  codexActions:[
   ['Find the URL and connection key','Keep the activated SPS setup page open. Hosted MCP endpoint supplies the URL; Authorization header value is the connection key to copy in full.','06-values-redacted.png','Hosted MCP endpoint / Authorization',[[35.2,55.5,29.3,4.7],[35.2,69.6,29.3,4.7]],'codex-connect'],
   ['Open Codex Settings','Select your avatar at the bottom left, then Settings (設定).','01-settings.png','設定',[[0.7,94.5,2.5,4.6],[4.2,85.4,6,4.2]],'codex-connect'],
   ['Open Plugins','Search settings for plugins (外掛), then select the first Plugins (外掛程式) result. Do not change General or Full access permissions.','02-plugins.png','外掛程式',[[4.1,13.2,23.3,5],[4.4,19.7,9,4.1]],'codex-connect'],
   ['Add an MCP server','Select Add (加入) at the top right, then Add MCP server (加入 MCP 伺服器).','03-add-mcp.png','加入 MCP 伺服器',[[84.2,11.5,5.5,5],[78.8,25,10.2,4.5]],'codex-connect'],
   ['Set the name and type','Enter a recognisable name, such as SPS Jetso, and choose Streamable HTTP (可串流 HTTP). Use this name in the verification prompt later.','04-empty-form.png','Name / Streamable HTTP',[[39.2,44.5,49.5,5.5],[81,52.2,7,4.7]],'codex-connect'],
   ['Enter the URL','Copy Hosted MCP endpoint from your SPS setup page into URL (網址). Check staging versus production and the teamSlug. Do not copy the URL in the screenshot.','04-empty-form.png','URL',[39.2,63.6,49.5,5.6],'codex-connect'],
   ['Add the Authorization header','Leave Bearer token env var empty. Under Headers (標頭), enter Authorization on the left and paste the complete SPS Authorization header value on the right, including Bearer followed by one space. Do not add Bearer twice.','05-headers-redacted.png','Authorization / Value',[[39.2,63.2,23.5,5.5],[62.8,63.2,23.8,5.5]],'codex-connect'],
   ['Save the connection','Select Save (儲存). Follow any Codex prompt to reload the connection, then continue to Verify SPS access in Codex. Saving alone does not confirm a successful connection.','05-headers-redacted.png','Save',[85.7,92.4,3.8,4.5],'codex-connect']
  ],
  secret:'Authorization is displayed only once after activation. Do not refresh or leave before completing setup. Never paste it into a chat, document or website.',
  projectTitle:'Verify SPS access in Codex',projectSteps:[['Create or open the SPS project','Create a project named SPS in Codex, or open it if it already exists.'],['Open a new chat','Start a new chat inside the SPS project and name it “Publishing”.']],
  label:'MCP name',placeholder:'For example: SPS Jetso',nameNote:'Enter the MCP name you chose in the previous stage, then copy the prompt into the new chat.',pasteTitle:'Paste this prompt into the new chat',
  prompt:name=>`Confirm access to ${name} MCP. Call a read-only tool and report the environment, Team, Agent and Pages. Do not modify content.`,
  missing:'Enter the connection name first.',successTitle:'What counts as a successful connection?',
  success:['Codex calls a read-only tool on this MCP and receives a successful response.','The returned environment, Team and Page match your intended destination. Check the Agent identity too when the tool provides it.','A Connected label, a tool list or an echoed connection name alone is not enough.'],
  example:'Example response, not a Codex test result from this session',exampleText:'Read-only access through the selected MCP succeeded: Production / Team: Jetso (nmg-jetso) / Agent: yuhe_agent / Page: NMG Jetso. No content was created or modified.',
  problem:'If verification fails',problemText:'Send NML the exact error and request ID, if shown. Do not change permissions or add another account yourself. Active in SPS does not mean Codex is connected.',
  checkNote:'The Jetso demo connection was created and activated. Run connection check on the SPS setup page returned “Not Acceptable: Client must accept both application/json and text/event-stream”; it is not evidence of a successful connection.',
  stop:'This section ends at connection verification. No posts have been created, approved, scheduled or published.',show:'Show location',route:'Choose how to work'
 }
};
let agentConnectionName='';
const agentPublishingCopy={
 zh:{title:'用技能發布準備好的內容',summary:'使用預設的「內容發布」Pillar，安裝技能後，每次用指令發布內容。',
  pillarText:'如果只用 Codex 發布已準備好的內容，請使用我們為你的 Team 預設的「內容發布」Pillar。',
  download:'下載技能包（首次使用）',downloadText:'下載 spa-upload-to-publish 的完整 ZIP。',downloadLink:'下載 spa-upload-to-publish',
  install:'交給 Codex 安裝（只需一次）',installText:'把 ZIP 附到 Codex 對話，貼上以下指令。',installPrompt:'請檢查並安裝隨附的 spa-upload-to-publish 技能包。安裝後確認可以使用；現在不要建立內容或發布。',
  use:'每次發布時呼叫技能',useText:'附上文件、圖片或影片，貼上以下指令，填好括號內的資料。',
  publishPrompt:'請使用 $spa-upload-to-publish，透過已連接的 SPS Workspace，將附件內容加入 [Page] 的「內容發布」Pillar。\n平台及格式：[Facebook／Instagram／WordPress；單圖／多圖／Reel／Story／文章]。\n操作：[立即發布／排程至 YYYY-MM-DD HH:mm，香港時間]；目的地：[專頁、帳戶或網站]。\n保留原文及素材，不要改寫或生成。若選 Facebook 排程，使用 Meta 原生排程；不支援時先回報，不要自行改用 SPS 定時發送。\n完成後回報 SPS 連結、平台回執及發布或排程結果。',
  note:'技能不用每次重裝，但每次都要寫清楚 Page、Pillar、格式、目的地和時間。'},
 en:{title:'Publish content with a skill',summary:'Use the preset publishing Pillar, install the skill, then use it for each publishing request.',
  pillarText:'If you only use Codex to publish content you have prepared, use the 內容發布 (Content Publishing) Pillar we have set up for your Team.',
  download:'Download the skill package (first use)',downloadText:'Download the complete spa-upload-to-publish ZIP.',downloadLink:'Download spa-upload-to-publish',
  install:'Ask Codex to install it (once)',installText:'Attach the ZIP in Codex and paste this prompt.',installPrompt:'Inspect and install the attached spa-upload-to-publish skill package. Confirm it is available after installation. Do not create content or publish anything yet.',
  use:'Call the skill whenever you publish',useText:'Attach the finished document, images or video, then paste this prompt and fill in the brackets.',
  publishPrompt:'Use $spa-upload-to-publish through the connected SPS Workspace to add the attached content to [Page], using the 內容發布 Pillar.\nPlatform and format: [Facebook / Instagram / WordPress; single image / multi-photo / Reel / Story / Article].\nAction: [publish now / schedule for YYYY-MM-DD HH:mm, Hong Kong time]; destination: [Page, account or website].\nPreserve the supplied copy and media without rewriting or generation. For Facebook scheduling, use a Meta-native schedule. If unsupported, report it instead of switching to timed SPS dispatch.\nReturn the SPS link, provider receipt and publishing or scheduling result.',
  note:'Install once, then specify the Page, Pillar, format, destination and time for each request.'}
};
for(const code of ['zh','en'])agentSetupCopy[code].steps.push([code==='zh'?'用技能發布內容':'Publish with the skill',agentPublishingCopy[code].summary,'package']);
for(const code of ['zh','en'])content[code].aSteps=agentSetupCopy[code].steps;
function agentShotButton(action){return `<button class="text-button" data-agent-shot="${esc(action[2]+'|'+action[3])}">${I('scan-eye')}${agentSetupCopy[lang].show} · ${action[3]}</button>`;}
function agentShotMarkerTarget(action,index){
 if(action[2]==='06-values-redacted.png')return 'Copy';
 if(action[2]==='02-plugins.png')return index===0?'Search':'外掛程式';
 return action[3].split(' / ')[index]||action[3];
}
function codexConnectionSteps(){return `<button class="text-button connection-compare-launch" data-connection-compare>${I('columns-2')}${uiWord('對照查看：網址和金鑰填在哪裡？','Compare: where do the URL and key go?')}</button><ol class="ui-steps">${agentSetupCopy[lang].codexActions.map((a,i)=>`<li><span class="ui-index">${i+1}</span><div><h4>${a[0]}</h4><p>${a[1]}</p>${agentShotButton(a)}</div></li>`).join('')}</ol>`;}
function agentPrompt(){return agentSetupCopy[lang].prompt(agentConnectionName.trim()||'{connection_name}');}
const agentStages=['connection','codex','verify','publish'];
let agentFlowStage='connection';
function agentStage(){const key=location.hash.split('/')[2];return agentStages.includes(key)?key:'connection';}
function agentStageLabel(key){return uiWord({connection:'建立 SPS connection',codex:'設定 Codex MCP',verify:'在 Codex 確認連接到 SPS',publish:'用技能發布內容'}[key],{connection:'Create SPS connection',codex:'Set up Codex MCP',verify:'Verify SPS access in Codex',publish:'Publish with the skill'}[key]);}
function agentSkillPrompt(kind){return agentPublishingCopy[lang][kind==='install'?'installPrompt':'publishPrompt'];}
function agentSkillPromptBox(kind){return `<div class="agent-prompt"><div class="prompt-head"><button class="text-button" data-agent-skill-copy="${kind}">${I('copy')}${t().copy}</button></div><pre>${esc(agentSkillPrompt(kind))}</pre></div>`;}
function agentPublishingGuide(){const c=agentPublishingCopy[lang],skill=skillCatalog.find(x=>x.id==='spa-upload-to-publish');return `<p class="knowledge-intro">${c.pillarText}</p><ol class="ui-steps agent-verify-steps"><li><span class="ui-index">1</span><div><h4>${c.download}</h4><p>${c.downloadText}</p><a class="text-button" href="https://drive.google.com/file/d/${skill.file}/view" target="_blank" rel="noopener">${I('download')}${c.downloadLink}</a></div></li><li><span class="ui-index">2</span><div><h4>${c.install}</h4><p>${c.installText}</p>${agentSkillPromptBox('install')}</div></li><li><span class="ui-index">3</span><div><h4>${c.use}</h4><p>${c.useText}</p>${agentSkillPromptBox('publish')}</div></li></ol><p class="knowledge-note">${c.note}</p>`;}
function agentVerification(projectSteps=agentSetupCopy[lang].projectSteps){const c=agentSetupCopy[lang];return `<ol class="ui-steps agent-verify-steps">${projectSteps.map((s,i)=>`<li><span class="ui-index">${i+1}</span><div><h4>${s[0]}</h4><p>${s[1]}</p></div></li>`).join('')}<li><span class="ui-index">3</span><div><h4>${c.pasteTitle}</h4><p>${c.nameNote}</p><div class="agent-prompt"><label for="agent-connection-name">${c.label}</label><input class="agent-verify-name" id="agent-connection-name" maxlength="100" value="${esc(agentConnectionName)}" placeholder="${c.placeholder}" autocomplete="off"><div class="prompt-head"><button class="text-button" data-agent-copy>${I('copy')}${t().copy}</button></div><pre id="agent-check-prompt">${esc(agentPrompt())}</pre></div></div></li></ol><details class="agent-example"><summary>${c.successTitle}</summary><ul class="knowledge-bullets">${c.success.map(x=>`<li>${x}</li>`).join('')}</ul></details><details class="agent-example"><summary>${c.example}</summary><p>${c.exampleText}</p></details><details class="agent-example"><summary>${c.problem}</summary><p>${c.problemText}</p><p class="knowledge-note">${c.checkNote}</p></details><p class="agent-stop">${I('circle-check')}${c.stop}</p>`;}
function agentSetupGuide(embedded=false,options={}){
 const c=agentSetupCopy[lang],stages=options.stages||agentStages,key=options.stage||(embedded?agentFlowStage:agentStage()),index=stages.indexOf(key);
 const control=(stage,label,classes,current=false)=>embedded?`<button class="${classes}" ${options.flowAttribute||'data-agent-flow-stage'}="${stage}" ${current?'aria-current="step"':''}>${label}</button>`:`<a class="${classes}" href="${options.hrefPrefix||'#sop/agent'}/${stage}" ${current?'aria-current="step"':''}>${label}</a>`;
 const heading={connection:c.spsTitle,codex:c.codexTitle,verify:c.projectTitle,publish:agentPublishingCopy[lang].title}[key],headingTag=options.nested?'h3':'h2';
 const body=key==='connection'?`<p class="knowledge-intro">${c.intro}</p><ol class="ui-steps">${c.actions.map((a,i)=>`<li><span class="ui-index">${i+1}</span><div><h4>${a[0]}</h4><p>${a[1]}</p>${agentShotButton(a)}</div></li>`).join('')}</ol>`:key==='codex'?`<p>${c.codexText}</p>${codexConnectionSteps()}<p class="agent-security">${I('key-round')}${c.secret}</p>`:key==='publish'?agentPublishingGuide():agentVerification(options.projectSteps);
 return `<div class="agent-setup${stages.length===3?' connection-only':''}"><nav class="agent-stage-nav" aria-label="${uiWord('操作階段','Workflow stages')}">${stages.map((stage,i)=>control(stage,`<span class="agent-stage-number">${i+1}</span><span>${agentStageLabel(stage)}</span>`,`route-tab ${stage===key?'active':''}`,stage===key)).join('')}</nav><section class="agent-section" aria-labelledby="agent-stage-heading" data-agent-stage="${key}"><${headingTag} id="agent-stage-heading">${heading}</${headingTag}>${body}</section><nav class="agent-stage-paging" aria-label="${uiWord('前後步驟','Previous and next stages')}">${index>0?control(stages[index-1],uiWord('上一步：','Previous: ')+agentStageLabel(stages[index-1]),'text-button'):'<span></span>'}${index<stages.length-1?control(stages[index+1],uiWord('下一步：','Next: ')+agentStageLabel(stages[index+1]),'route-tab active'):''}</nav></div>`;
}
const beforeAgentSop=sop,beforeAgentFlow=flow;
function sopRouteNav(isUi){const c=agentSetupCopy[lang],isWeb=location.hash.startsWith('#sop/chatgpt');return `<nav class="route-tabs agent-route-nav" aria-label="${c.route}"><a class="route-tab ${isUi?'active':''}" href="#sop/ui" ${isUi?'aria-current="page"':''}>${I('mouse-pointer-2')}${t().ui}</a><a class="route-tab ${!isUi&&!isWeb?'active':''}" href="#sop/agent" ${!isUi&&!isWeb?'aria-current="page"':''}>${I('bot')}${t().agent}</a><a class="route-tab ${isWeb?'active':''}" href="#sop/chatgpt" ${isWeb?'aria-current="page"':''}>${I('messages-square')}${uiWord('用 ChatGPT 網頁版','Use ChatGPT on the web')}</a></nav>`;}
sop=function(){if(sopWorkflowKey()!=='publish')return beforeAgentSop();const isUi=location.hash.startsWith('#sop/ui');return header(t().nav[1],sopWorkflows.publish.title[lang==='zh'?0:1],'')+sopWorkflowNav('publish')+sopRouteNav(isUi)+(isUi?uiExplorer():agentSetupGuide());};
flow=function(){let html=beforeAgentFlow();if(route==='agent'&&start==='publish')html=html.replace('href="#sop"','href="#sop/agent"').replace(/<div class="flow-steps">[\s\S]*?(?=<div class="flow-bottom">)/,agentSetupGuide(true));return html;};
const agentShotDialog=document.createElement('dialog');agentShotDialog.className='ui-shot-dialog agent-shot-dialog';agentShotDialog.innerHTML='<header><strong></strong><button class="icon-button" data-agent-close aria-label="Close">×</button></header><div class="ui-shot-scroll"><div class="shot-stage"><img alt=""></div></div>';document.body.append(agentShotDialog);
agentShotDialog.querySelector('img').addEventListener('load',function(){this.parentElement.style.setProperty('--shot-native-width',this.naturalWidth+'px');this.parentElement.style.setProperty('--shot-ratio',String(this.naturalWidth/this.naturalHeight));});
const connectionCompareDialog=document.createElement('dialog');connectionCompareDialog.className='ui-shot-dialog connection-compare-dialog';document.body.append(connectionCompareDialog);
function connectionComparison(){return `<header><strong>${uiWord('把 SPS 的資料填到 Codex','Copy your SPS connection details into Codex')}</strong><button class="icon-button" data-compare-close aria-label="${uiWord('關閉','Close')}">${I('x')}</button></header><div class="connection-comparison-scroll" tabindex="0" aria-label="${uiWord('Codex 與 SPS 欄位對照','Codex and SPS field comparison')}"><div class="connection-comparison"><div class="comparison-headings"><h3>Codex <span>${uiWord('填入','Paste here')}</span></h3><h3>SPS <span>${uiWord('複製資料','Copy from here')}</span></h3></div><div class="comparison-pictures"><div class="compare-crop codex"><img src="assets/codex-connect/05-headers-redacted.png" alt="${uiWord('Codex 的網址及 Authorization 欄位','Codex URL and Authorization fields')}"><span class="compare-target target-url" aria-label="URL"></span><span class="compare-target target-key" aria-label="Authorization"></span></div><div class="compare-crop sps"><img src="assets/codex-connect/06-values-redacted.png" alt="${uiWord('SPS 的 Hosted MCP endpoint 及 Authorization header value','SPS Hosted MCP endpoint and Authorization header value')}"><span class="compare-target source-url" aria-label="Hosted MCP endpoint"></span><span class="compare-target source-key" aria-label="Authorization header value"></span></div><svg class="comparison-arrows" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><defs><marker id="compare-url-head" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10" fill="#3579be"/></marker><marker id="compare-key-head" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10" fill="#7860b7"/></marker></defs><path d="M575 345 C520 345 500 330 440 330" stroke="#3579be" marker-end="url(#compare-url-head)"/><path d="M575 640 C520 640 500 608 440 608" stroke="#7860b7" marker-end="url(#compare-key-head)"/></svg><span class="compare-arrow-label arrow-label-url">${uiWord('網址','URL')}</span><span class="compare-arrow-label arrow-label-key">${uiWord('金鑰','Key')}</span></div></div></div><p class="comparison-note">${uiWord('圖中金鑰是示例；請從自己的同一個 connection 複製，並保留 Bearer 後的一個空格。','The key shown is illustrative. Copy both values from your own connection and keep one space after Bearer.')}</p>`;}
document.addEventListener('click',async e=>{const b=e.target.closest('button');if(b?.hasAttribute('data-connection-compare')){connectionCompareDialog.innerHTML=connectionComparison();iconify();await Promise.all(Array.from(connectionCompareDialog.querySelectorAll('img')).map(img=>img.decode()));connectionCompareDialog.showModal();}if(b?.hasAttribute('data-compare-close')||e.target===connectionCompareDialog)connectionCompareDialog.close();});
document.addEventListener('input',e=>{if(e.target.id!=='agent-connection-name')return;agentConnectionName=e.target.value;document.querySelector('#agent-check-prompt').textContent=agentPrompt();});
document.addEventListener('click',e=>{const b=e.target.closest('[data-agent-flow-stage]');if(!b||!agentStages.includes(b.dataset.agentFlowStage))return;const top=document.querySelector('.agent-stage-nav')?.getBoundingClientRect().top;agentFlowStage=b.dataset.agentFlowStage;render();if(top!==undefined){const nextTop=document.querySelector('.agent-stage-nav')?.getBoundingClientRect().top;if(nextTop!==undefined)window.scrollBy(0,nextTop-top);}});
document.addEventListener('click',async e=>{const b=e.target.closest('[data-agent-skill-copy]');if(!b)return;try{await staticWriteClipboard(agentSkillPrompt(b.dataset.agentSkillCopy));toast(t().copied);}catch{toast(t().copyError);}});
document.addEventListener('click',async e=>{const b=e.target.closest('button');if(b?.hasAttribute('data-agent-copy')){if(!agentConnectionName.trim()){toast(agentSetupCopy[lang].missing);document.querySelector('#agent-connection-name').focus();return;}try{await staticWriteClipboard(agentPrompt());toast(t().copied);}catch{toast(t().copyError);}}if(b?.dataset.agentShot){const a=[...agentSetupCopy[lang].actions,...agentSetupCopy[lang].codexActions].find(x=>x[2]+'|'+x[3]===b.dataset.agentShot);const img=agentShotDialog.querySelector('img'),stage=agentShotDialog.querySelector('.shot-stage');stage.querySelectorAll('.shot-ring').forEach(x=>x.remove());img.src='assets/'+(a[5]||'sps-connect')+'/'+a[2];img.alt=a[0];agentShotDialog.querySelector('strong').textContent=a[0]+' · '+a[3];await img.decode();for(const [i,rect] of (Array.isArray(a[4][0])?a[4]:[a[4]]).entries())appendShotRing(stage,rect,agentShotMarkerTarget(a,i));agentShotDialog.showModal();}if(b?.hasAttribute('data-agent-close')||e.target===agentShotDialog)agentShotDialog.close();});
render();
