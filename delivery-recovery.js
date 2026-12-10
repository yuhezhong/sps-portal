function deliveryStageIndices(steps,unavailable=false){
 const save=Math.max(0,steps.findIndex(s=>s.button?.split(' / ').includes('Save draft')));
 if(unavailable)return [0,save,steps.length-1];
 const preparation=uiCases[uiCase].steps;
 const delivery=Math.min(steps.length-1,preparation.length-(uiCase==='wpArticle'&&uiDeliveryMode==='publish'?1:0));
 const reviewIndex=steps.findIndex((s,i)=>i>save&&i<delivery&&/Publishing|review|Approve/i.test(s.button||''));
 const review=reviewIndex<0?save:reviewIndex;
 const receipt=steps.findIndex((s,i)=>i>delivery&&/published|scheduled|receipt|verify|check-draft/.test(s.image||'')&&!/confirm|schedule-ready/.test(s.image||''));
 return [0,save,review,delivery,receipt<0?steps.length-1:receipt];
}
function deliveryStageNavigation(labels,route,unavailable,hasFollowUp=false){
 const indices=deliveryStageIndices(route.steps,unavailable);
 const icons=['file-text','save','badge-check',['schedule','spsSchedule'].includes(uiDeliveryMode)?'calendar-clock':'send','circle-check'];
 const entries=labels.map((label,i)=>({label,icon:icons[i],target:`delivery-main-step-${indices[i]}`}));
 if(!unavailable)entries.push({label:deliveryRecoveryTitle(),icon:'refresh-cw',target:'delivery-recovery-title'});
 if(Array.isArray(hasFollowUp))entries.push(...hasFollowUp);
 else if(hasFollowUp)entries.push({label:uiWord(['schedule','spsSchedule'].includes(uiDeliveryMode)?'修改／取消排程':uiDeliveryMode==='draft'?'草稿後續處理':'發布後處理',['schedule','spsSchedule'].includes(uiDeliveryMode)?'Change / cancel schedule':uiDeliveryMode==='draft'?'Manage draft':'After publishing'),icon:'file-pen-line',target:'delivery-follow-up'});
 return `<nav aria-label="${uiWord('操作流程段落','Workflow sections')}"><ol class="delivery-path">${entries.map(({label,icon,target})=>`<li><button type="button" class="delivery-stage-jump" data-delivery-jump="${target}" aria-controls="${target}">${I(icon)}<span>${esc(label)}</span></button></li>`).join('')}</ol></nav>`;
}
function deliveryRecoveryTitle(){return uiDeliveryMode==='draft'?uiWord('找不到平台草稿？','Can’t find the platform draft?'):uiWord('發布失敗／未見貼文','Failed or missing post');}
const recoveryShot=(zh,en,file,button)=>uiStep(zh,en,`../sps-ui-20261207/${file}.jpg`,button);
function deliveryRecoveryGuide(route,context={}){
 if(['development','qualification-required'].includes(route.state)||!context.platform&&uiCases[uiCase].lookup)return '';
 const platform=context.platform||uiCases[uiCase].platform;
 const draft=uiDeliveryMode==='draft',scheduled=['schedule','spsSchedule'].includes(uiDeliveryMode);
 const report=typeof document.getElementById==='function'&&document.getElementById('problem-report-launch')?
  uiWord('請把錯誤畫面的截圖交給 NML 協助。','Send a screenshot of the error to NML for help.'):
  uiWord('把錯誤畫面的截圖交給 NML，請 NML 協助。','Send the error screenshot to NML for help.');
 const intro=draft?uiWord('已按保存到平台，卻找不到草稿？先查看原有紀錄及平台草稿清單，確認後再處理，避免重複建立。','Saved a platform draft but can’t find it? Check the original delivery record and the platform’s drafts before sending it again.'):
  scheduled?uiWord('到了發布時間，平台仍看不到貼文？用 Manage delivery 查看原因。平台可能已發布、但 SPS 未收到確認，先查清楚才決定是否重試。','The scheduled time has passed but the post is missing? Check Manage delivery. The platform may have published it without SPS receiving confirmation. Check before retrying.'):
  uiWord('按了發布卻顯示失敗，或平台看不到貼文？平台可能已發布、但 SPS 未收到確認。用 Manage delivery 查清楚，避免重複發布。','Publishing failed, or the post is missing? The platform may have published it without SPS receiving confirmation. Use Manage delivery to check before sending it again.');
 const steps=platform==='instagram'?[
  recoveryShot('在原貼文開啟 Publishing，按 Manage delivery（或顯示異常的狀態），查看原因並核對 Instagram 帳戶。','On the original post, open Publishing and select Manage delivery or the issue status. Read the message and check the Instagram account.','manage-entry','Delivery uncertain'),
  recoveryShot('按 Check original Instagram media，讓 SPS 再查一次發布結果。','Select Check original Instagram media to check the result again in SPS.','manage-check','Check original Instagram media'),
  uiStep('確認 Instagram 沒有這篇貼文，而且 SPS 顯示 Retry publishing 時，才勾選「已確認未發布」並按 Retry publishing，繼續完成原貼文。','Only if the post is absent from Instagram and SPS offers Retry publishing, tick the confirmation that it has not been published, then select Retry publishing.',null,''),
  recoveryShot('沒有重試按鈕，或仍無法確認是否已發布？先不要重發。'+(lang==='zh'?report:''),'No retry button, or still unsure whether it was published? Do not resend. '+(lang==='en'?report:''),'manage-result','Original delivery is still held')
 ]:[
  platform==='wordpress'?refreshedStep('在原文章開啟 Publishing，按 Manage delivery 查看原因，核對 WordPress 站點及文章編號。','On the original article, open Publishing and select Manage delivery. Read the message and check the WordPress site and article ID.','wp-manage-entry','Manage delivery'):
   refreshedStep('在原貼文開啟 Publishing，按 Manage delivery（或顯示異常的狀態），查看原因並核對 Facebook 專頁。','On the original post, open Publishing and select Manage delivery or the issue status. Read the message and check the Facebook Page.','facebook-meta-scheduled','Manage delivery'),
  uiStep('找不到，或仍無法確認？先不要另建一篇。'+(lang==='zh'?report:''),'Still missing or unsure? Do not create a replacement post. '+(lang==='en'?report:''),null,'')
 ];
 const verify=platform==='instagram'?'':draft?uiWord('可到原平台的草稿清單核對，找到同一篇就不用再送。','Check the original platform’s drafts and do not resend if the same item is there.'):
  platform==='wordpress'?uiWord('可到原 WordPress 站點核對同一篇文章的狀態，不要另建一篇。','Check the same article’s status on the original WordPress site rather than creating another one.'):
  uiWord('可到原本的 Facebook 專頁核對，找到同一篇貼文就不用再發布。','Check the original Facebook Page and do not republish if the same post is there.');
 const story=platform==='instagram'&&(uiCase==='igStory'||context.story)?uiWord('Story 要逐張確認；已有部分發布時，不要整組重發。','Check each Story frame. If some are already published, do not resend the whole set.') : '';
 return `<section class="delivery-recovery" aria-labelledby="delivery-recovery-title"><h3 id="delivery-recovery-title" class="delivery-section-target" tabindex="-1">${deliveryRecoveryTitle()}</h3><p>${intro}</p>${deliverySteps(steps,'delivery-recovery')}${verify||story?`<p class="delivery-note">${verify||story}</p>`:''}</section>`;
}
Object.assign(manualMarkers,{
 '../sps-ui-20261207/manage-entry.jpg':{'Delivery uncertain':[71.445,70.32,7.30,2.40]},
 '../sps-ui-20261207/manage-activity.jpg':{'Activity':[93.18,42.5,3.7,2.4],'Delivery uncertain':[71.445,70.32,7.30,2.40]},
 '../sps-ui-20261207/manage-check.jpg':{'Check original Instagram media':[33.9,56.45,12.9,2.6]},
 '../sps-ui-20261207/manage-result.jpg':{'Original delivery is still held':[35.85,61.8,12.2,2.4]}
});
document.addEventListener('click',event=>{
 const button=event.target.closest('[data-delivery-jump]');
 if(!button)return;
 const target=document.getElementById(button.dataset.deliveryJump);
 if(!target)return;
 target.scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 target.focus({preventScroll:true});
 button.closest('.delivery-path').querySelectorAll('button').forEach(item=>item.removeAttribute('aria-current'));
 button.setAttribute('aria-current','step');
});
