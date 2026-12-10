async function staticWriteClipboard(text){
 if(navigator.clipboard&&window.isSecureContext)return navigator.clipboard.writeText(text);
 const previous=document.activeElement;
 const field=document.createElement('textarea');field.value=text;
 field.style.cssText='position:fixed;left:-10000px;top:0';document.body.append(field);field.select();
 const ok=document.execCommand('copy');field.remove();previous?.focus();
 if(!ok)throw Error('Clipboard unavailable');
}
const staticStorage={getItem(key){try{return window.localStorage.getItem(key);}catch{return null;}},setItem(key,value){try{window.localStorage.setItem(key,value);}catch{}}};
