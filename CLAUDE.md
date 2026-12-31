# Как поддерживать сайт-резюме и PDF

Этот репозиторий — сайт-резюме Григория Кручинина (GitHub Pages, ветка `main`):
https://grigoriykruchinin.github.io/personal-site/

## Источники правды
- `content.js` — весь текст сайта на RU и EN (опыт, навыки, проекты, курсы, образование, языки).
- `cv/resume_ru.tex`, `cv/resume_en.tex` — PDF-резюме; общий стиль в `cv/preamble.tex`.
- `cv/Grigorii_Kruchinin_CV_RU.pdf`, `cv/Grigorii_Kruchinin_CV_EN.pdf` — собранные PDF, на них ссылаются кнопки сайта.

## Правило: одна правка — все ресурсы сразу
Любое изменение содержания вносится одновременно в 4 места:
1. `content.js`, блок `ru`;
2. `content.js`, блок `en`;
3. `cv/resume_ru.tex`;
4. `cv/resume_en.tex`.
Потом пересобрать оба PDF и закоммитить всё одним коммитом.

## Жёсткие требования
- Каждый PDF строго на 1 страницу (`pdfinfo` → `Pages: 1`) и без `Overfull` в логе. Если не влезает — сокращать формулировки, не уменьшать шрифт ниже 10pt.
- Факты не придумывать: метрики, должности, даты и курсы — только из слов Григория.
- NDA BGaming: без названий партнёров, внутренних систем и цифр сверх уже указанных.
- Тон: senior/lead, результат и масштаб; без «в одиночку», вместо этого «owner проекта».
- Местоположение — только «Remote», без города. Ремоут у отдельных мест работы не указывать.
- Пет-проекты — без стека, только суть проекта.
- Даты опыта в `content.js` — в формате `YYYY-MM`, `null` = «по настоящее время».

## Сборка PDF
```bash
cd cv
for f in resume_ru resume_en; do pdflatex -interaction=nonstopmode -halt-on-error $f.tex; done
mv resume_ru.pdf Grigorii_Kruchinin_CV_RU.pdf
mv resume_en.pdf Grigorii_Kruchinin_CV_EN.pdf
pdfinfo Grigorii_Kruchinin_CV_RU.pdf | grep Pages; pdfinfo Grigorii_Kruchinin_CV_EN.pdf | grep Pages
rm -f *.aux *.log *.out
```
Нужен TeX Live: latex-extra, fonts-extra (fontawesome5), lang-cyrillic, cm-super.

## Проверка и публикация
- Открыть `index.html` локально (`python3 -m http.server`), проверить RU/EN, тёмную и светлую тему, обе кнопки PDF.
- Коммит в `main` → GitHub Pages обновляет сайт за 1–2 минуты.
