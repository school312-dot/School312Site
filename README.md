# Сайт Початкової школи №312

Статичний сайт на [Eleventy](https://www.11ty.dev/) з адмінкою [Decap CMS](https://decapcms.org/).
Співробітники школи додають новини, документи, розклад і тексти через `/admin/`,
а сайт після кожного збереження автоматично перебудовується.

## Структура

```
src/
  index.njk, pro-shkolu.njk, osvitnij-proces.njk, batkam.njk,
  bezpeka.njk, prozorist.njk, kontakty.njk     сторінки (шаблони)
  novyny/*.md                                  новини (одна новина = один файл)
  _data/site.json         контакти, головна, кількість учнів
  _data/documents.json    документи «Прозорість» (ст. 30)
  _data/schedule.json     розклад уроків і дзвінків
  _data/staff.json        адміністрація, колектив, психолог
  _data/texts.json        тексти розділів (markdown)
  _data/faq.json, clubs.json, achievements.json, gallery.json
  _includes/              загальний макет, шапка, футер
  assets/                 стилі, скрипт, логотип
  uploads/                фото і PDF, які завантажують через адмінку
  admin/                  адмінка Decap CMS (index.html + config.yml)
```

Усе, що редагується в адмінці, лежить у `src/_data/` і `src/novyny/`. Шаблони адмінка не чіпає.

## Запуск на своєму комп'ютері

Потрібен Node.js 20 або новіший.

```
npm install
npm start            # сайт на http://localhost:8080
npm run cms          # в іншому терміналі: локальний сервер для адмінки
```

Адмінка локально: http://localhost:8080/admin/ (кнопка входу працює без GitHub,
зміни пишуться прямо у файли проєкту).

Зібрати готовий сайт: `npm run build`, результат у папці `_site/`.

## Публікація

1. Створити репозиторій на GitHub (наприклад `school312-site`) і завантажити туди проєкт.
2. Підключити репозиторій до хостингу:
   - **Netlify:** New site → Import from GitHub. Налаштування вже є в `netlify.toml`.
   - **Cloudflare Pages:** Build command `npm run build`, Output directory `_site`.
3. Прив'язати домен `school312.kiev.ua` у налаштуваннях хостингу і змінити DNS-записи
   у реєстратора домену. Перед цим перевірити, чи є пошта на домені (MX-записи не чіпати).

## Вхід в адмінку (GitHub)

Адмінка зберігає зміни в репозиторій GitHub, тому кожному редактору потрібен акаунт GitHub
з доступом до репозиторію (Settings → Collaborators).

У `src/admin/config.yml` замінити:
- `REPO_OWNER/school312-site` на свій репозиторій;
- `base_url` на адресу сервера авторизації.

Сервер авторизації:
- **Netlify:** створити OAuth App на GitHub (callback `https://api.netlify.com/auth/done`),
  додати його в Netlify → Site configuration → Access & security → OAuth.
  Рядок `base_url` тоді видалити.
- **Cloudflare Pages:** розгорнути невеликий Cloudflare Worker для GitHub OAuth
  (наприклад готовий `sveltia-cms-auth`) і вказати його адресу в `base_url`.

## Форма звернень

Форма на сторінці «Контакти» розрахована на Netlify Forms (`data-netlify="true"`).
На Cloudflare Pages її треба підключити до іншого сервісу (наприклад Formspree)
або прибрати й залишити e-mail школи.

## Перед запуском

- Замінити заглушки «уточнюється» і «000» через адмінку.
- У «Налаштуваннях сайту» вимкнути плашку «Тестова версія».
- Додати фото будівлі на головну (поле «Головна › фото будівлі»).
