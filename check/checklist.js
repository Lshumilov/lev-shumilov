// Галочки чек-листа: счётчик «N из 15», итог, сохранение отметок, нижняя плашка
(function () {
  var KEY = 'proverka-biznesa-v1';
  var boxes = [].slice.call(document.querySelectorAll('.item input'));
  var check = '<svg viewBox="0 0 24 24" fill="none" stroke="#1B1F3B" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  var saved = [];
  try { saved = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { saved = []; }

  boxes.forEach(function (b) {
    b.nextElementSibling.innerHTML = check;
    b.checked = saved.indexOf(b.dataset.id) !== -1;
    b.addEventListener('change', update);
  });

  function update() {
    var on = boxes.filter(function (b) { return b.checked; });
    var n = on.length;
    boxes.forEach(function (b) { b.closest('.item').classList.toggle('on', b.checked); });
    document.getElementById('n').textContent = n + ' из 15';
    document.getElementById('bar-n').textContent = n + ' из 15';
    [].forEach.call(document.querySelectorAll('.score > div'), function (d) {
      d.classList.toggle('now', n >= +d.dataset.min && n <= +d.dataset.max);
    });
    document.getElementById('reset').hidden = n === 0;
    try { localStorage.setItem(KEY, JSON.stringify(on.map(function (b) { return b.dataset.id; }))); } catch (e) {}
  }

  document.getElementById('reset').addEventListener('click', function () {
    boxes.forEach(function (b) { b.checked = false; });
    update();
  });

  // Нижняя плашка-счётчик видна только среди пунктов: на обложке она закрыла бы кнопку PDF, у итога не нужна
  var bar = document.getElementById('bar');
  var cover = document.querySelector('.cover');
  var itog = document.getElementById('itog');
  function placeBar() {
    var h = window.innerHeight;
    bar.hidden = cover.getBoundingClientRect().bottom > h * 0.4 || itog.getBoundingClientRect().top < h;
  }
  window.addEventListener('scroll', placeBar, { passive: true });
  window.addEventListener('resize', placeBar);
  placeBar();

  update();
})();
