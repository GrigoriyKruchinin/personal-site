# Личный сайт / Personal site

Сайт-резюме Григория Кручинина: https://grigoriykruchinin.github.io/personal-site/

- Весь текст сайта (RU и EN) лежит в `content.js`; `script.js` рендерит страницу и переключает язык и тему.
- PDF-резюме собираются из `cv/resume_ru.tex` и `cv/resume_en.tex` (общий `cv/preamble.tex`):

```bash
cd cv
pdflatex resume_ru.tex && mv resume_ru.pdf Grigorii_Kruchinin_CV_RU.pdf
pdflatex resume_en.tex && mv resume_en.pdf Grigorii_Kruchinin_CV_EN.pdf
rm -f *.aux *.log *.out
```

Нужны пакеты TeX Live: latex-extra, fonts-extra (fontawesome5), lang-cyrillic, cm-super.
Правила поддержки (одна правка — сайт и оба PDF сразу, PDF строго на 1 страницу) — в `CLAUDE.md`.
