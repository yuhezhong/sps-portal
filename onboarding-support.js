const onboardingSupportStates = {
 yes:['支援','Supported'],
 no:['不支援','Not supported'],
 development:['開發中','In development'],
 'not-applicable':['不適用','Not applicable']
};

const onboardingDeliverySupport = [
 ['Facebook', [
  ['fbSingle','單圖貼文','Single photo','yes','yes','yes','no'],
  ['fbMulti','多圖貼文','Multiple photos','yes','no','yes','no'],
  ['fbVideo','一般影片','Video post','yes','yes','yes','no'],
  ['fbStatus','文字／背景貼文','Status Post','yes','yes','yes','no'],
  ['fbReel','Reel','Reel','yes','yes','yes','yes'],
  ['fbLink','Link Post','Link Post','yes','yes','yes','no']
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
  shared:['yes','SPS 介面用 Generate；Codex 用現有 Pillar 或技能；ChatGPT 透過 SPS 連接存草稿。','Use Generate in SPS, an existing Pillar or skill in Codex, or the SPS connection in ChatGPT.']
 },
 {
  label:['用 Word／PDF 做改寫素材','Rewrite from Word / PDF'],
  href:'#flow/composer/references',
  shared:[null,'Codex 可讀取本機文件，ChatGPT 可在對話附檔；在 SPS 介面請把原文貼到 Generate。','Codex can read local files and ChatGPT accepts file attachments. In SPS, paste the source text into Generate.']
 },
 {
  label:['改期、取消或修改已排程內容','Reschedule, cancel or edit scheduled content'],
  href:'#flow/publish/ui/igCarousel/schedule',
  cells:[['not-applicable'],['yes','到 Meta Business Suite 管理原排程。','Manage the original schedule in Meta Business Suite.'],['yes','到 SPS 打開原排程。','Open the original schedule in SPS.']]
 },
 {
  label:['取得 Facebook 貼文的 Meta ID','Find a Facebook post’s Meta ID'],
  href:'#flow/publish/ui/fbScheduleId/publish',
  cells:[['yes','發布成功後，在 Activity 查看發布回執。','After publishing succeeds, check the receipt in Activity.'],['yes','Meta 接收排程後，發布前即可取得。','Available before publication once Meta accepts the schedule.'],['yes','發送成功後查看發布回執；未發送前沒有編號。','Check the receipt after delivery succeeds. No ID before delivery.']]
 },
 {
  label:['修改或移除已發布的 Facebook／Instagram 貼文','Edit or remove a live Facebook / Instagram post'],
  href:'#flow/publish/ui/fbSingle/publish',
  shared:['no','請到 Meta Business Suite 或 Instagram App 處理。','Use Meta Business Suite or the Instagram app.']
 },
 {
  label:['Collaboration 合作邀請','Collaboration invitations'],
  href:'#flow/composer/collaborations',
  shared:['no']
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

function onboardingSupportCell([key,zh,en],span=1) {
 const copy=zh?uiWord(zh,en):'';
 return `<td${span>1?` colspan="${span}"`:''}>${key?onboardingSupportState(key):''}${key&&copy?`<p>${copy}</p>`:copy}</td>`;
}

function onboardingSupport() {
 const deliveryHeaders=[['平台與格式','Platform and format'],['立即發布','Publish now'],['交給 Meta 排程','Schedule in Meta'],['由 SPS 定時發送','Schedule through SPS'],['存到平台草稿','Save to platform drafts']];
 const publishingHeaders=[['要做的事','Task'],...onboardingPublishingSupport.map(({label,href})=>[...label,href])];
 const delivery=onboardingDeliverySupport.map(([platform,formats])=>`<tbody><tr class="support-platform"><th scope="rowgroup" colspan="${deliveryHeaders.length}"><span>${platform}</span></th></tr>${formats.map(([id,zh,en,...states])=>`<tr><th scope="row"><a href="#flow/publish/ui/${id}/publish">${uiWord(zh,en)}</a></th>${states.map(key=>`<td>${onboardingSupportState(key)}</td>`).join('')}</tr>`).join('')}</tbody>`).join('');
 const publishing=`<tbody>${onboardingMethods.map((label,index)=>`<tr><th scope="row">${uiWord(...label)}</th>${onboardingPublishingSupport.map(mode=>onboardingSupportCell(mode.cells[index])).join('')}</tr>`).join('')}</tbody>`;
 const tasks=`<tbody>${onboardingTaskSupport.map(item=>`<tr><th scope="row"><a href="${item.href}">${uiWord(...item.label)}</a></th>${item.shared?onboardingSupportCell(item.shared,publishingHeaders.length-1):item.cells.map(cell=>onboardingSupportCell(cell)).join('')}</tr>`).join('')}</tbody>`;
 return `<section class="onboarding-support" id="onboarding-support" aria-labelledby="onboarding-support-title">
  <div class="onboarding-support-heading"><h2 id="onboarding-support-title">${uiWord('SPS 功能一覽','SPS Feature Guide')}</h2><a href="#portal/agenda">Onboarding Session</a></div>
  <h3 id="onboarding-delivery-title">${uiWord('發布與排程（SPS 介面）','Publishing and scheduling in SPS')}</h3>
  ${onboardingSupportTable('onboarding-delivery-title',deliveryHeaders,delivery)}
  <p class="onboarding-support-note">${uiWord('平台草稿不等於 SPS 草稿。Meta 排程看 Meta Calendar；SPS 定時發送看 SPS Calendar。','Platform drafts are separate from SPS drafts. Check schedules in Meta Calendar or SPS Calendar, depending on who owns them.')}</p>
  <h3 id="onboarding-publishing-method-title">${uiWord('發布方式比較','Compare publishing methods')}</h3>
  ${onboardingSupportTable('onboarding-publishing-method-title',publishingHeaders,publishing+tasks)}
 </section>`;
}
