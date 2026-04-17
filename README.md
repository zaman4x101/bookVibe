# BookVibe 📚

A multi-page React book tracking app built with React, React Router, Tailwind CSS, DaisyUI, and Recharts.

## Features
- Browse a curated list of books
- View full book details
- Add books to **Read** or **Wishlist** (mutually exclusive)
- **Listed Books** page: view and sort your read/wishlist books
- **Pages To Read** page: beautiful bar chart of read book page counts
- Sticky Navbar with active route highlighting
- Toast notifications for user actions

## Tech Stack
- React 18
- React Router v6
- Tailwind CSS v3
- DaisyUI v4
- Recharts
- Font Awesome 6 (CDN)
- Google Fonts: Playfair Display + Plus Jakarta Sans

## Setup & Run

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open http://localhost:5173
```

## Build for Production
```bash
npm run build
npm run preview
```

## Project Structure
```
src/
├── context/
│   └── BookContext.jsx      # Global state (read list, wishlist, toasts)
├── data/
│   └── books.js             # Book data
├── components/
│   ├── Navbar.jsx
│   ├── BookCard.jsx
│   ├── StarRating.jsx
│   └── Toast.jsx
├── pages/
│   ├── Home.jsx             # Landing + book grid
│   ├── BookDetail.jsx       # Individual book view
│   ├── ListedBooks.jsx      # Read + Wishlist with sort
│   ├── PagesToRead.jsx      # Bar chart of page counts
│   └── NotFound.jsx         # 404 page
├── App.jsx                  # Router setup
├── main.jsx
└── index.css                # Tailwind + custom styles
```
