document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('.search_form');
    const input = document.getElementById('search_query');

    if (form && input) {
        form.addEventListener('submit', (event) => {
            event.preventDefault(); 

            const query = input.value.trim();
            if (!query) return;

            const encodedQuery = encodeURIComponent(query);

            // ВПИСЫВАЙТЕ СЮДА IP СВОЕГО КОМПЬЮТЕРА И ПОРТ БЭКЕНДА
            window.location.href = `http://192.168.0.102/search?query=${encodedQuery}`;
        });
    }
});