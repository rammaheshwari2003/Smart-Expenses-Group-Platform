# Smart Expense & Group Settlement Platform

## Live Demo

- **Frontend:** https://smart-expenses-group-platform.vercel.app
- **Backend:** https://smart-expenses-group-platform.onrender.com

## Features

### Authentication
- User Registration and Login
- JWT-based Authentication
- Password Hashing using bcrypt
- Protected Routes

### Group Management
- Create a Group
- Delete Group
- Generate Unique Invite Code
- Join Group using Invite Code
- View Group Details
- View Group Members

### Expense Management
- Add Expenses
- Delete Expenses
- Select Expense Payer
- Select Expense Participants
- Three Split Method
- View Group Expenses

### Expense Summary
- Total Group Expense
  
### User Interface
- Responsive Dashboard
- Tailwind CSS Styling
- React Router Navigation

## Technologies Used

**Frontend**
- React.js
- Vite
- Tailwind CSS
- Axios
- React Router DOM

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- Joi Validation

**Deployment**
- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

## Project Structure

**Backend**
- src
  - config
  - controllers
  - middlewares
  - models
  - routes
  - utils
- index.js
- package.json

**Frontend**
- public
- src
  - assets
  - components
  - pages
  - services
  - App.jsx
  - index.css
  - main.jsx
- index.html
- package.json
- vite.config.js

**Root Files**
- .gitignore
- README.md

  
## Installation and Setup

### 1. Clone Repository

```bash
git clone https://github.com/rammaheshwari2003/Smart-Expenses-Group-Platform.git
cd Smart-Expenses-Group-Platform
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start backend:

```bash
node index.js || nodemon
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local frontend URL shown by Vite.

## API Base URL

Production:

```text
https://smart-expenses-group-platform.onrender.com/api
```

Local:

```text
http://localhost:5000/api
```

## Important Notes

- MongoDB Atlas must be configured correctly.
- Add the required environment variables in Render.
- Never upload `.env` files or secret credentials to GitHub.
- The backend uses JWT authentication for protected APIs.

## Screenshots

### Login Page
![Login](./screenshots/login.png)

### Register Page
![Register](./screenshots/register.png)

### Dashboard
![Dashboard](./screenshots/dashboard.png)

### Create Group
![Create/Join](./screenshots/create-groups.png)

### Groups
![Groups](./screenshots/my-groups.png)

### Group Details
![Group Details](./screenshots/group-details.png)

### Add Expense
![Add Expense](./screenshots/add-expense.png)

### Group Expenses
![Expenses](./screenshots/expenses.png)