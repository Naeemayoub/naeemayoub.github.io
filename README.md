# Dr. Naeem Ayoub

**Assistant Professor in Data Science**  
University of Southern Denmark · Sønderborg, Denmark

[Academic website](https://agesns.com/) · [Academic CV](./Naeem-Ayoub-CV.pdf) · [Teaching portfolio](./Teaching-Portfolio.pdf) · [Google Scholar](https://scholar.google.com/citations?user=7-kpmFsAAAAJ) · [ORCID](https://orcid.org/0000-0002-7387-4441)

I work on generative AI, industrial automation and digital twins. My current research explores how machine learning can help engineers detect equipment faults, predict energy use and retrieve technical information using large language models (LLMs).

## Background

I hold a PhD in Computer Applications Technology from Dalian University of Technology in Dalian, China. I have more than six years of experience working on data science projects spanning computer vision, automation and large language models.

My experience combines machine learning and computer vision with project management. I work independently and in interdisciplinary teams, contributing to ongoing projects and proposing new research directions. My work has taken me from developing computer vision models for drone inspections to building digital twins of manufacturing equipment.

## Selected research

| Area | Research contribution | Related work |
| --- | --- | --- |
| Autonomous inspection | Detecting power line components and faults on board drones during flight | [Journal article](https://doi.org/10.3390/electronics10091091) · [Open dataset](https://doi.org/10.5281/zenodo.4573988) |
| Industrial digital twins | Combining sensor measurements and physical models to study conveyor maintenance | [Digital twin design](https://doi.org/10.1007/978-3-031-47062-2_11) · [Process simulation](https://doi.org/10.1109/DTPI59677.2023.10365325) |
| Explainable computer vision | Identifying which image regions influence an object detector’s predictions | [SODEx paper](https://doi.org/10.3390/make3030033) |

[Explore research projects](https://agesns.com/#research) · [Search publications and datasets](https://agesns.com/#library)

## Teaching and supervision

I teach data science, machine learning, smart manufacturing and autonomous aerial systems. In project supervision, I ask students to identify the decision their model will inform and explain whether the available evidence supports it. Projects have included conveyor inspection, laboratory sensor integration and retrieval of technical knowledge.

[Teaching and supervised projects](https://agesns.com/#teaching) · [Academic service](https://agesns.com/#service)

## Collaboration

I welcome research collaborations in data science and computer vision, particularly projects involving industrial automation, predictive maintenance or visual inspection. I’m also happy to discuss practical questions about selecting a model, working with sensor data or deploying computer vision systems.

[Connect on LinkedIn](https://www.linkedin.com/in/drnaeem/) · [University profile](https://portal.findresearcher.sdu.dk/en/persons/naeemayoub/)

<details>
<summary>Website setup and maintenance</summary>

## Running the website locally

The site uses HTML, CSS and JavaScript. It requires no build step or package installation. From the directory containing `index.html`, run the following command with Python 3.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://127.0.0.1:8000/) in a browser. Press **Ctrl+C** to stop the server.

## Maintaining the portfolio

| File | Purpose |
| --- | --- |
| [index.html](./index.html) | Biography, appointments, research projects, teaching and academic service |
| [papers.js](./papers.js) | Publication and dataset records |
| [site.js](./site.js) | Search, category filters, publication counts and navigation |
| [style.css](./style.css) | Typography, layout and responsive styles |

To add a publication, insert a record in `papers.js` using the existing field order. Each record contains the year, category, title, venue, authors and link. Use `Journals`, `Conferences` or `Datasets` as the category. The website calculates publication counts from these records.

The site is designed for GitHub Pages with the custom domain `agesns.com`. Preserve the repository’s `CNAME` file when updating the site. The optional [GitHub Actions workflow](./.github/workflows/portfolio.yml) prepares the public files for deployment. Citation metrics are currently hidden on the website.

</details>
