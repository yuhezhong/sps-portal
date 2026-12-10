const onboardingSupportStates = {
 yes:['支援','Supported'],
 no:['不支援','Not supported'],
 development:['開發中','In development'],
 maintenance:['維護中，暫不支援','Unavailable during maintenance']
};

const onboardingDeliverySupport = [
 ['Facebook', [
  ['fbSingle','單圖貼文','Single photo','yes','yes','yes','development'],
  ['fbMulti','多圖貼文','Multiple photos','yes','development','yes','development'],
  ['fbVideo','一般影片','Video post','yes','yes','yes','development'],
  ['fbStatus','文字／背景貼文','Status Post','yes','yes','yes','no'],
  ['fbReel','Reel','Reel','yes','yes','yes','yes'],
  ['fbLink','Link Post','Link Post','yes','yes','yes','development']
 ]],
 ['Instagram', [
  ['igSingle','單圖貼文','Single image','yes','no','yes','no'],
  ['igCarousel','Carousel','Carousel','yes','no','yes','no'],
  ['igReel','Reel','Reel','yes','no','yes','no'],
  ['igStory','Story','Story','no','no','yes','no']
 ]],
 ['WordPress', [
  ['wpArticle','文章','Article','yes','no','yes','yes']
 ]]
];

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
  label:['發布或排程已完成的圖文、影片或文章','Publish or schedule finished content'],
  href:'#guides/skills',
  cells:[['yes','格式見上表。','See the formats above.'],['yes','Link Post 只能立即發布；WordPress 排程用 SPS 介面。','Link Posts can only publish immediately. Schedule WordPress in SPS.'],['yes','缺少發布選項時，回 SPS 開啟同一份草稿。','If an action is missing, open the same draft in SPS.']]
 },
 {
  label:['改期、取消或修改已排程內容','Reschedule, cancel or edit scheduled content'],
  href:'#flow/publish/ui/igCarousel/schedule',
  cells:[['yes','Meta 排程到 Meta Business Suite 處理。','Manage Meta schedules in Meta Business Suite.'],['yes','從原排程操作。','Use the original schedule.'],['yes','缺少管理選項時，回原排程的管理頁。','If controls are missing, open the original schedule.']]
 },
 {
  label:['取得 Facebook 排程的 Meta ID','Find a scheduled Facebook post’s Meta ID'],
  href:'#flow/publish/ui/fbScheduleId/publish',
  cells:[['yes','Meta 接納排程後才有編號。','An ID appears after Meta accepts the schedule.'],['yes'],['yes']]
 },
 {
  label:['修改或移除已發布的 Facebook／Instagram 貼文','Edit or remove a live Facebook / Instagram post'],
  href:'#flow/publish/ui/fbSingle/publish',
  cells:[['no','Facebook、Instagram 貼文到原平台處理；改 SPS 草稿不會改到已發布版本。','Manage Facebook or Instagram posts on the original platform. Editing the SPS draft does not update the live post.'],['no','Facebook、Instagram 到原平台處理。','Use Facebook or Instagram directly.'],['no','Facebook、Instagram 到原平台處理。','Use Facebook or Instagram directly.']]
 },
 {
  label:['Collaboration 合作邀請','Collaboration invitations'],
  href:'#flow/composer/collaborations',
  cells:Array(3).fill(['maintenance'])
 }
];

function onboardingSupportState(key) {
 const label=uiWord(...onboardingSupportStates[key]),symbol=key==='yes'?'✅':'❌';
 return `<span class="support-state support-state--${key}"><span aria-hidden="true">${symbol}</span> ${key==='yes'||key==='no'?`<span class="sr-only">${label}</span>`:label}</span>`;
}

function onboardingSupportTable(titleId,headers,body) {
 return `<div class="onboarding-table-wrap" role="region" aria-labelledby="${titleId}" tabindex="0"><table class="knowledge-table onboarding-support-table" aria-labelledby="${titleId}"><thead><tr>${headers.map(label=>`<th scope="col">${uiWord(...label)}</th>`).join('')}</tr></thead>${body}</table></div>`;
}

function onboardingSupport() {
 const deliveryHeaders=[['平台與格式','Platform and format'],['立即發布','Publish now'],['交給 Meta 排程','Schedule in Meta'],['由 SPS 定時發送','Schedule through SPS'],['存到平台草稿','Save to platform drafts']];
 const taskHeaders=[['要做的事','Task'],['SPS 介面','SPS interface'],['Codex','Codex'],['ChatGPT 網頁版','ChatGPT on the web']];
 const delivery=onboardingDeliverySupport.map(([platform,formats])=>`<tbody><tr class="support-platform"><th scope="rowgroup" colspan="${deliveryHeaders.length}"><span>${platform}</span></th></tr>${formats.map(([id,zh,en,...states])=>`<tr><th scope="row"><a href="#flow/publish/ui/${id}/publish">${uiWord(zh,en)}</a></th>${states.map(key=>`<td>${onboardingSupportState(key)}</td>`).join('')}</tr>`).join('')}</tbody>`).join('');
 const tasks=`<tbody>${onboardingTaskSupport.map(item=>`<tr><th scope="row"><a href="${item.href}">${uiWord(...item.label)}</a></th>${item.cells.map(([key,zh,en])=>`<td>${onboardingSupportState(key)}${zh?`<p>${uiWord(zh,en)}</p>`:''}</td>`).join('')}</tr>`).join('')}</tbody>`;
 return `<section class="onboarding-support" id="onboarding-support" aria-labelledby="onboarding-support-title">
  <div class="onboarding-support-heading"><h2 id="onboarding-support-title">${uiWord('SPS 功能一覽','SPS Feature Guide')}</h2><a href="#portal/agenda">Onboarding Session</a></div>
  <h3 id="onboarding-delivery-title">${uiWord('發布與排程（SPS 介面）','Publishing and scheduling in SPS')}</h3>
  ${onboardingSupportTable('onboarding-delivery-title',deliveryHeaders,delivery)}
  <p class="onboarding-support-note">${uiWord('平台草稿不等於 SPS 草稿。Meta 排程看 Meta Calendar；SPS 定時發送看 SPS Calendar。','Platform drafts are separate from SPS drafts. Check schedules in Meta Calendar or SPS Calendar, depending on who owns them.')}</p>
  <h3 id="onboarding-task-title">${uiWord('其他操作','Other tasks')}</h3>
  ${onboardingSupportTable('onboarding-task-title',taskHeaders,tasks)}
 </section>`;
}
