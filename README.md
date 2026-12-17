# Arian Kharazmi

[ariankharazmi.com](https://ariankharazmi.com/) is my personal website. I write about my projects, research, and work at [Petal Computing](https://ariankharazmi.com/petal/).

## Explore

- [Vision Aries](https://ariankharazmi.com/vision-aries/) is the wearable computer my team built for our University of Cincinnati capstone.
- [Curiosity](https://ariankharazmi.com/curiosity-14/) follows my language model experiments from the fourteenth attempt to the [Curiosity-16 preprint](https://doi.org/10.5281/zenodo.17871084).
- [Mixable](https://ariankharazmi.com/mixable/) turns a personal music library into a continuous DJ set.

## Run locally

The site uses static HTML, CSS, and a small JavaScript search script. From the repository root, run the following command and open [localhost:8000](http://localhost:8000/).

```sh
python3 -m http.server 8000
```

## Update the site

1. Edit the relevant HTML page. Shared styles live in `style.css`.
2. For a new project, add its title, link, and summary to `index.html`, `projects/index.html`, and `search/index.html`. Search reads the entries in `search/index.html`.
3. Give each public page a unique title, description, and canonical URL. Include the URL in `sitemap.xml`.
4. Check the links locally, then merge or push the changes to `main`.

GitHub Pages serves the repository root. Keep `CNAME` for the custom domain and `index.html` for the homepage. Link to the homepage using `/`.

## Clean URLs and archive

Use a directory with an `index.html` for each page. For example, edit `about-me/index.html` to change [About Me](https://ariankharazmi.com/about-me/). The old root-level HTML filenames redirect visitors with existing bookmarks.

The [archive](archive/) preserves the pre-redesign files with `-archive` added to their names. GitHub Pages excludes this directory. For the original filenames and working directory structure, see the [original revision](https://github.com/ariankharazmi/ariankharazmi.com/tree/7e6bba9a71218c733c9874d5ea4345e9ee6b5d33).
