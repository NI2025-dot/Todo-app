# My Collection – Favourite Foods

## Student Information
- **Name:** Nadia Islam
- **Student ID:** [Write your student ID here]
- **Course:** CSE-2340 – Software Development 1
- **Topic:** My Favourite Foods

## Project Description
My Collection is a small React website that displays six favourite foods. Users can browse the collection, search by name/category/origin, and open a separate details page for each food.

## Features
- Home page with an item count calculated from the data.
- Items page with live search using `useState`.
- Item cards created using a reusable `ItemCard` component and `.map()`.
- Dynamic details pages using `useParams`.
- Friendly message for an invalid item ID.
- About page and 404 page.
- Responsive layout for mobile screens (including 375px width).

## Technologies
- React
- Vite
- React Router DOM
- Plain CSS

## Run the Project
Install Node.js version 22 or higher, then run:

```bash
npm install
npm install react-router-dom
npm run dev
```

Open the local URL shown in the terminal.

To create a production build:

```bash
npm run build
```

## Folder Structure

```text
my-collection/
├── index.html
├── package.json
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    ├── components/
    │   ├── Navbar.jsx
    │   └── ItemCard.jsx
    ├── data/
    │   └── items.js
    └── pages/
        ├── Home.jsx
        ├── Items.jsx
        ├── ItemDetails.jsx
        ├── About.jsx
        └── NotFound.jsx
```

## Hardest Part
The hardest part was connecting the search state and dynamic item details with React Router while handling invalid IDs correctly.
