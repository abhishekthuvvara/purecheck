# PureCheck – Basic HTML and CSS version

## What changed?
The earlier version used React, JSX, Tailwind CSS, React Router, and icon packages. This simplified version uses:
- **HTML** (`index.html`) for page structure.
- **CSS** (`css/style.css`) for colours, layout, spacing, responsive design, and dark mode.
- **A small amount of plain JavaScript** (`js/script.js`) only for working features such as search, filters, the mobile menu, theme toggle, and food details.

JavaScript is kept because HTML and CSS alone cannot reliably perform live search, build changing food cards, or control these buttons. No React, JSX, Tailwind, TypeScript, or extra libraries are needed.

## Run the project
1. Extract the ZIP file.
2. Open the `purecheck-basic` folder.
3. Double-click `index.html` to open it in a browser.
4. For editing, open the folder in VS Code. You do not need `npm install` or a build command.

## Folder map
- `index.html` – all page sectors and their HTML structure.
- `css/style.css` – all design and responsive layout.
- `js/script.js` – food content and the small functions that make controls work.
- `assets/team/` – team photos.
- `assets/gallery/` – project gallery photos.
- `assets/` – other original public images and icons.

## Sector-wise explanation for CSP review

### 1. Header and navigation (`index.html`)
- The header contains the PureCheck logo text and links to Home, Foods, Resources, Team, and Gallery.
- The Menu button is shown on small screens.
- The theme button changes between light and dark appearance.
- To rename a menu item, edit its visible text and matching section `href`, for example `href="#foods"`.

### 2. Home sector (`#home`)
- Introduces the purpose of PureCheck.
- The Explore foods button takes the visitor to the food section.
- Change the main heading or paragraph directly inside this section.

### 3. Food search and category sector (`#foods`)
- Search matches food names, summaries, and adulterant names.
- Category buttons filter Dairy, Grains, Spices, and Other.
- Each food card has a View details button.
- The detail panel shows possible adulterants, possible health concerns, and an educational observation.
- Add or edit food information in `FOOD_DATA` near the top of `js/script.js`.

### 4. Workflow sector (`#how`)
- Explains the three steps: choose a food, read information, and consult official resources.
- Edit the three `info-card` blocks in `index.html`.

### 5. Resources sector (`#resources`)
- Links to FSSAI, FoSCoS, and the FSSAI DART booklet.
- Keep official links current and verify them before the project presentation.

### 6. Team sector (`#team`)
- Team cards are generated from `TEAM_DATA` in `js/script.js`.
- Change a name, role, or image path in that list.
- Keep image files inside `assets/team/` and use the correct filename.

### 7. Gallery sector (`#gallery`)
- Gallery photos are generated from `GALLERY_DATA` in `js/script.js`.
- Add a photo to `assets/gallery/`, then add its relative path to the list.

### 8. Footer
- Contains the project name, awareness disclaimer, and Back to top link.
- Edit the footer text in `index.html`.

## Important controls – what to change
| Feature | File | Where to edit |
|---|---|---|
| Main colours | `css/style.css` | `:root` variables |
| Font and page background | `css/style.css` | `body` rule |
| Card shape and spacing | `css/style.css` | `.food-card`, `.section` |
| Phone/tablet layout | `css/style.css` | `@media` rules |
| Food names and details | `js/script.js` | `FOOD_DATA` |
| Team names and roles | `js/script.js` | `TEAM_DATA` |
| Gallery photos | `js/script.js` | `GALLERY_DATA` |
| Navigation labels | `index.html` | `<nav>` |
| Home heading and text | `index.html` | `#home` section |

## How the buttons and toggles work
- **Search:** listens for typing (`input` event), filters the food list, then redraws cards.
- **Category buttons:** read each button's `data-filter` value, update the selected category, and redraw cards.
- **View details:** opens the detail panel for the selected food.
- **Close details:** hides the detail panel.
- **Dark mode:** adds or removes the `dark` class on the `body`; CSS handles the new colours.
- **Mobile menu:** adds or removes the `open` class on the navigation; CSS shows or hides the links.

## Quick edit examples
- To change the primary green, edit `--green` in `css/style.css`.
- To add a food, copy one object inside `FOOD_DATA`, change all its values, and use one of these types: `dairy`, `grains`, `spices`, `other`.
- To add a team member, copy one object inside `TEAM_DATA` and put the photo in `assets/team/`.
- To add a gallery photo, copy its path into `GALLERY_DATA`.

## Review / demonstration checklist
1. Open the home page and explain the project aim.
2. Search for `milk` and show the result.
3. Choose the Dairy filter and show the category change.
4. Open a food card and explain the detail panel.
5. Switch dark mode on and off.
6. Resize the browser or open on a phone to show the responsive menu.
7. Open the official FSSAI resource links.
8. Explain that the website is an educational awareness tool, not a food-testing or diagnostic system.

## Safety and accuracy note
The site is for educational awareness. A home observation cannot confirm that food is pure or adulterated. Do not taste or swallow test samples. Content should be checked against current FSSAI material and reviewed by a qualified food-safety professional before public use.
