# 📊 React Student Batch Status Table

A clean, dynamic student management table built with **React.js** and **Vite**. This project demonstrates core React fundamentals including list rendering with `.map()`, unique `key` props, and conditional inline styling based on student activity status.

🔗 **Live Demo:** [View Deployed App](https://lambent-pastelito-1aaefd.netlify.app/) *(Replace or remove if not deployed)*

---

## ✨ Key Features

- **Dynamic List Rendering:** Iterates through student data objects using JavaScript `.map()` to generate table rows automatically.
- **Conditional Row Highlighting:** Dynamically applies row background colors based on each student's `isActive` boolean value:
  - 🟩 **Green** for `Active` students
  - 🟥 **Red** for `Deactive` students
- **Pre-selected Status Dropdown:** Each row includes a `<select>` dropdown (`Active` / `Deactive`) initialized with the student's current status via `defaultValue`.
- **Unique Key Optimization:** Uses unique student IDs (`id`) as React keys for efficient rendering.

---

## 🛠️ Tech Stack

- **Frontend Library:** React.js
- **Build Tool:** Vite
- **Language:** JavaScript (ES6+)
- **Styling:** Inline CSS & Standard CSS (`App.css`)

---

## 📂 Project Structure

```text
react-student-batch-table/
├── public/
├── src/
│   ├── assets/
│   ├── App.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── README.md
