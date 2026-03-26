# SmartBuy (E-Commerce Website)

A full-stack MERN-based E-Commerce application that allows users to browse products, add items to their cart, place orders, and manage accounts with authentication and admin control. It also includes voice command functionality to enhance user experience and simplify navigation.

---

## 👨‍💻 Developed By

**Name:** Raj Nakum

**Department:** Computer Engineering, DDU

**Class:** B2-V/III

**RollNo:** CE118

---

## 📁 Project Structure

```

my-project/
├─ admin/                # React (Vite) app for admin dashboard
│   ├─ src/
│   ├─ package.json
│
├─ backend/              # Express + MongoDB API
│   ├─ src/
│   ├─ package.json
│   ├─ .env.example
│
├─ frontend/             # React (Vite) app for user interface
│   ├─ src/
│   ├─ package.json
│   ├─ .env.example
│
├─ db-backup/            # MongoDB dump or seed data
├─ README.md             # Documentation file
└─ .gitignore

````

---

## ⚙️ Backend Setup

```
### 1. Go to the backend folder
```bash
cd backend
````

```
### 2. Install dependencies

```bash
npm install
```

### 3. Create a `.env` file

Create a file named `.env` in the `backend/` folder using `.env.example` as a reference, and fill in your real credentials.

Example:

```env
PORT=8000
MONGODB_URL="mongodb+srv://<username>:<password>@cluster0.xxxxxxx.mongodb.net/SmartBuy"
JWT_SECRET="your_jwt_secret"
ADMIN_EMAIL="admin@smartbuy.com"
ADMIN_PASSWORD="your_admin_password"
CLOUDINARY_NAME="your_cloudinary_name"
CLOUDINARY_API_KEY="your_cloudinary_api_key"
CLOUDINARY_API_SECRET="your_cloudinary_api_secret"
RAZORPAY_KEY_ID="your_razorpay_key_id"
RAZORPAY_KEY_SECRET="your_razorpay_key_secret"
```

### 4. Run the backend server

```bash
npm run dev
```
---

## 💻 Frontend Setup

### 1. Create a new Vite React app (only needed if starting fresh)

If you’re setting this up on a new system or haven’t included your `node_modules`, first create a new Vite project (React):

```bash
npm create vite@latest frontend -- --template react
```

Then replace the generated `src` folder and `package.json` with the ones from this project.

---

### 2. Go to the frontend folder

```bash
cd frontend
```

---

### 3. Install dependencies

After copying the existing files (especially `package.json`), install all required packages:

```bash
npm install
```

---

### 4. Create a `.env` file

Create a file named `.env` in the `frontend/` folder using `.env.example` as a reference, and fill in your real credentials.

Example:

```env
VITE_FIREBASE_APIKEY="your_firebase_api_key"
VITE_RAZORPAY_KEY_ID="your_razorpay_key_id"
```

---

### 5. Run the development server

```bash
npm run dev
```

Then open the URL shown in the terminal (usually [`http://localhost:5173`](http://localhost:5173)).

---

## 💻 Admin Setup

### 1. Create a new Vite React app (only needed if starting fresh)

If you’re setting this up on a new system or haven’t included your `node_modules`, first create a new Vite project (React):

```bash
npm create vite@latest admin -- --template react
```

Then replace the generated `src` folder and `package.json` with the ones from this project.

---

### 2. Go to the admin folder

```bash
cd admin
```

---

### 3. Install dependencies

After copying the existing files (especially `package.json`), install all required packages:

```bash
npm install
```

---

### 4. Run the development server

```bash
npm run dev
```

Then open the URL shown in the terminal (usually [`http://localhost:5174`](http://localhost:5174)).

---

Here’s the complete, ready-to-use **MongoDB Atlas backup and restore section** you can paste directly into your `README.md`.
It’s written in the same style as the rest of your file (clean, step-by-step, Markdown-friendly).

---

## 🗄️ Database Setup (Using MongoDB Atlas)

### 🔁 **Connect MongoDB Atlas to Your Project**

1. Go to **MongoDB Atlas** and log in (or create a free account if you don’t have one).
2. In your Atlas dashboard, click **“+ New Project”** → name it SmartBuy.
3. Inside the project, click **“Build a Database”** → choose Free (Shared) tier and your preferred cloud provider (AWS, GCP, or Azure).
4. Wait for the cluster to be created (this may take a few minutes).
5. Once ready, click “Connect” → choose:

   1. Connect your application
   2. Copy the provided MongoDB connection string (URI).
   e.g. mongodb+srv://<username>:<password>@cluster0.xxxxxxx.mongodb.net/SmartBuy

6. Replace <username> and <password> with your real MongoDB Atlas credentials.
7. Paste the connection string into your .env file in the backend folder:
8. Ensure Network Access allows your IP:

    1. Go to Network Access → click “Add IP Address” → choose “Allow Access from Anywhere (0.0.0.0/0)” for testing, or add your current IP for security.

9. Finally, go to your backend folder and start the server:

Once done, your Atlas database will look identical to the original one.

✅ Your backend is now successfully connected to MongoDB Atlas and ready to store and retrieve data in the cloud.

---

## 🚀 Run the Complete Project

In three terminals:

**Terminal 1:**

```bash
cd backend
npm run dev
```

**Terminal 2:**

```bash
cd frontend
npm run dev
```

**Terminal 3:**

```bash
cd admin
npm run dev
```

Then open the frontend URL in your browser.