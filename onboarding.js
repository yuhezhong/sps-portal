const onboardingLinks = {
 calendar: ['SPS Calendar', 'SPS Calendar', 'https://spa.nmg.com.hk/calendar'],
 meta: ['Meta Calendar', 'Meta Calendar', 'https://business.facebook.com/latest/content_calendar'],
 studio: ['開啟 SPS 工作台', 'Open SPS Dashboard', 'https://spa.nmg.com.hk/pipeline']
};
const onboardingItems = [
 {title:['認識 SPS 與核心概念','SPS foundations and key concepts'],text:['了解 Workspace、Page、Pillar 與發布目的地的關係。','Understand Workspaces, Pages, Pillars and publishing destinations.'],href:'#guides/basics',icon:'book-open'},
 {title:['了解三種發布途徑','Explore three publishing routes'],text:['比較 SPS 介面、Codex 及 ChatGPT 網頁版的操作方式。','Compare the SPS interface, Codex and ChatGPT on the web.'],href:'#guides/overview',icon:'git-branch'},
 {title:['SPS 介面導覽','SPS interface walkthrough'],text:['依序介紹工作台、Page／Pillar 設定、Studio 內容編輯器、排程日曆及 Agent 管理，熟悉各頁面的用途與操作入口。','Walk through the Dashboard, Page/Pillar settings, Studio editor, publishing calendar and Agent management to locate the main controls.'],href:onboardingLinks.studio[2],icon:'panels-top-left',links:[['工作台','Dashboard','https://spa.nmg.com.hk/pipeline'],['Page／Pillar 設定','Pages & Pillars','https://spa.nmg.com.hk/pages'],['Studio 操作步驟','Studio steps','#sop/ui'],['排程日曆','Calendar','https://spa.nmg.com.hk/calendar'],['Agent 管理','Agents','https://spa.nmg.com.hk/agents']],note:['從工作台開啟一筆內容，即可進入 Studio；示範素材、文案、Publishing 及 Activity 面板，再到 Calendar 查看排程。','Open an existing item from the Dashboard to enter Studio. Show its media, copy, Publishing and Activity panels, then inspect its schedule in Calendar.']},
 {title:['介面排程與草稿實作','Schedule content and send drafts in SPS'],text:['練習 Facebook 原生排程、Instagram Carousel 的 SPS 定時發送，以及將文章存為 WordPress 草稿。','Practise Facebook native scheduling, timed SPS dispatch for Instagram Carousels, and sending an article to WordPress as a draft.'],href:'#sop/ui/fbSingle/schedule',icon:'calendar-clock',links:[['Facebook 排程','Facebook scheduling','#sop/ui/fbSingle/schedule'],['Instagram Carousel 排程','Instagram Carousel scheduling','#sop/ui/igCarousel/schedule'],['WordPress 草稿','WordPress draft','#sop/ui/wpArticle/draft'],onboardingLinks.meta,onboardingLinks.calendar],note:['Facebook 原生排程到 Meta Calendar 核對，Instagram Carousel 到 SPS Calendar 核對。WordPress 請到原站確認文章仍為草稿。','Check Facebook native scheduling in Meta Calendar and Instagram Carousel scheduling in SPS Calendar. For WordPress, verify the article is still a draft on the original site.']},
 {title:['取消 Facebook 排程並核對同步狀態','Cancel a Facebook schedule and verify sync'],text:['在原貼文取消排程，再核對 Meta Calendar 與 SPS Calendar 的狀態。','Cancel the existing post schedule, then verify its state in Meta Calendar and SPS Calendar.'],href:'#sop/ui/fbSingle/cancel',icon:'calendar-x',links:[onboardingLinks.meta,onboardingLinks.calendar]},
 {title:['修改 Facebook 排程貼文內容','Edit a scheduled Facebook post'],text:['保留原排程識別，修改內容後核對平台版本與發布時間。','Keep the original schedule identity and verify the platform copy and publication time after editing.'],href:'#sop/ui/fbSingle/edit',icon:'file-pen-line',links:[onboardingLinks.meta,onboardingLinks.calendar]},
 {title:['設定並驗證 Codex 連接','Set up and verify the Codex connection'],text:['建立 SPS connection、設定 MCP，並確認可讀取正確的工作空間。','Create an SPS connection, configure MCP and verify the intended workspace.'],href:'#sop/agent/connection',icon:'plug'},
 {title:['使用 Codex 完成發布實作','Practise publishing with Codex'],text:['安裝發布技能，指定內容、目的地與交付方式，再核對發布或排程回執。','Install the publishing skill, confirm the content, destination and delivery mode, then verify the receipt.'],href:'#sop/agent/publish',icon:'bot'}
];
function onboardingLink(link) {
 const [zh,en,href] = link, external = href.startsWith('https://');
 return `<a href="${href}"${external?' target="_blank" rel="noopener noreferrer"':''}>${external?I('external-link'):''}${uiWord(zh,en)}</a>`;
}
function onboardingAgenda() {
 return `<section class="onboarding-agenda" aria-labelledby="onboarding-heading"><h2 id="onboarding-heading">Onboarding Session</h2><ol class="agenda-list">${onboardingItems.map((item,i)=>`<li><a class="agenda-main" href="${item.href}"${item.href.startsWith('https://')?' target="_blank" rel="noopener noreferrer"':''}><span class="agenda-number">${String(i+1).padStart(2,'0')}</span><div><h3>${item.title[lang==='zh'?0:1]}</h3><p>${item.text[lang==='zh'?0:1]}</p></div>${I(item.icon)}</a>${item.links?`<nav class="agenda-links" aria-label="${item.title[lang==='zh'?0:1]}">${item.links.map(onboardingLink).join('')}</nav>`:''}${item.note?`<p class="agenda-note">${esc(item.note[lang==='zh'?0:1])}</p>`:''}</li>`).join('')}</ol></section>`;
}
const portalBeforeAgenda = portal;
portal = function() {
 return portalBeforeAgenda().replace('<div class="portal-help">', onboardingSupport()+onboardingAgenda()+'<div class="portal-help">');
};

function facebookScheduleExercise(action) {
 const cancel=action==='cancel', title=onboardingItems.find(item=>item.href===`#sop/ui/fbSingle/${action}`).title[lang==='zh'?0:1];
 const steps=cancel?[
  ['定位原排程','Find the existing schedule','在 SPS 開啟同一筆 Facebook 貼文，核對專頁、排程時間、Schedule owner 及 Meta ID。','Open the same Facebook post in SPS and check its Page, time, Schedule owner and Meta ID.'],
  ['確認取消對象','Confirm the cancellation target','由有權限的同事在原貼文的排程管理中取消，核對確認畫面後再提交；不要刪除貼文來代替取消排程。','An authorised user cancels from the existing post schedule controls after checking the confirmation. Do not delete the post as a substitute.'],
  ['核對 Meta 狀態','Verify Meta state','如原排程由 Meta 持有，在 Meta Calendar 核對同一專頁及日期，確認已不再排程；SPS 定時發送則不應預先有 Meta 排程。','For a Meta-owned schedule, verify the same Page and date in Meta Calendar and confirm it is no longer scheduled. An SPS-owned dispatch has no pre-created Meta schedule.'],
  ['核對 SPS 日曆','Verify SPS Calendar','重新讀取原貼文及 SPS Calendar，確認取消結果，且沒有重複排程。狀態不一致時保留原 ID 並查證，不要重複提交。','Refresh the original post and SPS Calendar. Confirm cancellation without duplicate schedules. Reconcile discrepancies using the original ID instead of submitting again.']
 ]:[
  ['定位原排程版本','Identify the scheduled revision','在 SPS 開啟原 Facebook 排程貼文，記下目的地、Meta ID、發布時間及現有內容。','Open the existing Facebook schedule in SPS and note its destination, Meta ID, time and content.'],
  ['修改支援的內容欄位','Edit supported content fields','在原貼文的管理介面修改可編輯內容，保存並完成所需審批。若欄位被鎖定或沒有修改入口，先回報限制，不要另建貼文。','Edit permitted fields on the existing post, save and complete required approval. If locked or unavailable, report the limitation rather than create another post.'],
  ['核對平台內容','Verify the platform copy','在 Meta Calendar 開啟同一筆排程，確認修改已同步，專頁及發布時間未被意外改動；只改 SPS 草稿不代表 Meta 版本已更新。','Open the same schedule in Meta Calendar and verify the revised copy, Page and unchanged time. An SPS draft edit alone does not prove the Meta version changed.'],
  ['核對 SPS 日曆與回執','Verify SPS Calendar and receipt','重新讀取原貼文及 SPS Calendar，確認仍是原排程，並保留最新版本及平台回執。','Refresh the original post and SPS Calendar, confirm the same schedule, and retain the current revision and provider receipt.']
 ];
 return `<section class="schedule-exercise"><a class="text-button" href="#portal">${I('list-checks')}${uiWord('返回培訓議程','Back to the agenda')}</a><h2>${title}</h2><p class="knowledge-note">${uiWord('本節為操作練習與核對清單，不代表本次已執行取消或修改。請先確認環境及測試專頁；只有原生 Meta 排程會預先出現在 Meta Calendar。','This is a practice checklist, not evidence that cancellation or editing was performed. Confirm the environment and test Page first. Only Meta-native schedules appear in Meta Calendar in advance.')}</p><ol class="ui-steps">${steps.map(([zh,en,text,textEn],i)=>`<li><span class="ui-index">${i+1}</span><div><h4>${uiWord(zh,en)}</h4><p>${uiWord(text,textEn)}</p></div></li>`).join('')}</ol><nav class="agenda-links">${[onboardingLinks.studio,onboardingLinks.meta,onboardingLinks.calendar].map(onboardingLink).join('')}</nav></section>`;
}
const explorerBeforeAgenda = uiExplorer;
uiExplorer = function() {
 const [,surface,key,action] = location.hash.split('/');
 if(surface==='ui'&&key==='fbSingle'&&['cancel','edit'].includes(action))uiDeliveryMode='schedule';
 return explorerBeforeAgenda();
};
const hashBeforeAgenda = openHash;
openHash = function() {
 const [section,surface,key,mode] = location.hash.split('/');
 if(section==='#sop'&&surface==='ui'&&Object.hasOwn(uiCases,key)) {
  uiCase=key;uiPlatform=uiCases[key].platform;
  if(['publish','schedule','spsSchedule','draft'].includes(mode)) uiDeliveryMode=mode;
  hashBeforeAgenda();render();return;
 }
 hashBeforeAgenda();
};
openHash();
render();
