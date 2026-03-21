// Загрузить сохранённый API ключ при открытии popup
document.addEventListener('DOMContentLoaded', async () => {
  const { geminiApiKey } = await chrome.storage.local.get('geminiApiKey');

  if (geminiApiKey) {
    document.getElementById('apiKeyInput').value = geminiApiKey;
    showStatus('✅ API ключ загружен', 'success');
  } else {
    showStatus('⚠️ API ключ не установлен', 'info');
  }
});

// Сохранить API ключ при клике на кнопку
document.getElementById('saveButton').addEventListener('click', async () => {
  const apiKey = document.getElementById('apiKeyInput').value.trim();

  if (!apiKey) {
    showStatus('❌ Введите API ключ', 'error');
    return;
  }

  if (!apiKey.startsWith('AIzaSy')) {
    showStatus('❌ Ключ похож на Google API (начинается с AIzaSy)', 'info');
  }

  try {
    await chrome.storage.local.set({ geminiApiKey: apiKey });
    showStatus('✅ API ключ успешно сохранён!', 'success');

    // Очистить поле ввода после 2 секунд
    setTimeout(() => {
      document.getElementById('apiKeyInput').value = '';
    }, 2000);
  } catch (error) {
    showStatus('❌ Ошибка при сохранении: ' + error.message, 'error');
  }
});

// Удалить ключ при двойном клике на поле ввода
document.getElementById('apiKeyInput').addEventListener('dblclick', async () => {
  if (confirm('Удалить сохранённый API ключ?')) {
    await chrome.storage.local.remove('geminiApiKey');
    document.getElementById('apiKeyInput').value = '';
    showStatus('🗑️ API ключ удалён', 'info');
  }
});

// Показать статус-сообщение
function showStatus(message, type) {
  const statusEl = document.getElementById('statusMessage');
  statusEl.className = `status ${type}`;
  statusEl.textContent = message;

  // Скрыть сообщение через 5 секунд (только для success)
  if (type === 'success') {
    setTimeout(() => {
      statusEl.textContent = '';
      statusEl.className = 'status';
    }, 5000);
  }
}
