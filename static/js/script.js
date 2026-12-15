// Глобальный массив для хранения данных
let allItems = [];

// 1. Получение данных с сервера
async function loadItems() {
    try {
        const response = await fetch('/api/items');
        allItems = await response.json();
        renderItems(allItems);
    } catch (error) {
        console.error('Ошибка при загрузке:', error);
    }
}

// 2. Отрисовка карточек
function renderItems(itemsToRender) {
    const grid = document.getElementById('items-grid');
    grid.innerHTML = ''; // Очищаем сетку

    if (itemsToRender.length === 0) {
        grid.innerHTML = '<p class="empty-msg">Ничего не найдено 😔</p>';
        return;
    }

    itemsToRender.forEach(item => {
        const cardHTML = `
            <a href="/item/${item.id}" class="card" style="text-decoration:none; color:inherit;">
     <img src="${item.image_url}" alt="${item.title}">
      <div class="card-content">
 <h3 class="card-title">${item.title}</h3>
<p class="card-meta">${item.year} • ${item.genre}</p>
<p class="card-meta-desc">${item.description}</p>
 </div>
 </a>
        `;
        grid.innerHTML += cardHTML;
    });

    // Возвращаем анимацию появления
    const newCards = grid.querySelectorAll('.card');
    newCards.forEach((card, index) => {
        setTimeout(() => card.classList.add('visible'), index * 100);
    });
}

// 3. Фильтрация и поиск
function filterItems() {
    const searchInput = document.getElementById('search');
    const genreSelect = document.getElementById('filter');
    if (!searchInput || !genreSelect) return;

    const query = searchInput.value.toLowerCase().trim();
    const genre = genreSelect.value;

    const filtered = allItems.filter(item => {
        const matchesSearch = item.title.toLowerCase().includes(query);
        
        // Разбиваем жанры по запятой для точного поиска
        const itemGenres = item.genre ? item.genre.split(',').map(g => g.toLowerCase().trim()) : [];
        const matchesGenre = genre === '' || itemGenres.includes(genre.toLowerCase().trim());
        
        return matchesSearch && matchesGenre;
    });

    renderItems(filtered);
}

// 4. Запуск при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    loadItems();
    const searchInput = document.getElementById('search');
 if(searchInput) {
searchInput.addEventListener('input',filterItems);
}


 const genreSelect = document.getElementById('filter');
 if(genreSelect){
 genreSelect.addEventListener('change',filterItems);
 }
});
