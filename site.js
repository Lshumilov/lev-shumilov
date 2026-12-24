(() => {
  const form = document.getElementById('brief');
  const status = document.getElementById('form-status');
  const source = (() => {
    const clean = value => (value || '').replace(/[^a-zа-яё0-9_. -]/gi,'').trim().slice(0,32);
    const key = 'lev-shumilov:lead-source';
    const utm = clean(new URLSearchParams(location.search).get('utm_source'));
    const ref = document.referrer ? new URL(document.referrer) : null;
    let value = utm;
    if (!value && ref && ref.origin !== location.origin) {
      const host = ref.hostname.replace(/^www\./,'');
      value = /(^|\.)yandex\.(ru|com)$/.test(host) ? 'Яндекс' :
        /(^|\.)google\.(ru|com)$/.test(host) ? 'Google' :
        /(^|\.)(t\.me|telegram\.org)$/.test(host) ? 'Telegram' : clean(host);
    }
    try {
      if (value) sessionStorage.setItem(key,value);
      else value = clean(sessionStorage.getItem(key));
    } catch {}
    return value || 'Не определён';
  })();
  let sending = false;
  form.addEventListener('input',()=>{if(!sending)status.textContent=''});
  form.elements.contact.addEventListener('input',()=>form.elements.contact.setCustomValidity(''));
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const contact=form.elements.contact;
    contact.value=contact.value.trim();contact.setCustomValidity(contact.value.length<3?'Укажите Telegram, телефон или другой контакт для ответа.':'');
    if (sending || !form.reportValidity()) return;
    if (!form.dataset.endpoint) {
      status.textContent = 'Форма пока не подключена. Напишите мне напрямую в Telegram по ссылке рядом.';
      return;
    }
    status.classList.remove('is-success');
    sending = true;
    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    status.textContent = 'Отправляем заявку…';
    try {
      const snapshot = Object.fromEntries(new FormData(form));
      const data = {...snapshot};
      data.task = [data.task.trim() || 'Не указана', 'Услуга: '+data.service, 'Источник: '+source].join('\n');
      const response = await fetch(form.dataset.endpoint, {
        method: 'POST', headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data), signal: AbortSignal.timeout(15000)
      });
      const result = await response.json();
      if (!response.ok || result.ok !== true) throw new Error('send failed');
      const unchanged=Object.entries(snapshot).every(([key,value])=>form.elements[key]?.value===value);
      if(unchanged){form.reset();form.elements.service.value=snapshot.service;}
      status.classList.add('is-success');
      status.textContent = 'Заявка отправлена! Лёва свяжется с вами по указанному контакту.'+(unchanged?'':' Изменения, сделанные во время отправки, оставлены в форме.');
    } catch {
      status.textContent = 'Не удалось подтвердить отправку. Ваши данные сохранены в форме. Попробуйте позже или напишите мне в Telegram.';
    } finally {
      sending = false;
      button.disabled = false;
    }
  });
})();
