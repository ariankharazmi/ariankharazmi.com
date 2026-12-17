# Arian Kharazmi

[ariankharazmi.com](https://ariankharazmi.com/) is my personal website. I write about my projects, research, and work at [Petal Computing](https://ariankharazmi.com/petal.html).

## Explore

- [Vision Aries](https://ariankharazmi.com/vision-aries.html) is the wearable computer my team built for our University of Cincinnati capstone.
- [Curiosity](https://ariankharazmi.com/curiosity-14.html) follows my language model experiments from the fourteenth attempt to the [Curiosity-16 preprint](https://doi.org/10.5281/zenodo.17871084).
- [Breadcrumb](https://ariankharazmi.com/breadcrumb.html) helps food pantries share updates during internet outages.
- [Mixable](https://ariankharazmi.com/mixable.html) turns a personal music library into a continuous DJ set.

## Run locally

The site uses static HTML, CSS, and a small JavaScript search script. From the repository root, run the following command and open [localhost:8000](http://localhost:8000/).

```sh
python3 -m http.server 8000
```

## Update the site

1. Edit the relevant HTML page. Shared styles live in `style.css`.
2. For a new project, add its title, link, and summary to `index.html`, `projects.html`, and `search.html`. Search reads the entries in `search.html`.
3. Give each public page a unique title, description, and canonical URL. Include the URL in `sitemap.xml`.
4. Check the links locally, then merge or push the changes to `main`.

GitHub Pages serves the repository root. Keep `CNAME` for the custom domain and `index.html` for the homepage. Link to the homepage using `/`.
