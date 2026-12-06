# Archit Mishra Portfolio

A static personal portfolio built with HTML, CSS, and vanilla JavaScript. The site uses relative asset paths, so it can run at a GitHub Pages project URL or at a domain root.

## Preview locally

From this directory, run:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000/. Use the HTTP preview for the résumé availability check.

## Update the content

- Edit the biography, skills, projects, education, and page metadata in `index.html`.
- Edit the colors and layout in `style.css`.
- Edit the LinkedIn URL and email in the `contact` object in `script.js`. Clear either value to hide its link.
- Replace the root-level `resume.pdf` to update the download. The button appears when the host serves the file as a PDF.
- Replace `assets/favicon.svg` to update the monogram.

## Publish on GitHub Pages

Upload this folder’s contents to the root of a public GitHub repository. In the repository’s **Settings → Pages**, choose **Deploy from a branch** and select the branch containing the files and the **/ (root)** folder. GitHub Pages will show the published URL once the deployment is ready.
