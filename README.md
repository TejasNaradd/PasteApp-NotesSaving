# Paste App

A simple **Paste Management Web App** built using **React** and **Tailwind CSS** that allows users to create, edit, view, delete, copy, and share text pastes. The app stores all pastes in the browser using **Local Storage**, so your data persists even after refreshing the page.

---

## Features

* Create new text pastes
* Edit existing pastes
* View full paste content
* Delete pastes
* Copy paste content to clipboard
* Share paste links
* Search pastes
* Data persistence using **Local Storage**
* Clean and responsive **Dark UI with Tailwind CSS**

---

## Tech Stack

* **React.js** – Frontend framework
* **Tailwind CSS** – Styling
* **Local Storage API** – Data persistence
* **React Router** – Navigation between pages

---

## Pages

### Home

Create a new paste by entering:

* **Title**
* **Content**

Click **Create My Paste** to save it.

### Pastes

Displays all saved pastes with options to:

* Edit
* View
* Delete
* Copy
* Share

Also includes a **search bar** to filter pastes.

---

## How It Works

1. User creates a paste.
2. The paste is stored in **Local Storage** as JSON.
3. When the app loads, it reads pastes from Local Storage.
4. Users can manage pastes without needing a backend or database.
