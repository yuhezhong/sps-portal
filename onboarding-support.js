const onboardingSupportStates = {
 yes:['支援','Supported'],
 conditional:['視目的地或權限','Depends on access'],
 no:['不支援','Not supported'],
 development:['開發中','In development'],
 maintenance:['維護中，暫不支援','Unavailable during maintenance'],
 caution:['暫不建議','Not recommended'],
 na:['不適用','Not applicable']
};

const onboardingDeliverySupport = [
 ['Facebook', [
  ['fbSingle','單圖貼文','Single photo','yes','yes','yes','development'],
  ['fbMulti','多圖貼文','Multiple photos','yes','development','yes','development'],
  ['fbVideo','一般影片','Video post','yes','conditional','yes','development'],
  ['fbStatus','文字／背景貼文','Status Post','yes','yes','yes','no'],
  ['fbReel','Reel','Reel','conditional','conditional','conditional','conditional'],
  ['fbLink','Link Post','Link Post','yes','conditional','yes','development']
 ]],
 ['Instagram', [
  ['igSingle','單圖貼文','Single image','yes','no','yes','no'],
  ['igCarousel','Carousel','Carousel','yes','no','yes','no'],
  ['igReel','Reel','Reel','yes','no','yes','no'],
  ['igStory','Story','Story','caution','no','yes','no']
 ]],
 ['WordPress', [
  ['wpArticle','文章','Article','conditional','na','conditional','conditional']
 ]]
];

const onboardingTaskSupport = [
 {
  label:['從文字起稿、改寫及存入 SPS 草稿','Write, revise and save an SPS draft'],
  href:'#flow/create/ui',
  cells:[['yes','在編輯器貼上原文，使用 Generate。','Paste the source text into Generate in Composer.'],['yes','可按現有 Pillar 或技能製作。','Use an existing Pillar or skill.'],['conditional','用已授權的 SPS 連接建立草稿。','Create the draft through an authorized SPS connection.']]
 },
 {
  label:['用 Word／PDF 做改寫素材','Rewrite from Word / PDF'],
  href:'#flow/composer/references',
  cells:[['no','不能直接上傳文件改寫；可複製原文到 Generate。','Direct upload for rewriting is unavailable. Paste the source text into Generate.'],['yes','從本機文件讀取文字，再存入 SPS。','Read the text from a local file, then save it to SPS.'],['conditional','在對話附上可讀文件，再存入 SPS。','Attach a readable file in chat, then save the draft to SPS.']]
 },
 {
  label:['發布或排程已完成的圖文、影片或文章','Publish or schedule finished content'],
  href:'#guides/skills',
  cells:[['conditional','按上表選格式和方式。','Use the format and mode in the table above.'],['conditional','Facebook 多圖可交給 Meta 排程，但專頁必須符合條件。Link Post 的技能路徑只支援立即發布。WordPress 優先用介面排程。','Meta scheduling for Facebook multi-photo posts requires an eligible Page. The Link Post skill route only publishes now. Use SPS Studio for WordPress scheduling.'],['conditional','格式、素材上傳、審批和發布權限都要看已連接的 Profile；用不到就回 SPS 開啟同一份草稿。','Format, upload, approval and delivery depend on the connected profile. If unavailable, continue with the same draft in SPS Studio.']]
 },
 {
  label:['改期、取消或修改已排程內容','Reschedule, cancel or edit scheduled content'],
  href:'#flow/publish/ui/igCarousel/schedule',
  cells:[['conditional','SPS 定時發送從原排程管理；已交給 Meta 的到 Meta Business Suite 處理。','Manage SPS schedules from the original entry. For Meta-owned schedules, use Meta Business Suite.'],['conditional','只用原排程提供的管理操作。','Use only management actions available for the original schedule.'],['conditional','有相應權限及管理功能才可操作；否則用原排程的 SPS 或 Meta 入口。','Requires the relevant access and management action. Otherwise use the original SPS or Meta entry.']]
 },
 {
  label:['取得 Facebook 排程的 Meta ID','Find a scheduled Facebook post’s Meta ID'],
  href:'#flow/publish/ui/fbScheduleId/publish',
  cells:[['conditional','交給 Meta 排程並獲接納後才會有貼文編號。','The post ID is available after Meta accepts the schedule.'],['conditional','可核對原排程回傳的編號。','Check the ID returned for the original schedule.'],['conditional','能否讀取原排程取決於所選 Profile。','Access to the original schedule depends on the selected profile.']]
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
 return `<span class="support-state support-state--${key}">${uiWord(...onboardingSupportStates[key])}</span>`;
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
  <div class="onboarding-support-heading"><h2 id="onboarding-support-title">${uiWord('培訓前先看：SPS 支援哪些操作？','Before onboarding: What does SPS support?')}</h2><a href="#portal/agenda">${uiWord('Onboarding Session','Onboarding Session')}</a></div>
  <p>${uiWord('實際可用的選項以所選專頁、發布帳戶和操作權限為準。合作邀請目前維護中，暫不支援。','Available options depend on the selected Page, destination and permissions. Collaboration invitations are currently unavailable during maintenance.')}</p>
  <h3 id="onboarding-delivery-title">${uiWord('發布及排程｜SPS 介面','Publishing and scheduling in SPS Studio')}</h3>
  ${onboardingSupportTable('onboarding-delivery-title',deliveryHeaders,delivery)}
  <p class="onboarding-support-note">${uiWord('「平台草稿」指 Meta 或 WordPress 的草稿，不是 SPS 內部草稿。交給 Meta 的排程可在 Meta Calendar 查到；由 SPS 定時發送的內容，請到 SPS Calendar 查看。','A platform draft lives in Meta or WordPress, not inside SPS. Check Meta-owned schedules in Meta Calendar and SPS-owned schedules in SPS Calendar.')}</p>
  <h3 id="onboarding-task-title">${uiWord('其他操作｜三種使用方式','Other tasks by route')}</h3>
  ${onboardingSupportTable('onboarding-task-title',taskHeaders,tasks)}
 </section>`;
}
