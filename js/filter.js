// Кнопки категорий и карточки рецептов
const buttons = document.querySelectorAll('.category-grid button');
const cards = document.querySelectorAll('.recipe-grid .card');

// Нажатие на кнопку категории
buttons.forEach(button => {
    button.addEventListener('click', () => {
        const category = button.dataset.filter;

        // Выделяем выбранную кнопку
        buttons.forEach(item => {
            item.classList.remove('current');
            item.setAttribute('aria-pressed', 'false');
        });
        button.classList.add('current');
        button.setAttribute('aria-pressed', 'true');

        // Показываем только подходящие рецепты
        cards.forEach(card => {
            const categories = card.dataset.category.split(' ');
            if (category === 'all' || categories.includes(category)) {
                card.style.display = '';
            } else {
                card.style.display = 'none';
            }
        });
    });
});
