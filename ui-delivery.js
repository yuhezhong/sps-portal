uiCases.fbMulti.steps.find(step=>step.button==='Add item / Move up').button='Move up';
uiCases.fbMulti.steps.find(step=>step.button==='Open Facebook / Next photo').button='Next photo';
uiCases.igCarousel.steps.find(step=>step.button==='Format / Caption').button='Format';
Object.assign(uiCases.igCarousel.steps.find(step=>step.button==='Review / Send Instagram Carousel for review'),{zh:'Publishing → Send Instagram Carousel for review。',en:'Open Publishing → Send Instagram Carousel for review.',image:'141-carousel-submit-review.jpg',button:'Publishing / Send Instagram Carousel for review'});
const reelPreparation=[
 ...uiCommon.slice(0,2),
 uiStep('Format 選 Facebook Reel，再按 Continue。','Choose Facebook Reel for Format, then Continue.','105-facebook-reel-new-format.jpg','Facebook Reel / Continue'),
 uiStep('填 Caption，按 Save draft。這一步只保存 SPS 草稿，還未發布。','Enter the Caption and Save draft. This saves an SPS draft; nothing has been published.','120-facebook-reel-create-save.jpg','Caption / Save draft'),
 uiStep('按 Open Facebook Reel，繼續到 Studio 加影片。','Choose Open Facebook Reel to add the video in Studio.','121-facebook-reel-open.jpg','Open Facebook Reel'),
 uiStep('Media → Upload MP4，選擇直式影片，等上傳完成。','Open Media → Upload MP4, choose the vertical video and wait for upload to finish.','84-facebook-reel-upload.jpg','Media / Upload MP4'),
 uiStep('填好 Caption，按 Save draft 保存影片及文案。','Complete the Caption and Save draft to retain the video and copy.','85-facebook-reel-save.jpg','Caption / Save draft'),
 uiStep('Review → Submit for review。','Choose Review → Submit for review.','86-facebook-reel-review.jpg','Review / Submit for review'),
 uiStep('核對影片使用權，再由有審批權限的同事按 Approve in SPS。','Check usage rights, then have an authorised reviewer click Approve in SPS.','87-facebook-reel-approve.jpg','I confirm that this video is cleared for use. / Approve in SPS')
];
uiCases.fbReel.steps=[...reelPreparation,
 uiStep('Review 按 Publish now。不要誤選 Send to Meta as draft 或 Schedule in Meta。','In Review, choose Publish now, not Send to Meta as draft or Schedule in Meta.','90-facebook-reel-delivery-options.jpg','Publish now'),
 uiStep('核對專頁、版本和文案，再按 Confirm publication。','Check the Page, revision and caption, then Confirm publication.','91-facebook-reel-confirm-publish.jpg','Confirm publication'),
 uiStep('如顯示 Meta delivery needs checking，按 Check Meta delivery 查證同一支影片，不要重發。','If Meta delivery needs checking appears, use Check Meta delivery for the same video. Do not publish again.','92-facebook-reel-check-delivery.jpg','Check Meta delivery'),
 uiStep('確認 Published Facebook Reel、Video ID 及 View native Facebook Reel 連結。','Verify Published Facebook Reel, the Video ID and View native Facebook Reel link.','93-facebook-reel-published.jpg','Published Facebook Reel / View native Facebook Reel')
];
uiCases.fbReel.result=['已實測發布至 Brand SPA','Published to Brand SPA'];

uiCases.fbLink={
 platform:'facebook',name:['Link Post','Link Post'],format:'Facebook Link Post',
 result:['Link Post 有獨立的網址、連結卡及發布流程。','Link Post has its own website URL, link card and publishing workflow.'],
 steps:[...uiCommon.slice(0,2),
  uiStep('Format 選 Facebook Link Post，再按 Continue。不要選單圖或多圖的 Facebook 格式。','Choose Facebook Link Post for Format, then Continue. Do not use the Facebook photo format.','142-link-post-format.jpg','Format / Continue'),
  uiStep('填 Caption 及 Website URL。Website URL 是讀者點擊連結卡後開啟的網址；不是只把網址貼在 Caption。Title 可作內部識別。','Enter Caption and Website URL. Website URL is the destination opened from the link card, not just a URL pasted into the Caption. Title is an optional internal label.','143-link-post-draft.jpg','Caption / Website URL'),
  uiStep('核對 Provisional link card 的網域和網址，再按 Save draft。連結卡的最終標題、圖片及描述由 Facebook 決定；不需要走圖片上傳流程。','Check the domain and URL in the Provisional link card, then Save draft. Facebook controls the final title, image and description; this is not a photo-upload workflow.','143-link-post-draft.jpg','Provisional link card / Save draft'),
  uiStep('開啟已保存的 Facebook Link Post，在 Publishing 完成送審及批准，確認顯示 Approved。截圖為已批准版本；修改文案或網址後要重新核對及審批。','Open the saved Facebook Link Post and complete submission and approval in Publishing. Verify Approved. The screenshot shows an approved revision; recheck and obtain fresh approval after changing the caption or URL.','144-link-post-publishing.jpg','Publishing / Approved'),
  uiStep('Publishing 的 Facebook Page 選要發布的專頁，再核對 Caption 和 Website URL。確認要立即公開後才按 Publish now，並完成畫面要求的確認。','Select the intended Facebook Page in Publishing and recheck the Caption and Website URL. Only choose Publish now when immediate public delivery is intended, and complete any confirmation shown.','144-link-post-publishing.jpg','Facebook Page / Publish now'),
  uiStep('Activity 核對 Facebook delivery · published、Website card verified、Facebook Page post ID 及 View on Facebook。Queued 或 Post History 的 Draft 標籤不能單獨判斷發布結果；按平台回執核對，不要重發。','In Activity, verify Facebook delivery · published, Website card verified, the Facebook Page post ID and View on Facebook. Queued or a Draft label in Post History is not sufficient evidence; follow the provider receipt and do not resend.','145-link-post-receipt.jpg','Activity / Website card verified / Facebook Page post ID / View on Facebook')
 ]
};

uiCases.fbScheduleId={
 platform:'facebook',name:['取得排程 Meta ID','Get scheduled Meta ID'],lookup:true,
 steps:[
  uiStep('在 Dashboard 選 Published / Scheduled，用標題搜尋並開啟原有排程貼文。先核對 Workspace、Page 及內容；不要按 New content 建立另一篇。','In Dashboard, choose Published / Scheduled, search by title and open the original scheduled post. Check the Workspace, Page and content. Do not create another post.','00-dashboard.jpg','Published / Scheduled / Search dashboard'),
  uiStep('在 Studio 選 Facebook 輸出，再開啟 Activity。不要複製瀏覽器網址中的 SPS Post ID，它不是 Meta 貼文編號。','Select the Facebook output in Studio and open Activity. The SPS Post ID in the browser URL is not the Meta post ID.','94-facebook-native-schedule-receipt.jpg','Facebook / Activity'),
  uiStep('在 META SCHEDULE HANDOFF 核對 Scheduled in Meta、Schedule owner: Meta、Facebook 專頁及發布時間，再查看 Meta ID。只有 SPS 顯示 Scheduled，不能證明已取得 Meta ID。','In META SCHEDULE HANDOFF, check Scheduled in Meta, Schedule owner: Meta, the Facebook Page and publication time, then locate Meta ID. An SPS Scheduled status alone does not establish a Meta ID.','94-facebook-native-schedule-receipt.jpg','Schedule owner / Meta ID'),
  uiStep('需要更新平台狀態時，按 Refresh from Meta 查證同一筆排程。若仍顯示 needs verification、查不到原物件或沒有 ID，保留原內容連結並交給 NML 查證；不要為了取得編號而重排或重發。','Use Refresh from Meta to reconcile the same schedule when its provider state needs checking. If verification remains unresolved, the original item cannot be found or no ID is returned, retain the SPS link and ask NML to investigate. Do not reschedule or resend just to obtain an ID.','94-facebook-native-schedule-receipt.jpg','Refresh from Meta'),
  uiStep('在 Facebook Page post ID 區塊按 Copy ID，複製完整編號。若格式為「專頁編號_貼文編號」，保留整段，不要只取專頁編號。交給同事時，同時附上專頁名稱及排程時間。','Under Facebook Page post ID, click Copy ID and keep the complete value. If it is formatted as PageID_PostID, keep both parts rather than just the Page ID. Include the Page name and scheduled time when sharing it.','94-facebook-native-schedule-receipt.jpg','Facebook Page post ID / Copy ID'),
  uiStep('如顯示 SCHEDULED BY SPS 及 META ID UNAVAILABLE，代表內容仍由 SPS 等待到時發送，現在沒有可複製的 Meta 貼文 ID。待實際送到 Meta 並取得回執後，再回到同一筆內容查詢。不要用 SPS job ID 或 Post ID 代替。','If SCHEDULED BY SPS and META ID UNAVAILABLE appear, SPS is holding the content until dispatch and there is no Meta post ID to copy yet. Return to the same item after delivery to Meta produces a receipt. Do not substitute an SPS job ID or Post ID.','118-facebook-sps-scheduled.jpg','SCHEDULED BY SPS / META ID UNAVAILABLE'),
  uiStep('如查詢的是獨立 Facebook Reel，請在其 Publishing／Review 面板查看 Scheduled in Meta 下的 Video ID。照畫面欄位名稱回報為 Video ID，不要當成一般貼文的 Facebook Page post ID。','For a standalone Facebook Reel, inspect Video ID below Scheduled in Meta in its Publishing / Review panel. Report it as a Video ID, not as a regular Facebook Page post ID.','102-facebook-reel-scheduled.jpg','Scheduled in Meta / Video ID')
 ]
};

const wpPreparation=uiCases.wpArticle.steps.slice(0,9);
const deliveryModes={
 publish:['立即發布','Publish now'],
 schedule:['排程','Schedule'],
 spsSchedule:['SPS 定時發送','Send later via SPS'],
 draft:['在平台建立草稿','Create a draft on the platform']
};
let uiDeliveryMode='publish';
const deliveryRoutes={
 fbLink:{
  publish:{state:'available',testedAt:'23 Nov 2026',post:'ac46913983ac2ee430245930?output=facebook_link',steps:uiCases.fbLink.steps},
  schedule:{state:'development',testedAt:'23 Nov 2026',
   result:['開發中：Facebook Link Post 排程。','In development: Facebook Link Post scheduling.'],
   note:['目前 Link Post 介面不提供排程，亦不會自動改用 SPS 定時發送。需要排程時先保留 SPS 草稿，不要改按 Publish now。','The Link Post UI does not currently offer scheduling or automatic timed SPS dispatch. Keep an SPS draft when scheduling is required; do not select Publish now instead.'],
   steps:[...uiCases.fbLink.steps.slice(0,5),uiStep('Publishing 顯示 Meta drafts and scheduling are unavailable for link posts.。此流程到保存 SPS 草稿為止，待排程功能開放。','Publishing shows Meta drafts and scheduling are unavailable for link posts. Stop at the saved SPS draft until scheduling is available.','144-link-post-publishing.jpg','Meta drafts and scheduling are unavailable for link posts.') ]},
  draft:{state:'development',testedAt:'23 Nov 2026',
   result:['開發中：Facebook Link Post 存到 Meta 草稿。','In development: saving a Facebook Link Post as a Meta draft.'],
   note:['Save draft 只保存在 SPS，不會建立 Meta 草稿；不要用立即發布代替。','Save draft stores content only in SPS, not in Meta Drafts. Do not replace draft delivery with immediate publication.'],
   steps:[...uiCases.fbLink.steps.slice(0,5),uiStep('Publishing 尚未提供 Link Post 的 Meta 草稿交付；保留 SPS 草稿，不要按 Publish now。','Publishing does not offer Meta draft delivery for Link Post. Retain the SPS draft and do not click Publish now.','144-link-post-publishing.jpg','Meta drafts and scheduling are unavailable for link posts.') ]}
 },
 fbSingle:{schedule:{
  state:'verified',post:'6afe6359a23c10057d0136ff',
  result:['已讀回 Meta 原生排程及 Meta ID；不是 SPS 定時發送。','Meta-native schedule and Meta ID read back; this is not timed SPS dispatch.'],
  note:['此例為單圖。多圖及 Reel 需各自核對，不能沿用單圖的測試結論。','This receipt is for one photo. Multi-photo and Reel require their own verification.'],
  steps:[...uiCases.fbSingle.steps.slice(0,9),
   uiStep('在 Activity 核對 Scheduled in Meta、Schedule owner: Meta、專頁、發布時間及 Meta ID。只有 SPS Scheduled 並不足夠。','In Activity, verify Scheduled in Meta, Schedule owner: Meta, Page, publication time and Meta ID. SPS Scheduled alone is insufficient.','94-facebook-native-schedule-receipt.jpg','META SCHEDULE HANDOFF / Refresh from Meta')]
 }},
 fbMulti:{schedule:{state:'pending',result:['多圖發布已通過；多圖排程仍待獨立驗證。','Multi-photo publication passed; its scheduling still needs a separate test.'],note:['不要將單圖的 Meta 排程回執當成多圖驗證結果。','A single-photo Meta schedule does not verify a multi-photo schedule.'],steps:uiCases.fbMulti.steps.slice(0,10)}},
 fbReel:{schedule:{
  state:'verified',post:'e187a92502938d4964d6831c?output=facebook_reel',
  result:['已實測 Meta 原生排程至 Brand SPA','Meta-native scheduling to Brand SPA verified'],
  note:['這是 Meta 持有的排程；未到發布時間，不代表已有公開 Reel。','Meta owns this schedule. A confirmed schedule is not an already public Reel.'],
  steps:[...reelPreparation,
   uiStep('Review 按 Schedule in Meta。','In Review, choose Schedule in Meta.','90-facebook-reel-delivery-options.jpg','Schedule in Meta'),
   uiStep('填 Publication time (local time)，核對本地時區、專頁及文案，再按 Confirm schedule。','Enter Publication time (local time). Check the local timezone, Page and caption, then Confirm schedule.','100-facebook-reel-meta-schedule.jpg','Publication time (local time) / Confirm schedule'),
   uiStep('如顯示 needs checking，按 Check Meta delivery 查證，不要再建立排程。','If needs checking appears, use Check Meta delivery. Do not create another schedule.','92-facebook-reel-check-delivery.jpg','Check Meta delivery'),
   uiStep('確認 Scheduled in Meta、Video ID、時間及 Owner: Meta。發布後再用 Check publication status 核對。','Verify Scheduled in Meta, Video ID, time and Owner: Meta. After the due time, use Check publication status.','102-facebook-reel-scheduled.jpg','Scheduled in Meta / Check publication status')]
 },draft:{
  state:'verified',testedAt:'23 Nov 2026',post:'47f98fb92baa4355f62149d1?output=facebook_reel',
  result:['已實測存到 Meta 草稿，並在 Meta Business Suite 草稿清單找到。','Saved to Meta and independently found in Meta Business Suite Drafts.'],
  note:['尚未公開。此例 Video ID：1359696042816482；不是只保存在 SPS。','Unpublished. Test Video ID: 1359696042816482. This is not just an SPS draft.'],
  steps:[uiStep('在 Facebook Reel 的 Media 上傳原 MP4，按 Save draft。','Upload the original MP4 in Facebook Reel Media, then Save draft.'),uiStep('Publishing → Submit for review；核對影片使用權，再由有權限的同事按 Approve in SPS。','Open Publishing → Submit for review. Check video rights, then an authorised reviewer chooses Approve in SPS.'),uiStep('Publishing 選 Send to Meta as draft，核對專頁及版本，再按 Confirm draft。不要按 Publish now。','Choose Send to Meta as draft in Publishing. Verify the Page and revision, then Confirm draft. Do not select Publish now.'),uiStep('如顯示 Check Meta delivery，查證同一支影片。確認 Saved as an unpublished draft in Meta 及 Video ID。','If Check Meta delivery appears, reconcile the same video. Verify Saved as an unpublished draft in Meta and the Video ID.'),uiStep('在 Meta Business Suite → 內容 → 草稿，核對專頁、標題及影片；草稿尚未公開。','In Meta Business Suite → Content → Drafts, match the Page, title and video. The draft remains unpublished.')]
 }},
 wpArticle:{
  publish:{state:'verified',post:'257874a6a96f1fdaa471dc51?output=wordpress_article',
   result:['已實測公開發布至 Lazy WordPress 測試站','Public publication to the Lazy WordPress test site verified'],
   steps:[...wpPreparation,
    uiStep('Publish settings 核對 WordPress site、Category IDs 及 Featured image；Publish status 選 Publish。無封面的文章，只在允許時選 None。','In Publish settings, verify WordPress site, Category IDs and Featured image. Set Publish status to Publish. Use None only when a hero-free article is allowed.','96-wordpress-public-settings.jpg','Publish status / Featured image'),
    uiStep('送審後再核對 Publish settings；設定可能重設。按 Approve exact Article delivery，批准這次內容及交付方式。','After submission, recheck Publish settings because choices may reset. Use Approve exact Article delivery to bind this content and delivery mode.','97-wordpress-exact-public-approval.jpg','Approve exact Article delivery'),
    uiStep('按 Publish WordPress Article。批准本身不會發布，這一步才建立交付工作。','Click Publish WordPress Article. Approval alone does not publish; this action creates delivery work.','98-wordpress-publish-ready.jpg','Publish WordPress Article'),
    uiStep('Activity 等待 published，再開啟 Open WordPress link。Queued 只是排隊，不要重按發布。','In Activity, wait for published, then Open WordPress link. Queued means waiting; do not publish again.','103-wordpress-published-receipt.jpg','published / Open WordPress link'),
    uiStep('在 WordPress 核對 Status: Published、Visibility: Public 及文章 ID。','In WordPress, confirm Status: Published, Visibility: Public and the article ID.','104-wordpress-provider-published.jpg','Status: Published')]
  },
  draft:{state:'verified',result:uiCases.wpArticle.result,post:uiCases.wpArticle.post,steps:uiCases.wpArticle.steps}
 }
};
for(const key of ['igSingle','igCarousel','igReel','igStory'])deliveryRoutes[key]={};

const singlePromptIssue=uiCases.igSingle.steps.find(step=>step.image==='18-instagram-image-prompt-required.jpg');
singlePromptIssue.zh='系統問題，修復中：已上傳現成圖片，Review 仍可能要求 Add an image prompt。這不是正常發布要求。遇到時才按 Open Image tab 使用下列臨時處理方式。';
singlePromptIssue.en='System issue — fix in progress: Review may still require Add an image prompt after a finished image is uploaded. This is not a normal publishing requirement. Only if blocked, open the Image tab for the temporary workaround below.';
const singlePromptWorkaround=uiCases.igSingle.steps.find(step=>step.image==='19-instagram-image-prompt.jpg');
singlePromptWorkaround.zh='臨時處理：填寫簡短圖片說明，按 Save draft，再返回 Review。不要按 Generate；核對原圖未被替換，再完成審批。';
singlePromptWorkaround.en='Temporary workaround: enter a short image description, Save draft and return to Review. Do not Generate. Confirm the original image has not changed before approval.';

function photoScheduleSteps(key){return [
 ...uiCases[key].steps.slice(0,key==='fbSingle'?9:10),
 uiStep('核對 Destinations，只選要發布的專頁，勾選確認，再按 Schedule。','Check Destinations, select only the intended Page, tick the confirmation and choose Schedule.','114-facebook-schedule-destination.jpg','Destinations / Schedule'),
 uiStep('Schedule owner 選 Schedule in Meta，填香港時間並核對 Facebook Page，再按 Schedule in Meta。','Set Schedule owner to Schedule in Meta. Enter Hong Kong time, verify the Facebook Page, then click Schedule in Meta.','115-facebook-meta-schedule-form.jpg','Schedule owner / Date and time / Schedule in Meta')
];}
deliveryRoutes.fbSingle.schedule.steps=[...photoScheduleSteps('fbSingle'),...deliveryRoutes.fbSingle.schedule.steps.slice(-1)];
deliveryRoutes.fbMulti.schedule={
 state:'development',post:'27e34eac31156d4b315336e3?output=facebook',
 result:['開發中：Facebook 多圖 Meta 原生排程。','In development: Facebook multi-photo Meta-native scheduling.'],
 note:['此功能尚未開放。多圖可另選 SPS 定時發送，到時間才交給 Meta；不會自動切換模式。','This feature is not available yet. Multi-photo timed SPS dispatch is a separate option that hands the content to Meta when due; there is no automatic fallback.'],
 steps:[...photoScheduleSteps('fbMulti'),uiStep('本次回覆 Meta scheduling supports exactly one approved photo.，沒有建立 Meta 排程。不要反覆提交。','This test returned Meta scheduling supports exactly one approved photo. No Meta schedule was created. Do not keep resubmitting.','116-facebook-multi-meta-blocked.jpg','Meta scheduling supports exactly one approved photo.')]
};
deliveryRoutes.fbMulti.spsSchedule={
 state:'verified',post:'27e34eac31156d4b315336e3?output=facebook&placement=facebook&rail=history',
 result:['已實測建立多圖的 SPS 定時發送；沒有預先建立 Meta 帖子。','Timed SPS dispatch verified for two photos; no Meta post has been created in advance.'],
 note:['只有確定要用 SPS 到時間發送，才選這個模式。需要 Meta 原生排程時，不要以此代替。','Choose this only when timed SPS dispatch is intended. It is not a substitute for a requested Meta-native schedule.'],
 steps:[...photoScheduleSteps('fbMulti').slice(0,-1),
 uiStep('Schedule owner 明確選 Send later via SPS，核對時間及專頁，再按 Send later via SPS。','Explicitly choose Send later via SPS for Schedule owner. Check the time and Page, then click Send later via SPS.','117-facebook-sps-schedule-form.jpg','Schedule owner / Send later via SPS'),
 uiStep('Activity 核對 SCHEDULED BY SPS、目的地及時間。未到時間時沒有 Meta ID 屬於此模式的預期狀態，不代表已交付 Meta。','In Activity, verify SCHEDULED BY SPS, destination and time. No Meta ID before the due time is expected for this mode; it does not mean Meta has received the post.','118-facebook-sps-scheduled.jpg','SCHEDULED BY SPS / Cancel schedule')]
};
deliveryRoutes.igReel.schedule={
 state:'verified',testedAt:'23 Nov 2026',post:'e187a92502938d4964d6831c?output=instagram_reel',
 result:['UI 排程及到期發布已通過：13:12 排程，13:14:09 取得 Reel 發布回執。','UI scheduling and due-time publication passed: scheduled for 13:12, Reel receipt at 13:14:09 HKT.'],
 note:['由 SPS 定時發送。保存後核對日期、時間及目的地；到期後再核對發布結果。','Timed SPS dispatch. Check the saved date, time and destination, then verify publication after the due time.'],
 steps:[...uiCases.igReel.steps.slice(0,-2),
 uiStep('在 Publishing 核對已保存、已批准及 Instagram destination，再按 Schedule。不要誤按 Publish now。','In Publishing, verify saved/approved content and the Instagram destination, then Schedule. Do not click Publish now.','135-reel-schedule-menu.jpg','Publishing / Schedule'),
 uiStep('填 Start publishing at · Asia/Hong_Kong，核對日期、時間和版本，再按 Schedule publishing。','Enter Start publishing at · Asia/Hong_Kong. Check the date, time and revision, then Schedule publishing.','136-reel-schedule-dialog.jpg','Start publishing at / Schedule publishing'),
 uiStep('Activity → Publication activity 核對原排程的 SPS start 及時區；未到期應為 scheduled，重載後確認仍存在。','In Activity > Publication activity, check SPS start and the timezone for the original schedule. Before the due time, verify scheduled and reload to confirm it remains.','137-reel-schedule-receipt.jpg','Activity / SPS start'),
 uiStep('到期後查同一 job，待 published、1/1 confirmed 及 Reel 連結才確認發布。不要重送。','After the due time, follow the same job to published, 1/1 confirmed and its Reel link. Do not enqueue again.','137-reel-schedule-receipt.jpg','published / 1/1 confirmed / View confirmed publication')]
};
deliveryRoutes.igCarousel.schedule={
 state:'verified',post:'e187a92502938d4964d6831c?output=instagram_carousel&placement=instagram_carousel&rail=history',
 result:['已實測建立兩圖 Carousel 的 SPS 定時發送','Two-image Carousel timed SPS dispatch verified'],
 note:['排程由 SPS 持有，到時間才發送。排程建立成功不等於 Instagram 已公開發布，出街後仍要核對媒體回執。','SPS owns this schedule and sends at the due time. Schedule acceptance is not Instagram publication; verify the media receipt after delivery.'],
 steps:[...uiCases.igCarousel.steps.slice(0,-2),
 uiStep('Review 按 Schedule。','In Review, choose Schedule.','111-instagram-carousel-schedule-ready.jpg','Schedule'),
 uiStep('填 Date and time · Asia/Hong_Kong，再按 Schedule Instagram Carousel。','Enter Date and time · Asia/Hong_Kong, then Schedule Instagram Carousel.','112-instagram-carousel-schedule-form.jpg','Date and time / Schedule Instagram Carousel'),
 uiStep('Activity 核對 Scheduled、SCHEDULED BY SPS、目的地及時間。之後可在這裡修改時間或按 Cancel schedule。','In Activity, verify Scheduled, SCHEDULED BY SPS, destination and time. This view also provides rescheduling and Cancel schedule.','113-instagram-carousel-scheduled.jpg','SCHEDULED BY SPS / Cancel schedule')]
};
deliveryRoutes.igSingle.schedule={
 state:'verified',post:'257874a6a96f1fdaa471dc51?output=instagram&placement=instagram&rail=history',
 result:['已實測建立單圖的 SPS 定時發送，重載後仍保留。','Single-image timed SPS dispatch verified and retained after reload.'],
 note:['由 SPS 到指定時間才發送，不會預先出現在 Meta 排程清單。排程成功不等於已發布；到時仍要核對平台回執。','SPS sends at the due time; the post is not pre-created in Meta Scheduled. Schedule acceptance is not publication. Check the provider receipt after delivery.'],
 steps:[...uiCases.igSingle.steps.slice(0,-2),
 uiStep('在 Review 確認 Approved，再按 Schedule。','In Review, confirm Approved, then choose Schedule.','122-instagram-single-schedule-ready.jpg','Schedule'),
 uiStep('填 Date and time · Asia/Hong_Kong，核對日期及時間，再按 Schedule Instagram。','Enter Date and time · Asia/Hong_Kong. Check the date and time, then click Schedule Instagram.','123-instagram-single-schedule-form.jpg','Date and time / Schedule Instagram'),
 uiStep('Activity 核對 Scheduled by SPS、目的地及時間；重載後再確認排程仍在。','In Activity, verify Scheduled by SPS, destination and time. Reload and confirm that the schedule remains.','124-instagram-single-scheduled.jpg','SCHEDULED BY SPS / Reschedule'),
 uiStep('需要改時間時填 Reschedule 並按 Save schedule；取消則按 Cancel schedule。先核對原排程，不要另建一篇。','To change the time, edit Reschedule and click Save schedule; use Cancel schedule to cancel. Check the original schedule instead of creating another post.','124-instagram-single-scheduled.jpg','Save schedule / Cancel schedule')]
};
deliveryRoutes.igStory.schedule={
 state:'verified',testedAt:'23 Nov 2026',post:'e187a92502938d4964d6831c?output=instagram_story',
 result:['UI 排程及到期發布已通過：13:13 排程，13:15:15 取得 Story 發布回執。','UI scheduling and due-time publication passed: scheduled for 13:13, Story receipt at 13:15:15 HKT.'],
 note:['多格 Story 須逐格核對發布回執；全部完成後才算發布完成。','For a multi-frame Story, verify each frame receipt. Publication is complete only after every frame is confirmed.'],
 steps:[...uiCases.igStory.steps.slice(0,-2),
 uiStep('在 Publishing 核對 Story 已保存、已批准及目的地正確，再按 Schedule。不要誤按 Publish now。','In Publishing, verify the saved/approved Story and destination, then Schedule. Do not click Publish now.','138-story-schedule-ready.jpg','Publishing / Schedule'),
 uiStep('填 Start publishing at · Asia/Hong_Kong，核對時間、版本及目的地，再按 Schedule publishing。','Enter Start publishing at · Asia/Hong_Kong. Verify the time, revision and destination, then Schedule publishing.','139-story-schedule-dialog.jpg','Start publishing at / Schedule publishing'),
 uiStep('Activity → Publication activity 核對原排程的 SPS start 和時區；未到期應為 scheduled，重載後再確認。這不是 Meta 原生排程。','In Activity > Publication activity, check SPS start and the timezone for the original schedule. Verify scheduled before the due time and confirm it remains after reload. This is not Meta-native scheduling.','140-story-schedule-receipt.jpg','Activity / SPS start'),
 uiStep('到期後查同一 job，核對每格發布回執及全部 confirmed；不要重送已發布或結果未明的格。','After the due time, follow the same job and verify every frame receipt and the complete confirmed count. Never resend published or uncertain frames.','140-story-schedule-receipt.jpg','published / 1/1 confirmed / View confirmed publication')]
};
deliveryRoutes.fbSingle.draft={
 state:'verified',testedAt:'23 Nov 2026',post:'742a60eb5ceb6a4dc2b67111?output=facebook',
 result:['Facebook 單圖可存到 Meta 草稿：Codex/MCP 已交付，並在 Meta 開啟草稿編輯頁確認。','Facebook single-image Meta draft verified through Codex/MCP delivery and the Meta draft editor.'],
 note:['此入口使用 Codex/MCP 的單圖草稿流程。若顯示 needs verification，先在 Meta 核對原草稿，不要重送。新介面的 Add item 單圖是另一個媒體流程，支援範圍可能不同。','This route uses the Codex/MCP single-image draft workflow. If needs verification appears, check the original draft in Meta before retrying. The newer Add item workflow is a different media route and may have different support.'],
 steps:[uiStep('向 Codex 指定「存到 Meta 草稿」，確認 Facebook 專頁、最終文字及一張圖片；不要指定立即發布。','Ask Codex to save a Meta draft and confirm the Facebook Page, final copy and one photo. Do not request immediate publication.'),uiStep('Codex 讀取當前支援範圍，使用單圖的 Meta 草稿入口；保留原 SPS Post、job 和 Meta ID。','Codex checks current eligibility and uses the single-image Meta draft route. Retain the SPS Post, job and Meta ID.'),uiStep('Meta Business Suite → 內容 → 草稿，核對專頁、文字、圖片及時間，再開啟編輯草稿。不要按發佈。','In Meta Business Suite → Content → Drafts, match the Page, copy, photo and time, then open Edit post. Do not publish.'),uiStep('若 Meta 已有草稿、SPS 卻顯示 needs verification，回報兩邊狀態並查證原物件，不要另建或重送。','If Meta contains the draft while SPS says needs verification, report both states and reconcile the original object. Never recreate or resend it.')]
};
deliveryRoutes.fbMulti.draft={state:'development',testedAt:'23 Nov 2026',result:['開發中：Facebook 多圖存到 Meta 草稿。','In development: Facebook multi-photo Meta drafts.'],note:['目前 ordered media 入口不支援 Meta 草稿；不能刪掉其他圖片或改用單圖指令繞過。','The ordered-media route does not support Meta drafts. Do not drop photos or force the single-image command.'],steps:[uiStep('目前請保留在 SPS 草稿；沒有建立 Meta 草稿，不要改按立即發布。','Keep an SPS draft for now. No Meta draft is created; do not substitute immediate publication.')]};
Object.assign(deliveryRoutes.fbSingle.draft.steps.at(-1),{image:'134-facebook-meta-draft-reconcile.jpg',button:'Meta draft / Refresh from Meta'});
Object.assign(deliveryRoutes.fbMulti.draft.steps[0],{image:'72-facebook-multi-save.jpg',button:'Save draft'});
const reelDraftShots=[['85-facebook-reel-save.jpg','Save draft'],['87-facebook-reel-approve.jpg','Approve in SPS'],['90-facebook-reel-delivery-options.jpg','Send to Meta as draft'],['92-facebook-reel-check-delivery.jpg','Check Meta delivery']];
reelDraftShots.forEach(([image,button],i)=>Object.assign(deliveryRoutes.fbReel.draft.steps[i],{image,button}));
const platformDraftSupport=[
 ['Facebook 單圖','Facebook single image','透過 Codex/MCP 存到 Meta 草稿','Save a Meta draft through Codex/MCP'],
 ['Facebook 多圖','Facebook multi-photo','開發中','In development'],
 ['Facebook feed 影片','Facebook feed video','開發中','In development'],
 ['Facebook Link Post','Facebook Link Post','開發中','In development'],
 ['Facebook Reel','Facebook Reel','可存到 Meta 草稿','Save as a Meta draft'],
 ['WordPress Article','WordPress Article','可存到 WordPress 草稿，不是 Meta','Save as a WordPress draft, not Meta']
];
function platformDraftMatrix(){return `<section class="knowledge-section"><h3>${uiWord('存到平台草稿的支援情況','Platform draft support')}</h3><div class="knowledge-table-wrap"><table class="knowledge-table"><thead><tr><th scope="col">${uiWord('格式','Format')}</th><th scope="col">${uiWord('目前狀態','Current status')}</th></tr></thead><tbody>${platformDraftSupport.map(row=>`<tr><th scope="row">${esc(row[lang==='zh'?0:1])}</th><td>${esc(row[lang==='zh'?2:3])}</td></tr>`).join('')}</tbody></table></div></section>`;}
content.zh.date='更新於 2026年11月23日';
content.en.date='Updated 23 Nov 2026';

function deliveryModeLabel(key,platform){if(key==='schedule'&&uiCase==='fbLink')return uiWord('排程 · 開發中','Schedule · In development');if(key==='draft')return (platform==='wordpress'?uiWord('存到 WordPress 草稿','Save as a WordPress draft'):uiWord('存到 Meta 草稿','Save as a Meta draft'))+(deliveryRoutes[uiCase]?.draft?.state==='development'?uiWord(' · 開發中',' · In development'):'');if(key==='schedule'&&platform==='facebook')return uiCase==='fbMulti'?uiWord('Meta 原生排程 · 開發中','Meta-native schedule · In development'):uiWord('Meta 原生排程','Meta-native schedule');if(key==='schedule'&&platform==='instagram')return uiWord('SPS 定時發送','Send later via SPS');return deliveryModes[key][lang==='zh'?0:1];}

function schedulingExplanation(key){
 if(key==='fbLink')return uiWord('Link Post 排程開發中，目前沒有可用的 Meta 或 SPS 排程入口。Save draft 只保存 SPS 草稿。','Link Post scheduling is in development, with no available Meta or SPS scheduling control. Save draft only saves an SPS draft.');
 if(key==='wpArticle')return uiWord('此 WordPress 流程不提供排程。','This WordPress workflow does not offer scheduling.');
 if(key==='fbMulti')return uiWord('Meta 原生排程開發中。目前可另選 SPS 定時發送，到時間才交給 Meta。','Meta-native scheduling is in development. Timed SPS dispatch is a separate available option that hands the post to Meta when due.');
 if(uiCases[key].platform==='facebook')return uiWord('Meta 原生排程：現在交給 Meta，指定時間由 Meta 發布。核對 Schedule owner: Meta 及 Meta ID。','Meta-native schedule: handed to Meta now for Meta to publish at the selected time. Verify Schedule owner: Meta and the Meta ID.');
 return uiWord('SPS 定時發送：由 SPS 保存時間，到時才呼叫 Instagram 發布 API，不會預先出現在 Meta 排程清單。Meta 公開 API 不提供此格式的原生排程；這不是 SPS 故障。','Send later via SPS: SPS stores the time and calls the Instagram publishing API when due. The post is not pre-created in Meta Scheduled. Meta\'s public API does not offer native scheduling for this format; this is not an SPS fault.');
}

function deliverySelection(){
 if(uiCases[uiCase].lookup)return {item:uiCases[uiCase],modes:[],route:{steps:uiCases[uiCase].steps}};
 const modes=['publish',...(deliveryRoutes[uiCase]?.schedule?['schedule']:[]),...(deliveryRoutes[uiCase]?.spsSchedule?['spsSchedule']:[]),...(deliveryRoutes[uiCase]?.draft?['draft']:[])];
 if(!modes.includes(uiDeliveryMode))uiDeliveryMode='publish';
 const item=uiCases[uiCase];
 return {item,modes,route:deliveryRoutes[uiCase]?.[uiDeliveryMode]||{state:'verified',result:item.result,post:item.post,steps:item.steps}};
}
function deliveryStepAction(s){return `<p>${esc(s[lang])}</p>${s.image?`<button class="text-button" data-ui-shot="${s.image}" data-ui-caption="${esc(s.button)}">${I('scan-eye')}${uiWord('看位置','Show location')} · ${esc(s.button)}</button>`:''}`;}
function deliverySteps(steps,anchorPrefix=''){return `<ol class="ui-steps">${steps.map((s,i)=>`<li${anchorPrefix?` id="${anchorPrefix}-step-${i}" tabindex="-1" class="delivery-step-target"`:''}><span class="ui-index">${i+1}</span><div>${s.actions?.length?`<p>${esc(s[lang])}</p>${s.actions.map(action=>`<div class="ui-step-action">${deliveryStepAction(action)}</div>`).join('')}`:deliveryStepAction(s)}</div></li>`).join('')}</ol>`;}
function carouselCancellationWorkaround(){
 if(uiCase!=='igCarousel'||uiDeliveryMode!=='schedule')return '';
 const steps=[
  uiStep('在原貼文 Activity 核對尚未發送的 SPS 排程，按 Cancel schedule；重新讀取確認取消成功。不要用刪除貼文代替取消。','In Activity, identify the original unsent SPS schedule and choose Cancel schedule. Reload to verify cancellation. Do not delete the post instead.'),
  uiStep('只改時間：排程仍有效時使用 Reschedule／Save schedule（如介面提供），保存後核對原排程、時間及時區。沒有入口時不要另建重複貼文。','Time-only change: use Reschedule / Save schedule when available on the active schedule, then verify the original schedule, time and timezone. Do not create a duplicate if no control is offered.'),
  uiStep('確認取消成功後，若仍是 Approved，在 Publishing 的 Review & approval 按 Return Carousel to editing。Cancel schedule 不等於撤回審批；現在有正式返回編輯入口，不需要新增空白圖片。','After verified cancellation, if still Approved, choose Return Carousel to editing in Publishing > Review & approval. Cancel schedule does not withdraw approval; use the standard return-to-editing control, not an empty image item.'),
  uiStep('確認審批變成 Changes requested，Caption 可編輯；修改文案，再按 Save draft。','Verify Changes requested and an editable Caption, then edit the copy and Save draft.'),
  uiStep('重載核對文案已保存、原有圖片數量及次序沒有改動；重新送審及批准後才重新排程。已公開內容不會因取消排程而撤回；需到 Instagram 原生 App 修改。','Reload to verify the saved copy and unchanged original image count and order. Submit and approve before scheduling again. Cancelling does not retract public content; edit published content in the native Instagram app.')
 ];
 const shots=[
  ['128-carousel-manage-schedule.jpg','Cancel schedule'],
  ['128-carousel-manage-schedule.jpg','Reschedule / Save schedule'],
  ['146-carousel-return-to-editing.png','Return Carousel to editing'],
  ['147-carousel-edit-after-cancel.png','Caption / Save draft'],
  ['147-carousel-edit-after-cancel.png','Caption / Save draft']
 ];
 steps.forEach((step,i)=>{[step.image,step.button]=shots[i];});
 return `<section class="delivery-follow-up" aria-label="${uiWord('取消與修改','Cancellation and changes')}"><h3>${uiWord('排程後：取消與修改','After scheduling: cancellation and changes')}</h3>${deliverySteps(steps)}</section>`;
}
uiExplorer=function(){
 const {item,modes,route:delivery}=deliverySelection(),index=lang==='zh'?0:1;
 const navigation=`<section class="ui-explorer" aria-label="SPS UI SOP">
 <div class="filters ui-platforms">${['facebook','instagram','wordpress'].map(p=>`<button class="filter ${uiPlatform===p?'active':''}" data-ui-platform="${p}" aria-pressed="${uiPlatform===p}">${({facebook:'Facebook',instagram:'Instagram',wordpress:'WordPress'})[p]}</button>`).join('')}</div>
 <div class="ui-formats">${Object.entries(uiCases).filter(([,v])=>v.platform===uiPlatform).map(([k,v])=>`<button class="route-tab ${uiCase===k?'active':''}" data-ui-case="${k}" aria-pressed="${uiCase===k}">${v.name[index]}</button>`).join('')}</div>`;
 if(item.lookup)return `${navigation}<div class="ui-case-head"><h2>${item.name[index]}</h2></div><p class="delivery-note">${uiWord('查看已建立的排程，取得 Meta 平台編號；不會建立、修改、取消或發布內容。','Look up the Meta identifier of an existing schedule without creating, changing, cancelling or publishing content.')}</p>
 <p class="delivery-note">${uiWord('請複製你自己貼文的編號。Reference only 表示保留的回執，不能單憑它確認排程現在仍有效。','Copy the ID from your own post. Reference only indicates a retained receipt; it does not confirm that the schedule is still valid.')}</p>
 ${deliverySteps(item.steps)}</section>`;
 const linkUnavailable=['development','qualification-required'].includes(delivery.state);
 const followUp=carouselCancellationWorkaround();
 const stages=linkUnavailable?uiWord(['準備內容','保存 SPS 草稿','查看其他做法'],['Prepare content','Save SPS draft','See alternatives']):uiWord(['準備內容','保存草稿','審核及批准',deliveryModeLabel(uiDeliveryMode,item.platform),'核對結果'],['Prepare content','Save draft','Review & approve',deliveryModeLabel(uiDeliveryMode,item.platform),'Verify result']);
 return `${navigation}
 <div class="ui-case-head"><h2>${item.name[index]}</h2></div>
 <div class="ui-delivery-modes" role="group" aria-label="${uiWord('交付方式','Delivery mode')}">${modes.map(key=>`<button class="route-tab ${uiDeliveryMode===key?'active':''}" data-delivery-mode="${key}" aria-pressed="${uiDeliveryMode===key}">${I(({publish:'send',schedule:'calendar-clock',spsSchedule:'calendar-clock',draft:'file-check'})[key])}${deliveryModeLabel(key,item.platform)}</button>`).join('')}${deliveryManagementButton()}</div>
 ${uiDeliveryMode==='draft'?`<p class="delivery-note">${item.platform==='wordpress'?uiWord('Save article 只存到 SPS；Create WordPress draft 才會在 WordPress 建立未公開草稿。','Save article saves in SPS only. Create WordPress draft creates an unpublished draft in WordPress.'):uiWord('這會在 Meta 建立未公開草稿，不是 SPS 的 Save draft。','This creates an unpublished draft in Meta, not an SPS draft.')}</p>`:['schedule','spsSchedule'].includes(uiDeliveryMode)?`<p class="delivery-note" data-schedule-owner="${linkUnavailable?'unavailable':item.platform==='facebook'&&uiDeliveryMode!=='spsSchedule'?'meta':'sps'}"><strong>${uiWord('排程方式：','Scheduling: ')}</strong>${esc(schedulingExplanation(uiCase))}</p>`:''}
 ${item.platform==='wordpress'&&typeof wordpressDirectSetup==='function'?wordpressDirectSetup():''}
 ${typeof deliveryStageNavigation==='function'?deliveryStageNavigation(stages,delivery,linkUnavailable,!!followUp):`<ol class="delivery-path" aria-label="${uiWord('操作流程','Workflow')}">${stages.map((s,i)=>`<li>${I(['file-text','save','badge-check',['schedule','spsSchedule'].includes(uiDeliveryMode)?'calendar-clock':'send','circle-check'][i])}<span>${s}</span></li>`).join('')}</ol>`}
 ${delivery.state==='development'&&delivery.result?`<p class="ui-result unavailable">${esc(delivery.result[index])}</p>`:''}
 ${delivery.note?`<p class="delivery-note">${esc(delivery.note[index])}</p>`:''}
 <section class="delivery-main-section" aria-labelledby="delivery-main-title"><h3 id="delivery-main-title">${uiWord('操作步驟','Steps')}</h3>${deliverySteps(delivery.steps,'delivery-main')}</section>
 ${typeof deliveryRecoveryGuide==='function'?deliveryRecoveryGuide(delivery):''}
 ${followUp.replace('<section class="delivery-follow-up"','<section id="delivery-follow-up" tabindex="-1" class="delivery-follow-up delivery-section-target"')}
 ${uiDeliveryMode==='draft'?platformDraftMatrix():''}
 </section>`;
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-delivery-mode]');if(b){uiDeliveryMode=b.dataset.deliveryMode;render();}});
render();
