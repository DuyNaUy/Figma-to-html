// Dropdown Language
const langDropdown = document.querySelector('.lang-dropdown');
const arrow = langDropdown.querySelector('.arrow');
const langMenu = langDropdown.querySelector('.lang-menu');
const langSelectFlag = langDropdown.querySelector('.lang-select .flag');
const langSelectText = langDropdown.querySelector('.lang-text');

arrow.addEventListener('click', (e)=>{
  langDropdown.classList.toggle('open');
  e.stopPropagation();
});

langMenu.querySelectorAll('li').forEach(item=>{
  item.addEventListener('click', ()=>{
    langSelectFlag.src = item.dataset.flag;
    langSelectFlag.alt = item.dataset.lang;
    langSelectText.textContent = item.dataset.lang;
    langDropdown.classList.remove('open');
  });
});

document.addEventListener('click', e=>{
  if(!langDropdown.contains(e.target)){
    langDropdown.classList.remove('open');
  }
});

// Scroll animation images
const images = document.querySelectorAll('.image-container');
function handleScrollAnimation(){
  const windowHeight = window.innerHeight || document.documentElement.clientHeight;
  images.forEach(img=>{
    const rect = img.getBoundingClientRect();
    if(rect.top < windowHeight - 50){
      img.classList.add('active');
    }else{
      img.classList.remove('active');
    }
  });
}
window.addEventListener('scroll', handleScrollAnimation);

// Modals
const modalCreate = document.getElementById('account-modal');
const modalLogin = document.getElementById('login-modal');
const btnUserIcon = document.getElementById('accountBtn');
const btnCloseCreate = document.getElementById('closeAccount');
const btnCloseLogin = document.getElementById('closeLogin');
const linkGoLogin = document.getElementById('goLogin');
const linkGoSignup = document.getElementById('goSignup');

modalCreate.addEventListener('click', e=>e.stopPropagation());
modalLogin.addEventListener('click', e=>e.stopPropagation());

btnUserIcon.addEventListener('click', e=>{
  e.stopPropagation();
  modalCreate.style.display = 'flex';
  modalLogin.style.display = 'none';
});

btnCloseCreate.addEventListener('click', ()=>modalCreate.style.display='none');
btnCloseLogin.addEventListener('click', ()=>modalLogin.style.display='none');

linkGoLogin.addEventListener('click', e=>{
  e.stopPropagation();
  modalCreate.style.display='none';
  modalLogin.style.display='flex';
});
linkGoSignup.addEventListener('click', e=>{
  e.stopPropagation();
  modalLogin.style.display='none';
  modalCreate.style.display='flex';
});

window.addEventListener('click', e=>{
  if(e.target===modalCreate) modalCreate.style.display='none';
  if(e.target===modalLogin) modalLogin.style.display='none';
});


document.querySelector(".cart").addEventListener("click", e => {
  e.preventDefault();
  loadPage("cart");
});



  document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll(".nav-item");
  const content = document.getElementById("content");

  // Các section mặc định của Home
  const home = document.querySelectorAll(
    ".hero, .section, .features,  .image-container ,.price-list"
  );

 async function loadPage(page) {
  if (page === "home") {
  
    content.innerHTML = "";
home.forEach(sec => sec.style.display = "");
  } else {
    home.forEach(sec => sec.style.display = "none");

    try {
      const res = await fetch(`./pages/${page}.html`);
      if (!res.ok) throw new Error("Không tìm thấy file " + page);
      const html = await res.text();
      content.innerHTML = html;
    } catch (err) {
      content.innerHTML = `<h1>Error</h1><p>${err.message}</p>`;
    }
  }
}


  // Bắt sự kiện click
  links.forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const page = link.dataset.page;
      loadPage(page);
    });
  });

  // Load Home mặc định
  loadPage("home");
});


