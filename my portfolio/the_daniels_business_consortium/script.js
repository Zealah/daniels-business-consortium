const menuButton=document.querySelector('.menu-button');const nav=document.querySelector('.nav');
menuButton?.addEventListener('click',()=>{const isOpen=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(isOpen));});
document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton?.setAttribute('aria-expanded','false');}));
document.querySelectorAll('#year').forEach(el=>el.textContent=new Date().getFullYear());
const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll('.section,.venture-card,.venture-detail,.principle-list article,.founder-profile-art,.founder-profile-copy').forEach(el=>{el.classList.add('reveal');revealObserver.observe(el);});
