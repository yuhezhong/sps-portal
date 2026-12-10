const pressReleasePrompt={
 zh:'把以下新聞稿改寫成繁體中文 Facebook caption，保留日期、價格及限制，不加未確認資料。\n\n［貼上新聞稿內文］',
 en:'Rewrite the press release below as a Traditional Chinese Facebook caption. Keep the dates, prices and restrictions; do not add unconfirmed facts.\n\n[Paste the press release text]'
};
function pressReleaseUiSteps(){
 const S=(title,english,zh,en,image,button)=>({title:[title,english],...uiStep(zh,en,'../sps-create-20261207/'+image+'.jpg',button)});
 return [
  S('在正確的工作空間開始','Start in the correct workspace','在 SPS 核對左上角 Workspace，再到 Dashboard 按 New content。本例使用新假期 CS 的「客戶廣告」內容。','Check the Workspace at the top left, then choose New content in Dashboard. This example uses the client-advertising Pillar in New Holiday CS.','01-dashboard','New content'),
  S('選擇品牌及內容格式','Choose the brand and output format','在同一個視窗選好 Page、Pillar 及 Format。本例選 Facebook Photo，再按 Confirm；系統會直接開啟 Studio。','In the same dialog, select Page, Pillar and Format. Choose Facebook Photo for this example, then Confirm. SPS opens Studio directly.','02-setup','Page / Pillar / Format / Confirm'),
  S('貼入新聞稿及改寫要求','Provide the press release and request','在 Studio 右側按 Generate。Mode 用 Write new caption，Template 保留 Pillar default。開啟客戶的 Word 或 PDF，把本次要改寫的內文及簡短要求貼入 Direction for this run；保留年份、價格及限制，不貼傳媒聯絡資料。','In Studio, select Generate. Use Write new caption and Pillar default. Open the client’s Word or PDF and paste the relevant text with a short request into Direction for this run. Keep the year, prices and restrictions; omit press-contact details.','03-studio','Generate'),
  S('開始生成，等待完成','Generate and wait for completion','按 Generate caption。可用 Manage generation jobs 查看進度；仍在 Queued 或生成中時，等待同一筆工作完成，不用再按一次。','Select Generate caption. Use Manage generation jobs to check progress. While queued or generating, wait for the same request rather than submitting it again.','05-rewrite-request','Generate caption'),
  S('核對並修改文案','Review and edit the caption','生成完成後，回到 Caption 核對產品、日期、價格及限制；畫面未更新時，重新整理同一頁。需要小修改可直接編輯 Caption，不要把過期優惠寫成現行優惠。','After generation, check the products, dates, prices and restrictions in Caption. If the view has not updated, refresh the same page. Make small edits directly in Caption; do not present an expired offer as current.','11-caption-review','Caption'),
  S('加入客戶提供的圖片','Add the client’s image','在預覽按 Add media，再在 Media 按 Add photo。打開選圖面板後按 Upload，選擇本機的客戶圖片；不要把 Word 文件當成圖片上傳。','Choose Add media in the preview, then Add photo in Media. In the picker, select Upload and choose the client’s local image. Do not upload the Word document as an image.','07-add-media','Add media / Add photo'),
  S('確認選圖並保存圖片','Confirm and save the image','核對選中的檔名，按 Add photo。圖片出現在預覽後，再按 Save Post media，等到顯示已保存。','Check the selected filename and choose Add photo. Once the preview shows the image, select Save Post media and wait for confirmation.','09-select-upload','Add photo'),
  S('保存整份草稿','Save the complete draft','核對 Caption 和圖片，再按右下角 Save draft，等待 Saved 狀態；保存圖片不等於已保存所有文案修改。','Check the Caption and image, then select Save draft at the bottom right. Wait for Saved. Saving media alone does not save all caption edits.','12-save-draft','Save draft'),
  S('重新開啟，確認草稿完整','Reopen and verify the draft','保存後重新整理目前頁面，確認文案和圖片仍在、畫面顯示 Saved。按右側 Publishing，往下查看 Review & approval，確認仍未送審。這裡只完成內容製作，需要發布時再進入發布流程。','After saving, refresh the same page and verify the caption, image and Saved state. Select Publishing on the right and scroll to Review & approval to check that it has not been submitted. This workflow ends at a draft; use the publishing workflow when ready.','13-saved-draft','Saved')
 ];
}
uiCreationGuide=function(){
 const steps=pressReleaseUiSteps();
 const extras={
  2:deliveryStepAction(uiStep('核對 Mode 及 Template，再貼入原文與要求。','Check Mode and Template, then paste the source text and request.','../sps-create-20261207/05-rewrite-request.jpg','Mode / Template / Direction for this run'))+`<div class="agent-prompt"><div class="prompt-head"><strong>${uiWord('改寫要求','Rewrite request')}</strong><button type="button" class="text-button" data-press-release-copy>${I('copy')}${uiWord('複製','Copy')}</button></div><pre>${esc(pressReleasePrompt[lang])}</pre></div>`,
  3:deliveryStepAction(uiStep('按 Manage generation jobs 查看進度，完成後關閉視窗返回貼文。','Select Manage generation jobs to check progress. Close the dialog when complete to return to the post.','../sps-create-20261207/06-generation-job.jpg','Queued')),
  5:deliveryStepAction(uiStep('按 Upload 選擇圖片。','Select Upload to choose the image.','../sps-create-20261207/08-upload.jpg','Upload')),
  6:deliveryStepAction(uiStep('圖片出現後按 Save Post media。','Once the image appears, select Save Post media.','../sps-create-20261207/10-save-media.jpg','Save Post media')),
  8:deliveryStepAction(uiStep('在 Publishing 核對尚未送審，不按批准或發布。','In Publishing, check that it has not been submitted. Do not approve or publish.','../sps-create-20261207/14-not-submitted.jpg','Not submitted for review'))
 };
 return `<section class="creation-module press-release-guide"><h2>${uiWord('把客戶新聞稿改寫成貼文','Turn a client press release into a post')}</h2><p class="knowledge-intro">${uiWord('用 SPS 的 AI 改寫文案，再加入客戶圖片並保存草稿。以下以奇華歷史新聞稿及 Facebook Photo 示範，不包含發布。','Use SPS AI to rewrite the copy, add the client’s image and save a draft. This example uses an archived Kee Wah press release and Facebook Photo; publishing is not included.')}</p><ol class="ui-steps creation-steps">${steps.map((step,i)=>`<li><span class="ui-index">${i+1}</span><div><h3>${step.title[lang==='zh'?0:1]}</h3>${deliveryStepAction(step)}${extras[i]||''}</div></li>`).join('')}</ol><a class="text-button" href="https://spa.nmg.com.hk/pipeline" target="_blank" rel="noopener">${I('external-link')}${uiWord('開啟 SPS','Open SPS')}</a></section>`;
};
document.addEventListener('click',async event=>{
 if(!event.target.closest('[data-press-release-copy]'))return;
 try{await staticWriteClipboard(pressReleasePrompt[lang]);toast(t().copied);}catch{toast(t().copyError);}
});
