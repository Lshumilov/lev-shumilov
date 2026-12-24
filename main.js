(() => {
  const $=query=>document.querySelector(query);
  const all=query=>document.querySelectorAll(query);
  const menu=$('.menu-toggle'), nav=$('#nav');
  function setOpen(open) {
    menu.setAttribute('aria-expanded',String(open));
    nav.classList.toggle('active',open);
  }
  menu.onclick=()=>setOpen(menu.getAttribute('aria-expanded')!=='true');
  document.addEventListener('click',e=>{if(!menu.contains(e.target))setOpen(false)});
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&nav.classList.contains('active')){setOpen(false);menu.focus()}
  });
  document.addEventListener('focusin',e=>{if(!e.target.closest('.mast'))setOpen(false)});
  const cases={
    paprika:['Кафе-бар «Паприка»','Гостю за столиком нужно быстро открыть меню, а организатору банкета — посмотреть залы и уточнить дату. Для этих задач я собрал одну страницу.','Добавил меню с ценами, фотографии залов, часы работы и адрес. По QR-коду гость открывает меню, а кнопка бронирования ведёт в сообщения ВК. Дату подтверждает администратор.','https://paprika-krsk.ru/'],
    law:['«Долги по нулям»','Человеку, который впервые обращается за юридической помощью, важно заранее понять стоимость услуги и узнать, где находится офис.','Я собрал сайт с описанием услуги, ценой и контактами. Следующий этап — продвижение компании в социальных сетях и работа с карточками на картах.','https://bflkrk.ru/']
  };
  const dialog=$('#project');
  const views=all('[data-view]');
  views.forEach(btn=>btn.onclick=()=>{
    $('.projects-grid').dataset.preview=btn.dataset.view;
    views.forEach(el=>el.setAttribute('aria-pressed',String(el===btn)));
  });
  all('[data-case]').forEach(btn=>{
    btn.setAttribute('aria-haspopup','dialog');
    btn.onclick=()=>{
      const [name,story,detail,url]=cases[btn.dataset.case];
      $('#case-heading').textContent=name;
      $('#case-story').textContent=story;
      $('#case-detail').textContent=detail;
      $('#case-url').href=url;
      const phone=$('.projects-grid').dataset.preview==='phone';
      const target=$('.case-img');
      target.src=btn.closest('article').querySelector(phone?'.narrow':'.wide').src;
      target.alt=name+(phone?' на телефоне':' на компьютере');
      target.classList.toggle('mobile-shot',phone);
      dialog.showModal();
      $('.case-scroll').scrollTop=0;
    };
  });
  dialog.addEventListener('click',e=>{if(e.target===dialog||e.target.closest('a[href="#napisat"],.close'))dialog.close()});
  const toggle=$('#extra'),others=$('#others');
  function showExtra(open) {
    toggle.setAttribute('aria-expanded',String(open));
    others.hidden=!open;
    toggle.textContent=open?'Скрыть дополнительные услуги':'Ещё услуги';
  }
  toggle.onclick=()=>showExtra(others.hidden);
  function selectService(key){
    const option=[...$('#service').options].find(o=>o.dataset.key===key);
    if(!option)return;
    $('#service').selectedIndex=option.index;
    $('#service').dispatchEvent(new Event('input',{bubbles:true}));
  }
  all('[data-service]').forEach(el=>el.onclick=()=>selectService(el.dataset.service));
  $('#project a[href="#napisat"]').onclick=()=>selectService('sites');
  const entryKey=new URLSearchParams(location.search).get('service');
  if(entryKey)selectService(entryKey);
  function goToService(){
    const item=document.getElementById(location.hash.slice(1));
    if(!item?.classList.contains('offer'))return;
    if(others.contains(item))showExtra(true);
    item.open=true;
    requestAnimationFrame(()=>item.scrollIntoView({block:'start'}));
  }
  all('.offer').forEach(el=>el.addEventListener('toggle',()=>{
    if(el.open&&el.getBoundingClientRect().top<0)el.scrollIntoView({block:'start'});
  }));
  addEventListener('hashchange',goToService);goToService();
})();
