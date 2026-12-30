(()=>{
 const content=document.querySelector('.stage'),cat=document.querySelector('canvas');
 const copy=content.cloneNode(true);
 copy.classList.add('lines');copy.setAttribute('aria-hidden','true');copy.inert=true;
 copy.querySelectorAll('a').forEach(a=>a.removeAttribute('href'));
 content.classList.add('content');
 document.body.append(copy,cat,content);
 const under=copy.querySelectorAll('.tile'),over=content.querySelectorAll('.tile');
 function update(){over.forEach((tile,i)=>{
  const on=tile.matches('.swap:hover,.me:hover,:focus-within');
  const box=tile.matches('.swap:hover,.me:hover,:focus-visible')||!!tile.querySelector(':focus-visible');
  for(const t of [tile,under[i]]){t.classList.toggle('on',on);t.classList.toggle('box',box)}})}
 for(const type of ['pointerover','pointerout','focusin','focusout'])content.addEventListener(type,()=>setTimeout(update));
 update();
})();
