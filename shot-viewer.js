function createShotViewer(dialog){
 let request=0,visibleRequest=null;
 const zoom=dialog.querySelector('[data-ui-zoom]');
 function resetZoom(available=false){
  if(!zoom)return;
  zoom.hidden=!available;
  zoom.setAttribute('aria-pressed','false');
  zoom.setAttribute('aria-label',uiWord('放大截圖','Zoom screenshot'));
  zoom.title=zoom.getAttribute('aria-label');
 }
 zoom?.addEventListener('click',()=>{
  const stage=dialog.querySelector('.shot-stage');
  const scroll=dialog.querySelector('.ui-shot-scroll');
  const active=stage.classList.toggle('is-detail');
  zoom.setAttribute('aria-pressed',String(active));
  const ring=stage.querySelector('.shot-ring');
  scroll.scrollLeft=active&&ring?ring.offsetLeft-scroll.clientWidth/2:0;
  scroll.scrollTop=active&&ring?ring.offsetTop-scroll.clientHeight/2:0;
 });
 function clear(){
  request++;
  visibleRequest=null;
  dialog.querySelector('.shot-stage').replaceChildren();
  dialog.querySelector('strong').textContent='';
  resetZoom();
 }
 dialog.addEventListener('close',()=>{if(!dialog.open&&visibleRequest===request)clear();});
 dialog.addEventListener('cancel',clear);
 return {
  async open({src,title,alt=title,mark}){
   if(dialog.open)dialog.close();
   clear();
   const current=request;
   const stage=document.createElement('div');
   stage.className='shot-stage';
   const image=document.createElement('img');
   image.alt=alt;
   image.src=src;
   stage.append(image);
   try{
    // Prepare off-screen so the image and its markers appear in one commit.
    await image.decode();
    if(current!==request)return false;
    const fullPage=src.includes('/sps-publish-20261209/');
    if(fullPage||/\/sps-(?:create|composer|publish)-20261207\//.test(src)){
     stage.className+=' fit-creation-shot';
     stage.style.setProperty('--shot-ratio',String(image.naturalWidth/image.naturalHeight));
    }
    if(fullPage){
     stage.className+=' full-page-shot';
     stage.style.setProperty('--shot-native-width',`${image.naturalWidth}px`);
    }
    if(src.includes('/sps-publish-20261208/')){
     stage.style.maxWidth=`${image.naturalWidth*1.5}px`;
     stage.style.marginInline='auto';
    }
    await mark(stage);
    if(current!==request)return false;
    dialog.querySelector('.shot-stage').replaceWith(stage);
    dialog.querySelector('strong').textContent=title;
    dialog.querySelector('.ui-shot-scroll').scrollTop=0;
    resetZoom(fullPage);
    visibleRequest=current;
    dialog.showModal();
    return true;
   }catch{
    if(current===request)toast(uiWord('圖片未能載入，請再試一次。','The image could not load. Please try again.'));
    return false;
   }
  }
 };
}
