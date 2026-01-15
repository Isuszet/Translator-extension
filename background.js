const GEMINI_API_KEY = '';

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log('Получен запрос:', request);

  if (request.action === 'translate') {
    console.log('Начинаю перевод текста:', request.text);

    translateText(request.text)
      .then(translation => {
        console.log('Перевод успешен:', translation);
        sendResponse({ success: true, translation });
      })
      .catch(error => {
        console.error('Ошибка перевода:', error);
        sendResponse({ success: false, error: error.message });
      });
    return true;
  }
});

async function translateText(text) {
  console.log('API KEY:', GEMINI_API_KEY ? 'Есть' : 'Отсутствует');

  const response = await fetch(
    'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': GEMINI_API_KEY
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `Переведи следующий текст на русский язык. Если текст уже на русском, просто верни его без изменений. Отвечай только переводом, без дополнительных комментариев.

Текст: "${text}"`
          }]
        }]
      })
    }
  );

  console.log('Статус ответа:', response.status);

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    console.error('Ошибка от API:', errorData);
    const errorMessage = errorData.error?.message || `API Error: ${response.status}`;
    throw new Error(errorMessage);
  }

  const data = await response.json();
  return data.candidates[0].content.parts[0].text;
}