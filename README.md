# 💰 Expense Tracker Application

## 📌 Project Overview

The Expense Tracker is a React-based web application designed to help users manage their income and daily expenses efficiently. It allows users to add, view, delete, and track expenses based on different categories.

The application also provides an expense summary to help users understand their spending and monitor their remaining balance.

## 🎯 Objectives

- Manage daily expenses in an organized way.
- Record income and expense details.
- Categorize expenses for easy tracking.
- Calculate the remaining balance.
- Provide a simple and user-friendly interface.

## ✨ Features

### 1. Expense Management
- Add new expenses with expense name, amount, category, and date.
- View all added expenses.
- Delete unwanted expense records.

### 2. Income Management
- Enter income details while adding an expense.
- Display income information.
- Calculate the remaining balance.

### 3. Category Management

Expenses can be categorized into:
- Food
- Travel
- Shopping
- Education
- Bills
- Other

### 4. Date Management
- Select the date for each expense.
- Display expense dates in the expense list.

### 5. Expense Summary
- View a summary of recorded expenses.
- Track income and spending.
- Calculate the available balance.

### 6. Form Validation
- All required fields must be filled.
- Expense amount must be greater than zero.
- Income cannot be negative.
- Displays validation messages for invalid inputs.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | Application logic |
| HTML5 | Page structure |
| CSS3 | Styling |
| React Router DOM | Navigation between pages |
| useState Hook | State management |
| VS Code | Code editor |
| Git & GitHub | Version control and project hosting |

## 🏗️ Application Structure

The application contains three main pages:

**1. Expense List Page**
- Displays all recorded expenses.
- Provides an option to delete expenses.
- Provides navigation to other pages.

**2. Add Expense Page**
- Accepts expense name, income, amount, category, and date.
- Validates user inputs.
- Adds new expense details to the application.

**3. Summary Page**
- Displays expense-related summary information.
- Helps track income, expenses, and balance.

## 📂 Project Structure

```text
expense_tracker/
│
├── public/
│
├── src/
│   ├── component/
│   │   ├── addexpense.js
│   │   ├── expenselist.js
│   │   └── summary.js
│   │
│   ├── App.js
│   ├── App.css
│   └── index.js
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

**Step 1: Clone the Repository**

```bash
git clone https://github.com/spriyag006/milestone_Projects.git
```

**Step 2: Navigate to the Project Folder**

```bash
cd milestone_Projects
```

If the project is inside the `expense_tracker` folder:

```bash
cd expense_tracker
```

**Step 3: Install Dependencies**

```bash
npm install
```

**Step 4: Start the Development Server**

```bash
npm start
```

**Step 5: Open in Browser**

```text
http://localhost:3000
```

## 🧮 Balance Calculation

The application uses the following basic formula:

**Balance = Income − Expense Amount**

Example:

| Description | Amount |
|---|---:|
| Income | ₹1,000 |
| Food Expense | ₹250 |
| Remaining Balance | ₹750 |

## 🚀 Future Enhancements

- Store expense records permanently using a database.
- Add user registration and login functionality.
- Add monthly and yearly expense reports.
- Include graphical representations of expenses.
- Add edit and update expense functionality.
- Integrate a backend API for data management.

## 🎓 Learning Outcomes

Through this project, I gained practical experience in:

- Developing reusable React components.
- Managing application state using `useState`.
- Passing data between components using props.
- Implementing navigation using React Router.
- Handling forms and user input.
- Performing CRUD operations on application state.
- Implementing form validation.
- Using Git and GitHub for project management.

## 👩‍💻 Author

**Sangeetha Priya G**

GitHub: [@spriyag006](https://github.com/spriyag006)

## 📌 Project Information

- **Project Name:** Expense Tracker
- **Project Type:** Frontend Web Application
- **Technology:** React.js
- **Category:** Personal Finance Management

---
