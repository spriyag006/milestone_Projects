
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState } from 'react';

import Summary from './component/summary';
import ExpenseList from './component/expenselist';
import AddExpense from './component/addexpense';

function App() {

  // Initial Expenses
  const [expenses, setExpenses] = useState([
    {
      id: 1,
      title: "Food",
      income: 1000,
      amount: 250,
      category: "Food",
      date: "2026-12-11"
    },
    {
      id: 2,
      title: "Bus Ticket",
      income: 1000,
      amount: 100,
      category: "Travel",
      date: "2026-12-11"
    }
  ]);

  // Add Expense
  const addExpense = (newExpense) => {

    setExpenses((prevExpenses) => [
      ...prevExpenses,
      {
        ...newExpense,
        income: Number(newExpense.income),
        amount: Number(newExpense.amount)
      }
    ]);

  };

  // Delete Expense
  const deleteExpense = (id) => {

    setExpenses((prevExpenses) =>
      prevExpenses.filter(
        (expense) => expense.id !== id
      )
    );

  };

  return (

    <div className="App">

      <BrowserRouter>

        <Routes>

          {/* Expense List Page */}
          <Route
            path="/"
            element={
              <ExpenseList
                expenses={expenses}
                deleteExpense={deleteExpense}
              />
            }
          />

          {/* Add Expense Page */}
          <Route
            path="/addexpense"
            element={
              <AddExpense
                addExpense={addExpense}
              />
            }
          />

          {/* Summary Page */}
          <Route
            path="/summary"
            element={
              <Summary
                expenses={expenses}
              />
            }
          />

        </Routes>

      </BrowserRouter>

    </div>

  );

}

export default App;
