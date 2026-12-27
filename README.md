# Веб-программирование · 2024

Зайцев Д. Д. · БИС221з

## Запуск

Скачайте архив репозитория через Code → Download ZIP. Распакуйте и откройте файл index.html в браузере. На главной странице доступны 9 работ. Для просмотра страниц не нужны сервер и установка пакетов.

## Практические работы

| № | Решения | Упражнений | Материалы преподавателя |
|---|---|---:|---|
| 01 | [Основы HTML и CSS](01-html/solutions/) | 4 | [Условия](https://github.com/alkselsv-edu/layout-designer-basics-tasks/tree/main/tasks) |
| 02 | [Вёрстка контента](02-content/solutions/) | 11 | [Условия](https://github.com/alkselsv-edu/css-content-tasks/tree/main/tasks) |
| 03 | [Позиционирование](03-position/solutions/) | 6 | [Условия](https://github.com/alkselsv-edu/css-positioning-tasks/tree/main/tasks) |
| 04 | [Flexbox](04-flex/solutions/) | 7 | [Условия](https://github.com/alkselsv-edu/css-flex-tasks/tree/main/tasks) |
| 06 | [Массивы](06-arrays/solutions/) | 18 | [Условия](https://github.com/alkselsv-edu/js-arrays-task/tree/main/tasks) |
| 07 | [Объекты](07-objects/solutions/) | 12 | [Условия](https://github.com/alkselsv-edu/js-objects-tasks/tree/main/tasks) |
| 08 | [Функции](08-functions/solutions/) | 11 | [Условия](https://github.com/alkselsv-edu/js-functions-tasks/tree/main/tasks) |
| 09 | [Введение в ООП](09-oop/solutions/) | 11 | [Условия](https://github.com/alkselsv-edu/js-introduction-to-oop-tasks/tree/main/tasks) |
| 10 | [Асинхронный код](10-async/solutions/) | 10 | [Условия](https://github.com/alkselsv-edu/js-asynchronous-programming-tasks/tree/main/tasks) |

## Проверка JavaScript

В корне репозитория с Node.js 24 выполните следующие команды.

```sh
npm install
npm test
```

Команда npm install ставит lodash и async. Если пакеты недоступны, npm test может работать автономно за счёт реализаций на стандартном JavaScript. В checks находятся 137 проверок по материалам преподавателя, адаптированных для node:test. Для файловых операций создаётся отдельный временный каталог. Проверки не включают визуальное сравнение страниц.

Вёрстка использует исходные шаблоны, тексты, шрифты и медиафайлы из репозиториев alkselsv-edu, указанных в таблице. Нумерация сохранена по [странице курса](https://alkselsv.notion.site/Web-2024-I-38c04c3ef0354f1faf07906125690be4?pvs=4).
