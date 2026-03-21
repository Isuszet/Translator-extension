let translationBox = null;

document.addEventListener('mouseup', (e) => {
  // Небольшая задержка чтобы выделение завершилось
  setTimeout(() => {
    const selectedText = window.getSelection().toString().trim();
    
    // Удаляем старый блок если клик вне него
    if (translationBox && !translationBox.contains(e.target)) {
      removeTranslationBox();
    }

    // Если текст выделен и это не внутри нашего блока
    if (selectedText && selectedText.length > 0 && (!translationBox || !translationBox.contains(e.target))) {
      showTranslation(selectedText, e.pageX, e.pageY);
    }
  }, 10);
});

// Закрытие при клике вне блока
document.addEventListener('mousedown', (e) => {
  if (translationBox && !translationBox.contains(e.target)) {
    const selection = window.getSelection();
    // Проверяем что мы не кликаем на выделенный текст
    if (!selection.toString().trim()) {
      removeTranslationBox();
    }
  }
});

function showTranslation(text, x, y) {
  removeTranslationBox();

  // Создаём блок перевода
  translationBox = document.createElement('div');
  translationBox.className = 'gemini-translator-box';
  translationBox.innerHTML = `
    <div class="translator-header">
      <span class="translator-icon">🌍</span>
      <span class="translator-loading">Перевожу...</span>
      <button class="translator-close">×</button>
    </div>
    <div class="translator-content"></div>
  `;

  document.body.appendChild(translationBox);

  // Позиционирование
  const selection = window.getSelection();
  const range = selection.getRangeAt(0);
  const rect = range.getBoundingClientRect();
  
  translationBox.style.left = `${rect.left + window.scrollX}px`;
  translationBox.style.top = `${rect.bottom + window.scrollY + 10}px`;

  // Кнопка закрытия
  const closeBtn = translationBox.querySelector('.translator-close');
  closeBtn.addEventListener('click', removeTranslationBox);

  // Запрос перевода
  console.log('Отправляю запрос на перевод:', text);
  
  chrome.runtime.sendMessage(
    { action: 'translate', text: text },
    (response) => {
      console.log('Получен ответ:', response);
      
      const loadingEl = translationBox.querySelector('.translator-loading');
      const contentEl = translationBox.querySelector('.translator-content');

      if (response && response.success) {
        console.log('Перевод успешен!');
        loadingEl.style.display = 'none';
        contentEl.textContent = response.translation;
        contentEl.style.display = 'block';
      } else {
        const errorMsg = response && response.error ? response.error : 'Неизвестная ошибка';
        console.error('Ошибка:', errorMsg);
        loadingEl.textContent = 'Ошибка: ' + errorMsg;
        loadingEl.style.color = '#ef4444';
      }
    }
  );
}

function removeTranslationBox() {
  if (translationBox) {
    translationBox.remove();
    translationBox = null;
  }
}