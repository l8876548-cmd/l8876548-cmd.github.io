# Zhiyi Liu (刘至一) — Personal Academic Homepage

Bilingual (English / 中文) personal academic website hosted on GitHub Pages at **https://l8876548-cmd.github.io**, built with [Jekyll](https://jekyllrb.com/) and [multi-language-al-folio](https://github.com/george-gca/multi-language-al-folio).

## Quick Maintenance Guide / 维护指南

- **About / 首页简介**：`_pages/en-us/about.md`、`_pages/zh-cn/about.md`
- **Profile Photo / 个人头像**：将头像放置于 `assets/img/prof_pic.jpg`，并在两个 `about.md` 中取消 `# image: prof_pic.jpg` 注释
- **Publications / 论文发表**：`_bibliography/papers.bib`（每篇论文同时维护英文标准字段与 `title_zh` / `author_zh` / `journal_zh` / `abstract_zh` 中文字段）
- **Projects / 科研项目**：`_projects/en-us/`、`_projects/zh-cn/`
- **CV / 个人简历**：`_data/en-us/cv.yml`、`_data/zh-cn/cv.yml`（如需 PDF 简历下载，将 PDF 放入 `assets/pdf/en-us/cv.pdf` 与 `assets/pdf/zh-cn/cv.pdf` 并在 `cv.md` 中启用 `cv_pdf`）
- **News / 最新动态**：`_news/en-us/`、`_news/zh-cn/`
- **Contact & Links / 社交与学术链接**：`_data/socials.yml`（可补充 `scholar_userid`、`orcid_id` 等）

每次推送至 `main` 分支后，GitHub Actions（`.github/workflows/deploy.yml`）会自动构建并部署至 `gh-pages` 分支。
