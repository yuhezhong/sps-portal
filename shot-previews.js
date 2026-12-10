function screenshotPreviewSource(button){
 if(button.dataset.uiShot)return 'assets/sps-ui/'+markerImage(button.dataset.uiShot,button.dataset.uiCaption);
 if(button.dataset.webShot)return 'assets/chatgpt-connect/'+button.dataset.webShot;
 if(button.dataset.jezzShot)return 'assets/jezz-gpt/'+jezzGptShots[button.dataset.jezzShot].file;
 if(button.dataset.agentShot){
  const action=[...agentSetupCopy[lang].actions,...agentSetupCopy[lang].codexActions].find(a=>a[2]+'|'+a[3]===button.dataset.agentShot);
  if(action)return 'assets/'+(action[5]||'sps-connect')+'/'+action[2];
 }
 return null;
}
function decorateScreenshotPreviews(){
 document.querySelectorAll('button[data-ui-shot],button[data-web-shot],button[data-agent-shot],button[data-jezz-shot]').forEach(button=>{
  const src=screenshotPreviewSource(button);
  if(!src)return;
  const title=button.dataset.uiCaption||button.dataset.webTargets||button.dataset.agentShot?.split('|')[1]||button.textContent.trim();
  const label=uiWord('查看截圖','View screenshot');
  button.classList.add('shot-preview');
  button.setAttribute('aria-label',label+'：'+title);
  button.innerHTML=`<img src="${esc(src)}" alt="" loading="lazy" decoding="async"><span>${label}</span>${I('expand')}`;
 });
 if(window.lucide)lucide.createIcons();
}
const renderBeforeShotPreviews=render;
render=function(){renderBeforeShotPreviews();decorateScreenshotPreviews();};
decorateScreenshotPreviews();
