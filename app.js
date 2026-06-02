document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('.search_form');
    const input = document.getElementById('search_query');

    if (form && input) {
        form.addEventListener('submit', (event) => {
            // 1. Останавливаем перезагрузку страницы-файла
            event.preventDefault(); 

            // 2. Берем текст и чистим пробелы
            const query = input.value.trim();
            if (!query) return;

            // 3. Кодируем запрос для безопасности URL
            const encodedQuery = encodeURIComponent(query);

            // 4. Перенаправляем на твой FastAPI бэкенд
            window.location.href = `http://qey/search?query=${encodedQuery}`;
        });
    }
});