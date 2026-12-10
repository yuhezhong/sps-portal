// Only replace sequences backed by the corresponding current-interface captures.
const refreshedStep=(zh,en,file,targets)=>uiStep(zh,en,`../sps-ui-20261202/${file}.jpg`,targets);
const refreshedMediaStep=(zh,en,file,targets)=>uiStep(zh,en,`../sps-ui-20261203/${file}.jpg`,targets);
const refreshedFormats={
 fbSingle:['facebook','Facebook','Facebook'],
 fbMulti:['fb-multi','Facebook','Facebook'],
 fbVideo:['fb-video','Facebook','Facebook'],
 fbLink:['fb-link','Facebook Link Post','Facebook Link Post'],
 fbStatus:['fb-status','Facebook Status Post','Facebook Status Post'],
 fbReel:['fb-reel','Facebook Reel','Facebook Reel'],
 igSingle:['ig-single','Instagram image','Instagram image'],
 igCarousel:['carousel','Instagram Carousel','Instagram Carousel'],
 igReel:['ig-reel','Instagram Reel','Instagram Reel'],
 igStory:['ig-story','Instagram Story','Instagram Story'],
 wpArticle:['wp','WordPress Article','WordPress Article']
};
function refreshedPreparation(key){
 if(key==='fbReel')return [
  refreshedStep('在 Dashboard 按 New content。','In Dashboard, choose New content.','dashboard','New content'),
  refreshedMediaStep('在同一頁選 Page，使用 Choose content first，再選 Pillar 和 Facebook Reel 格式，按 Continue。','On the same screen, select the Page, use Choose content first, select the Pillar and Facebook Reel format, then Continue.','fb-reel-brand-setup','Page / Choose content first / Pillar / Format / Continue'),
  refreshedMediaStep('填 Caption 及所需標題，再按 Save draft。此頁先保存內容，MP4 要到 Studio 才上傳。','Enter Caption and an optional title, then Save draft. Save the content here first; upload the MP4 in Studio.','fb-reel-brand-new-save','Caption / Save draft'),
  refreshedMediaStep('保存成功後按 Open Facebook Reel，開啟剛保存的原草稿，不要按 Create another。','After successful saving, choose Open Facebook Reel to open that draft. Do not choose Create another.','fb-reel-brand-open','Open Facebook Reel'),
  refreshedMediaStep('在 Studio 按 Add media 開啟 Media 面板，再按 Add video。','In Studio, choose Add media to open the Media panel, then Add video.','fb-reel-brand-media-entry','Add media / Add video'),
  refreshedMediaStep('在影片選擇器按 Upload，選取有使用權的本機 MP4，等上傳完成。','In the video picker, choose Upload, select a rights-cleared local MP4 and wait for upload to complete.','fb-reel-brand-upload','Upload'),
  refreshedMediaStep('核對 Selected 顯示正確檔名，再按選擇器內的 Add video，把影片套用到本篇 Reel。只上傳到素材庫不等於已加入內容。','Verify the Selected filename, then choose Add video inside the picker to attach it to this Reel. Uploading to the library alone does not attach it.','fb-reel-brand-assign','Add video'),
  refreshedMediaStep('核對影片預覽及檔名，按 Save draft。Checking 或 Converting 期間可以先存私人草稿，但須等處理完成才送審；需要更換時才用 Replace video。','Check the video preview and filename, then Save draft. A private draft can be saved during Checking or Converting, but wait for processing to finish before review. Use Replace video only for a replacement.','fb-reel-brand-video-save','Replace video / Save draft'),
  refreshedMediaStep('開啟 Publishing，只勾選本次要交付的 Facebook Page，核對專頁名稱及編號，不要沿用不符的預設專頁。','Open Publishing and select only the intended Facebook Page. Verify its name and ID rather than accepting an incorrect default.','fb-reel-brand-destinations','Publishing / Selected Page'),
  refreshedMediaStep('核對影片已完成處理、文案及使用權，再按 Send for review。若按鈕停用，先查看影片處理狀態，不要重複上傳。','Check that video processing is complete and verify the copy and usage rights, then Send for review. If disabled, check video processing before uploading again.','fb-reel-brand-review','Publishing / Send for review'),
  refreshedMediaStep('由有權限的審批者核對影片、文案及專頁；確認素材可用後，勾選使用權確認，再按 Approve in SPS。批准本身不會交付。','An authorised reviewer checks the video, copy and Page. Confirm usage clearance and choose Approve in SPS. Approval alone does not deliver the Reel.','fb-reel-brand-approve','I confirm that this video is cleared for use. / Approve in SPS')
 ];
 if(key==='fbVideo')return [
  refreshedStep('在 Dashboard 按 New content。','In Dashboard, choose New content.','dashboard','New content'),
  refreshedMediaStep('在同一頁選 Page，使用 Choose content first，再選 Pillar 和 Facebook 格式，按 Continue。單支影片會進入 Facebook Video 模式。','On the same screen, select the Page, use Choose content first, select the Pillar and Facebook format, then Continue. One video uses Facebook Video mode.','fb-video-setup','Page / Choose content first / Pillar / Format / Continue'),
  refreshedMediaStep('填 Caption，按 Add item，再在該項目按 Upload media，選一支影片。不要混入圖片或加入第二支影片。','Enter Caption, choose Add item and Upload media within that item, then select one video. Do not mix photos or add a second video.','fb-video-upload','Caption / Add item / Upload media'),
  refreshedMediaStep('等待上傳及檔案檢查完成，核對影片檔名，再按 Save draft。Checking 或 Saving 期間不要重複上傳或提交。','Wait for upload and file checks, verify the video filename, then Save draft. Do not upload or submit again while Checking or Saving.','fb-video-save','Video filename / Save draft'),
  refreshedMediaStep('保存成功後按 Open Facebook，開啟剛保存的內容，不要按 Create another 重建。','After successful saving, choose Open Facebook to open that saved content. Do not recreate it with Create another.','fb-video-open','Open Facebook'),
  refreshedMediaStep('確認 Output format 是 Facebook Video，核對 Media 的 Ready 狀態及影片預覽。只有需要更換時才用 Replace video；之後開啟 Publishing。','Confirm Output format is Facebook Video and verify Ready in Media and the video preview. Use Replace video only for a replacement, then open Publishing.','fb-video-studio','Output format / Replace video / Publishing'),
  refreshedMediaStep('在 Post destinations 只勾選本次需要的專頁，核對名稱及編號，檢查文案、影片和使用權，再按 Send for review。','In Post destinations, select only the intended Page and verify its name and ID. Check copy, video and rights, then Send for review.','fb-video-review','Selected Page / Send for review'),
  refreshedMediaStep('由有權限的審批者核對影片、文案及專頁，再按 Approve output。批准本身不會發布。','An authorised reviewer checks the video, copy and Page, then chooses Approve output. Approval itself does not publish.','fb-video-approve','Approve output')
 ];
 if(key==='fbMulti')return [
  refreshedStep('在 Dashboard 按 New content。','In Dashboard, choose New content.','dashboard','New content'),
  refreshedMediaStep('在同一頁選 Page，使用 Choose content first，再選 Pillar 和 Facebook 格式，按 Continue。圖片數量會決定進入單圖或多圖模式。','On the same screen, select the Page, use Choose content first, select the Pillar and Facebook format, then Continue. The image count determines single-photo or multi-photo mode.','fb-multi-setup','Page / Choose content first / Pillar / Format / Continue'),
  refreshedMediaStep('填整篇 Caption，按 Add item，再在該項目按 Upload media 選第一張圖片，等待上傳完成。','Enter the post Caption, choose Add item, then Upload media within that item for the first image. Wait for upload to finish.','fb-multi-upload-entry','Caption / Add item / Upload media'),
  refreshedMediaStep('再次按 Add item，在新項目的 Upload media 加入下一張圖片。逐張重複，核對每個檔名；一篇最多 15 張圖片，不要混入影片或留下空白項目。','Choose Add item again and Upload media within the new item for the next image. Repeat and check each filename. A post supports up to 15 photos; do not mix video or retain empty items.','fb-multi-second-upload','Add item / Upload media'),
  refreshedMediaStep('用 Move up 調整次序，核對圖片數量及順序後按 Save draft。等待保存成功，不要重複提交。','Use Move up to order photos. Verify the count and order, then Save draft and wait for successful saving without resubmitting.','fb-multi-order','Move up / Save draft'),
  refreshedMediaStep('保存成功後按 Open Facebook，進入剛保存內容的 Studio，不要按 Create another 重建。','After successful saving, choose Open Facebook to enter that saved content in Studio. Do not choose Create another to recreate it.','fb-multi-open','Open Facebook'),
  refreshedMediaStep('確認 Output format 是 Facebook Multiple Photos，用 Next photo 逐張核對。需要調整時開啟 Media，使用 Move media 控制排序，保存素材後再核對次序。','Confirm Output format is Facebook Multiple Photos and use Next photo to inspect every image. For changes, open Media, use the Move media controls and save media before checking the order again.','fb-multi-studio','Next photo / Media / Move media 2 up'),
  refreshedMediaStep('開啟 Publishing，在 Post destinations 只勾選本次需要的專頁，核對名稱及編號。檢查所有圖片及使用權，再按 Send for review。','Open Publishing and select only the intended Page in Post destinations. Verify its name and ID, check every image and its rights, then Send for review.','fb-multi-review','Publishing / Nml Spa / Send for review'),
  refreshedMediaStep('由有權限的審批者核對專頁、整篇文案和所有圖片，再按 Approve output。批准本身不會發布。','An authorised reviewer checks the Page, post copy and all photos, then chooses Approve output. Approval itself does not publish.','fb-multi-approve','Approve output')
 ];
 const [prefix,format,open]=refreshedFormats[key];
 const S=refreshedStep;
 const steps=[
  S('在 Dashboard 按 New content。','In Dashboard, choose New content.','dashboard','New content'),
  S(`在同一頁選 Page，使用 Choose content first，再選 Pillar 和 ${format} 格式，按 Continue。`,`On the same screen, select the Page, use Choose content first, select the Pillar and ${format} format, then Continue.`,prefix+'-setup','Page / Choose content first / Pillar / Format / Continue')
 ];
 if(key==='fbSingle'||key==='igSingle')steps.push(S('填 Caption，按 Upload image 選本機圖片。等上傳完成，核對預覽及檔名，按需要補 Alt text。','Enter the Caption and use Upload image to select a local image. Wait for upload, check the preview and filename, and add Alt text as needed.',prefix+'-editor','Caption / Upload image'));
 if(key==='fbLink')steps.push(S('填 Caption 及獨立的 Website URL，核對連結卡。Caption 裡的網址不能代替 Website URL。','Enter Caption and the separate Website URL, then check the link card. A URL in Caption does not replace Website URL.','fb-link-editor','Caption / Website URL'));
 if(key==='fbStatus')steps.push(S('填 Caption，再選所需背景顏色或 None，核對文字預覽。','Enter the Caption, choose the required background colour or None, then check the text preview.','fb-status-editor','Caption / Purple'));
 if(key==='fbReel'||key==='igReel')steps.push(S(key==='igReel'?'填 Caption，按 Upload video 上傳影片；用 Upload cover image 加入 JPEG 封面。等上傳完成，核對影片和封面。':'填 Caption，按 Upload video 上傳影片；等上傳完成並核對檔名。',key==='igReel'?'Enter Caption, use Upload video for the video and Upload cover image for a JPEG cover. Wait for uploads and check both assets.':'Enter Caption and use Upload video to upload the video. Wait for upload and check its filename.',prefix+'-editor',key==='igReel'?'Caption / Upload video / Upload cover image':'Caption / Upload video'));
 if(key==='igCarousel')steps.push(
  S('填整篇 Caption，按 Upload Carousel images 選取多張圖片。等全部上傳完成，再核對每頁圖片及替代文字。','Enter the post Caption and select the images with Upload Carousel images. Wait for every upload, then check each slide and its Alt text.','carousel-upload','Caption / Upload Carousel images'),
  S('用 Move up 調整頁面次序，核對沒有漏頁、重複或空白 item。','Use Move up to order slides. Check for missing, duplicate or empty items.','carousel-order','Move up')
 );
 if(key==='igStory')steps.push(
  S('按 Add frame 新增一格。Story 的可見文字及貼紙須先製作在素材內。','Choose Add frame. Render visible Story text and stickers into the media first.','ig-story-add-frame','Add frame'),
  S('在該 frame 按 Upload media 選圖片或影片，等上傳完成。需要多格時重複新增及上傳，再核對次序。Frame label 只供內部識別。','Within the frame, use Upload media and wait for upload. Repeat for additional frames and check their order. Frame label is internal only.','ig-story-upload','Upload media')
 );
 if(key==='wpArticle')steps.push(
  S('填 Title、Excerpt 及 Article body。段落之間留空行，方便安排內文圖片。','Fill Title, Excerpt and Article body. Separate paragraphs with blank lines for inline-image placement.','wp-body','Title / Excerpt / Article body'),
  S('按 Upload hero image 選封面，等上傳完成，核對檔名並填所需 Alt text。Hero 不會代替內文圖片。','Use Upload hero image, wait for upload, check the filename and complete the required Alt text. The hero does not replace inline images.','wp-hero','Upload hero image'),
  S('按 Upload inline images，可一次選取多張內文圖片，等全部上傳完成。','Use Upload inline images to select one or more body images, then wait for all uploads.','wp-inline-upload','Upload inline images'),
  S('為每張內文圖填 Alt text；在 Place inline image 選放在第幾段後、文章開頭或結尾，逐張核對。','Complete Alt text for every inline image. In Place inline image, select a paragraph position, the start or the end, and check each image.','wp-inline-placement','Alt text / Place inline image')
 );
 steps.push(
  S('確認內容及素材均已完成上傳，再按 Save draft。等待保存成功，不要重複提交。','Check that content and uploads are complete, then Save draft. Wait for success without resubmitting.',key==='igCarousel'?'carousel-order':prefix+'-save','Save draft'),
  S(`保存成功後按 Open ${open}，進入剛保存內容的 Studio。`,`After successful saving, choose Open ${open} to enter that saved content in Studio.`,prefix+'-open',`Open ${open}`)
 );
 if(key==='igCarousel')steps.push(S('在 Media 用 Next slide 逐頁核對圖片、頁數和次序。','In Media, use Next slide to inspect every slide, the count and order.','carousel-studio','Media / Next slide'));
 if(key==='fbReel')steps.push(S('在 Media 核對影片預覽及 Ready 狀態。只有需要更換影片時才用 Replace video，不要重複上傳已加入的影片。','In Media, check the video preview and Ready status. Use Replace video only when a replacement is needed; do not upload the attached video again.','fb-reel-ready','Media / Replace video'));
 if(key==='igReel')steps.push(S('在 Media 核對影片 Ready、封面和 Caption。需要更換時才用 Replace video 或 Replace cover，修改後按 Save Reel draft。','In Media, check Ready, the cover and Caption. Use Replace video or Replace cover only for changes, then Save Reel draft.','ig-reel-ready','Replace video / Replace cover / Save Reel draft'));
 if(key==='wpArticle')return [...steps,...refreshedWordPressSettings()];
 if(key==='fbSingle')steps.push(
  S('若 Publishing 要求圖片提示，按 Image settings，展開 Artwork prompt。現成圖片不要按 Generate image。','If Publishing requires an image prompt, choose Image settings and expand Artwork prompt. Do not choose Generate image for finished artwork.','facebook-image-settings-entry','Image settings'),
  S('在 Post artwork prompt 說明使用已上傳的原圖，再按 Save draft，等待保存完成。','In Post artwork prompt, state that the uploaded original is to be used, then Save draft and wait for completion.','facebook-image-prompt','Post artwork prompt / Save draft'),
  S('開啟 Publishing，只選本次需要的 Facebook Page，核對內容及使用權，再按 Send for review。','Open Publishing, select only the intended Facebook Page, check the content and rights, then Send for review.','facebook-review','Publishing / Send for review'),
  S('由有權限的審批者核對內容、素材及目的地，再按 Approve output。批准本身不會發布。','An authorised reviewer verifies the content, media and destination, then chooses Approve output. Approval itself does not publish.','facebook-approve','Approve output')
 );
 if(key==='fbReel')steps.push(
  S('開啟 Publishing，只保留本次需要的 Facebook Page，核對影片 Ready、文字及使用權，再按 Send for review。','Open Publishing, keep only the intended Facebook Page, verify the video is Ready, check the copy and rights, then Send for review.','fb-reel-review','Publishing / Send for review'),
  S('由有權限的審批者核對影片、文字和專頁；確認影片已獲授權後，勾選使用權確認，再按 Approve in SPS。批准不會發布。','An authorised reviewer checks the video, message and Page. After confirming usage rights, check the clearance confirmation and choose Approve in SPS. Approval does not publish.','fb-reel-approve','I confirm that this video is cleared for use. / Approve in SPS')
 );
 if(key==='fbLink')steps.push(refreshedMediaStep('開啟 Publishing，重新核對 Facebook Page 名稱及編號，不能只沿用預設專頁。核對已保存的文案、網址和使用權，由有權限的審批者按 Approve Link Post。批准不會公開發布。','Open Publishing and recheck the Facebook Page name and ID rather than accepting the default. Verify the saved copy, URL and rights. An authorised reviewer chooses Approve Link Post. Approval does not publish.','fb-link-approve-current','Facebook Page / Approve Link Post'));
 if(key==='fbStatus')steps.push(
  S('開啟 Publishing，選正確 Facebook Page，核對文字及背景，再按 Send for review。','Open Publishing, select the intended Facebook Page, check the text and background, then Send for review.','fb-status-review','Facebook Page / Send for review'),
  refreshedMediaStep('由有權限的審批者核對專頁、文案及背景，再按 Approve Status Post。','An authorised reviewer checks the Page, message and background, then chooses Approve Status Post.','fb-status-approve-current','Approve Status Post')
 );
 if(key==='igSingle')steps.push(
  S('開啟 Publishing，在 Post destinations 只勾選本次要交付的帳戶，核對帳戶名稱及編號。不要沿用不符的預設帳戶。','Open Publishing and select only the intended accounts in Post destinations. Check each account name and ID instead of accepting an incorrect default.','ig-single-destinations','Publishing / nml_spa'),
  S('選所需 Timing。若分開送審，在 Publishing 按 Send for review，等待送審完成。','Select the required Timing. For separate review, choose Send for review in Publishing and wait for submission to complete.','ig-single-submit','Publishing / Send for review'),
  S('由有權限的審批者核對文字、素材、目的地及使用權，再按 Approve output。批准本身不會發布。','An authorised reviewer checks copy, media, destination and rights, then chooses Approve output. Approval itself does not publish.','ig-single-approve','Approve output')
 );
 if(key==='igCarousel')steps.push(refreshedMediaStep('開啟 Publishing，在 Post destinations 只保留本次需要的帳戶，核對名稱及編號。逐頁檢查圖片、次序及使用權，再選發布或排程方式。','Open Publishing, keep only the intended accounts in Post destinations and verify their names and IDs. Check every slide, its order and rights before choosing the delivery timing.','carousel-destinations','Publishing / nml_spa'));
 if(key==='igReel'||key==='igStory')steps.push(refreshedMediaStep(
  '開啟 Publishing，在 Post destinations 只勾選本次需要的 Instagram 帳戶，核對名稱及編號。接著選擇發布或排程方式，再核對目的地及審批。',
  'Open Publishing and select only the intended Instagram account in Post destinations. Check its name and ID before choosing the delivery timing and reviewing destination approval.',
  key==='igReel'?'ig-reel-nml-review':'ig-story-nml-destinations','Publishing / nml_spa'
 ));
 return steps;
}
function refreshedWordPressSettings(){
 const S=refreshedStep;
 return [
  S('需要替換主圖時，在 Media 按 Replace featured image。','To replace the hero, open Media and choose Replace featured image.','wp-studio-hero','Media / Replace featured image'),
  S('在選擇器用 Upload 或選已有圖片，核對 Selected image，再按下方 Replace featured image 套用；只上傳到素材庫不等於已替換。','Use Upload or select a library image, check Selected image and use the lower Replace featured image button to apply it. Uploading to the library alone does not replace the hero.','wp-hero-picker','Upload / Selected image / Replace featured image'),
  S('核對主圖及文章，再按 Save article。沒有更換主圖時可直接保留原圖。','Check the hero and article, then Save article. Keep the existing hero when no replacement is needed.','wp-insert-image-entry','Save article'),
  S('需要在 Studio 補內文圖時，先把游標放在文章所需位置，再按文章工具列的 Insert image。','To add a body image in Studio, place the cursor at the intended position and choose Insert image in the article toolbar.','wp-insert-image-entry','Insert image'),
  S('選已有圖片時按該圖的 Insert。外部圖片則填 External image URL、Source page URL、Alt text 和 Rights status，再按 Insert external image。','For an available image, choose its Insert button. For an external image, complete External image URL, Source page URL, Alt text and Rights status, then Insert external image.','wp-insert-image','Insert / External image URL / Source page URL / Alt text / Rights status / Insert external image'),
  S('回到文章核對圖片位置及原有圖片，再按 Save article，等待保存完成。','Back in the article, check image placement and the existing images, then Save article and wait for completion.','wp-insert-image-entry','Save article'),
  S('在 Details 按需要填 SEO title、Article slug、Focus keyword 和 SEO description；修改文章資料後按 Save article。','In Details, complete SEO title, Article slug, Focus keyword and SEO description as needed, then Save article.','wp-details-seo','Details / SEO title / Article slug / Focus keyword / SEO description'),
  S('開啟 Publishing，先選正確 WordPress site and delivery route，再設定分類；各站的分類 ID 不可互相套用。','Open Publishing and select the correct WordPress site and delivery route before setting categories. Category IDs are site-specific.','wp-publishing-route','Publishing / WordPress site and delivery route'),
  S('在 WordPress categories 搜尋並選既有分類，核對名稱及 #ID。按需要設定 Additional publish tags 及 WordPress author override；沒有要求就保留站點設定。','Search and select existing WordPress categories and verify their names and #IDs. Set Additional publish tags and WordPress author override only as required; otherwise retain site settings.','wp-category','WordPress categories / Additional publish tags / WordPress author override'),
  S('需要交付主圖時，Featured image source 選 Use article hero。使用既有 WordPress 圖片時核對站點及圖片 ID；WordPress slug 保留文章 slug，或按需要指定另一個。','To deliver the hero, set Featured image source to Use article hero. Verify the site and image ID when using an existing WordPress image. Retain the article slug or specify a different WordPress slug as required.','wp-image-source','WordPress slug / Featured image source'),
  S('需要調整站點參數時，展開 Site-specific settings。','To change site-specific options, expand Site-specific settings.','wp-site-settings-entry','Site-specific settings'),
  S('在右側面板往下捲動，按需要設定 Article password、In-article ads 及 WordPress publication date。文章日期不是未來排程時間。','Scroll down within the right panel and set Article password, In-article ads and WordPress publication date only as required. The article date is not a future delivery schedule.','wp-site-options-a','Article password / In-article ads / WordPress publication date'),
  S('繼續往下核對 Sales article、Table of contents 及 Prevent article overwrite 等站點參數；按需求保留預設，不要全部開啟。','Continue down to check options including Sales article, Table of contents and Prevent article overwrite. Retain defaults unless changes are required.','wp-site-options-b','Sales article / Table of contents / Prevent article overwrite'),
  S('核對 Publish status 和 Timing，按 Save publishing settings。這與 Save article 不同：文章及發布設定都要保存，才進入審核與交付。','Check Publish status and Timing, then Save publishing settings. This is separate from Save article: save both article content and publishing settings before review and delivery.','wp-save-publishing','Publish status / Timing / Save publishing settings')
 ];
}
for(const key of Object.keys(refreshedFormats)){
 const previous=uiCases[key].steps;
 const next=refreshedPreparation(key);
 for(const route of Object.values(deliveryRoutes[key])){
  let shared=0;
  while(shared<previous.length&&route.steps[shared]===previous[shared])shared++;
  if(shared>=4)route.steps=[...next,...route.steps.slice(shared).filter(step=>!previous.includes(step))];
 }
 uiCases[key].steps=next;
}
deliveryRoutes.fbSingle.publish=currentRoute([
 ...uiCases.fbSingle.steps,
 refreshedStep('Timing 選 Publish now，核對 Post destinations，再按 Review destinations。','Set Timing to Publish now, verify Post destinations, then Review destinations.','facebook-publish','Timing / Review destinations'),
 refreshedMediaStep('在 Approve and publish 核對專頁名稱、編號及保存版本。確定要立即公開時，才按 Confirm approval and publication。','In Approve and publish, check the Page name, ID and saved revision. Choose Confirm approval and publication only when ready to publish publicly.','fb-photo-confirm-publish','Confirm approval and publication'),
 refreshedMediaStep('在 Publishing 核對同一目的地為 Published，再按 Open Facebook post 檢查原貼文；結果未明時不要重送。','In Publishing, verify Published for the same destination, then Open Facebook post to inspect the original. Do not resend an unresolved delivery.','fb-photo-published','Open Facebook post')
]);
deliveryRoutes.fbMulti.publish=currentRoute([
 ...uiCases.fbMulti.steps,
 refreshedMediaStep('Timing 選 Publish now，核對只選取所需專頁，再按 Review destinations。','Set Timing to Publish now, verify that only the intended Page is selected, then Review destinations.','fb-multi-publish','Review destinations'),
 refreshedMediaStep('在 Approve and publish 核對專頁名稱、編號、保存版本及圖片數量。確認要立即公開時，才按 Confirm approval and publication。','In Approve and publish, check the Page name and ID, saved revision and photo count. Choose Confirm approval and publication only when ready to publish publicly.','fb-multi-confirm-publish','Confirm approval and publication'),
 refreshedMediaStep('開啟 Activity，展開同一專頁的 Published 回執，核對 Facebook Page post ID 及各張 Photo ID。用 Copy ID 複製整篇編號，Open published post 檢查原文案、圖片數量與次序；結果未明時不要重送。','Open Activity and expand the Published receipt for the same Page. Verify the Facebook Page post ID and each Photo ID. Use Copy ID for the post identifier and Open published post to check the original text, photo count and order. Do not resend an unresolved delivery.','fb-multi-published','Activity / Copy ID / Open published post')
]);
deliveryRoutes.fbMulti.spsSchedule=currentRoute([
 ...uiCases.fbMulti.steps,
 refreshedMediaStep('Timing 選 Schedule via SPS，填香港日期及時間，再按 Review destinations。','Set Timing to Schedule via SPS, enter the Hong Kong date and time, then Review destinations.','fb-multi-schedule','Timing / Scheduled time / Review destinations'),
 refreshedMediaStep('在 Approve and schedule 核對專頁名稱、編號、保存版本、時間及 SPS 排程方式，再按 Confirm approval and schedule。','In Approve and schedule, verify the Page name and ID, saved revision, time and SPS schedule owner, then Confirm approval and schedule.','fb-multi-confirm-schedule','Confirm approval and schedule'),
 refreshedMediaStep('核對原目的地顯示 Scheduled。管理這筆工作用 Manage delivery，查看回執用 View Activity；不要另建貼文。','Verify Scheduled for the original destination. Use Manage delivery for that job or View Activity for its receipt; do not create another post.','fb-multi-scheduled','Manage delivery / View Activity')
]);
for(const mode of ['schedule','draft'])deliveryRoutes.fbMulti[mode]={
 state:'development',
 result:[`開發中：此 SPS 介面暫未提供多圖 ${mode==='schedule'?'Meta 原生排程':'Meta 草稿'}入口。`,`In development: this SPS interface does not currently expose multi-photo ${mode==='schedule'?'Meta-native scheduling':'Meta draft delivery'}.`],
 note:['請保留 SPS 草稿。Schedule via SPS 是另一種交付方式，不會在 Meta 預先建立排程。','Retain the SPS draft. Schedule via SPS is a separate mode and does not create a schedule in Meta ahead of time.'],
 steps:[...uiCases.fbMulti.steps,refreshedMediaStep('在 Publishing 核對所選專頁及 Timing。沒有 Schedule in Meta 或 Send to Meta as draft 時，先保留 SPS 草稿；不要用 Publish now 代替。','In Publishing, check the selected Page and Timing. If Schedule in Meta or Send to Meta as draft is absent, retain the SPS draft. Do not substitute Publish now.','fb-multi-meta-choices-current','Selected Page / Timing')]
};
for(const mode of ['schedule','draft'])deliveryRoutes.fbLink[mode]={
 state:'development',
 result:[`開發中：此 SPS 介面暫未提供 Link Post ${mode==='schedule'?'排程':'Meta 草稿'}入口。`,`In development: this SPS interface does not currently expose Link Post ${mode==='schedule'?'scheduling':'Meta draft delivery'}.`],
 note:['Save draft 只保存 SPS 草稿，不會在 Facebook 建立草稿或排程。','Save draft saves an SPS draft only; it does not create a Facebook draft or schedule.'],
 steps:[...uiCases.fbLink.steps,refreshedMediaStep('在 Publishing 核對所選專頁及 Timing。只有 Publish now 時，請保留 SPS 草稿並聯絡 NML；不要為了建立草稿或排程而按立即發布。','In Publishing, check the selected Page and Timing. If only Publish now is offered, retain the SPS draft and contact NML. Do not publish immediately as a substitute for a draft or schedule.','fb-link-modes-choices-current','Selected Page / Timing')]
};
const reelDeliveryCheck=refreshedMediaStep('若顯示 Handoff needs verification，按 Check Meta delivery 核對原工作，等待結果更新。不要重新建立交付；View Activity 可查看原回執。','If Handoff needs verification appears, choose Check Meta delivery for the original job and wait for its updated result. Do not create another delivery. View Activity opens the original receipt.','fb-reel-brand-check-draft','Check Meta delivery / View Activity');
deliveryRoutes.fbReel.draft=currentRoute([
 ...uiCases.fbReel.steps,
 refreshedMediaStep('Timing 選 Send to Meta as draft，核對只選取所需專頁，再按 Review destinations。若全部選項停用，請保留 SPS 草稿並聯絡 NML 開通所需專頁，不要改投其他專頁。','Set Timing to Send to Meta as draft, verify that only the intended Page is selected, then Review destinations. If every option is disabled, retain the SPS draft and contact NML to enable the intended Page; do not substitute another Page.','fb-reel-brand-draft-entry','Timing / Review destinations'),
 refreshedMediaStep('在 Send Reel as Meta draft 核對專頁、版本及文案，再按 Confirm draft。這會建立尚未公開的 Meta 草稿，不是只保存在 SPS。','In Send Reel as Meta draft, verify the Page, revision and copy, then Confirm draft. This creates an unpublished Meta draft, not just an SPS draft.','fb-reel-brand-confirm-draft','Confirm draft'),
 reelDeliveryCheck,
 refreshedMediaStep('等待同一專頁顯示 Draft in Meta，核對 Facebook Reel video ID。用 Copy ID 保留編號，View Activity 查看原回執。Reference only 是回執資料，不能當成已公開或仍有效的排程。','Wait for Draft in Meta for the same Page and verify the Facebook Reel video ID. Use Copy ID to retain the ID and View Activity for the receipt. Reference only is retained receipt data, not proof of publication or an active schedule.','fb-reel-brand-draft-receipt','Copy ID / View Activity')
]);
deliveryRoutes.fbReel.publish=currentRoute([
 ...uiCases.fbReel.steps,
 refreshedMediaStep('Timing 選 Publish now，核對只選取所需專頁，再按 Review destinations。','Set Timing to Publish now, verify that only the intended Page is selected, then Review destinations.','fb-reel-brand-publish-entry','Timing / Review destinations'),
 refreshedMediaStep('在 Approve and publish 核對專頁名稱、編號、保存版本及文案。確定要立即公開時才按 Confirm approval and publication。','In Approve and publish, check the Page name and ID, saved revision and copy. Choose Confirm approval and publication only when ready to publish publicly.','fb-reel-brand-confirm-publish','Confirm approval and publication'),
 reelDeliveryCheck,
 refreshedMediaStep('等待同一專頁顯示 Published，再按 View Facebook Reel 檢查原專頁、公開狀態、影片及文案。View Activity 可查看原工作；結果未明時不要重送。','Wait for Published for the same Page, then View Facebook Reel and inspect the original Page, public visibility, video and copy. View Activity opens the job receipt; do not resend an unresolved delivery.','fb-reel-brand-published','View Facebook Reel / View Activity')
]);
deliveryRoutes.fbReel.schedule=currentRoute([
 ...uiCases.fbReel.steps,
 refreshedMediaStep('Timing 選 Schedule in Meta，填 Scheduled time 的香港日期及時間，核對輸入值後按 Review destinations。','Set Timing to Schedule in Meta, enter the Hong Kong date and time in Scheduled time, verify the entered value, then Review destinations.','fb-reel-brand-schedule-entry','Timing / Scheduled time · Asia/Hong_Kong / Review destinations'),
 refreshedMediaStep('在 Approve and schedule 核對專頁名稱、編號、內容版本、香港時間及 Meta 排程方式，再按 Confirm approval and schedule。','In Approve and schedule, verify the Page name and ID, saved revision, Hong Kong time and Meta schedule owner, then Confirm approval and schedule.','fb-reel-brand-confirm-schedule','Confirm approval and schedule'),
 reelDeliveryCheck,
 refreshedMediaStep('等待同一專頁顯示 Scheduled in Meta，核對 Video ID、香港時間及 Meta。用 Check publication status 更新原工作狀態，View Activity 查看原回執；排程成功不等於已公開。','Wait for Scheduled in Meta for the same Page. Verify the Video ID, Hong Kong time and Meta owner. Check publication status refreshes the original job; View Activity opens its receipt. A schedule is not public publication.','fb-reel-brand-scheduled','Check publication status / View Activity')
]);
deliveryRoutes.fbVideo.publish=currentRoute([
 ...uiCases.fbVideo.steps,
 refreshedMediaStep('Timing 選 Publish now，核對只選取所需專頁，再按 Review destinations。','Set Timing to Publish now, verify that only the intended Page is selected, then Review destinations.','fb-video-publish','Timing / Review destinations'),
 refreshedMediaStep('在 Approve and publish 核對專頁名稱、編號、保存版本及文案。確認要立即公開時，才按 Confirm approval and publication。','In Approve and publish, check the Page name and ID, saved revision and copy. Choose Confirm approval and publication only when ready to publish publicly.','fb-video-confirm-publish','Confirm approval and publication'),
 refreshedMediaStep('在 Activity 展開同一專頁的 Published 回執，核對 Facebook video ID。Copy ID 可複製影片編號，Open Publishing 返回交付面板。Queued 或 Delivery held 不等於發布完成，結果未明時不要重送。','In Activity, expand the Published receipt for the same Page and verify the Facebook video ID. Copy ID copies the video identifier; Open Publishing returns to delivery. Queued or Delivery held does not mean publication is complete. Do not resend an unresolved delivery.','fb-video-published','Copy ID / Open Publishing')
]);
deliveryRoutes.fbVideo.spsSchedule=currentRoute([
 ...uiCases.fbVideo.steps,
 refreshedMediaStep('Timing 選 Schedule via SPS，填香港日期及時間，再按 Review destinations。','Set Timing to Schedule via SPS, enter the Hong Kong date and time, then Review destinations.','fb-video-schedule','Timing / Scheduled time · Hong Kong (UTC+08:00) / Review destinations'),
 refreshedMediaStep('在 Approve and schedule 核對專頁名稱、編號、保存版本、時間及 SPS 排程方式，再按 Confirm approval and schedule。','In Approve and schedule, verify the Page name and ID, saved revision, time and SPS schedule owner, then Confirm approval and schedule.','fb-video-confirm-schedule','Confirm approval and schedule'),
 refreshedMediaStep('到 Activity 核對同一專頁的原工作顯示 Scheduled。需要管理時間或取消時返回 Publishing；這是 SPS 定時發送，不是 Meta 原生排程。','In Activity, verify Scheduled for the original job and same Page. Return to Publishing to manage time or cancellation. This is timed SPS dispatch, not Meta-native scheduling.','fb-video-scheduled','Scheduled / Publishing')
]);
deliveryRoutes.fbLink.publish=currentRoute([
 ...uiCases.fbLink.steps,
 refreshedMediaStep('在 Publishing 再次核對 Facebook Page、文案及完整網址，再按 Review destinations。','In Publishing, recheck the Facebook Page, message and complete URL, then Review destinations.','fb-link-publish-current','Review destinations'),
 refreshedMediaStep('在 Approve and publish 核對專頁名稱、編號、保存版本及完整網址。確認要立即公開時，才按 Confirm approval and publication。','In Approve and publish, check the Page name and ID, saved revision and complete URL. Choose Confirm approval and publication only when ready to publish publicly.','fb-link-confirm-current','Confirm approval and publication'),
 refreshedMediaStep('開啟 Activity，展開同一目的地的發布回執，核對 Published、Facebook Page post ID 及網址。Copy ID 可複製完整編號；按 Open published post 檢查原貼文和連結卡。尚未更新時可刷新原頁面，結果未明時不要重送。','Open Activity and expand the receipt for the same destination. Verify Published, the Facebook Page post ID and URL. Use Copy ID for the complete identifier and Open published post to check the original message and link card. Refresh the original page if its state has not updated; do not resend an unresolved delivery.','fb-link-published-current','Activity / Copy ID / Open published post')
]);
deliveryRoutes.fbSingle.spsSchedule=currentRoute([
 ...uiCases.fbSingle.steps,
 refreshedStep('Timing 選 Schedule via SPS，填香港日期和時間，再按 Review destinations。','Set Timing to Schedule via SPS, enter the Hong Kong date and time, then Review destinations.','facebook-sps-schedule','Timing / Scheduled time / Review destinations'),
 refreshedStep('在確認視窗核對專頁、日期時間及排程方式，再按 Schedule via SPS。','In the dialog, check the Page, date, time and schedule owner, then Schedule via SPS.','facebook-confirm-sps-schedule','Schedule via SPS'),
 refreshedStep('在原貼文核對 Scheduled 及目的地；需要管理原工作時按 Manage delivery，查看回執則按 View Activity。','Verify Scheduled and the destination on the original post. Use Manage delivery for that job or View Activity for its receipt.','facebook-sps-scheduled','Manage delivery / View Activity')
]);
deliveryRoutes.fbSingle.schedule=currentRoute([
 ...uiCases.fbSingle.steps,
 refreshedStep('Timing 選 Schedule in Meta，填香港日期及時間，再按 Review destinations。','Set Timing to Schedule in Meta, enter the Hong Kong date and time, then Review destinations.','facebook-meta-schedule','Timing / Scheduled time / Review destinations'),
 refreshedStep('在確認視窗核對專頁、版本、時間及排程方式，再按 Schedule in Meta。','In the confirmation dialog, check the Page, revision, time and schedule owner, then Schedule in Meta.','facebook-confirm-meta-schedule','Schedule in Meta'),
 refreshedStep('等待建立完成，在原貼文按 Manage delivery，核對同一目的地的交付。','Wait for creation to complete, then choose Manage delivery on the original post for the intended destination.','facebook-meta-scheduled','Manage delivery / View Activity'),
 refreshedStep('按 Manage Meta post 開啟原 Meta 物件的管理工具。','Choose Manage Meta post to open management tools for the original Meta object.','facebook-meta-manage-entry','Manage Meta post'),
 refreshedStep('按 Refresh from Meta，核對已驗證的排程狀態、專頁及時間。只看 SPS 的 Scheduled 不足以確認 Meta 排程。','Choose Refresh from Meta and check the verified schedule state, Page and time. SPS Scheduled alone does not confirm a Meta schedule.','facebook-meta-verified','Refresh from Meta')
]);
deliveryRoutes.fbStatus.publish=currentRoute([
 ...uiCases.fbStatus.steps,
 refreshedMediaStep('Timing 選 Publish now，只保留本次需要的專頁，再按 Review destinations。','Set Timing to Publish now, keep only the intended Page, then Review destinations.','fb-status-publish-current','Review destinations'),
 refreshedMediaStep('在 Approve and publish 核對專頁、保存版本、文字及背景，確認要立即公開時才按 Confirm approval and publication。','In Approve and publish, check the Page, saved revision, text and background. Choose Confirm approval and publication only when ready to publish publicly.','fb-status-confirm-current','Confirm approval and publication'),
 refreshedMediaStep('等待同一目的地顯示 Published，再按 Open Facebook post，核對原貼文的文字及背景；結果未明時不要重送。','Wait for Published on the same destination, then Open Facebook post and check the original text and background. Do not resend an unresolved delivery.','fb-status-published-current','Open Facebook post')
]);
deliveryRoutes.fbStatus.schedule=currentRoute([
 ...uiCases.fbStatus.steps,
 refreshedStep('Timing 選 Schedule in Meta，填香港日期和時間，再按 Schedule in Meta。','Set Timing to Schedule in Meta, enter the Hong Kong date and time, then Schedule in Meta.','fb-status-schedule','Timing / Date and time · Asia/Hong_Kong / Schedule in Meta'),
 refreshedStep('核對專頁、文字、背景及時間，再按 Confirm Meta schedule。','Check the Page, message, background and time, then Confirm Meta schedule.','fb-status-confirm-schedule','Confirm Meta schedule'),
 refreshedStep('等待顯示 Scheduled in Meta，核對 Schedule owner、時間和 Meta Post ID；按 Check Meta delivery 更新狀態。Queued 不等於排程已在 Meta 建立。','Wait for Scheduled in Meta and verify the owner, time and Meta Post ID. Use Check Meta delivery to refresh status. Queued does not confirm that Meta has created the schedule.','fb-status-scheduled','Check Meta delivery')
]);
deliveryRoutes.igSingle.schedule=currentRoute([
 ...uiCases.igSingle.steps,
 refreshedStep('Timing 選 Schedule via SPS，填香港日期和時間，再按 Review destinations。','Set Timing to Schedule via SPS, enter the Hong Kong date and time, then Review destinations.','ig-single-schedule','Timing / Scheduled time / Review destinations'),
 refreshedStep('在 Review 1 destination 視窗核對帳戶、內容版本及香港時間，再按 Confirm schedule。','In the Review 1 destination dialog, verify the account, content revision and Hong Kong time, then Confirm schedule.','ig-single-confirm-schedule','Confirm schedule'),
 refreshedStep('核對已排程的時間與目的地。需要改時間或取消時，在原工作按 Manage delivery，不要另建貼文。','Check the scheduled time and destination. To change time or cancel, use Manage delivery on the original job instead of creating another post.','ig-single-scheduled','Manage delivery / View Activity')
]);
deliveryRoutes.wpArticle.draft=currentRoute([
 ...uiCases.wpArticle.steps,
 refreshedStep('確認 Publish status 為 Draft，核對站點及交付設定，再按 Create WordPress draft。','Confirm Publish status is Draft, verify the site and delivery settings, then Create WordPress draft.','wp-create-draft','Create WordPress draft'),
 refreshedMediaStep('在確認視窗核對文章版本及目的地，由有權限的同事按 Confirm approval and draft creation。這會建立 WordPress 草稿，不會公開文章。','In the dialog, verify the article revision and destination. An authorised user chooses Confirm approval and draft creation. This creates a WordPress draft without publishing it.','wp-confirm-draft-current','Confirm approval and draft creation'),
 refreshedMediaStep('開啟 Activity，展開同一站點的 Draft created 回執，核對 WordPress ID。按 Copy 複製編號，Open Publishing 返回交付設定。Draft created 表示草稿已建立，不是公開文章；以回執為準，不要只看頂部狀態。結果未明時不要重送。','Open Activity and expand the Draft created receipt for the same site. Verify the WordPress ID; use Copy for the ID and Open Publishing to return to delivery settings. Draft created confirms a private draft, not a public article. Read the receipt rather than relying only on the top status. Do not resend an unresolved delivery.','wp-draft-created-current','Activity / Draft created / Copy / Open Publishing')
]);
deliveryRoutes.wpArticle.publish=currentRoute([
 ...uiCases.wpArticle.steps.slice(0,-1).map(step=>step.image.endsWith('/wp-publishing-route.jpg')?refreshedMediaStep('在 Publishing 選擇正確 WordPress site and delivery route，核對站點網址，再設定 WordPress categories。只有支援公開發布的路徑才能選 Publish；不要沿用其他站點的分類 ID。','In Publishing, select the intended WordPress site and delivery route, verify the site URL, then set WordPress categories. Publish requires a route supporting public delivery; category IDs are not interchangeable between sites.','wp-public-route-current','WordPress site and delivery route / WordPress categories'):step),
 refreshedMediaStep('Publish status 選 Publish，Timing 選 Send now，再按 Save publishing settings。若 Publish 停用，請聯絡 NML 確認站點設定，不要把 Draft 當公開發布。','Set Publish status to Publish and Timing to Send now, then Save publishing settings. If Publish is disabled, contact NML to check the site setup. Draft is not public publication.','wp-public-save-settings-current','Publish status / Timing / Save publishing settings'),
 refreshedMediaStep('等待設定保存完成，再按 Publish WordPress Article。這與 Save article 不同。','Wait for settings to save, then choose Publish WordPress Article. This is separate from Save article.','wp-public-publish-entry-current','Publish WordPress Article'),
 refreshedMediaStep('由有權限的審批者在 Approve and publish 核對站點、文章版本及公開發布設定。確定要立即公開時，才按 Confirm approval and publication。','An authorised reviewer checks the site, article revision and public-delivery settings in Approve and publish. Choose Confirm approval and publication only when ready to publish publicly.','wp-public-confirm-current','Confirm approval and publication'),
 refreshedMediaStep('到 Activity 展開原站點的交付回執，核對狀態及 WordPress ID。若顯示 Delivery uncertain，先用 Copy WordPress ID 保留原文章編號，再核對原站文章；不要重送或另建文章。Open Publishing 可返回原交付設定。','In Activity, expand the receipt for the intended site and check its status and WordPress ID. For Delivery uncertain, retain the original ID with Copy WordPress ID and check that article on the destination site. Do not resend or create another article. Open Publishing returns to the original delivery settings.','wp-public-verify-current','Copy WordPress ID / Open Publishing'),
 refreshedMediaStep('使用有權限的帳戶登入原 WordPress 站點後台，選 Posts → All Posts。在 Search Posts 輸入剛才的文章標題，再按 Search Posts；不要按 Add New。','Sign in to the destination WordPress admin with an authorised account and open Posts → All Posts. Enter the article title in Search Posts and choose Search Posts. Do not choose Add New.','wp-public-native-search-current','Search Posts: / Search Posts'),
 refreshedMediaStep('在結果清單比較 Article ID 與 SPS 回執的 WordPress ID，確認相同才按原文章標題開啟。沒有找到或編號不符時先停止，聯絡 NML。','In the results, compare Article ID with the WordPress ID in the SPS receipt. Open the original article title only when they match. Stop and contact NML if it is missing or the identifiers differ.','wp-public-native-open-current','Article ID / Open article'),
 refreshedMediaStep('以有權限的帳戶開啟同一站點、同一 WordPress ID 的文章，核對標題、主圖、內文圖、分類及 Status。只有 Published 且公開網址可讀才算公開完成；若仍是 Draft 或結果不明，請保留原文章並聯絡 NML，不要再次按 Publish。','Using an authorised account, open the same site and original WordPress article ID. Verify the title, hero, inline images, categories and Status. Public delivery requires Published and a working public URL. If it remains Draft or unresolved, retain the article and contact NML; do not press Publish again.','wp-public-native-draft-current','Draft')
]);
deliveryRoutes.wpArticle.schedule=currentRoute([
 ...uiCases.wpArticle.steps,
 refreshedStep('在 Publishing 核對站點及 Publish status：Draft 是定時建立 WordPress 草稿；公開文章須選站點支援的 Publish。Timing 選 Schedule via SPS，填香港時間，再按 Save publishing settings。','In Publishing, verify the site and Publish status: Draft schedules creation of a WordPress draft; public articles require an eligible Publish option. Choose Schedule via SPS for Timing, enter the Hong Kong time and Save publishing settings.','wp-schedule','Publish status / Timing / Scheduled for · Asia/Hong_Kong / Save publishing settings'),
 refreshedStep('核對設定已保存，再按 Schedule via SPS；已批准的草稿可能顯示 Schedule WordPress draft。','Check that settings are saved, then Schedule via SPS. An approved draft may show Schedule WordPress draft instead.','wp-schedule','Schedule via SPS'),
 refreshedStep('在確認視窗核對文章、目的地、交付狀態及時間，再按 Confirm approval and schedule。','In the dialog, verify the article, destination, delivery status and time, then Confirm approval and schedule.','wp-confirm-schedule','Confirm approval and schedule'),
 refreshedStep('開啟 Activity，展開 Scheduled 回執，核對目的地及排程時間。需要管理原排程時，按 Open Publishing。','Open Activity, expand the Scheduled receipt and verify its destination and time. Choose Open Publishing to manage the original schedule.','wp-scheduled','Activity / Scheduled / Open Publishing')
]);
const followUpBeforeRefresh=currentFollowUp;
const refreshedReceiptSpecs={
 igSingle:['62-ig-single-receipt.jpg','ig-single-published'],
 igCarousel:['92-carousel-receipt.jpg','carousel-published'],
 igReel:['95-ig-reel-receipt.jpg','ig-reel-published'],
 igStory:['93-story-receipt.jpg','ig-story-published']
};
function refreshedInstagramReceipt(key){
 if(key==='igSingle')return refreshedMediaStep('在 Publishing 核對同一帳戶的狀態為 Published，再按 Open Instagram post 檢查原貼文。Activity 可查看原工作回執；結果未明時不要重送。','In Publishing, verify Published for the same account, then Open Instagram post to inspect the original. Use Activity for the job receipt; do not resend an unresolved delivery.','ig-single-published','Open Instagram post');
 const story=key==='igStory';
 return (story||key==='igCarousel'?refreshedMediaStep:refreshedStep)(
  story?'開啟 Activity，展開同一帳戶的發布回執，逐格核對 Published、媒體 ID 及成功格數。用 Copy ID 複製編號，Open published media 開啟原內容；Expired Story 是已過期的歷史參考，不能當作目前仍可見。部分成功或結果未明時不要整組重送。':'開啟 Activity，展開同一帳戶的發布回執，核對 Published、平台媒體 ID 及網址；Carousel 另須核對各頁結果。用 Copy ID 複製編號，再按 Open published post 檢查原貼文。結果未明時不要重送。',
  story?'Open Activity and expand the receipt for the same account. Check Published, the media ID and successful frame count for every frame. Use Copy ID and Open published media. Expired Story is historical reference, not confirmation that it is still visible. Do not resend a set with partial or unresolved results.':'Open Activity and expand the receipt for the same account. Verify Published, the provider media ID and URL; also check each slide for a Carousel. Use Copy ID, then Open published post to inspect the original content. Do not resend an unresolved delivery.',
  refreshedReceiptSpecs[key][1],story?'Activity / Copy ID / Open published media':'Activity / Copy ID / Open published post'
 );
}
for(const [key,[previous]] of Object.entries(refreshedReceiptSpecs)){
 for(const route of Object.values(deliveryRoutes[key])){
  route.steps=route.steps.map(step=>step.image?.endsWith(previous)?refreshedInstagramReceipt(key):step);
 }
}
deliveryRoutes.igSingle.publish=currentRoute([
 ...uiCases.igSingle.steps,
 refreshedMediaStep('Timing 選 Publish now，核對只勾選本次所需帳戶，再按 Review destinations。','Set Timing to Publish now, verify that only the intended account is selected, then Review destinations.','ig-single-publish','Review destinations'),
 refreshedMediaStep('在 Approve and publish 視窗核對帳戶名稱、編號、已保存文案及圖片。確認要公開時才按 Confirm approval and publication。','In Approve and publish, check the account name and ID, saved copy and image. Choose Confirm approval and publication only when ready to publish.','ig-single-confirm-publish','Confirm approval and publication'),
 refreshedInstagramReceipt('igSingle')
]);
const nativeEditingBeforeRefresh=currentNativeEditing;
currentNativeEditing=function(platform,key,scheduled){
 if(platform!=='instagram'||scheduled||!refreshedReceiptSpecs[key])return nativeEditingBeforeRefresh(platform,key,scheduled);
 if(key==='igSingle')return [refreshedMediaStep('已公開圖片貼文請按 Open Instagram post，到 Instagram 原生 App 使用編輯選項。修改 SPS 草稿不會同步修改已公開貼文，也不能以取消工作撤回內容。','For a published image post, use Open Instagram post and edit in the native Instagram app. Changes to the SPS draft do not update the public post, and cancelling a job does not retract it.','ig-single-published','Open Instagram post')];
 return [(['igStory','igCarousel'].includes(key)?refreshedMediaStep:refreshedStep)('已公開內容請到 Instagram 原生 App 開啟原貼文，使用該格式支援的修改選項；不代表可以更換素材。取消 SPS 工作不會撤回公開內容。','For public content, open the original post in the native Instagram app and use the editing options supported for that format. Media replacement is not guaranteed. Cancelling an SPS job does not retract public content.',refreshedReceiptSpecs[key][1],key==='igStory'?'Open published media':'Open published post')];
};
uiCases.fbScheduleId.steps=[
 refreshedStep('在 Dashboard 搜尋原內容，核對 Page 及標題，再點選該筆內容進入 Studio。不要建立新貼文。','In Dashboard, search for the original content, verify its Page and title, then open it in Studio. Do not create another post.','facebook-find-existing','Search dashboard / Open original post'),
 refreshedStep('在 Studio 按 Publishing。','In Studio, choose Publishing.','facebook-existing-publishing','Publishing'),
 refreshedStep('找到同一目的地及時間的原工作，按 Manage delivery。','Find the original job for the same destination and time, then Manage delivery.','facebook-meta-scheduled','Manage delivery'),
 refreshedStep('按 Manage Meta post，再按 Refresh from Meta，讀取原物件的最新狀態。','Choose Manage Meta post, then Refresh from Meta to read the latest state of the original object.','facebook-meta-manage-entry','Manage Meta post / Refresh from Meta'),
 refreshedStep('在 Provider object 讀取完整的「專頁編號_貼文編號」。圈出的是底線後的貼文編號；需要完整 ID 時連同前面的專頁編號一起複製。網址中的 SPS Post ID 不是 Meta ID。ID 存在也不代表排程仍有效，須另外核對狀態及時間。','Read the complete PageID_PostID under Provider object. The circle identifies the post-number suffix; retain the Page prefix when a full ID is required. The SPS Post ID in the URL is different. An ID alone does not prove an active schedule; check its state and time separately.','facebook-meta-id','Meta Post ID')
];
currentFollowUp=function(){
 if(uiCase==='fbReel'&&uiDeliveryMode==='publish')return `<section class="delivery-follow-up"><h3>${uiWord('發布後：修改原 Reel','After publishing: edit the original Reel')}</h3>${deliverySteps([
  refreshedMediaStep('按 View Facebook Reel 開啟原影片。已公開內容請到 Facebook／Meta 原生介面查看可用修改選項；修改 SPS 的副本不會同步更新原 Reel，取消 SPS 工作也不會撤回已公開內容。','Choose View Facebook Reel to open the original video. For public content, check available editing options in native Facebook / Meta. Editing an SPS copy does not update the original Reel, and cancelling an SPS job does not retract it.','fb-reel-brand-published','View Facebook Reel')
 ])}</section>`;
 if(uiCase==='fbReel'&&uiDeliveryMode==='draft')return `<section class="delivery-follow-up"><h3>${uiWord('草稿交付後：保留原 Meta 編號','After draft delivery: retain the original Meta ID')}</h3>${deliverySteps([
  refreshedMediaStep('用 Copy ID 保留原 Reel 編號，View Activity 核對專頁及交付回執。後續處理須使用同一份 Meta 草稿；只修改 SPS 草稿不會自動更新 Meta，不能把重新發送當作修改原草稿。','Retain the original Reel identifier with Copy ID and use View Activity to check the Page and receipt. Continue with the same Meta draft. Editing an SPS draft does not automatically update Meta; redelivery is not an edit to the original draft.','fb-reel-brand-draft-receipt','Copy ID / View Activity')
 ])}</section>`;
 if(uiCase==='fbReel'&&uiDeliveryMode==='schedule')return `<section class="delivery-follow-up"><h3>${uiWord('原生排程後：修改與取消','After native scheduling: changes and cancellation')}</h3>${deliverySteps([
  refreshedMediaStep('到原專頁的 Meta Business Suite，開啟「內容」→「已排定發佈」。核對原文案、專頁和時間，再開啟該列的「⋯」選單；不要建立另一篇。','In Meta Business Suite for the intended Page, open Content → Scheduled. Verify the original copy, Page and time, then open that row’s three-dot menu. Do not create another post.','fb-reel-brand-meta-scheduled-list','已排定發佈 / 原排程選單'),
  refreshedMediaStep('展開「管理貼文」子選單。','Expand the Manage post submenu.','fb-reel-brand-meta-manage-entry','管理貼文'),
  refreshedMediaStep('只改時間選「重新排定發佈時間」；修改文字選「編輯貼文」。只修改 SPS 草稿不會更新原 Meta 排程。','For a time-only change, choose Reschedule. For copy, choose Edit post. Editing only the SPS draft does not update the original Meta schedule.','fb-reel-brand-meta-manage-options','重新排定發佈時間 / 編輯貼文'),
  refreshedMediaStep('改時間時，核對日期和小時、分鐘，再按「重新安排時間」。返回「已排定發佈」重新開啟原列，確認保存後的時間。','For a time change, verify the date, hours and minutes, then Reschedule. Return to Scheduled and reopen the original row to confirm the saved time.','fb-reel-brand-meta-reschedule','Date and time / Scheduled time / 重新安排時間'),
  refreshedMediaStep('修改文字時保留原影片，核對原排程日期時間不變，再按「排定時間」保存。返回「已排定發佈」核對原內容，不要另外按立即發布。','When changing copy, retain the original video and check that the scheduled date and time are unchanged, then Schedule to save. Return to Scheduled to verify the original content. Do not publish immediately.','fb-reel-brand-meta-edit','Caption / 排定時間'),
  refreshedMediaStep('要取消時，重新開啟原列的「⋯」→「管理貼文」，選「移到草稿」。這會保留內容，不是刪除。','To cancel, reopen the original row’s three-dot menu → Manage post, then Move to drafts. This retains the content rather than deleting it.','fb-reel-brand-meta-manage-options','移到草稿'),
  refreshedMediaStep('在「取消排定的發佈日期？」核對操作，再按「移到草稿」確認。','In Cancel scheduled publication, verify the action and confirm Move to drafts.','fb-reel-brand-meta-cancel-confirm','移到草稿'),
  refreshedMediaStep('核對原內容已離開「已排定發佈」，並可在「草稿」找到原影片和文案。不要以刪除或立即發布代替取消排程。','Verify that the original content is absent from Scheduled and present in Drafts with its video and copy. Do not substitute deletion or immediate publication for cancellation.','fb-reel-brand-meta-cancelled','草稿'),
  refreshedMediaStep('返回原內容的 SPS Publishing，按 Check publication status 更新原工作狀態。若仍顯示舊排程或舊時間，以 Meta 原內容及清單核對取消結果，聯絡 NML 確認同步；不要重新發送。','Return to Publishing on the original SPS content and use Check publication status. If an old schedule or time remains, verify cancellation against the original Meta content and lists, then contact NML about synchronization. Do not redeliver.','fb-reel-brand-cancel-sync','Check publication status / View Activity')
 ])}</section>`;
 if(deliverySelection().route.state==='qualification-required')return '';
 if(uiCase==='wpArticle'&&uiDeliveryMode==='publish')return `<section class="delivery-follow-up"><h3>${uiWord('交付後：修改原文章','After delivery: edit the original article')}</h3>${deliverySteps([
  refreshedMediaStep('修改前先在 Activity 保留原 WordPress ID，回同一站點開啟原文章。交付結果未確認時，先核對狀態，不要以新文章取代原工作；已公開的文章取消 SPS 工作也不會被撤回。','Before editing, retain the original WordPress ID in Activity and open that article on the same site. Resolve uncertain delivery before making changes; do not replace the original job with a new article. Cancelling an SPS job does not retract a public article.','wp-public-verify-current','Copy WordPress ID'),
  refreshedMediaStep('在原 WordPress 文章修改文字、圖片及分類，按原站提供的保存或更新入口。若需要在 SPS 建立修訂，須先確認有 Publish to the same post；只有 Publish as new post 時不要重新交付，以免重複建文章。','Edit text, images and categories on the original WordPress article and use its save or update control. Before preparing an SPS revision, confirm that Publish to the same post is available. Do not redeliver when only Publish as new post is offered, as this would create a duplicate.','wp-unlock-publishing-current','Publish as new post / Publish to the same post')
 ])}</section>`;
 if(uiCase==='fbVideo'&&uiDeliveryMode==='spsSchedule')return `<section class="delivery-follow-up"><h3>${uiWord('排程後：修改與取消','After scheduling: changes and cancellation')}</h3>${deliverySteps([
  refreshedMediaStep('在原內容的 Publishing 開啟 Manage delivery。只改時間時填 Reschedule，再按 Save schedule；關閉並重新開啟同一工作，核對新時間已保存。','In Publishing for the original content, open Manage delivery. For a time-only change, enter Reschedule and Save schedule. Close and reopen the same job to verify the saved time.','fb-video-manage','Reschedule · Asia/Hong_Kong / Save schedule'),
  refreshedMediaStep('修改內容前，在原工作按 Cancel schedule，等待完成。這不會刪除原影片，也不會撤回已公開內容。','Before editing content, choose Cancel schedule on the original job and wait for completion. This does not delete the original video or retract public content.','fb-video-rescheduled','Cancel schedule'),
  refreshedMediaStep('在 Activity 核對原工作顯示 Cancelled。取消不等於撤回審批：若 Caption 仍唯讀，保留原影片並聯絡 NML 返回編輯；此系統流程問題修復中。不要新增空白素材繞過審批。','In Activity, verify Cancelled for the original job. Cancellation does not withdraw approval: if Caption remains read-only, retain the original video and contact NML to return it to editing; this workflow issue is being fixed. Do not add empty media to bypass approval.','fb-video-cancelled','Cancelled / Caption')
 ])}</section>`;
 if(uiCase==='fbVideo'&&uiDeliveryMode==='publish')return `<section class="delivery-follow-up"><h3>${uiWord('發布後：修改原影片','After publishing: edit the original video')}</h3>${deliverySteps([
  refreshedMediaStep('在 Activity 的 Published 回執按 Copy ID。若 Publishing 顯示 Public link unavailable，可開啟 https://www.facebook.com/ 加上這個影片 ID，核對原專頁及文案。不要使用 SPS Post ID。','Choose Copy ID in the Published Activity receipt. If Publishing shows Public link unavailable, open https://www.facebook.com/ followed by that video ID and verify the original Page and copy. Do not use the SPS Post ID.','fb-video-published','Copy ID'),
  refreshedMediaStep('在 Facebook 原影片開啟「更多選項」。Facebook 可能以 Reel 頁面顯示影片，不代表需要另建或重發。','Open More options on the original Facebook video. Facebook may display it as a Reel; this does not require recreating or resending it.','fb-video-native-entry','更多選項'),
  refreshedMediaStep('選「編輯 Reel」，確認仍是原內容。','Choose Edit Reel and verify that this is still the original content.','fb-video-native-menu','編輯 Reel'),
  refreshedMediaStep('修改文案並保留原影片，不開啟加強推廣，再按「儲存」。文案修改不等於可以任意替換已公開影片。','Edit the copy, retain the original video, leave boosting off and Save. Text editing does not imply unrestricted replacement of the public video.','fb-video-native-edit','Caption / 儲存'),
  refreshedMediaStep('等待保存完成，重新開啟同一影片網址，核對新文案及原影片。取消 SPS 工作不能撤回已公開內容；修改 SPS 草稿也不會同步修改原影片。','Wait for saving, reopen the same video URL and verify the revised copy and original video. Cancelling an SPS job cannot retract public content, and editing an SPS draft does not update the original video.','fb-video-native-result','已修改')
 ])}</section>`;
 if(uiCase==='wpArticle'&&['draft','publish'].includes(uiDeliveryMode))return `<section class="delivery-follow-up"><h3>${uiWord('交付後：修改原文章','After delivery: edit the original article')}</h3>${deliverySteps([
  refreshedMediaStep('在原內容的 Publishing 核對 WordPress 站點及文章 ID，按 Open WordPress article，以有權限的公司帳戶登入。草稿交付不等於公開發布；取消 SPS 工作不會刪除已交付文章。','In Publishing for the original content, check the WordPress site and article ID, then Open WordPress article and sign in with an authorised company account. Draft delivery is not public publication; cancelling an SPS job does not delete the delivered article.','wp-delivered-current','Open WordPress article'),
  refreshedMediaStep('如需在 SPS 建立修訂，返回原內容按 Unlock to edit。這不是直接修改 WordPress 原文章；只需在原站修改時，不用建立這份副本。','To prepare a revision in SPS, return to the original content and choose Unlock to edit. This does not directly update the WordPress article; skip this copy when editing only in WordPress.','wp-delivered-current','Unlock to edit'),
  refreshedMediaStep('核對已進入另一份 SPS 草稿。Back to published post 可返回原內容；副本的 Save article 不代表已更新 WordPress 原文章。','Check that a separate SPS draft has opened. Back to published post returns to the original; saving the copy does not itself update the WordPress article.','wp-unlock-copy-current','Back to published post / Title'),
  refreshedMediaStep('副本的 Publishing 須核對 Publish as。若只有 Publish as new post 可用，而 Publish to the same post 停用，不要重新交付以免重複建文章；請回原 WordPress 文章修改，或聯絡 NML 確認更新路徑。','In Publishing for the copy, check Publish as. If only Publish as new post is available and Publish to the same post is disabled, do not redeliver and create a duplicate. Edit the original WordPress article or contact NML to confirm the update route.','wp-unlock-publishing-current','Publish as new post / Publish to the same post')
 ])}</section>`;
 if(uiCase==='fbMulti'&&uiDeliveryMode==='spsSchedule')return `<section class="delivery-follow-up"><h3>${uiWord('排程後：修改與取消','After scheduling: changes and cancellation')}</h3>${deliverySteps([
  refreshedMediaStep('在原排程的 Publishing 按 Manage delivery，不要另建貼文。','In Publishing for the original schedule, choose Manage delivery instead of creating another post.','fb-multi-scheduled','Manage delivery'),
  refreshedMediaStep('只改時間時，填 Reschedule，再按 Save schedule。關閉並重新開啟原工作，核對已保存的新時間。','For a time-only change, enter Reschedule and Save schedule. Close and reopen the original job to verify the saved time.','fb-multi-manage','Reschedule / Save schedule'),
  refreshedMediaStep('修改內容前，先在原工作按 Cancel schedule，等待完成。這不會刪除原圖片或撤回已公開貼文。','Before editing content, choose Cancel schedule on the original job and wait for completion. This does not delete original photos or retract a public post.','fb-multi-rescheduled','Cancel schedule'),
  refreshedMediaStep('到 Activity 核對同一專頁的原工作顯示 Cancelled，再檢查是否仍有未取消或正在發送的工作。','In Activity, verify Cancelled for the original job and the same Page, then check for any remaining scheduled or in-progress deliveries.','fb-multi-cancelled','Activity / Cancelled'),
  refreshedMediaStep('取消不等於撤回審批。若 Caption 仍唯讀、Save draft 停用，請保留原圖片並聯絡 NML 返回編輯；此系統流程問題修復中。不要新增空白圖片繞過審批，亦不要把重新排程當作內容已修改。','Cancellation does not withdraw approval. If Caption remains read-only and Save draft is disabled, retain the original photos and contact NML to return it to editing; this workflow issue is being fixed. Do not add empty photos to bypass approval or treat a new schedule as an edited post.','fb-multi-after-cancel','Caption / Publishing / Save draft')
 ])}</section>`;
 if(uiCase==='fbMulti'&&uiDeliveryMode==='publish')return `<section class="delivery-follow-up"><h3>${uiWord('發布後：修改原貼文','After publishing: edit the original post')}</h3>${deliverySteps([
  refreshedMediaStep('在原內容的 Activity 展開 Published 回執，按 Open published post。修改 SPS 草稿不會同步修改 Facebook 原文。','In Activity for the original content, expand the Published receipt and Open published post. Editing an SPS draft does not update the Facebook original.','fb-multi-published','Open published post'),
  refreshedMediaStep('在 Facebook 原貼文右上角開啟「⋯」選單。','Open the ellipsis menu at the top right of the original Facebook post.','fb-multi-native-entry','貼文選單'),
  refreshedMediaStep('選「編輯貼文」，確認仍是同一篇內容。','Choose Edit post and verify that this is still the original post.','fb-multi-native-menu','編輯貼文'),
  refreshedMediaStep('修改文案，保留原有圖片及次序，不要開啟加強推廣，再按「儲存」。文案修改不代表可以更換所有素材。','Edit the text, retain the original photos and order, leave boosting off and Save. Text editing does not imply unrestricted media replacement.','fb-multi-native-edit','Caption / 儲存'),
  refreshedMediaStep('等待保存完成，重新開啟同一原貼文網址，核對新文案、原圖片數量及次序。取消 SPS 工作不能撤回已公開的多圖貼文。','Wait for saving, reopen the same original post URL and verify the new text, original photo count and order. Cancelling an SPS job cannot retract a public multi-photo post.','fb-multi-native-result','已修改')
 ])}</section>`;
 if(uiCase==='fbLink'&&uiDeliveryMode==='publish')return `<section class="delivery-follow-up"><h3>${uiWord('發布後：修改原 Link Post','After publishing: edit the original Link Post')}</h3>${deliverySteps([
  refreshedMediaStep('在原內容的 Activity 展開 Published 回執，按 Open published post。不要另建貼文，也不要以修改 SPS 草稿代替修改 Facebook 原文。','In Activity for the original content, expand the Published receipt and Open published post. Do not create another post or treat an SPS draft change as an update to the Facebook original.','fb-link-published-current','Open published post'),
  refreshedMediaStep('在 Facebook 原貼文右上角開啟「⋯」選單。','Open the ellipsis menu at the top right of the original Facebook post.','fb-link-native-entry','貼文選單'),
  refreshedMediaStep('在原貼文選單選「編輯貼文」。不要選刪除或重新分享。','Choose Edit post in the original post menu, not deletion or sharing again.','fb-link-native-menu','編輯貼文'),
  refreshedMediaStep('修改文案，保留原連結卡並核對預覽；不要開啟加強推廣，再按「儲存」。文案修改不等於更換網址或連結預覽。','Edit the text, retain the original link card and check the preview. Leave boosting off and Save. Changing text does not imply replacement of the URL or link preview.','fb-link-native-edit','Caption / 儲存'),
  refreshedMediaStep('等待保存完成，重新開啟同一原貼文網址，核對修改後的文案及原連結卡。取消 SPS 工作不能撤回已公開的 Link Post。','Wait for saving, reopen the same original post URL and check the revised text and original link card. Cancelling an SPS job cannot retract a public Link Post.','fb-link-native-result','已修改')
 ])}</section>`;
 if(uiCase==='fbStatus'&&uiDeliveryMode==='publish')return `<section class="delivery-follow-up"><h3>${uiWord('發布後：修改原貼文','After publishing: edit the original post')}</h3>${deliverySteps([
  refreshedMediaStep('在原內容的 Publishing 按 Open Facebook post，開啟已公開的原貼文。修改 SPS 草稿不會同步修改這篇公開貼文。','In Publishing for the original content, choose Open Facebook post. Editing an SPS draft does not update this public post.','fb-status-published-current','Open Facebook post'),
  refreshedMediaStep('在 Facebook 原貼文右上角開啟「⋯」，選「編輯貼文」。','Open the ellipsis at the top right of the original Facebook post and choose Edit post.','fb-status-native-menu','編輯貼文'),
  refreshedMediaStep('修改文案，核對原背景仍保留，再按「儲存」。這是保存原貼文的修改，不是另發一篇。','Edit the text, check that the original background is retained, then Save. This updates the original post rather than publishing another one.','fb-status-native-edit','Caption / 儲存'),
  refreshedMediaStep('等待保存完成，重新開啟同一原貼文網址，核對修改後的文案及背景。取消 SPS 工作不能撤回已公開內容。','Wait for saving, reopen the same original post URL and verify the revised text and background. Cancelling an SPS job cannot retract public content.','fb-status-native-result','已修改')
 ])}</section>`;
 if(uiCase==='fbSingle'&&uiDeliveryMode==='publish')return `<section class="delivery-follow-up"><h3>${uiWord('發布後：修改原貼文','After publishing: edit the original post')}</h3>${deliverySteps([
  refreshedMediaStep('在原內容的 Publishing 按 Open Facebook post。Unlock to edit 會開出另一份 SPS 草稿，不會修改已公開的 Facebook 原貼文。','Choose Open Facebook post in Publishing for the original content. Unlock to edit opens a separate SPS draft; it does not update the public Facebook post.','fb-photo-published','Open Facebook post'),
  refreshedMediaStep('在 Facebook 原貼文開啟右上角「⋯」，選「管理貼文」，進入 Meta Business Suite。','Open the ellipsis on the original Facebook post and choose Manage post to enter Meta Business Suite.','fb-native-manage-entry','管理貼文'),
  refreshedMediaStep('在「已發佈」核對專頁、原文案及時間，找到同一筆內容。開啟該列的「⋯」，展開「管理貼文」，選「編輯貼文」。','Under Published, verify the Page, original copy and time to identify the same item. Open its row ellipsis, expand Manage post and choose Edit post.','fb-native-edit-menu','管理貼文 / 編輯貼文'),
  refreshedMediaStep('修改文字，保留原有素材，核對不需要的分享選項沒有開啟，再按「發佈」保存這次修改。素材控制停用時，不代表可以更換圖片。','Edit the text, retain the original media and leave unwanted sharing options off. Choose Publish to save the edit. Disabled media controls do not imply that image replacement is supported.','fb-native-edit-caption','Caption / 發佈'),
  refreshedMediaStep('等待保存完成，重新開啟同一個原貼文網址，核對新文案及原圖片。已公開內容沒有「取消排程」可撤回；需要下架時另按平台及公司的處理規則。','Wait for saving, reopen the same original post URL and verify the revised text and original image. Cancel schedule cannot retract public content; follow platform and company rules for removal.','fb-native-edit-result','已修改')
 ])}</section>`;
 if(uiCase==='fbSingle'&&uiDeliveryMode==='schedule')return `<section class="delivery-follow-up"><h3>${uiWord('排程後：修改與取消','After scheduling: changes and cancellation')}</h3>${deliverySteps([
  refreshedStep('在原貼文按 Manage delivery，再按 Manage Meta post。','On the original post, choose Manage delivery, then Manage Meta post.','facebook-meta-manage-entry','Manage Meta post'),
  refreshedStep('先按 Refresh from Meta。修改文案用 Edit Meta caption，改時間用 Reschedule；按鈕停用時，請在 Meta Business Suite 找到同一物件修改，不要只改 SPS 草稿或另建貼文。','First Refresh from Meta. Use Edit Meta caption for copy or Reschedule for time changes. If disabled, find the same object in Meta Business Suite; do not merely edit the SPS draft or create a replacement.','facebook-meta-verified','Refresh from Meta'),
  refreshedStep('取消未發布的 Meta 排程時，按 Cancel Meta schedule。','To cancel an unpublished Meta schedule, choose Cancel Meta schedule.','facebook-meta-verified','Cancel Meta schedule'),
  refreshedStep('核對原物件及取消操作，再按 Confirm schedule cancellation。','Check the original object and cancellation action, then Confirm schedule cancellation.','facebook-confirm-cancel-meta','Confirm schedule cancellation'),
  refreshedStep('刷新並核對 unpublished，且沒有已驗證的排程時間。原 Meta 物件保留為未發布；這不等於已確認可在 Meta 編輯的草稿，也不會解鎖 SPS 的審批版本。','Refresh and verify unpublished with no verified schedule time. The original Meta object remains unpublished; this does not establish a native editable Meta draft or unlock the approved SPS revision.','facebook-meta-cancelled','Refresh from Meta / unpublished')
 ])}</section>`;
 if(uiCase==='fbStatus'&&uiDeliveryMode==='schedule')return `<section class="delivery-follow-up"><h3>${uiWord('排程後：修改與取消','After scheduling: changes and cancellation')}</h3>${deliverySteps([
  refreshedStep('在 Meta Business Suite 選同一專頁，進入內容的「已排定發佈」，找到原文案和排程時間，再開啟該列的「⋯」。','In Meta Business Suite, select the same Page, open Content > Scheduled, identify the original message and time, then open that row\'s ellipsis menu.','fb-status-meta-list','已排定發佈 / 開啟下拉式功能表'),
  refreshedStep('展開「管理貼文」。修改文案選「編輯貼文」；改時間選「重新排定發佈時間」。只改 SPS 草稿不會修改原 Meta 排程。','Expand Manage post. Choose Edit post for message changes or Reschedule for time changes. Editing the SPS draft alone does not update the Meta schedule.','fb-status-meta-manage','編輯貼文 / 重新排定發佈時間'),
  refreshedStep('需要取消時選「移到草稿」，不要使用立即發布或刪除。','To cancel, choose Move to drafts rather than publishing now or deleting.','fb-status-meta-manage','移到草稿'),
  refreshedStep('在取消確認視窗按「移到草稿」。','In the cancellation dialog, confirm Move to drafts.','fb-status-meta-cancel-confirm','移到草稿'),
  refreshedStep('刷新後核對原貼文已離開「已排定發佈」並出現在「草稿」，再回 SPS 按 Check Meta delivery 核對原工作。','Refresh and verify that the original post has left Scheduled and appears in Drafts. Return to SPS and use Check Meta delivery on the original job.','fb-status-meta-draft','草稿')
 ])}</section>`;
 if(uiCase==='fbSingle'&&uiDeliveryMode==='spsSchedule')return `<section class="delivery-follow-up"><h3>${uiWord('排程後：修改與取消','After scheduling: changes and cancellation')}</h3>${deliverySteps([
  refreshedStep('在原排程按 Manage delivery，不要另建貼文。','Use Manage delivery on the original schedule instead of creating another post.','facebook-sps-scheduled','Manage delivery'),
  refreshedStep('只改時間：填 Reschedule，再按 Save schedule，核對原排程的新時間。','For a time-only change, enter Reschedule, choose Save schedule and verify the new time on the original job.','facebook-sps-manage','Reschedule / Save schedule'),
  refreshedStep('修改內容前先按 Cancel schedule，等待完成。','Before editing content, choose Cancel schedule and wait for completion.','facebook-sps-manage','Cancel schedule'),
  refreshedStep('在 Activity 核對原工作顯示 Cancelled。取消不等於撤回審批：文案仍鎖住且沒有返回編輯入口時，保留原內容並聯絡 NML，不要新增空白圖片繞過審批。','In Activity, verify Cancelled on the original job. Cancellation does not withdraw approval: if the caption remains locked without a return-to-editing control, retain the content and contact NML. Do not add empty images to bypass approval.','facebook-sps-cancelled','Activity / Cancelled')
 ])}</section>`;
 if(uiCase==='wpArticle'&&uiDeliveryMode==='schedule')return `<section class="delivery-follow-up"><h3>${uiWord('排程後：修改與取消','After scheduling: changes and cancellation')}</h3>${deliverySteps([
  refreshedStep('在原排程的 Publishing 按 Manage delivery。','In Publishing for the original schedule, choose Manage delivery.','wp-manage-entry','Manage delivery'),
  refreshedStep('按 Cancel job。這會取消 SPS 尚未執行的工作，不會刪除已交付的 WordPress 文章。','Choose Cancel job. This cancels the pending SPS job without deleting an existing WordPress article.','wp-cancel','Cancel job'),
  refreshedStep('在 Activity 核對原工作顯示 Cancelled，再按 Open Publishing 返回文章。未確認取消前不要重新排程。','Verify Cancelled on the original Activity receipt, then Open Publishing. Do not schedule again until cancellation is confirmed.','wp-cancelled','Activity / Cancelled / Open Publishing'),
  refreshedStep('需要修改內容時，編輯原文章，再按 Save article，核對文字及原圖片均保留。','Edit the original article as needed, then Save article and check that the copy and original images are retained.','wp-edit-after-cancel','Excerpt / Save article'),
  refreshedStep('保存文章後，重新核對 WordPress site and delivery route，不能假定原交付設定仍然正確。','After saving the article, recheck WordPress site and delivery route instead of assuming the prior delivery settings are unchanged.','wp-recheck-after-edit','WordPress site and delivery route'),
  refreshedStep('往下核對 Publish status 和 Timing，再按 Save publishing settings。需要改時間但沒有改時入口時，先聯絡 NML；不要為了改時間而直接取消或另建文章。取消後若提示已有交付，保留原文章並由 NML 協助處理，不要重送。','Scroll down, check Publish status and Timing, then Save publishing settings. If a time change is needed but no rescheduling control is offered, contact NML before cancelling or creating another article. If the cancelled article reports an existing delivery, retain it and contact NML without resending.','wp-recheck-delivery','Publish status / Timing / Save publishing settings')
 ])}</section>`;
 if(uiCase!=='igSingle'||uiDeliveryMode!=='schedule')return followUpBeforeRefresh();
 const S=refreshedStep;
 return `<section class="delivery-follow-up"><h3>${uiWord('排程後：修改與取消','After scheduling: changes and cancellation')}</h3>${deliverySteps([
  S('在原排程按 Manage delivery。只改時間：填 Reschedule，再按 Save schedule，核對保存後的時間。','Open Manage delivery on the original schedule. For a time-only change, enter Reschedule and Save schedule, then verify the saved time.','ig-single-manage','Reschedule / Save schedule'),
  S('修改內容前先按 Cancel schedule，確認原工作已取消且沒有發送中或結果不明的交付。','Before editing content, Cancel schedule and verify cancellation, with no delivery in progress or unresolved.','ig-single-manage','Cancel schedule'),
  S('取消排程不等於撤回審批；在 Publishing 按 Return Instagram image to editing。','Cancelling does not withdraw approval. In Publishing, choose Return Instagram image to editing.','ig-single-return-editing','Return Instagram image to editing'),
  S('修改 Caption 或素材，按 Save draft，核對保存成功；重新送審、批准後才再次排程。已公開內容請到 Instagram 原生 App 修改。','Edit Caption or media, Save draft and verify saving. Submit and approve again before scheduling. Edit already-public content in the native Instagram app.','ig-single-edit','Caption / Save draft')
 ])}</section>`;
};
carouselCancellationWorkaround=currentFollowUp;
const schedulingBeforeEligibilityRefresh=schedulingExplanation;
schedulingExplanation=function(key){
 if(key==='fbReel')return uiWord('Meta 交付須先開通所選專頁。原生排程現在交給 Meta，到指定時間才公開；Meta 草稿則保持未公開。Timing 停用時請先保留 SPS 草稿並聯絡 NML。','Meta delivery must be enabled for the selected Page. Native scheduling hands the Reel to Meta now for publication when due; a Meta draft remains unpublished. Retain the SPS draft and contact NML if Timing is disabled.');
 if(key==='fbLink')return uiWord('Link Post 的交付方式以 Publishing 提供的 Timing 為準。未提供排程入口時，請保留 SPS 草稿；Save draft 不會建立 Meta 排程。','Use the Timing options offered in Publishing for Link Post. If scheduling is absent, retain the SPS draft; Save draft does not create a Meta schedule.');
 if(key==='fbMulti'&&uiDeliveryMode==='schedule')return uiWord('Meta 原生排程需要 Schedule in Meta 入口；Schedule via SPS 是由 SPS 到時發送，不能當作同一種排程。','Meta-native scheduling requires Schedule in Meta. Schedule via SPS dispatches from SPS when due and is not the same scheduling mode.');
 return schedulingBeforeEligibilityRefresh(key);
};

const refreshedCreationStart=[
 refreshedStep('在 Dashboard 按 New content。','In Dashboard, choose New content.','dashboard','New content'),
 refreshedStep('選 Page，按 Choose brief first，在同一頁填 Brief、選內容 Pillar 和 Format，再按 Continue。Brief 應包含主題、已確認資料及來源；不要選只供上傳的 Pillar。','Select the Page and Choose brief first. On the same screen, enter the Brief, choose the content Pillar and Format, then Continue. Include the topic, confirmed facts and sources; do not select an upload-only Pillar.','creation-brief-setup','Page / Choose brief first / Brief / Pillar / Format / Continue'),
 refreshedStep('核對 Brief 已帶入草稿，可先留空 Caption 和圖片，再按 Save draft。這一步只保存製作方向，尚未生成內容。','Check that the Brief is retained. Caption and media may remain empty for now; choose Save draft. This saves the production direction without generating content.','creation-brief-save','Brief (optional) / Save draft'),
 refreshedStep('等待保存成功，再按 Open Facebook 進入剛保存的草稿。其他格式使用相應的 Open 按鈕；不要按 Create another 重建內容。','Wait for successful saving, then Open Facebook to enter that saved draft. Other formats use their corresponding Open button; do not choose Create another to recreate the content.','creation-brief-open','Open Facebook'),
 refreshedStep('在 Studio 開啟 Generate，進入 Caption 文案生成設定。','In Studio, open Generate and enter the Caption generation settings.','creation-generate-entry','Generate'),
 refreshedStep('核對 Mode、Template 及套用的 Pillar 規則，在 Direction for this run 補本次要求，再按 Generate caption。不要把來源未確認的資訊當成事實。','Check Mode, Template and the active Pillar rules. Add task-specific requirements in Direction for this run, then Generate caption. Do not treat unverified source information as fact.','creation-caption-setup','Mode / Template / Direction for this run / Generate caption'),
 refreshedStep('生成處理中可按 Manage generation jobs 查看原工作；不要因畫面尚未更新便重複按 Generate caption。','While generation is processing, use Manage generation jobs to inspect the original job. Do not repeat Generate caption simply because the preview has not updated.','creation-caption-job-entry','Manage generation jobs')
];
const refreshedCreationFinish=[
 refreshedMediaStep('文案完成後，在 Caption 核對事實、語氣及品牌要求；有需要先修改，再按 Save draft。保留原草稿，不要另建一份。','When copy is ready, check facts, tone and brand requirements in Caption. Revise as needed and Save draft. Keep the original draft rather than creating another.','creation-caption-result','Caption / Save draft'),
 refreshedMediaStep('需要生成圖片時，按 Image settings，展開 Artwork prompt。','To generate an image, choose Image settings and expand Artwork prompt.','creation-image-entry','Image settings / Artwork prompt'),
 refreshedMediaStep('在 Post artwork prompt 說明本篇構圖、內容及不可加入的元素，再按 Save draft，等待保存完成。不要把示例裡的價格、商戶或產品當成本篇事實。','In Post artwork prompt, describe the composition, subject and exclusions for this post. Save draft and wait for completion. Do not treat example prices, merchants or products as facts for this post.','creation-image-prompt','Post artwork prompt / Save draft'),
 {
  ...uiStep('核對本次圖片生成設定。以下調整只作用於本次生成，不是修改共用 Pillar。','Check the image generation settings for this run. These choices are not changes to shared Pillar settings.'),
  actions:[
   refreshedMediaStep('核對 Template、Background reference 及 Logo overlay。按內容需要保留設定或選本次使用的素材，不要一律關閉品牌元素。','Check Template, Background reference and Logo overlay. Retain brand settings or select the assets required for this run; do not turn off brand elements by default.','creation-image-options','Template / Background reference / Logo overlay'),
   refreshedMediaStep('在面板往下捲動，在 Direction for this run 補本次要求，再按 Generate image。','Scroll down within the panel, add the task-specific Direction for this run and choose Generate image.','creation-image-generate','Direction for this run / Generate image')
  ]
 },
 refreshedMediaStep('需要查看進度時按 Manage generation jobs，等待原工作完成。Queued 或 Working 並不代表圖片已完成，不要重複提交。','Use Manage generation jobs to inspect progress and wait for the original job. Queued or Working does not mean the image is ready; do not submit duplicates.','creation-image-job-entry','Manage generation jobs'),
 {
  ...uiStep('圖片完成後，核對已放進原貼文，而不只是保存在素材庫。','Once the image is ready, verify that it is attached to the original post rather than only stored in the library.'),
  actions:[
   refreshedMediaStep('開啟 Media，核對 Current post photo 及預覽。圖片已正確套用時毋須重做；需要從 Managed media library 指定圖片時才按 Use as post image。','Open Media and check Current post photo and the preview. Do not reassign an image that is already correct. Use Use as post image only when assigning a selection from Managed media library.','creation-image-result','Media / Use as post image'),
   refreshedMediaStep('指定圖片時，在視窗核對 Output、Placement 和 Selected image，再按 Confirm use as post image。只選素材庫圖片並不等於已套用到貼文。','When assigning an image, check Output, Placement and Selected image in the dialog, then Confirm use as post image. Selecting a library image alone does not assign it to the post.','creation-image-assign-confirm','Output / Placement / Confirm use as post image')
  ]
 },
 refreshedMediaStep('核對 Caption、圖片及中文字，按需要修改後 Save draft，等到 Saved 狀態。Ready 只表示內容資料已齊，不代表已送審或發布；需要交付時再進入發布流程。','Check Caption, the image and Chinese text, revise as needed and Save draft. Wait for Saved. Ready means the content requirements are complete, not that it has been submitted or published. Use the delivery workflow only when needed.','creation-saved','Caption / Save draft')
];
uiCreationGuide=function(){
 return `<section class="creation-module"><h2>${uiWord('在 SPS 介面開始製作','Start production in SPS')}</h2>${deliverySteps([...refreshedCreationStart,...refreshedCreationFinish])}<a class="text-button" href="https://spa.nmg.com.hk/pipeline" target="_blank" rel="noopener">${I('external-link')}${uiWord('開啟 SPS','Open SPS')}</a></section>`;
};

for(const [key,prefix] of [['igReel','ig-reel'],['igStory','ig-story'],['igCarousel','carousel']]){
 const S=refreshedMediaStep;
 deliveryRoutes[key].schedule=currentRoute([
  ...uiCases[key].steps,
  S('Timing 選 Schedule via SPS，填日期及時間，核對時區，再按 Review destinations。','Set Timing to Schedule via SPS, enter the date and time, check the timezone, then Review destinations.',prefix+'-schedule',key==='igCarousel'?'Scheduled time · Hong Kong (UTC+08:00) / Review destinations':'Timing / Scheduled time / Review destinations'),
  S('由有權限的審批者核對帳戶名稱及編號、內容版本和排程時間。資料不同就返回修改；全部正確才按 Confirm approval and schedule，這會同時批准並建立排程。','An authorised reviewer checks the account name and ID, content revision and scheduled time. Go back if anything differs. Choose Confirm approval and schedule only when correct; this approves the revision and creates its schedule.',prefix+'-confirm-schedule','Confirm approval and schedule'),
  S(key==='igCarousel'?'等待顯示 Scheduled，核對目的地，再按 Manage delivery 管理原排程；View Activity 可查看回執。':'等待顯示 Scheduled，核對目的地及時間。View Activity 可查看原工作；More actions 可改時間或取消。',key==='igCarousel'?'Wait for Scheduled, verify the destination and use Manage delivery for the original schedule. View Activity opens its receipt.':'Wait for Scheduled and check the destination and time. View Activity opens the original job; More actions provides rescheduling and cancellation.',prefix+'-scheduled',key==='igCarousel'?'Manage delivery / View Activity':'More actions / View Activity')
 ]);
 deliveryRoutes[key].publish=currentRoute([
  ...uiCases[key].steps,
  S('Timing 選 Publish now，核對帳戶，再按 Review destinations。','Set Timing to Publish now, check the account, then Review destinations.',prefix+'-publish','Timing / Review destinations'),
  S('由有權限的審批者核對帳戶名稱及編號、內容版本及素材。確定要立即公開才按 Confirm approval and publication；資料不符就返回，不要批准。','An authorised reviewer checks the account name and ID, revision and media. Choose Confirm approval and publication only when ready for public delivery. Go back without approving if anything differs.',prefix+'-confirm-publish','Confirm approval and publication'),
  key==='igReel'?S('開啟 Activity，展開同一帳戶的發布回執，核對 Published、帳戶及 Instagram Reel media ID，用 Copy ID 複製編號。再到 Instagram 核對原內容；Queued 不是發布成功，結果未明時不要重送。','Open Activity and expand the receipt for the same account. Verify Published, the account and Instagram Reel media ID, then use Copy ID. Check the original content in Instagram. Queued is not a successful publication; do not resend an unresolved delivery.',prefix+'-published','Activity / Copy ID'):refreshedInstagramReceipt(key)
 ]);
}
const followUpBeforeMediaRefresh=currentFollowUp;
currentFollowUp=function(){
 if(uiCase==='igCarousel'&&uiDeliveryMode==='schedule')return `<section class="delivery-follow-up"><h3>${uiWord('排程後：修改與取消','After scheduling: changes and cancellation')}</h3>${deliverySteps([
  refreshedMediaStep('在原內容的 Publishing 按 Manage delivery，不要建立另一份貼文。','In Publishing on the original content, choose Manage delivery. Do not create another post.','carousel-scheduled','Manage delivery'),
  refreshedMediaStep('只改時間：修改 Reschedule，再按 Save schedule。關閉視窗後重新開啟 Manage delivery，核對新時間已保存。','For a time-only change, edit Reschedule and Save schedule. Close the dialog, reopen Manage delivery and verify the saved time.','carousel-manage','Reschedule · Asia/Hong_Kong / Save schedule'),
  refreshedMediaStep('需要取消或修改內容時，按 Cancel schedule，等待取消完成，再關閉視窗。','To cancel or edit the content, choose Cancel schedule, wait for completion and close the dialog.','carousel-rescheduled','Cancel schedule'),
  refreshedMediaStep('開啟 Activity，核對原工作為 Cancelled，再返回 Publishing。結果未明時不要重送或另建排程。','Open Activity, verify Cancelled on the original job, then return to Publishing. Do not resend or create another schedule while the result is unresolved.','carousel-cancelled','Activity / Cancelled'),
  refreshedMediaStep('在 Publishing 面板往下捲動，按 Return Carousel to editing。取消排程不會自動撤回審批；要改內容須再返回編輯。','Scroll down within Publishing and choose Return Carousel to editing. Cancellation does not withdraw approval automatically; return to editing before changing content.','carousel-return-editing','Publishing / Return Carousel to editing'),
  refreshedMediaStep('確認文案已可編輯，修改 Caption 或素材，再按 Save draft；核對原圖片及次序。重新發布或排程前，須重新核對目的地及批准新版本。只想取消則不用再次排程。','Confirm the content is editable, change Caption or media and Save draft. Check that existing slides and order are preserved. Recheck destinations and approve the new revision before another delivery. Do not schedule again if cancellation was the only goal.','carousel-edit-after-cancel','Caption / Save draft')
 ])}</section>`;
 if(!['igReel','igStory'].includes(uiCase)||uiDeliveryMode!=='schedule')return followUpBeforeMediaRefresh();
 const reel=uiCase==='igReel',prefix=reel?'ig-reel':'ig-story',S=refreshedMediaStep;
 return `<section class="delivery-follow-up"><h3>${uiWord('排程後：修改與取消','After scheduling: changes and cancellation')}</h3>${deliverySteps([
  S('在原內容按 More actions。只改時間選 Reschedule，不用另建內容或重新上傳素材。','On the original content, open More actions and choose Reschedule for a time-only change. Do not create another post or upload the media again.',prefix+'-more-actions','Reschedule'),
  S('修改 Start publishing at，核對時區，再按 Reschedule publishing。','Change Start publishing at, check the timezone, then Reschedule publishing.',prefix+'-reschedule','Start publishing at / Reschedule publishing'),
  S('回到 Publishing，核對原工作仍為 Scheduled 且時間已更新，不要只以日期欄顯示的值判斷保存成功。','Back in Publishing, verify that the original job remains Scheduled with the updated time. A value in the date field alone does not confirm saving.',prefix+'-rescheduled','View Activity'),
  S('需要取消或修改內容時，重新開啟 More actions，選 Cancel and unlock draft。','To cancel or edit the content, reopen More actions and choose Cancel and unlock draft.',prefix+'-more-actions','Cancel and unlock draft'),
  S('核對這是尚未發送的原工作，再按 Cancel publication。已公開內容不會因此刪除；結果未明或發送中時不要重送。','Verify that this is the original unsent job, then Cancel publication. This does not delete public content. Do not resend a delivery that is in progress or unresolved.',prefix+'-cancel-confirm','Cancel publication'),
  S(reel?'確認內容回到 Draft 且可編輯，再修改 Caption 或所需素材，按 Save Reel draft。':'確認內容回到 Draft 且可編輯，再按需要修改素材或 Editorial text，按 Save Story draft。Editorial text、CTA note 和 Link note 只供內部識別，不會變成 Story 的可見文字或貼紙。',reel?'Confirm the content is Draft and editable. Change Caption or media as needed, then Save Reel draft.':'Confirm the content is Draft and editable, change media or Editorial text as needed, then Save Story draft. Editorial text, CTA note and Link note are internal notes, not visible Story text or stickers.',prefix+'-edit-after-cancel',reel?'Caption / Save Reel draft':'Editorial text / Save Story draft'),
  S('等待保存完成，重新選 Timing 及時間，再按 Review destinations。由有權限的審批者重新核對版本、帳戶及時間後，才確認批准及排程。只想取消時不用重新排程。','Wait for saving, select Timing and the time again, then Review destinations. An authorised reviewer rechecks the revision, account and time before confirming approval and scheduling. Do not schedule again if cancellation was the only goal.',prefix+'-schedule','Timing / Scheduled time / Review destinations')
 ])}</section>`;
};
carouselCancellationWorkaround=currentFollowUp;
