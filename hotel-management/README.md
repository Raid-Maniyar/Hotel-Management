# 🏨 Hotel Room Reservation System

A responsive **Hotel Room Reservation System** built using **React, Redux, React Router, and JSON Server**.
This project allows users to view available rooms, select a room, and make reservations through a clean and modern interface.

---

## 🚀 Features

* View available hotel rooms
* Select a room and see room details
* Make a reservation with guest details
* Display all reservations
* Edit reservation details
* Cancel reservations
* Form validation for required fields
* Responsive navigation bar
* Hover effects and modern UI styling

---

## 🛠️ Technologies Used

* **React JS** – Frontend UI development
* **Redux** – State management
* **React Router DOM** – Navigation between pages
* **JSON Server** – Fake REST API backend
* **CSS3** – Styling and responsive design
* **Vite** – Fast development environment

---
## 📂 Project Structure

HOTEL-MANAGEMENT
│
├── node_modules
│
├── public
│
├── Screenshots
│   ├── Screenshot 2026-03-11 010454.png
│   ├── Screenshot 2026-03-11 010500.png
│   └── Screenshot 2026-03-11 010507.png
│
├── src
│   │
│   ├── assets
│   │
│   ├── components
│   │   ├── Navbar.jsx
│   │   ├── Navbar.css
│   │   ├── RoomList.jsx
│   │   ├── RoomList.css
│   │   ├── RoomDetails.jsx
│   │   ├── ReservationForm.jsx
│   │   ├── ReservationForm.css
│   │   ├── ReservationList.jsx
│   │   └── ReservationList.css
│   │
│   ├── redux
│   │   ├── actions
│   │   │   ├── roomActions.js
│   │   │   └── reservationActions.js
│   │   │
│   │   ├── MyReducers
│   │   │   ├── roomReducer.js
│   │   │   ├── reservationReducer.js
│   │   │   └── rootReducer.js
│   │   │
│   │   └── store.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── db.json
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── eslint.config.js
├── .gitignore
└── README.md

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/yourusername/hotel-reservation-system.git
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Run JSON Server

```bash
npx json-server --watch db.json --port 5000
```

### 4️⃣ Start the React App

```bash
npm run dev
```

Open in browser:

```
http://localhost:5173
```

---

## 📸 Screenshots

### 🏨 Rooms Page

Displays all available rooms with room type and price.

```
screenshots/Room.png
```

---

### 📝 Reservation Form

Users can enter guest name, choose room, and select check-in/check-out dates.

```
screenshots/Form.png
```

---

### 📋 Reservations List

Shows all booked reservations with options to edit or cancel.

```
screenshots/Reservations.png
```

---

## 📱 Responsive Design

The application works on:

* Desktop
* Tablet
* Mobile Devices

The navigation bar automatically converts to a **mobile menu** on smaller screens.

---

## 🎯 Future Improvements

* Room images for better UI
* Booking confirmation popup
* Authentication system (Login / Signup)
* Admin dashboard
* Payment integration

---

## 👨‍💻 Author

**Raid Maniyar**

Frontend Developer (Learning MERN Stack)

---

