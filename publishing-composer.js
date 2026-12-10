// Current Composer publishing routes. Connection and content-creation guides are independent.
const composerPublishingFormats={fbSingle:'Facebook Photo',fbMulti:'Facebook Photo',fbVideo:'Facebook Photo',fbStatus:'Facebook Status Post',fbLink:'Facebook Link',fbReel:'Facebook Reel',igSingle:'Instagram Single Image',igCarousel:'Instagram Carousel',igReel:'Instagram Reel',igStory:'Instagram Story',wpArticle:'WordPress Article'};
const publishShot=(zh,en,file,button)=>uiStep(zh,en,`../sps-publish-20261207/${file}.png`,button);
const refreshedPublishShot=(zh,en,file,button)=>uiStep(zh,en,`../sps-publish-20261208/${file}.jpg`,button);
const schedulePageShot=(zh,en,file,button)=>uiStep(zh,en,`../sps-publish-20261209/${file}.jpg`,button);
const publishingGroup=(zh,en,actions)=>({...uiStep(zh,en),actions});
const publishingSaveName=key=>key==='igReel'?'Save Reel draft':key==='igStory'?'Save Story draft':key==='wpArticle'?'Save article':'Save draft';
function composerPublishingStart(key){return [
 publishShot('在 Dashboard 按 New content。','In Dashboard, select New content.','dashboard','New content'),
 publishShot(`在同一視窗選 Page、Pillar 和 ${composerPublishingFormats[key]}，再按 Confirm，直接進入編輯畫面。`,`In the same dialog, select the Page, Pillar and ${composerPublishingFormats[key]}, then Confirm to open the editor.`,key+'-setup','Page / Pillar / Format / Confirm')
];}
function composerPublishingPreparation(key){
 const S=(zh,en,suffix,button)=>publishShot(zh,en,key+'-'+suffix,button),save=publishingSaveName(key);
 const steps=composerPublishingStart(key);
 if(key==='wpArticle')return [...steps,...composerArticlePreparation()];
 if(key==='fbMulti'||key==='fbVideo')return [...steps,...composerFacebookMediaPreparation(key)];
 steps.push(S(key==='igStory'?'填 Editorial text 作內部備註，按 Save Story draft。畫面上要出現的文字須先放進圖片或影片。':key==='fbLink'?'填 Caption 及 Website URL，再按 Save draft。連結卡使用 Website URL，不是 Caption 裡的網址。':key==='fbStatus'?'填 Caption，選所需背景顏色，再按 Save draft。':`填 Caption，再按 ${save} 保存文案。`,key==='igStory'?'Enter internal Editorial text and Save Story draft. Visible text must already be included in the image or video.':key==='fbLink'?'Enter Caption and Website URL, then Save draft. The link card uses Website URL, not a URL in Caption.':key==='fbStatus'?'Enter Caption, choose a background colour and Save draft.':`Enter Caption and ${save}.`,key==='fbSingle'?'composer':'caption',key==='igStory'?'Editorial text / Save Story draft':key==='fbLink'?'Caption / Website URL / Save draft':`Caption / ${save}`));
 if(key==='fbStatus')steps.push(refreshedPublishShot('想用紫色背景時選 Purple。發布後到 Facebook 原帖核對顏色。','Choose Purple for a purple background. Check the colour on the Facebook post after publishing.','facebook-status-purple','Purple'));
 if(['fbLink','fbStatus'].includes(key))return steps;
 const photo=['fbSingle','igSingle'].includes(key),carousel=key==='igCarousel',story=key==='igStory';
 const add=photo?'Add photo':carousel?'Add slides':story?'Add media for frame 1':'Add video';
 steps.push(
  S(`開啟 Media，按 ${add}，選擇要加入的素材。`,`Open Media and select ${add} to choose the media.`,key==='fbSingle'?'composer':'media',add),
  S(carousel?'在素材選擇器按 Upload，可一次選取多張圖片，等待全部上傳完成。':`在素材選擇器按 Upload，選取本機${photo?'圖片':story?'圖片或影片':'MP4 影片'}，等待上傳完成。`,carousel?'In the media picker, select Upload, choose multiple images and wait for every upload.':`In the media picker, select Upload, choose the local ${photo?'image':story?'image or video':'MP4'} and wait for upload.`, 'picker','Upload'),
  S(`核對已選檔案，再按選擇器下方的 ${add}。上傳完成後仍要按這一步，素材才會加入內容。`,`Check the selected files, then select ${add} at the bottom of the picker to attach them to the content.`,'apply',add)
 );
 if(key==='fbSingle')steps.push(S('確認照片已出現在左側預覽。若 Media 面板有 Save Post media，先按它保存照片，再按 Save draft。','Check that the photo appears in the preview. If the Media panel shows Save Post media, select it before Save draft.','ready','Save draft'));
 if(carousel)steps.push(S('用 Next slide 逐張檢查，必要時用 Move slide 控制調整次序，確認沒有漏頁或空白頁。','Inspect every slide with Next slide and use the Move slide controls to correct the order. Check for missing or empty slides.','order','Next slide / Move slide 2 up'));
 if(key==='igReel')steps.push(publishingGroup('加入 Reel 封面。','Add the Reel cover.',[
  S('在 Media 按 Add cover，開啟封面選擇器。','In Media, select Add cover to open the cover picker.','media','Add cover'),
  S('按 Upload 上傳封面，或選取素材庫已有的封面。','Upload the cover or select an existing one from the library.','cover-picker','Upload'),
  S('核對所選封面，再按下方 Add cover。','Check the selected cover and select Add cover at the bottom.','cover-apply','Add cover')
 ]));
 if(story)steps.push(S('需要多張 Story 時，按 Add frame，逐張加入素材並檢查次序。第一張已有 Frame 1，不用重複新增。','For more Story frames, select Add frame, attach media to each frame and check the order. Frame 1 already exists.','media','Add frame'));
 if(key!=='fbSingle')steps.push(S(`核對素材預覽，${carousel?'等待 Saved，確認圖片及次序已保存':`按 ${save}`}。${photo||carousel?'':'影片須等到 Ready，再保存。'}`,`Check the media preview and ${carousel?'wait for Saved to confirm the images and order':save}.${photo||carousel?'':' For video, wait for Ready before saving.'}`,carousel?'order':'save',carousel?'Publishing':save));
 return steps;
}
function composerFacebookMediaPreparation(key){const S=(zh,en,suffix,button)=>publishShot(zh,en,key+'-'+suffix,button),multi=key==='fbMulti';return [
 S(`填 Caption 並保存文案，再把 Output format 切換為 ${multi?'Facebook Multiple Photos':'Facebook Video'}。`,`Enter Caption and save the copy, then switch Output format to ${multi?'Facebook Multiple Photos':'Facebook Video'}.`,'caption','Output format / Caption / Save draft'),
 S(`開啟 Media，按 ${multi?'Add photo':'Add video'}。`,`Open Media and select ${multi?'Add photo':'Add video'}.`,'caption',multi?'Add photo':'Add video'),
 S(`按 Upload 上傳${multi?'第一張圖片':'一支 MP4 影片'}，或選素材庫中的檔案。`,`Upload ${multi?'the first photo':'one MP4'} or select an existing file from the library.`,'picker','Upload'),
 S(`核對所選檔案，按選擇器下方的 ${multi?'Add photo':'Add video'}，等素材加入後再繼續。`,`Check the selection, select ${multi?'Add photo':'Add video'} at the bottom and wait for the media to attach.`,'apply',multi?'Add photo':'Add video'),
 ...(multi?[S('再次按 Add photo 加入下一張，逐張重複；用 Move media 控制調整次序，確認沒有空白項目。','Select Add photo again for each additional image. Use Move media controls to arrange the order and remove empty items.','order','Add photo / Move media 2 up')]:[]),
 S(`核對${multi?'每張圖片及次序':'影片已完成處理'}，先按 Save Post media 保存素材，再按 Save draft 保存內容，等到 Saved。`,`Check ${multi?'every photo and its order':'that video processing is complete'}. Save Post media first, then Save draft, and wait for Saved.`,multi?'order':'save','Save Post media / Save draft')
];}
function composerArticlePreparation(){const S=(zh,en,suffix,button)=>publishShot(zh,en,'wpArticle-'+suffix,button);return [
 S('填 Title、Excerpt 和文章內容，再按 Save article。等待保存完成。','Enter Title, Excerpt and the article body, then Save article and wait for saving.','body','Title / Excerpt / Article body / Save article'),
 publishingGroup('加入或替換主圖。','Add or replace the featured image.',[
  S('開啟 Media，按 Add featured image；已有主圖時按 Replace featured image。','Open Media and select Add featured image, or Replace featured image for an existing image.','hero','Add featured image'),
  S('在選擇器按 Upload 上傳主圖，或選素材庫圖片。','In the picker, Upload the featured image or select an existing image.','hero-picker','Upload'),
  S('核對所選圖片，按下方 Add featured image。','Check the selection and select Add featured image at the bottom.','hero-apply','Add featured image'),
  S('核對主圖預覽，再按 Save article。','Check the featured-image preview and Save article.','hero-save','Save article')
 ]),
 publishingGroup('在文章內加入圖片。','Insert an image into the article.',[
  S('回到文章，按工具列的 Insert image。','Return to the article and select Insert image in the toolbar.','inline-entry','Insert image'),
  S('選這篇已附的圖片，按該圖片旁的 Insert。本機新圖暫不能在這個視窗上傳；也可改用下方的圖片網址。','Select an image already attached to this post and choose its Insert button. This dialog does not upload new local images; an image URL is another option below.','inline-picker','Insert'),
  S('在下一個 Insert image 視窗填圖片說明（如需要），再按 Insert image；這一步才會插入內文。','In the next Insert image dialog, enter an optional caption and select Insert image to insert it into the body.','inline-confirm','Caption (optional) / Insert image'),
  S('如改用圖片網址：在第一個視窗填 External image URL、來源頁（如有）及 Alt text，再按 Insert external image；不用先選 Available image。','For the URL alternative, use the first dialog: enter External image URL, the source page if available and Alt text, then Insert external image. Do not select an Available image first.','inline-url','External image URL / Source page URL / Alt text / Insert external image'),
  S('檢查插入位置；用 Move image up／down 調整，再按 Save article。其他內文圖重複以上步驟。','Check the position, use Move image up or down if needed and Save article. Repeat for additional body images.','inline-save','Move image down / Save article')
 ]),
 S('有需要時在 Details 填 SEO title、Article slug、Focus keyword 和 SEO description，再按 Save article。','Complete SEO title, Article slug, Focus keyword and SEO description in Details as needed, then Save article.','details','SEO title / Article slug / Focus keyword / SEO description'),
 S('開啟 Publishing，選 WordPress site and delivery route。核對網域，確保不是另一個站點。','Open Publishing and select WordPress site and delivery route. Check the domain before continuing.','route','WordPress site and delivery route'),
 S('在 WordPress categories 輸入分類名稱，從搜尋結果選取分類。分類 ID 必須屬於剛選的站點。','Search by name in WordPress categories and select the category. Its ID must belong to the selected site.','category-search','Category name and ID'),
 S('按需要填標籤、作者及 WordPress slug；Featured image 選 Use article hero，或選本次需要的圖片來源。','Set tags, author and WordPress slug as needed. Set Featured image to Use article hero or the required source.','settings','Additional publish tags / WordPress author override / Featured image source'),
 publishingGroup('有指定要求才調整站點設定。','Change site-specific settings only when required.',[
  S('展開 Site-specific settings，按需要設定文章密碼、廣告及內容來源。','Expand Site-specific settings and set the article password, ads and content source as required.','site-options-a','Article password / In-article ads / Content lifespan'),
  S('檢查商業文章標記、目錄及防止覆寫等選項，沒有特別要求就保留預設值。','Check sales-article, table-of-contents and overwrite-protection options. Keep defaults unless required.','site-options-b','Table of contents / Prevent article overwrite / Prevent title overwrite')
 ]),
 S('按 Save publishing settings，等待保存。這與 Save article 是兩個不同的保存動作；改過文章後，再核對站點及發布設定。','Select Save publishing settings and wait. This is separate from Save article. Recheck the site and publishing settings after editing the article.','save-settings','Save publishing settings')
];}
for(const key of Object.keys(composerPublishingFormats))uiCases[key].steps=composerPublishingPreparation(key);

const composerPublishingReceipt={
 fbSingle:['fbSingle-published','Open Facebook post'],fbMulti:['fbMulti-published','Open Facebook post'],fbVideo:['fbVideo-published','Activity / Copy ID'],fbStatus:['fbStatus-published','Open Facebook post'],fbLink:['fbLink-published-details','Copy ID / View on Facebook'],fbReel:['fbReel-published','View Facebook Reel / View Activity'],
 igSingle:['igSingle-published','Open Instagram post'],igCarousel:['igCarousel-published','Open Instagram post'],igReel:['igReel-published','Open Instagram post / View Activity'],igStory:['igStory-published','Copy ID'],wpArticle:['wpArticle-published','Open Project U edit link']
};
function composerResultStep(key,mode){
 const platform=uiCases[key].platform;
 if(platform==='facebook'&&mode==='schedule')return key==='fbSingle'
  ?publishShot('等待顯示 Scheduled in Meta，再按 Manage delivery 核對原排程。','Wait for Scheduled in Meta and select Manage delivery to inspect the original schedule.','fbSingle-meta-scheduled','Manage delivery')
  :uiStep('在原稿的 Activity 核對同一專頁的排程狀態和時間；若顯示待核對，不要再送一次。','In Activity on the original post, verify the schedule status and time for the same Page; do not resend if verification is still pending.');
 if(platform==='facebook'&&mode==='spsSchedule'&&['fbStatus','fbLink'].includes(key))return schedulePageShot('等 Publishing 顯示已排程，再到 SPS 的 Calendar 核對日期、時間和專頁。SPS 的排程不會預先出現在 Meta。','Wait for Publishing to show the schedule, then verify its date, time and Page in the SPS Calendar. An SPS schedule does not appear in Meta before dispatch.','calendar-filters','Calendar / Calendar Page / Destination');
 if(mode==='spsSchedule'||mode==='schedule'&&platform==='instagram'||key==='wpArticle'&&mode==='schedule')return publishShot('等待顯示 Scheduled，核對帳戶、日期及時區。這時仍未公開；如要改時間或取消，使用下方原排程的管理步驟。','Wait for Scheduled and check the account, date and timezone. It is not published yet. Use the original schedule controls below for changes or cancellation.',key+(key==='fbReel'?'-sps-scheduled':'-scheduled'),key==='fbLink'?'Activity':key==='igReel'||key==='igStory'?'More actions':key==='fbReel'?'Cancel unsent destination':'Manage delivery');
 if(mode==='spsSchedule')return publishShot('在 Publishing 核對 Scheduled、專頁及時間；排程完成不等於已公開。','In Publishing, check Scheduled, the Page and the time. A schedule is not a public post.',key+(key==='fbReel'?'-sps-scheduled':'-scheduled'),key==='fbReel'?'Cancel unsent destination':'Manage delivery');
 const [file,button]=composerPublishingReceipt[key];
 if(platform==='wordpress')return publishShot('在 SPS 核對是否顯示 Published，並找到原文章連結。','In SPS, check whether it shows Published and find the original article link.',file,button);
 if(key==='igStory')return publishShot('在 Activity 展開原帳戶的回執，逐張核對結果；部分已發布時不要整組重發。','Expand the original account receipt in Activity and check each frame; do not resend a partly published set.',file,button);
 return publishShot('在 SPS 確認正確的專頁或帳戶顯示 Published，並核對原貼文連結或編號。','In SPS, confirm that the intended Page or account shows Published and check the original post link or ID.',file,button);
}
function composerPublishingRoute(key,mode){
 const wp=key==='wpArticle',platform=uiCases[key].platform,S=(zh,en,suffix,button)=>publishShot(zh,en,key+'-'+suffix,button);
 const scheduled=mode==='schedule'||mode==='spsSchedule';
 let steps=[...uiCases[key].steps];
 if(wp){
  steps.push(S(mode==='draft'?'Publish status 選 Draft，Timing 選 Send now；保存發布設定後按 Create WordPress draft。':scheduled?'Publish status 選 Publish，Timing 選 Schedule via SPS，填 Scheduled for 及時區，保存發布設定後按 Schedule via SPS。':'Publish status 選 Publish，Timing 選 Send now；保存發布設定後按 Publish WordPress Article。',mode==='draft'?'Set Publish status to Draft and Timing to Send now. Save publishing settings, then Create WordPress draft.':scheduled?'Set Publish status to Publish and Timing to Schedule via SPS. Enter Scheduled for, check the timezone, save publishing settings and select Schedule via SPS.':'Set Publish status to Publish and Timing to Send now. Save publishing settings, then Publish WordPress Article.',mode==='schedule'?'schedule-entry':mode,mode==='draft'?'Create WordPress draft':scheduled?'Schedule via SPS':'Publish WordPress Article'));
 }else{
  steps.push(S(`開啟 Publishing，只選本次要${mode==='draft'?'送草稿':'發布'}的${platform==='instagram'?'Instagram 帳戶':'Facebook 專頁'}。Timing 選 ${mode==='draft'?'Send to Meta as draft':mode==='publish'?'Publish now':mode==='schedule'&&platform==='facebook'?'Schedule in Meta':'Schedule via SPS'}${scheduled?'，填日期時間並核對時區':''}，再按 Review destinations。`,`Open Publishing and select only the intended ${platform==='instagram'?'Instagram account':'Facebook Page'}. Set Timing to ${mode==='draft'?'Send to Meta as draft':mode==='publish'?'Publish now':mode==='schedule'&&platform==='facebook'?'Schedule in Meta':'Schedule via SPS'}${scheduled?', enter the date and time and check the timezone':''}, then Review destinations.`,mode,'Timing / Review destinations'));
 }
 const confirm=mode==='draft'?(wp?'Confirm approval and draft creation':'Confirm draft'):scheduled?'Confirm approval and schedule':'Confirm approval and publication';
 if(key==='fbReel'&&mode==='spsSchedule')steps.push(S('在 Review 1 destination 核對專頁、影片、保存版本和時間，勾選授權確認，再按 Schedule 1 destination。','In Review 1 destination, check the Page, video, saved revision and time. Tick the delivery authorisation and select Schedule 1 destination.','confirm-spsSchedule','Approval and publishing consent / Schedule 1 destination'));
 else steps.push(S(`由有審批權限的同事核對${wp?'站點及文章':platform==='instagram'?'帳戶及素材':'專頁及內容'}、保存版本${scheduled?'和時間':''}。${key==='fbReel'&&mode!=='draft'?'確認影片可使用後勾選使用權確認。':''}確定無誤才按 ${confirm}。`,`An authorised reviewer checks the ${wp?'site and article':platform==='instagram'?'account and media':'Page and content'}, saved revision${scheduled?' and time':''}. ${key==='fbReel'&&mode!=='draft'?'Confirm video usage clearance. ':''}Select ${confirm} only when correct.`,'confirm-'+mode,(key==='fbReel'&&mode!=='draft'?'I confirm that this video is cleared for use. / ':'')+confirm));
 if(mode==='draft')steps.push(key==='wpArticle'?publishingGroup('核對 WordPress 草稿已建立。','Verify the WordPress draft.',[
  publishShot('開啟 Activity，展開同一站點的 Draft created 紀錄，核對 WordPress ID，再按 Open Publishing。','Open Activity, expand Draft created for the same site, check the WordPress ID and select Open Publishing.','wpArticle-draft-receipt','Activity / Copy WordPress ID / Open Publishing'),
  publishShot('在 Publishing 找到 Open WordPress article；這是同一篇草稿的連結。','Find Open WordPress article in Publishing; it links to the same draft.','wpArticle-open-draft','Open WordPress article')
 ]):publishingGroup('核對 Meta 草稿。','Verify the Meta draft.',[
  publishShot('如顯示 Handoff needs verification，按 Check Meta delivery 查詢原工作，不要重新送出。','If Handoff needs verification appears, select Check Meta delivery for the original job rather than sending it again.','fbReel-draft-result','Check Meta delivery'),
  publishShot('等同一專頁顯示 Draft in Meta，再核對影片編號。','Wait for Draft in Meta for the same Page, then check the video ID.','fbReel-draft-receipt','Copy ID / View Activity')
 ]));
 else if(mode==='publish'&&['fbLink','igStory'].includes(key))steps.push(publishingGroup('開啟原發布紀錄核對。','Check the original delivery record.',[
  publishShot('開啟 Activity，按同一目的地的 Published 紀錄，再展開 Post details。','Open Activity, select the Published receipt for the intended destination and expand Post details.',key+'-receipt-entry','Activity / Published receipt'),
  composerResultStep(key,mode)
 ]));
 else steps.push(composerResultStep(key,mode));
 return currentRoute(steps);
}
for(const key of Object.keys(composerPublishingFormats)){
 const modes=key==='wpArticle'?['publish','schedule','draft']:key.startsWith('ig')?['publish','schedule']:key==='fbReel'?['publish','schedule','spsSchedule','draft']:key==='fbMulti'?['publish','spsSchedule']:['publish','schedule','spsSchedule'];
 deliveryRoutes[key]=Object.fromEntries(modes.map(mode=>[mode,composerPublishingRoute(key,mode)]));
}
for(const key of ['fbSingle','fbMulti','fbVideo','fbLink']){
 deliveryRoutes[key].draft={state:'development',result:['開發中：此格式暫未提供存到 Meta 草稿的入口。','In development: this format does not currently offer delivery to Meta drafts.'],steps:[...uiCases[key].steps,publishShot('在 Publishing 查看 Timing。沒有 Send to Meta as draft 時，保留 SPS 草稿，不要用立即發布代替。','Check Timing in Publishing. If Send to Meta as draft is absent, retain the SPS draft; do not publish immediately as a substitute.',key+'-publish','Timing')]};
}
deliveryRoutes.fbMulti.schedule={state:'development',result:['開發中：此介面暫未提供多圖 Meta 原生排程。可另選 SPS 定時發送。','In development: this interface does not currently expose multi-photo Meta-native scheduling. SPS scheduling is a separate option.'],steps:[...uiCases.fbMulti.steps,publishShot('在 Publishing 核對 Timing；Schedule via SPS 由 SPS 等到指定時間才送出，並非 Meta 原生排程。','Check Timing in Publishing. Schedule via SPS holds content until it is due; it is not Meta-native scheduling.','fbMulti-publish','Timing')]};
deliveryRoutes.fbReel.draft.note=['使用已批准的 Reel；若未批准且找不到審批入口，先保留 SPS 草稿，請負責審批的同事協助。','Use an approved Reel. If approval is missing and there is no approval control, keep the SPS draft and ask your reviewer.'];
deliveryRoutes.igStory.publish={state:'development',result:['立即發布暫不建議使用。可選 SPS 定時發送，在到期後核對每張 Story。','Immediate publishing is not currently recommended. Use SPS scheduling and verify each Story frame after dispatch.'],steps:[...uiCases.igStory.steps,uiStep('選上方 SPS 定時發送繼續。','Select Send later via SPS above to continue.')]};
deliveryRoutes.wpArticle.publish.steps.push(uiStep('如果 Activity 顯示待核對，記下文章編號並聯絡 NML，不要在 SPS 再送一次。','If Activity says delivery needs verification, share the article ID with NML rather than submitting it again in SPS.'));
uiCases.fbScheduleId.steps=[
 publishShot('在 Dashboard 用標題搜尋原內容，核對 Page，再點選該筆內容。不要建立另一篇貼文。','Search the Dashboard for the original title, check the Page and open that item. Do not create another post.','lookup-dashboard','Search dashboard'),
 publishShot('在編輯器選 Facebook 輸出，開啟 Publishing，找到同一專頁及時間的 Manage delivery。','Select the Facebook output, open Publishing and find Manage delivery for the same Page and time.','fbSingle-meta-scheduled','Manage delivery'),
 publishShot('在視窗展開 Post details，核對 Facebook Page post ID。Copy ID 會複製完整編號。','Expand Post details and check Facebook Page post ID. Copy ID copies the complete value.','fbSingle-meta-details','Copy ID'),
 publishShot('格式是「專頁編號_貼文編號」。圈出的是底線後的貼文編號；需要完整 ID 時保留前面的專頁編號。由 SPS 定時發送的貼文，通常要送出後才有 Meta ID。','The format is PageID_PostID. The ring identifies the post-number suffix. Keep the Page prefix when the full ID is required. An SPS schedule usually gets a Meta ID only after dispatch.','fbSingle-meta-details','Meta Post ID')
];

const publishingAftercareSections=[
 ['reschedule','改期','Reschedule','calendar-clock'],
 ['cancel','取消排程','Cancel schedule','calendar-x'],
 ['edit','修改內容','Edit content','file-pen-line']
];
const hasSpsScheduleManagement=(platform,mode)=>mode==='spsSchedule'||mode==='schedule'&&platform!=='facebook';
function composerAftercare(key,mode){
 const platform=uiCases[key].platform;
 if(!hasSpsScheduleManagement(platform,mode)){
  const title=mode==='schedule'?uiWord('排程後管理','Manage a schedule'):
   mode==='draft'?uiWord('草稿後續處理','Manage the draft'):uiWord('發布後處理','After publishing');
  const note=mode==='schedule'?externalDeliveryNotes.metaSchedule:
   mode==='draft'?externalDeliveryNotes[platform==='wordpress'?'wordpressDraft':'metaDraft']:
   externalDeliveryNotes[platform+'Published'];
  return `<section class="delivery-follow-up" data-delivery-handoff aria-labelledby="delivery-follow-up-title"><h3 id="delivery-follow-up-title">${title}</h3><p>${uiWord(...note)}</p></section>`;
 }
 const {start,actions}=composerScheduledActions(key);
 return `<section class="delivery-follow-up"><h3>${uiWord('排程後管理','Manage a schedule')}</h3>${start.length?deliverySteps(start,'delivery-aftercare-start'):''}${publishingAftercareSections.map(([id,zh,en])=>`<section class="delivery-aftercare-action" aria-labelledby="delivery-action-${id}"><h4 id="delivery-action-${id}" class="delivery-section-target" tabindex="-1">${uiWord(zh,en)}</h4>${deliverySteps(actions[id],`delivery-aftercare-${id}`)}</section>`).join('')}</section>`;
}
function composerScheduledActions(key){
 const S=(zh,en,suffix,button)=>publishShot(zh,en,key+'-'+suffix,button);
 const C=(zh,en,suffix,button)=>schedulePageShot(zh,en,'calendar-'+suffix,button);
 const confirmed=schedulePageShot('在原稿右側開啟 Activity，在 Delivery receipts 找到同一筆排程，確認顯示 Cancelled。','Open Activity on the right of the original post. Under Delivery receipts, find the same schedule and confirm it says Cancelled.','composer-cancelled','Activity / Cancelled');
 const editSps=uiStep('先取消並確認已解鎖，再修改文案或素材。若仍是 Approved 而且無法編輯，請 NML 協助。保存修改、重新審批後，才再次排程。','Cancel first and make sure editing is unlocked. If the content is still Approved and locked, ask NML for help. Save and get fresh approval before scheduling again.');
 if(key==='wpArticle')return {
  start:[],
  actions:{
   reschedule:[uiStep('WordPress 原排程如沒有改時間按鈕，先取消那一筆，再在 Publishing 填新時間，保存發布設定、重新審批及排程。','If the existing WordPress schedule has no time-change control, cancel it first. Enter the new time in Publishing, save the settings, get approval and schedule again.')],
   cancel:[S('在原文章的 Publishing 按 Manage delivery，再展開 Post details。','In Publishing on the original article, select Manage delivery and expand Post details.','scheduled','Manage delivery'),S('按 Cancel job，再到 Activity 核對 Cancelled。','Select Cancel job and verify Cancelled in Activity.','manage-details','Cancel job')],
   edit:[S('取消後在同一篇文章修改，按 Save article。修改後如要再次排程，先核對站點、分類和時間，再審批。','After cancellation, edit the same article and select Save article. Before rescheduling, verify the site, categories and time and obtain fresh approval.','edit','Save article')]
  }
 };
 if(key==='fbReel')return {
  start:[],
  actions:{
   reschedule:[uiStep('若原工作沒有改時間入口，先取消未發送的目的地，確認取消後才重新排程。','If the original job has no time-change control, cancel the unsent destination and verify cancellation before rescheduling.')],
   cancel:[S('在 Publishing 的 Retained deliveries 核對原目的地和時間，再按 Cancel unsent destination。','In Publishing → Retained deliveries, match the original destination and time, then select Cancel unsent destination.','sps-scheduled','Cancel unsent destination'),S('勾選只取消這個尚未發送的目的地，再按 Confirm cancellation，確認原工作顯示 Cancelled。','Tick the confirmation for this unsent destination only, select Confirm cancellation and verify Cancelled.','sps-cancel-confirm','Confirm cancellation')],
   edit:[editSps]
  }
 };
 const composerCancel=['fbStatus','fbLink'].includes(key);
 const returnToComposer=C('先取消排程。排程卡片如仍開着，可按右下角的 Edit in Composer 回到原稿；如卡片已消失，就到 Dashboard 搜尋原稿標題。','Cancel the schedule first. If its calendar dialog is still open, select Edit in Composer at the bottom right. If the card is gone, search Dashboard for the original title.','actions','Edit in Composer');
 const editSingle=schedulePageShot('在原稿改文案或素材，按右下角 Save draft。若文案不能改，先在 Publishing 看能否返回編輯；找不到入口時請聯絡 NML。重新排程前，先核准修改後的版本。','Edit the caption or media on the original post, then select Save draft at the bottom right. If editing is locked, check Publishing for a return-to-editing action or contact NML. Obtain approval for the updated version before rescheduling.','composer-edit','Caption / Save draft');
 const editCarousel=[
  S('若文案仍鎖住，在原稿右側開啟 Publishing，在 Review & approval 下按 Return Carousel to editing。','If the caption is locked, open Publishing on the right of the original post and select Return Carousel to editing under Review & approval.','return-editing','Return Carousel to editing'),
  S('修改文案或素材，再按 Save draft。需要重新排程時，先審批修改後的版本。','Edit the caption or media, then select Save draft. Get approval for the updated version before scheduling again.','edit','Caption / Save draft')
 ];
 return {
  start:[
   C('從 SPS 左側選 Calendar，再用 Calendar Page 和 Destination 篩選。','Open Calendar from the SPS sidebar, then filter by Calendar Page and Destination.','filters','Calendar / Calendar Page / Destination'),
   C('找不到晚間時段？在日曆上方按 Show all hours。','Can’t see the evening slots? Select Show all hours above the calendar.','hours','Show all hours'),
   C('切到排程當日，點貼文標題開啟。先核對時間和帳戶，避免點錯。','Go to the scheduled date and click the post title. Check the time and account before opening it.','card','排程卡片')
  ],
  actions:{
   reschedule:[
    C('在卡片彈窗下方改 Date and time · HKT，再按時間欄下方的 Review time change。沒有這個按鈕就不要另開一筆排程。','Change Date and time · HKT at the bottom of the card dialog, then select Review time change below it. If the button is absent, do not create another schedule.','review','Date and time · HKT / Review time change'),
    C('核對新時間，按彈窗右下角的 Confirm reschedule，再回日曆查看同一筆。','Check the new time and select Confirm reschedule at the bottom right. Verify the same entry in Calendar.','reschedule','Confirm reschedule')
   ],
   cancel:[...(composerCancel?[
    C('從日曆卡片按右下角的 Edit in Composer，再在原稿右側開啟 Publishing。','Select Edit in Composer at the bottom right of the calendar card, then open Publishing on the right of the original post.','actions','Edit in Composer'),
    uiStep('在 Publishing 找到 Scheduled in SPS，按 Cancel schedule，核對專頁和時間後確認。','In Publishing, find Scheduled in SPS and select Cancel schedule. Verify the Page and time before confirming.')
   ]:[
    C('在卡片彈窗右下方，按 Edit in Composer 上方的 Cancel schedule。','At the bottom right of the card dialog, select Cancel schedule above Edit in Composer.','actions','Cancel schedule'),
    C('核對這是要取消的排程，再按右下角的 Confirm cancellation。','Check that this is the right schedule, then select Confirm cancellation at the bottom right.','cancel','Confirm cancellation')
   ]),confirmed],
   edit:[returnToComposer,...(key==='igSingle'?[editSingle]:key==='igCarousel'?editCarousel:[editSps])]
  }
 };
}
const previousComposerFollowUp=currentFollowUp;
currentFollowUp=function(){
 if(deliveryRoutes[uiCase]?.[uiDeliveryMode]?.state==='development')return '';
 return composerPublishingFormats[uiCase]?composerAftercare(uiCase,uiDeliveryMode):previousComposerFollowUp();
};
carouselCancellationWorkaround=currentFollowUp;
deliveryModeLabel=function(key,platform){
 const unavailable=deliveryRoutes[uiCase]?.[key]?.state==='development';
 const label=key==='draft'?uiWord(platform==='wordpress'?'存到 WordPress 草稿':'存到 Meta 草稿',platform==='wordpress'?'WordPress draft':'Meta draft'):key==='schedule'?uiWord(platform==='facebook'?'Meta 原生排程':'SPS 定時發送',platform==='facebook'?'Meta-native schedule':'Send later via SPS'):key==='spsSchedule'?uiWord('SPS 定時發送','Send later via SPS'):uiWord('立即發布','Publish now');
 const caution=key==='publish'&&uiCase==='igStory';
 return label+(unavailable?(caution?uiWord(' · 暫不建議',' · Not recommended'):uiWord(' · 開發中',' · In development')):'');
};
schedulingExplanation=function(key){return uiWord(key==='wpArticle'?'SPS 會在指定時間把文章送到所選 WordPress 站點。':uiCases[key].platform==='instagram'?'Instagram 由 SPS 定時發送，排程不會預先出現在 Meta Calendar。':uiDeliveryMode==='spsSchedule'?'SPS 保存排程，到指定時間才送到 Facebook。':'Meta 原生排程會先送到 Facebook；SPS 定時發送則到指定時間才送出。',key==='wpArticle'?'SPS sends the article to the selected WordPress site at the scheduled time.':uiCases[key].platform==='instagram'?'SPS sends Instagram content when due. It does not appear in Meta Calendar in advance.':uiDeliveryMode==='spsSchedule'?'SPS holds the schedule and sends it to Facebook when due.':'Meta-native scheduling hands content to Facebook in advance. SPS scheduling sends it only when due.');};
const previousPublishingStageIndices=deliveryStageIndices;
deliveryStageIndices=function(steps,unavailable=false){
 if(!composerPublishingFormats[uiCase])return previousPublishingStageIndices(steps,unavailable);
 const save=Math.max(0,steps.findIndex(s=>/Save draft|Save Reel draft|Save Story draft|Save article/.test(s[lang]||'')));
 const delivery=uiCases[uiCase].steps.length;
 return unavailable?[0,save,steps.length-1]:[0,save,delivery,delivery+1,steps.length-1];
};
const previousComposerStageNavigation=deliveryStageNavigation;
deliveryStageNavigation=function(labels,route,unavailable,hasFollowUp=false){
 if(composerPublishingFormats[uiCase]&&!unavailable){
  labels=uiWord(['準備內容','保存內容','帳戶與時間','審批與確認','核對結果'],['Prepare content','Save content','Account & timing','Review & confirm','Verify result']);
  if(hasFollowUp&&hasSpsScheduleManagement(uiCases[uiCase].platform,uiDeliveryMode)){
   hasFollowUp=publishingAftercareSections.map(([id,zh,en,icon])=>({label:uiWord(zh,en),icon,target:`delivery-action-${id}`}));
  }else if(hasFollowUp&&uiDeliveryMode==='schedule'){
   hasFollowUp=[{label:uiWord('改期／取消／修改','Reschedule, cancel or edit'),icon:'calendar-clock',target:'delivery-follow-up'}];
  }
 }
 return previousComposerStageNavigation(labels,route,unavailable,hasFollowUp);
};
deliveryManagementGuide.updated='2026-12-09';
deliveryManagementGuide.rows[2].timing=['圖片／影片：在 SPS Calendar 管理原排程。純文字／Link Post：在 Publishing 取消。Reel：到 Retained deliveries 按 Cancel unsent destination。','Photos/video: manage the original item in SPS Calendar. Status/Link Post: cancel in Publishing. Reel: use Cancel unsent destination under Retained deliveries.'];
deliveryManagementGuide.rows[5].timing=['在 SPS Calendar 打開原排程，再改期或取消。確認修改後的時間或取消狀態。','Open the original schedule in SPS Calendar to change the time or cancel. Verify the updated time or cancellation.'];
deliveryManagementGuide.rows[5].editing=['先取消。Carousel 如有 Return Carousel to editing，可用它返回編輯。若單圖仍是 Approved、文案不能改，請 NML 協助；這個流程問題修復中。','Cancel first. Use Return Carousel to editing if offered. If a single image remains Approved and the caption is locked, ask NML for help; this workflow issue is being fixed.'];
deliveryManagementGuide.rows.push(
 {state:['WordPress · SPS 定時發送','WordPress · Timed SPS dispatch'],timing:['在原文章的 Manage delivery → Post details 按 Cancel job。未提供改期按鈕時，先取消，再設定新時間及重新審批。','On the original article, use Manage delivery → Post details → Cancel job. If there is no time-change control, cancel first, set the new time and get approval again.'],editing:['核對已取消，再在原 SPS 文章修改並按 Save article。再次排程前重新審批。','Verify cancellation, edit the original SPS article and select Save article. Obtain fresh approval before rescheduling.']},
 {state:['WordPress · 原站草稿或已公開','WordPress · Draft or published on the site'],note:['如需核對、修改或發布內容，請到原 WordPress 站點開啟同一篇文章。','To verify, edit or publish content, open the same article on its original WordPress site.']}
);
const composerRecoveryGuideBefore=deliveryRecoveryGuide;
deliveryRecoveryGuide=function(route,context={}){
 let html=composerRecoveryGuideBefore(route,context);
 if(context.platform||!composerPublishingFormats[uiCase])return html;
 html=html.replaceAll('../sps-ui-20261202/wp-manage-entry.jpg','../sps-publish-20261207/wpArticle-scheduled.png').replaceAll('../sps-ui-20261202/facebook-meta-scheduled.jpg','../sps-publish-20261207/fbSingle-meta-scheduled.png');
 return html;
};
