# backlogged

Мини-тулкит для выгрузки своей игровой библиотеки с [Backloggd](https://www.backloggd.com) —
сохраняет карточки игр в JSON и делает из них аккуратные txt-списки названий.

## Состав

```
tools/
  backloggd_scraper.js  — сниппет для консоли браузера (сбор данных со страницы Backloggd)
  extract_titles.py     — из JSON-выгрузки делает txt с уникальными названиями
exports/                — сюда складываются ваши выгрузки (папка в .gitignore — данные не публикуются)
```

## Как пользоваться

### Шаг 1. Выгрузить библиотеку со Backloggd

1. Залогиньтесь и откройте страницу со списком игр на своём профиле
   (бэклог, пройденные, список и т.п. — любую сетку с карточками игр).
2. Откройте консоль разработчика: `F12` → вкладка **Console**
   (в Firefox может потребоваться ввести `allow pasting`, чтобы разрешили вставку).
3. Скопируйте содержимое `tools/backloggd_scraper.js`, вставьте в консоль, нажмите **Enter**.
4. Браузер скачает файл `backlogged-games.json` — все игры, видимые на этой странице,
   с названием, ссылкой, обложкой, статусом, оценкой и метками (backlog/wishlist/like).

Дубликаты в пределах страницы убираются автоматически. Если библиотека разбита на
несколько страниц — повторите на каждой и потом объедините JSON-массивы
(или переименуйте файлы, чтобы не перезаписать друг друга).

### Шаг 2. Положить выгрузку в exports/

Переместите скачанный `backlogged-games.json` в папку `exports/`.
Удобно переименовать под смысл, например:

```
exports/backlogged-games-backlog.json     (мой бэклог)
exports/backlogged-games-completed.json   (пройденные)
```

### Шаг 3. Получить список названий

```bash
cd backlogged
python tools/extract_titles.py exports/backlogged-games-completed.json
# Готово: 408 уникальных названий (всего записей: 408)
# Сохранено: exports/backlogged-games-completed_titles.txt
```

Можно указать имя результата вручную:

```bash
python tools/extract_titles.py exports/backlogged-games-backlog.json exports/my_backlog.txt
```

Дубликаты удаляются с сохранением исходного порядка.

## Формат данных

Каждая запись в JSON выглядит так:

```json
{
  "id": 12345,
  "title": "Wreckfest",
  "url": "https://www.backloggd.com/game/...",
  "cover": "https://.../cover.jpg",
  "status": "Played",
  "rating": 4.0,
  "logId": "98765",
  "playedAt": "2024-12-31",
  "isPlaying": false,
  "isBacklog": true,
  "isWishlist": false,
  "isLiked": true
}
```

Скрипт `extract_titles.py` использует только поле `title`, остальные — для истории.

## Приватность

Папка `exports/` добавлена в `.gitignore`: ваши выгрузки (названия игр, ссылки,
id записей, даты) никогда не попадут в репозиторий. Публикуются только сами скрипты.

## Требования

- Любой современный браузер (для шага 1)
- Python 3.6+ (для шага 3)

## Лицензия

[MIT](LICENSE)
