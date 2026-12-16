# lirondos.github.io

Personal website of Elena Álvarez Mellado, built with [Hugo](https://gohugo.io) (version pinned in `.github/workflows/hugo.yml`).
Every push to `master` rebuilds the site and publishes it automatically; you never edit HTML.

## Where things are

| To change…                                | Edit                                              |
|-------------------------------------------|---------------------------------------------------|
| Bio (English / Spanish)                   | `content/_index.en.md` / `content/_index.es.md`   |
| Publications                              | `data/publications.yaml`                          |
| Talks and media appearances               | `data/talks.yaml`                                 |
| Projects                                  | `data/projects.yaml`                              |
| Selected columns                          | `data/columns.yaml`                               |
| Experience & education                    | `data/experience.yaml`                            |
| Awards                                    | `data/awards.yaml`                                |
| Courses and the note for students         | `data/teaching.yaml`                              |
| Writing & outreach page text              | `content/writing/_index.en.md` / `_index.es.md`   |
| Name, IPA, position, icons, accent colour | `hugo.toml`                                       |
| Menu labels and other interface text      | `i18n/en.yaml` / `i18n/es.yaml`                   |
| PDFs (CV, slides…) and images             | `static/files/`, `static/img/`                    |

The data files hold both languages: a field like `title` is used on the English site, and `title_es`
(when present) on the Spanish one. Each file starts with a short comment explaining its fields.

The CV link points to `static/files/cv.pdf` (English) and `static/es/files/cv.pdf` (Spanish).

## Preview on your computer (optional)

Install Hugo (on Windows: `winget install Hugo.Hugo`), then run `hugo server` in this folder and open
http://localhost:1313. The page reloads as you edit.

## Layout

The design lives in `layouts/` (templates) and `assets/css/main.css`. Old URLs from the previous site
(`/publication/…`, `/talk/…`, `/project/…`) redirect to the new pages via small files in `static/`.
