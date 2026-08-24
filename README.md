Live Demo:
[https://your-frontend-url.con](https://user-manager-liard.vercel.app/)

# E-Book Library

A responsive e-book library application built with React.js. The project provides a user-friendly interface for discovering books, browsing categories, viewing book details, and reading available books online.

The application is currently under development. The frontend is being developed first, with backend services and additional features being integrated progressively.

## Features

### Book Discovery

- Browse books from the home page
- Book cards with cover, title, author, and publication year
- Browse books by category
- Book categories include Fiction, Non-Fiction, Animals, and Education
- View individual book details
- Access book preview links

### User Features

- User registration
- User login
- Favourite books
- User-specific favourite book retrieval
- Navigation between authentication and library pages

### Reading

- PDF-based book reader
- Page navigation
- Page transition animations
- Book preview support

### Interface

- Responsive layout
- Navigation bar with category dropdown
- FAQ section
- Footer with quick links and support information
- Dedicated pages for authentication, categories, favourites, and book details

## Tech Stack

- React.js
- JavaScript
- React Router
- CSS / CSS Modules
- Framer Motion
- React PDF
- Vite

## APIs and Data Sources

The application is designed to work with external book data sources and a custom backend.

### Google Books API

Book information can be retrieved through the Google Books API via the application's backend.

### Open Library

An Open Library integration has also been explored for retrieving book information and cover images.

### Custom Backend

The frontend contains API integrations for:

- User registration
- User login
- Favourite books
- Book search
- Book data retrieval

The backend is currently being developed separately and will be expanded as the project progresses.

## Project Structure

```text
src/
├── assets/
│   ├── icons/
│   ├── Banner.png
│   ├── banner1.png
│   ├── bio.png
│   ├── ChemistryCover.jpg
│   ├── library.jpg
│   ├── MathCover.jpg
│   └── PhysicsCover.jpg
│
├── styles/
│   ├── Banner.css
│   ├── Bookcard.css
│   ├── bookdetail.module.css
│   ├── faq.css
│   ├── favourite.module.css
│   ├── footer.css
│   ├── login.css
│   ├── navbar.css
│   ├── Showbook.module.css
│   ├── signup.css
│   └── ...
│
├── components/
│   ├── Banner.jsx
│   ├── Black.jsx
│   ├── BookCard.jsx
│   ├── BookDetail.jsx
│   ├── BookSection.jsx
│   ├── ContactUs.jsx
│   ├── Faq.jsx
│   ├── FavrateList.jsx
│   ├── Footer.jsx
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── NavBar.jsx
│   ├── ShowBooks.jsx
│   ├── SignUp.jsx
│   └── ...
│
├── Data/
│   ├── FaqScript.js
│   └── mockData.js
│
├── App.jsx
├── index.css
└── main.jsx
```

## Application Routes

| Route                       | Purpose           |
| --------------------------- | ----------------- |
| `/home`                     | Main library page |
| `/signup`                   | User registration |
| `/login`                    | User login        |
| `/home/bookdetail/:id`      | Book details      |
| `/home/bookdetail/:id/view` | Book reader       |
| `/home/catagory/:name`      | Books by category |
| `/home/favourite`           | Favourite books   |

## Getting Started

Clone the repository:

```bash
git clone <YOUR_REPOSITORY_URL>
```

Move into the project directory:

```bash
cd <PROJECT_FOLDER>
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The frontend requires the corresponding backend services for API-dependent functionality such as authentication, book data retrieval, and favourites.

## Current Status

The frontend currently provides the core structure and user interface for the e-book library.

Implemented areas include:

- Library homepage
- Book listing
- Category-based browsing
- Book details
- User signup and login interfaces
- Favourite books interface
- PDF reading interface
- Responsive navigation and supporting sections

Some features depend on backend endpoints that are currently under development.

## Future Development

The project will gradually evolve into a complete full-stack e-book library platform.

Planned improvements include:

- Complete backend integration
- Database integration
- Secure authentication and authorization
- Session management
- User profile management
- Persistent favourite books
- Improved book search
- Advanced filtering and sorting
- Book borrowing and return functionality
- Reading history
- User reading progress
- Better PDF reader controls
- Bookmarks and notes
- Admin dashboard
- Book management system
- API error handling and loading states
- Improved mobile experience
- Production deployment

## Development Direction

```text
React Frontend
      ↓
API Integration
      ↓
Backend Services
      ↓
Database
      ↓
Authentication & Authorization
      ↓
Book Management
      ↓
User Features
      ↓
Production Application
```

## Author

Rajat

A personal project developed to practice React.js, API integration, routing, authentication workflows, and full-stack application development.
