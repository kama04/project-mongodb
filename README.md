# Project MongoDB → Mongoose Refactor

## Опис проєкту

Цей проєкт було рефакторено з використання прямого MongoDB Node.js Driver на використання **Mongoose**.

Мета рефакторингу:
- покращити якість коду
- додати схеми даних
- забезпечити валідацію моделей
- зробити код більш підтримуваним та зрозумілим

---

## Нова функціональність

Після рефакторингу проєкт використовує:

- **Mongoose** для підключення до MongoDB
- **Mongoose schemas/models** для колекцій
- валідацію полів
- індексацію полів
- оновлені маршрути, що працюють через Mongoose

---

## Використані моделі

### User
Поля:
- `email` — String, required, unique, lowercase, index
- `password` — String, required, мінімум 6 символів

### Product
Поля:
- `name` — String, required, index
- `price` — Number, required, min: 0, index
- `description` — String, required
- `createdAt` — Date, автоматично

---

## Встановлення проєкту

### 1. Клонування репозиторію

```bash
git clone <your-repository-link>
cd <project-folder>
```
2. Встановлення залежностей
```bash
npm install
```
3. Створення файлу .env

Створи файл .env в корені проєкту та додай:
```bash
MONGO_URI=your_mongodb_atlas_connection_string
DB_NAME=passport-app
PORT=3000
SESSION_SECRET=your_session_secret
```
Налаштування MongoDB Atlas
Створи кластер у MongoDB Atlas
Створи користувача бази даних
Додай свою IP-адресу в Network Access
Отримай connection string
Встав у .env:
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/?retryWrites=true&w=majority
Вкажи назву бази в DB_NAME
Запуск проєкту
Режим розробки
npm run dev
Звичайний запуск
npm start
Основні маршрути
Auth routes
POST /auth/register — реєстрація користувача
POST /auth/login — вхід
POST /auth/logout — вихід
Product routes
POST /products/create — створити один продукт
POST /products/create-many — створити кілька продуктів
PUT /products/update/:name — оновити продукт
PUT /products/update-price — масово оновити ціну
PUT /products/replace/:name — повна заміна продукту
DELETE /products/delete/:name — видалити продукт
DELETE /products/delete-cheap — видалити дешеві продукти
GET /products/find-expensive — знайти дорогі продукти
GET /products/find-by-price-range?minPrice=10&maxPrice=50 — знайти продукти за діапазоном цін
Новий маршрут для відображення даних
GET /products/cursor-expensive

Цей маршрут повертає список продуктів з використанням cursor через Mongoose.

Query params:
minPrice — мінімальна ціна
limit — максимальна кількість результатів
Приклад:
GET /products/cursor-expensive?minPrice=20&limit=5
Що робить:
фільтрує продукти за ціною
сортує результати
отримує дані через cursor
повертає масив продуктів у JSON
Маршрут статистики
GET /products/stats

Повертає статистику по продуктах:

загальна кількість
середня ціна
мінімальна ціна
максимальна ціна
сума цін
кількість унікальних назв
Що було змінено в рамках рефакторингу
видалено пряме використання MongoDB Driver у бізнес-логіці
створено Mongoose-моделі
додано валідацію полів
додано індекси
оновлено підключення до БД
покращено читабельність та підтримуваність коду
Висновок

У результаті рефакторингу проєкт став:

більш структурованим
безпечнішим щодо роботи з даними
простішим у підтримці
ближчим до production-підходу

---

