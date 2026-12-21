// === Получаем элементы страницы ===
const strip = document.getElementById('strip');       // лента слайдов
const yearsBox = document.getElementById('years');    // колонка с годами

const order = Object.keys(years);   // ["1788", "1834", "1837", "1990", "2000"]
let current = 0;                    // индекс текущего года
const buttons = [];                 // здесь будут кнопки годов
const slides = [];                  // здесь будут слайды

// === Создаём слайды и кнопки ===
order.forEach((year, i) => {
  const d = years[year];            // данные текущего года

  // 1. Слайд
  const slide = document.createElement('div');
  slide.className = 'slide';
  slide.dataset.year = year;        // запомним год в атрибуте data-year

  // 2. Карточка
  const fig = document.createElement('figure');

  // 3. Обёртка вокруг картинки — даёт ей конкретную высоту
  const box = document.createElement('div');
  box.className = 'img-box';

  // 4. Само изображение
  const img = document.createElement('img');
  img.src = d.img;                  // путь к файлу
  img.alt = d.alt;                  // текст для доступности

  // 5. Подпись под фото
  const cap = document.createElement('figcaption');
  cap.textContent = d.alt;

  // 6. Собираем: картинка -> в обёртку, обёртка и подпись -> в карточку
  box.appendChild(img);
  fig.appendChild(box);
  fig.appendChild(cap);
  slide.appendChild(fig);
  strip.appendChild(slide);

  slides.push(slide);               // запоминаем слайд по индексу

  // 7. Кнопка с годом в шкале
  const btn = document.createElement('button');
  btn.textContent = year;
  btn.onclick = () => showYear(i);  // клик -> показать этот слайд
  buttons.push(btn);
  yearsBox.appendChild(btn);
});

// === Кнопка "следующий год" ===
const nextBtn = document.createElement('button');
nextBtn.className = 'next-btn';
nextBtn.textContent = '↓';
nextBtn.onclick = () => nextYear();
yearsBox.appendChild(nextBtn);

// === Показ слайда по индексу ===
function showYear(i) {
  current = i;
  const year = order[i];
  const slide = slides[i];

  if (slide) {
    // прокручиваем ленту так, чтобы слайд встал по центру видимой части
    const target = slide.offsetLeft - (strip.clientWidth - slide.clientWidth) / 2;
    strip.scrollTo({ left: target, behavior: 'smooth' });
  }

  // подсветка активной кнопки
  buttons.forEach(b => b.classList.remove('active'));
  if (buttons[i]) buttons[i].classList.add('active');

  // обновляем заголовок и описание справа
  document.getElementById('desc-title').textContent = years[year].title;
  document.getElementById('desc-text').textContent = years[year].text;
}

// === Следующий год по кругу ===
function nextYear() {
  showYear((current + 1) % order.length);
}

// Показываем первый слайд при загрузке
showYear(0);