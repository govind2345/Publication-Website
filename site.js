document.addEventListener('DOMContentLoaded',()=>{
  const b=document.querySelector('.menu-toggle'),n=document.querySelector('.main-nav');
  if(b&&n)b.addEventListener('click',()=>{const open=n.classList.toggle('open');b.setAttribute('aria-expanded',String(open));b.textContent=open?'×':'☰'});
});
window.openProfile=function(img,name,role,desc,linkedin=''){
  let modal=document.getElementById('profileModal');
  if(!modal){
    modal=document.createElement('div');modal.id='profileModal';modal.className='profile-modal';
    modal.innerHTML='<div class="profile-modal-card"><button class="profile-modal-close" aria-label="Close">×</button><img alt=""><div class="profile-modal-copy"><h2></h2><h4></h4><p></p><a class="profile-link" target="_blank" rel="noopener noreferrer">View LinkedIn Profile</a></div></div>';
    document.body.appendChild(modal);
    modal.querySelector('.profile-modal-close').addEventListener('click',()=>modal.classList.remove('open'));
    modal.addEventListener('click',e=>{if(e.target===modal)modal.classList.remove('open')});
    document.addEventListener('keydown',e=>{if(e.key==='Escape')modal.classList.remove('open')});
  }
  modal.querySelector('img').src=img;modal.querySelector('img').alt=name;
  modal.querySelector('h2').textContent=name;modal.querySelector('h4').textContent=role;modal.querySelector('p').textContent=desc;
  const link=modal.querySelector('.profile-link');if(linkedin){link.href=linkedin;link.style.display='inline-block'}else{link.style.display='none'}
  modal.classList.add('open');
};
