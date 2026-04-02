# 🔐 Role-Based Access Control (RBAC) System

A simple and practical implementation of Role-Based Access Control (RBAC) in a React application. This project demonstrates how different users (Admin & Viewer) can have controlled access to features based on their roles.

---

## 🚀 Features

### 👨‍💼 Admin
- View all users  
- Edit any user’s details  
- Delete users  
- Access User Management Dashboard  

### 👤 Viewer
- View only their own profile  
- Edit name and password  
- No access to other users  
- Limited to My Profile section  

---

## 🧠 How It Works
- Role is selected during signup  
- Stored in localStorage  
- Used throughout the app to control access  
- UI and logic both enforce permissions  

---

## 🧩 Components

### 📁 UserManagement.jsx
- Admin-only panel  
- Displays all users  
- Edit/Delete functionality  
- Access restriction for non-admins  

### 📁 ProfileManagement.jsx
- Personal profile management  
- Update name  
- Change password with validation  

### 📁 store.js
Handles state and role logic:
- `isAdmin()`  
- `getAccessibleUsers()`  
- `updateUser()`  
- `deleteUser()`  

---

## 🖥️ UI Highlights
- Clean table design  
- Role badges:
  - 🔴 Admin  
  - 🔵 Viewer  
- Confirmation modal for delete  
- Responsive layout  

---

## 🔄 User Flow

### Admin
1. Signup as Admin  
2. Login  
3. Access User Management  
4. Manage all users  

### Viewer
1. Signup as Viewer  
2. Login  
3. Access only My Profile  
4. Update personal details  

---

## 🧪 Testing

### Admin Test
- Email: `admin@test.com`  
- Role: Admin  

### Viewer Test
- Email: `viewer@test.com`  
- Role: Viewer  

---

## 📁 Folder Structure
src/
├── components/
│ ├── UserManagement.jsx
│ ├── ProfileManagement.jsx
│ ├── UserManagement.css
│ ├── App.jsx
│ ├── RoleSelector.jsx
│ ├── Dashboard.jsx
│ ├── Transactions.jsx
│ └── Insights.jsx
├── store.js
└── App.css


---

## ⚠️ Note
This project uses localStorage for authentication and role management, so it is meant for learning/demo purposes only.

---

## 🔮 Future Improvements
- Backend authentication (Node.js / Express)  
- JWT-based authorization  
- Password hashing (bcrypt)  
- Activity logs  
- Two-Factor Authentication (2FA)  

---

## 🛠️ Tech Stack
- React.js  
- JavaScript  
- CSS  

---

## 📌 Author
**Suraj Ingle**