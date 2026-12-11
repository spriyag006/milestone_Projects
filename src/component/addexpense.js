import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

function AddExpense({ addExpense }) {

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [income, setIncome] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();


  const handleSubmit = (event) => {

    event.preventDefault();
    setError("");
      if (
      !title.trim() ||
      !income.trim() ||
      !amount.trim() ||
      !category ||
      !date
    ) {
      setError("Please fill all the fields");
      return;
    }

    // Check positive amount
    if (Number(amount) <= 0) {
      setError("Amount must be greater than zero");
      return;
    }

    // Check income
    if (Number(income) < 0) {
      setError("Income cannot be negative");
      return;
    }


    const newExpense = {

      id: Date.now(),

      title: title,

      income: Number(income),

      amount: Number(amount),

      category: category,

      date: date

    };


    addExpense(newExpense);


    // Clear the form
    setTitle("");
    setIncome("");
    setAmount("");
    setCategory("");
    setDate("");


    // Go to Expense List
    navigate("/");

  };


  return (
    <div>

      <h1>Expense Tracker</h1>

      <h2>Add Expense</h2>


      <form onSubmit={handleSubmit}>

        {/* Expense Name */}

        <label>
          Expense Name
        </label>

        <br />

        <input
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Enter expense name"
          required
        />

        <br />
        <br />

        {/* Income */}

        <label>
          Income
        </label>

        <br />

        <input
          type="number"
          value={income}
          onChange={(event) => setIncome(event.target.value)}
          placeholder="Enter income"
          required
        />

        <br />
        <br />

        {/* Amount */}

        <label>
          Amount
        </label>

        <br />

        <input
          type="number"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          placeholder="Enter amount"
          required
        />

        <br />
        <br />


        {/* Category */}

        <label>
          Category
        </label>

        <br />

        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          required
        >

          <option value="">
            Select Category
          </option>

          <option value="Food">
            Food
          </option>

          <option value="Travel">
            Travel
          </option>

          <option value="Shopping">
            Shopping
          </option>

          <option value="Education">
            Education
          </option>

          <option value="Bills">
            Bills
          </option>

          <option value="Other">
            Other
          </option>

        </select>

        <br />
        <br />

        {/* Date */}

        <label>Date</label>

        <br/>
        <input 
          type="date"
          value = {date}
          onChange={(event) => setDate(event.target.value)}
          placeholder = "Enter date"
          required
        />
        <br/>
        <br/>

        {error && (
          <p style={{ color: "red" }}>{error}</p>
        )}


        <button type="submit">
          Add Expense
        </button>

      </form>


      <br />

      <button onClick={() => navigate("/")}>
        View Expenses
      </button>


      <br />
      <br />

      <button onClick={() => navigate("/summary")}>
        View Summary
      </button>

    </div>
  );
}

export default AddExpense;