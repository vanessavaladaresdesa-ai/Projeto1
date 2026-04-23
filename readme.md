# 🐾 Project 1 – Animals Web Application

## 📌 Overview
This project is an introductory assignment for a **Full-Stack Web Developer**.  
The goal is to develop a simple web application to manage and visualize a list of animals.

---

## 🗄️ Supabase Infrastructure

You must:

- Create a new **Supabase project**
- Develop a database with a table called `animals` containing:
  - `id`
  - `name`
  - `image`
  - `average_weight`

- Use Supabase's default **user authentication system**

### 🔐 Roles & Permissions

- **Normal Users**:
  - Can view the list of animals

- **Administrators**:
  - Can:
    - Create
    - Update
    - Delete animals

### 🖼️ Storage

- Use **Supabase Storage** to store animal images

---

## ⚙️ React Project + API

- Create the frontend using:
  - **Next.js**
  - **TypeScript**

- Configure Supabase integration

- Develop an API using **Next.js** that supports:
  - CRUD operations (Create, Read, Update, Delete)

---

## 📄 Pages to Implement

### 🔑 Authentication Page
- **Login / Sign Up**
- This must be the main entry point
- Other pages should be **restricted** if the user is not authenticated

---

### 👤 User Page
- Displays a table with all animals from the database
- Read-only access

---

### 🛠️ Admin Page
- Same table as user view, but with additional features:
  - ➕ Add new animal
  - ✏️ Edit existing animal
  - ❌ Delete animal

#### Requirements:
- A **"New"** button must open a form to add a new animal
- Each row must include:
  - **Update** button
  - **Delete** button

---

## 🎨 UI Styling

- Use **Tailwind CSS** to improve the visual design of the application

---

## 🚀 Goal

Build a functional, clean, and well-structured full-stack application demonstrating:
- Authentication
- Role-based access control
- CRUD operations
- API integration
- Modern frontend design

---