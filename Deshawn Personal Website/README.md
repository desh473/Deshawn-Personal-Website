# DeshAloof Productions — Personal Website Redesign

**Creator:** DeshAloof / Deshawn McQueen  
**Project:** Multi-page creative portfolio website  
**Technologies:** HTML5, CSS3, JavaScript and Git/GitHub

## Website overview
A responsive portfolio website for DeshAloof Productions, a Grenada-based videography, photography and content production brand. The website introduces the creator, presents selected work, explains creative services and provides a project inquiry page.

## Redesign summary
The redesign uses a cinematic dark visual identity with warm gold accents, large editorial typography, image-led sections and a consistent navigation/footer system. The website is separated into five pages: Home, Work, About, Services and Contact. The Work page includes category filters, the navigation collapses on smaller screens, and the contact page includes client-side form validation.

## Technologies
- HTML5 semantic elements (`header`, `nav`, `main`, `section`, `article`, `figure`, `footer`)
- CSS3, custom properties, Flexbox, CSS Grid and media queries
- Vanilla JavaScript for mobile navigation, gallery filtering, copyright year and form validation
- Git and GitHub for version control

## Directory structure
```text
deshaloof-portfolio/
├── index.html
├── work.html
├── about.html
├── services.html
├── contact.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── main.js
└── images/
    └── (add your locally stored portfolio images here)
```

## Viewing the website
1. Download or clone the repository.
2. Open `index.html` in a modern web browser.
3. For local development, use the VS Code Live Server extension or another local static server.
4. An internet connection is required for Google Fonts and the externally hosted sample photographs.

## Responsive design approach
The layout uses a fluid content container, CSS Grid and Flexbox. Media queries at 850px and 600px adjust the navigation, typography, grids, spacing and form layout for tablet and mobile screens. Images use responsive sizing and `object-fit: cover`; the mobile navigation is controlled by JavaScript and exposes its expanded state with `aria-expanded`. Reduced-motion preferences are also respected.

## Image credits and replacement note
Sample photographs are externally hosted by Unsplash and are included as temporary visual placeholders. Before public launch or final assessment, replace them with original DeshAloof project photographs or images whose licenses and attribution requirements have been checked. Local images should be placed in `images/` and referenced with relative paths, for example `images/portfolio-event.jpg`. The About page already uses the locally stored `images/deshaloof-visual.svg` artwork. Add at least one original project photograph to this folder before final submission so your portfolio also showcases your own production work.

## Contact
- Email: deshaloof@gmail.com
- Phone: +1 (473) 420-9465
- Instagram: https://www.instagram.com/desh_squadd/
- YouTube: https://www.youtube.com/@DeshAloof

## Development reflection (approximately 190 words)
During this redesign, I focused on transforming a basic personal website into a more complete creative portfolio for DeshAloof Productions. I organised the content into separate pages so visitors can quickly understand who I am, view my work, explore my services and contact me about a project. I used semantic HTML elements to make the structure clearer and easier to maintain. CSS Grid, Flexbox and media queries helped me create layouts that adapt to desktop, tablet and mobile screens. I also used JavaScript to add a mobile navigation menu, category filters for the portfolio and basic contact form validation.

One challenge was keeping the design consistent across several pages while making sure each page still had a clear purpose. Sharing one stylesheet and one JavaScript file helped reduce repeated code. Another important lesson was that a form can validate information in the browser without actually delivering a message; a real form service or backend is still needed for submissions. Working with Git branches and Pull Requests provides a safer way to develop because changes can be reviewed before they are merged into the main branch. Overall, this project improved my understanding of responsive design, semantic structure, accessibility and version control.

## GitHub workflow for the assignment
Run these commands from the project directory after creating or cloning your GitHub repository:

```bash
git switch main
git pull origin main
git switch -c feature/personal-website-redesign

git add .
git commit -m "feat: build multi-page DeshAloof portfolio"
git push -u origin feature/personal-website-redesign
```

Then create a Pull Request on GitHub:
- **Base:** `main`
- **Compare:** `feature/personal-website-redesign`
- **Title:** `Redesign DeshAloof personal website`

Review the changes and merge the Pull Request when ready. Do not claim the PR has been created or merged until those actions are completed on GitHub.
