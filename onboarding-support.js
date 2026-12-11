const onboardingSupportStates = {
 yes:['支援','Supported'],
 no:['不支援','Not supported'],
 development:['開發中','In development'],
 'not-applicable':['不適用','Not applicable']
};

const onboardingDeliverySupport = [
 ['Facebook', [
  ['fbSingle','單圖貼文','Single photo','yes','yes','yes','development'],
  ['fbMulti','多圖貼文','Multiple photos','yes','no','yes','development'],
  ['fbVideo','一般影片','Video post','yes','yes','yes','development'],
  ['fbStatus','文字／背景貼文','Status Post','yes','yes','yes','no'],
  ['fbReel','Reel','Reel','yes','yes','yes','yes'],
  ['fbLink','Link Post','Link Post','yes','yes','yes','development']
 ]],
 ['Instagram', [
  ['igSingle','單圖貼文','Single image','yes','not-applicable','yes','not-applicable'],
  ['igCarousel','Carousel','Carousel','yes','not-applicable','yes','not-applicable'],
  ['igReel','Reel','Reel','yes','not-applicable','yes','not-applicable'],
  ['igStory','Story','Story','yes','not-applicable','yes','not-applicable']
 ]],
 ['WordPress', [
  ['wpArticle','文章','Article','yes','not-applicable','yes','yes']
 ]]
];

const onboardingPublishingSupport = [
 {
  label:['立即發布','Publish now'],
  href:'#flow/publish/ui/fbSingle/publish',
  cells:[['yes'],['yes'],['yes']]
 },
 {
  label:['交給 Meta 排程','Schedule in Meta'],
  href:'#flow/publish/ui/fbSingle/schedule',
  cells:[['yes','Facebook 格式見上表。','See Facebook formats above.'],['yes','Facebook 單圖及多圖。','Facebook single and multiple photos.'],['no','請用 SPS 介面。','Use the SPS interface instead.']]
 },
 {
  label:['由 SPS 定時發送','Schedule via SPS'],
  href:'#flow/publish/ui/fbSingle/spsSchedule',
  cells:[['yes','格式見上表。','See formats above.'],['yes','Facebook（不含 Link Post）、Instagram；WordPress 排程請用 SPS 介面。','Facebook (except Link Posts) and Instagram. Schedule WordPress in the SPS interface.'],['yes','例如 Facebook、Instagram。','For example, Facebook and Instagram.']]
 }
];

const onboardingMethods = [['SPS 介面','SPS interface'],['Codex','Codex'],['ChatGPT 網頁版','ChatGPT on the web']];

const onboardingTaskSupport = [
 {
  label:['從文字起稿、改寫及存入 SPS 草稿','Write, revise and save an SPS draft'],
  href:'#flow/create/ui',
  cells:[['yes','在編輯器用 Generate。','Use Generate in Composer.'],['yes','用現有 Pillar 或技能。','Use an existing Pillar or skill.'],['yes','透過 SPS 連接存草稿。','Save the draft through the SPS connection.']]
 },
 {
  label:['用 Word／PDF 做改寫素材','Rewrite from Word / PDF'],
  href:'#flow/composer/references',
  cells:[['no','可把原文貼到 Generate。','Paste the source text into Generate instead.'],['yes','從電腦讀取文件。','Read the file from your computer.'],['yes','在對話附上文件。','Attach the file in chat.']]
 },
 {
  label:['改期、取消或修改已排程內容','Reschedule, cancel or edit scheduled content'],
  href:'#flow/publish/ui/igCarousel/schedule',
  cells:[['yes','Meta 排程到 Meta Business Suite 處理。','Manage Meta schedules in Meta Business Suite.'],['yes','從原排程操作。','Use the original schedule.'],['yes','缺少管理選項時，回原排程的管理頁。','If controls are missing, open the original schedule.']]
 },
 {
  label:['取得 Facebook 排程的 Meta ID','Find a scheduled Facebook post’s Meta ID'],
  href:'#flow/publish/ui/fbScheduleId/publish',
  cells:Array.from({length:3},()=>['yes','須交由 Meta 排程（Schedule in Meta），才可在發布前取得編號。','Use Schedule in Meta to get the ID before publication.'])
 },
 {
  label:['修改或移除已發布的 Facebook／Instagram 貼文','Edit or remove a live Facebook / Instagram post'],
  href:'#flow/publish/ui/fbSingle/publish',
  cells:Array.from({length:3},()=>['no','請到 Meta Business Suite 或 Instagram App 處理。','Use Meta Business Suite or the Instagram app.'])
 },
 {
  label:['Collaboration 合作邀請','Collaboration invitations'],
  href:'#flow/composer/collaborations',
  cells:[['no'],['no'],['no']]
 }
];

function onboardingSupportState(key) {
 const label=uiWord(...onboardingSupportStates[key]);
 if(key==='not-applicable')return `<span class="support-state support-state--${key}">${label}</span>`;
 const symbol=key==='yes'?'✅':'❌';
 return `<span class="support-state support-state--${key}"><span aria-hidden="true">${symbol}</span> ${key==='yes'||key==='no'?`<span class="sr-only">${label}</span>`:label}</span>`;
}

function onboardingSupportTable(titleId,headers,body) {
 const columns=headers.map(([zh,en,href])=>`<th scope="col">${href?`<a href="${href}">${uiWord(zh,en)}</a>`:uiWord(zh,en)}</th>`).join('');
 return `<div class="onboarding-table-wrap" role="region" aria-labelledby="${titleId}" tabindex="0"><table class="knowledge-table onboarding-support-table" aria-labelledby="${titleId}"><thead><tr>${columns}</tr></thead>${body}</table></div>`;
}

function onboardingSupportCell([key,zh,en]) {
 return `<td>${onboardingSupportState(key)}${zh?`<p>${uiWord(zh,en)}</p>`:''}</td>`;
}

function onboardingSupport() {
 const deliveryHeaders=[['平台與格式','Platform and format'],['立即發布','Publish now'],['交給 Meta 排程','Schedule in Meta'],['由 SPS 定時發送','Schedule through SPS'],['存到平台草稿','Save to platform drafts']];
 const publishingHeaders=[['操作方式','Method'],...onboardingPublishingSupport.map(({label,href})=>[...label,href])];
 const taskHeaders=[['要做的事','Task'],...onboardingMethods];
 const delivery=onboardingDeliverySupport.map(([platform,formats])=>`<tbody><tr class="support-platform"><th scope="rowgroup" colspan="${deliveryHeaders.length}"><span>${platform}</span></th></tr>${formats.map(([id,zh,en,...states])=>`<tr><th scope="row"><a href="#flow/publish/ui/${id}/publish">${uiWord(zh,en)}</a></th>${states.map(key=>`<td>${onboardingSupportState(key)}</td>`).join('')}</tr>`).join('')}</tbody>`).join('');
 const publishing=`<tbody>${onboardingMethods.map((label,index)=>`<tr><th scope="row">${uiWord(...label)}</th>${onboardingPublishingSupport.map(mode=>onboardingSupportCell(mode.cells[index])).join('')}</tr>`).join('')}</tbody>`;
 const tasks=`<tbody>${onboardingTaskSupport.map(item=>`<tr><th scope="row"><a href="${item.href}">${uiWord(...item.label)}</a></th>${item.cells.map(onboardingSupportCell).join('')}</tr>`).join('')}</tbody>`;
 return `<section class="onboarding-support" id="onboarding-support" aria-labelledby="onboarding-support-title">
  <div class="onboarding-support-heading"><h2 id="onboarding-support-title">${uiWord('SPS 功能一覽','SPS Feature Guide')}</h2><a href="#portal/agenda">Onboarding Session</a></div>
  <h3 id="onboarding-delivery-title">${uiWord('發布與排程（SPS 介面）','Publishing and scheduling in SPS')}</h3>
  ${onboardingSupportTable('onboarding-delivery-title',deliveryHeaders,delivery)}
  <p class="onboarding-support-note">${uiWord('平台草稿不等於 SPS 草稿。Meta 排程看 Meta Calendar；SPS 定時發送看 SPS Calendar。','Platform drafts are separate from SPS drafts. Check schedules in Meta Calendar or SPS Calendar, depending on who owns them.')}</p>
  <h3 id="onboarding-publishing-method-title">${uiWord('發布方式比較','Compare publishing methods')}</h3>
  ${onboardingSupportTable('onboarding-publishing-method-title',publishingHeaders,publishing)}
  <h3 id="onboarding-task-title">${uiWord('其他操作','Other tasks')}</h3>
  ${onboardingSupportTable('onboarding-task-title',taskHeaders,tasks)}
 </section>`;
}
