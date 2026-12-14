# DevTio Portfolio

A responsive portfolio website for DevTio, showcasing services, featured GitHub projects, and the tools used across those projects.

## Features

- Responsive layout for desktop and mobile
- Service inquiry form that opens a prefilled email to `johnnyjacquet301@gmail.com`
- Featured project cards linking to public GitHub repositories
- Technology list covering tools used across the showcased work
- GitHub profile link and optional public-repository lookup

## Preview locally

Open `index.html` in a browser, or serve this folder with a local static web server such as the VS Code Live Server extension. No build step or package installation is required.

## Configure

Update `app.js` to change:

- `GITHUB_USERNAME` for the public GitHub profile
- `CONTACT_EMAIL` for service inquiries
- `FEATURED_REPOSITORIES` for project names, descriptions, and project-specific tools
- `TECHNOLOGIES` for the technologies displayed on the page

The featured projects are included locally, so the portfolio still displays them if the GitHub API is unavailable. The optional GitHub lookup can refresh the repository listing when the site is hosted.

## Publish with GitHub Pages

1. Push the site files to the root of a GitHub repository.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and the `/(root)` folder, then save.
5. GitHub Pages will provide the published site URL. A custom domain can be configured in the same Pages settings.

## Contact

For service inquiries, email [johnnyjacquet301@gmail.com](mailto:johnnyjacquet301@gmail.com).
