portal=function(){
 const zh=lang==='zh';
 return header(zh?'SPS 入口':'SPS access',zh?'開始使用 SPS':'Start using SPS','')+
 '<div class="portal-content"><section class="portal-launch"><div><h2>Social Page Studio</h2><a class="portal-url" href="https://spa.nmg.com.hk/pipeline" target="_blank" rel="noopener noreferrer">spa.nmg.com.hk</a></div><a class="primary" href="https://spa.nmg.com.hk/pipeline" target="_blank" rel="noopener noreferrer">'+I('external-link')+(zh?'開啟 SPS':'Open SPS')+'</a></section><div class="portal-help"><span>'+(zh?'需要操作步驟？':'Need the steps?')+'</span><a href="#flow">'+(zh?'查看發布流程':'View publishing workflow')+'</a></div></div>';
};
