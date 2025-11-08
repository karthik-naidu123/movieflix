🎬 Movie Web App (React + Django)

A full-stack Movie Web Application built using React.js for the frontend and Django REST Framework for the backend.
Users can sign up, log in, and explore a list of movies with details.

🚀 Features

🔐 User Authentication (Signup, Login, Logout)

🎞️ Browse Movies — Display movie posters and info

🔍 Search Bar — Search movies by title or genre

🧾 Movie Details Page — View detailed info about each movie

🌐 Responsive UI — Built with HTML, CSS, JavaScript, and React

⚙️ Django REST API — Handles authentication and data management

🏗️ Tech Stack
Frontend

React.js

HTML5, CSS3, JavaScript (ES6+)

React Router

Axios (API calls)

Backend

Django

Django REST Framework

SQLite / PostgreSQL (Database)

Django CORS Headers

Simple JWT (for authentication)

📁 Folder Structure
movie-web-app/
│
├── backend/
│   ├── manage.py
│   ├── movies/
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   └── ...
│   └── users/
│       ├── models.py
│       ├── serializers.py
│       ├── views.py
│       └── ...
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.js
│   │   │   ├── Signup.js
│   │   │   ├── MovieCard.js
│   │   │   ├── MovieDetails.js
│   │   │   └── Navbar.js
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   └── ...
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
└── README.md
