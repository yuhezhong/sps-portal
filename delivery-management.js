const externalDeliveryNotes={
 metaSchedule:['如需改期、取消或修改內容，請到 Meta Business Suite 的規劃工具開啟原排程。','To reschedule, cancel or edit, open the original scheduled post in Meta Business Suite Planner.'],
 facebookPublished:['如需修改或移除已發布的貼文，請到原本的 Facebook 專頁處理。','To edit or remove a published post, go to its original Facebook Page.'],
 instagramPublished:['如需修改或封存已發布的內容，請到原本的 Instagram 帳戶處理。','To edit or archive published content, go to its original Instagram account.'],
 metaDraft:['如需核對、修改或發布草稿，請到 Meta Business Suite 的草稿清單處理。','To verify, edit or publish the draft, find it in Meta Business Suite Drafts.'],
 wordpressPublished:['請到原 WordPress 站點確認文章是否已公開，或在同一篇文章修改內容。','Verify the article is public on its original WordPress site, or edit that same article there.'],
 wordpressDraft:['如需核對、修改或發布草稿，請到原 WordPress 站點開啟同一篇文章。','To verify, edit or publish the draft, open the same article on its original WordPress site.']
};

// Keep change/cancellation guidance and its update date together.
const deliveryManagementGuide={
 updated:'2026-11-26',
 rows:[
  {state:['Facebook · 已發布','Facebook · Published'],note:externalDeliveryNotes.facebookPublished},
  {state:['Facebook · Meta 原生排程','Facebook · Meta-native schedule'],note:externalDeliveryNotes.metaSchedule},
  {state:['Facebook · SPS 定時發送','Facebook · Timed SPS dispatch'],timing:['未發送前，在 Publishing 開啟原工作的 Manage delivery：改時間用 Reschedule／Save schedule，取消用 Cancel schedule。再到 Activity 核對時間或 Cancelled。','Before dispatch, open Manage delivery for the original job in Publishing. Use Reschedule / Save schedule to change time or Cancel schedule to cancel. Verify the time or Cancelled in Activity.'],editing:['先取消，再確認文案已解鎖，才修改、保存及重新審批、排程。單圖若仍是 Approved、文案唯讀，請聯絡 NML 返回編輯；此系統流程問題修復中。','Cancel first and verify the caption is unlocked before editing, saving, obtaining fresh approval and scheduling. If a single-image post remains Approved and read-only, contact NML to return it to editing; this workflow issue is being fixed.']},
  {state:['Instagram · 已發布','Instagram · Published'],note:externalDeliveryNotes.instagramPublished},
  {state:['Instagram · Meta 原生排程','Instagram · Meta-native schedule'],timing:['/','/'],editing:['/','/']},
  {state:['Instagram · SPS 定時發送','Instagram · Timed SPS dispatch'],timing:['未發送前，在 SPS 修改時間或取消；以該格式實際提供的入口為準，保存後核對結果。','Before dispatch, change the time or cancel in SPS using the controls available for that format, then verify the saved result.'],editing:['先確認取消。Carousel 按 Return Carousel to editing；Story 用 Cancel and unlock draft。單圖若仍是 Approved、文案唯讀，請聯絡 NML 返回編輯；此系統流程問題修復中。解鎖後修改、保存及重新審批。','Verify cancellation first. Use Return Carousel to editing for Carousel or Cancel and unlock draft for Story. If a single-image caption remains Approved and read-only, contact NML to return it to editing; this workflow issue is being fixed. Edit and save only after unlocking, then obtain fresh approval.']}
 ],
 workaround:[
  ['確認原排程已取消，且沒有發送中、已發布或結果不明的工作。','Verify cancellation and ensure no delivery is running, published or uncertain.'],
  ['在 Publishing 的 Review & approval 按 Return Carousel to editing；確認顯示 Changes requested，文案恢復可編輯。','In Publishing > Review & approval, choose Return Carousel to editing. Verify Changes requested and an editable caption.'],
  ['修改文案及 Save draft，重載後核對修改已保存。審批會回到 Not Submitted。','Edit the caption and Save draft. Reload to verify the saved change. Approval returns to Not Submitted.'],
  ['核對原圖片數量及次序，再送審、批准及重新排程。不需要新增空白圖片。','Verify the original image count and order, then submit, approve and schedule again. No empty image item is needed.']
 ]
};
function deliveryManagementButton(){
 const label=uiWord('修改與取消規則','Editing and cancellation rules');
 return `<button class="delivery-management-launch" data-delivery-management aria-label="${label}" title="${label}" aria-haspopup="dialog">${I('info')}<span>${label}</span></button>`;
}
function deliveryManagementContent(){
 const index=lang==='zh'?0:1,heads=uiWord(['平台／狀態','修改時間或取消','修改內容'],['Platform / state','Change time or cancel','Edit content']);
 return `<header><div><h2 id="delivery-management-title">${uiWord('發布後／排程後：修改與取消','After publishing or scheduling: changes and cancellation')}</h2><p>${uiWord('更新於','Updated')} <time datetime="${deliveryManagementGuide.updated}">${deliveryManagementGuide.updated}</time></p></div><button class="icon-button" data-management-close aria-label="${uiWord('關閉','Close')}" title="${uiWord('關閉','Close')}">${I('x')}</button></header>
 <div class="delivery-management-body"><p>${uiWord('先確認是否已公開，再看排程由 Meta 還是 SPS 負責。','First check whether the content is public, then identify whether Meta or SPS owns the schedule.')}</p>
 <table><caption class="sr-only">${uiWord('修改與取消對照表','Changes and cancellation reference')}</caption><thead><tr>${heads.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${deliveryManagementGuide.rows.map(row=>`<tr><th scope="row">${row.state[index]}</th>${row.note?`<td colspan="2" data-label="${uiWord('後續處理','Next step')}">${row.note[index]}</td>`:`<td data-label="${heads[1]}">${row.timing[index]}</td><td data-label="${heads[2]}">${row.editing[index]}</td>`}</tr>`).join('')}</tbody></table>
 <section class="delivery-management-warning"><h3>${uiWord('IG Carousel：返回編輯','IG Carousel: return to editing')}</h3><p>${uiWord('取消排程後若仍是 Approved，先返回編輯，再修改內容。不需要新增空白圖片。','If a cancelled schedule remains Approved, return to editing before changing the content. No empty image item is needed.')}</p><ol>${deliveryManagementGuide.workaround.map(step=>`<li>${step[index]}</li>`).join('')}</ol></section>
 <p>${uiWord('若回執或發布結果不明，先查證，不要重發或重排。','If a receipt or delivery outcome is uncertain, investigate before resending or rescheduling.')}</p></div>`;
}
let deliveryManagementDialog;
document.addEventListener('click',e=>{
 if(e.target.closest('[data-delivery-management]')){
  if(!deliveryManagementDialog){
   deliveryManagementDialog=document.createElement('dialog');
   deliveryManagementDialog.className='delivery-management-dialog';
   deliveryManagementDialog.setAttribute('aria-labelledby','delivery-management-title');
   document.body.append(deliveryManagementDialog);
   deliveryManagementDialog.addEventListener('click',event=>{if(event.target===deliveryManagementDialog||event.target.closest('[data-management-close]'))deliveryManagementDialog.close();});
  }
  deliveryManagementDialog.innerHTML=deliveryManagementContent();
  if(typeof lucide!=='undefined')lucide.createIcons({root:deliveryManagementDialog});
  deliveryManagementDialog.showModal();
 }
});
