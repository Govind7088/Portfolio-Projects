#  Full Stack Portfolio Website

##  Overview

This is my personal **full-stack portfolio website** where I showcase my projects, skills, and experience.
It includes both a **frontend (React)** and a **backend (FastAPI)** for handling contact form and admin features.

---

##  Features

###  Frontend

* Responsive UI (mobile + desktop)
* Home, About, Projects, Skills, Services pages
* Contact form
* Resume download option
* Admin login & dashboard

###  Backend

* Built with FastAPI
* Contact form API
* Admin authentication
* Database integration

---

##  Tech Stack

### Frontend

* React (Vite)
* JavaScript (JSX)
* CSS

### Backend

* FastAPI
* Python
* SQLAlchemy
* SQLite (or your DB)

---

##  Project Structure

PORTFOLIO/
│
├── backend/
│   ├── routes/
│   │   └── contact.py
│   ├── database.py
│   ├── main.py
│   ├── models.py
│   ├── schema.py
│
├── frontend/
│   ├── public/
│   │   ├── Govind Resume.pdf
│   │   └── vite.svg
│   │
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── Footer.jsx
│   │   │   └── Navbar.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Projects.jsx
│   │   │   ├── Skills.jsx
│   │   │   ├── Services.jsx
│   │   │   ├── Contact.jsx
│   │   │   ├── AdminLogin.jsx
│   │   │   └── AdminDashboard.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

##  How to Run the Project

###  Backend Setup

cd backend
python -m venv venv
venv\Scripts\activate
pip install fastapi uvicorn sqlalchemy
uvicorn main:app --reload
```

 Backend will run on:

```
http://127.0.0.1:8000
```

---

###  Frontend Setup

cd frontend
npm install
npm run dev
```

 Frontend will run on:

```
http://localhost:5173
```

---

##  API Endpoints

* `POST /contact` → Submit contact form
* `GET /contacts` → Admin view messages

---

##  Screenshots

![alt Screenshots_Error](<Screenshot (101).png>) ![alt Screenshots_Error](<Screenshot (93).png>) ![alt Screenshots_Error](<Screenshot (95).png>) ![alt Screenshots_Error](<Screenshot (96).png>) ![alt Screenshots_Error](<Screenshot (97).png>) ![alt Screenshots_Error](<Screenshot (98).png>) ![alt Screenshots_Error](<Screenshot (99).png>) ![alt Screenshots_Error](<Screenshot (100).png>)

---

##  Contact

*  Email: govindshakya832@gmail.com (mailto: govindshakya832@gmail.com)
*  LinkedIn: https://www.linkedin.com/in/govind-maurya-637688276/
*  GitHub: https://github.com/Govind7088
*  Phone No.: +91 8920038152

---

##  Future Improvements

*  Add authentication security (JWT)
*  Deploy on cloud (Render / Vercel)
*  Add animations & better UI
*  Dark mode support

---

##  Author

**Govind Maurya**

---

##  License

This project is for educational and personal use.
