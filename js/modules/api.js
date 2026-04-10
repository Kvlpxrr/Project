

/**
 * Модуль для работы с API
 * - Загрузка данных пользователей через Async/Await
 * - Отображение данных на странице
 * - Обработка ошибок
 */

export class ApiManager {
  constructor() {
    this.apiGrid = document.getElementById('apiDataGrid');
    this.apiUrl = 'https://jsonplaceholder.typicode.com/users';
  }

  /**
   * Инициализация API модуля
   */
  init() {
    if (this.apiGrid) {
      this.fetchUsers();
    }
  }

  /**
   * Загрузка пользователей через Async/Await
   */
  async fetchUsers() {
    if (!this.apiGrid) return;

    try {
      // Показываем loading
      this.apiGrid.innerHTML = '<p class="api-section__loading"><i class="fas fa-spinner fa-spin"></i> Loading data...</p>';

      // Fetch запрос
      const response = await fetch(this.apiUrl);

      // Проверка статуса ответа
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // Парсим JSON
      const users = await response.json();

      // Отображаем данные
      this.renderUsers(users);

      // Сохраняем в LocalStorage для кеширования
      localStorage.setItem('api_users_cache', JSON.stringify({
        data: users,
        timestamp: Date.now()
      }));

    } catch (error) {
      console.error('Failed to fetch users:', error);
      this.showError('Failed to load data. Please try again later.');

      // Пробуем загрузить из кеша
      this.loadFromCache();
    }
  }

  /**
   * Рендер пользователей в сетку
   */
  renderUsers(users) {
    if (!this.apiGrid) return;

    // Ограничиваем до 6 пользователей
    const displayUsers = users.slice(0, 6);

    this.apiGrid.innerHTML = displayUsers.map(user => `
      <div class="api-section__card">
        <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=E53E3E&color=fff&size=100" 
             alt="${user.name}" 
             class="api-section__card-img"
             loading="lazy">
        <h3 class="api-section__card-name">${user.name}</h3>
        <p class="api-section__card-email"><i class="fas fa-envelope"></i> ${user.email}</p>
        <p class="api-section__card-city"><i class="fas fa-city"></i> ${user.address?.city || 'Unknown'}</p>
        <p class="api-section__card-city"><i class="fas fa-phone"></i> ${user.phone}</p>
      </div>
    `).join('');
  }

  /**
   * Показ ошибки
   */
  showError(message) {
    if (this.apiGrid) {
      this.apiGrid.innerHTML = `
        <p style="color: #E53E3E; text-align: center; grid-column: 1 / -1;">
          <i class="fas fa-exclamation-triangle"></i> ${message}
        </p>
      `;
    }
  }

  /* Загрузка данных из кеша */
  loadFromCache() {
    try {
      const cached = localStorage.getItem('api_users_cache');
      if (cached) {
        const { data, timestamp } = JSON.parse(cached);
        // Используем кеш если он не старше 1 часа
        if (Date.now() - timestamp < 3600000) {
          this.renderUsers(data);
        }
      }
    } catch (e) {
      console.warn('Failed to load from cache');
    }
  }
}

export default ApiManager;