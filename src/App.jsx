import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [reason, setReason] = useState("");
  const [bank, setBank] = useState("");
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    const savedExpenses = localStorage.getItem("expenses");

    if (savedExpenses) {
      setExpenses(JSON.parse(savedExpenses));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "expenses",
      JSON.stringify(expenses)
    );
  }, [expenses]);

  // Color Function
  const getColor = (amount) => {
    if (amount >= 1000) {
      return "red";
    } else if (amount >= 500) {
      return "lightgreen";
    } else {
      return "yellow";
    }
  };

  // Add Expense
  const addExpense = () => {
    if (!amount || !date || !reason || !bank) {
      alert("Please fill all fields");
      return;
    }

    const newExpense = {
      amount,
      date,
      reason,
      bank,
    };

    setExpenses([...expenses, newExpense]);

    // Clear Inputs
    setAmount("");
    setDate("");
    setReason("");
    setBank("");
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Expense Tracker</h1>

        <div className="form-group">
          <label>Amount:</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Date:</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Reason:</label>
          <input
            type="text"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Bank:</label>
          <input
            type="text"
            value={bank}
            onChange={(e) => setBank(e.target.value)}
          />
        </div>

        <button onClick={addExpense}>Add Expense</button>

        <table>
          <thead>
            <tr>
              <th>Amount</th>
              <th>Date</th>
              <th>Bank</th>
              <th>Reason</th>
            </tr>
          </thead>

          <tbody>
            {expenses.map((expense, index) => (
              <tr
                key={index}>
                <td
                style={{
                  color: getColor(Number(expense.amount)),
                  fontWeight: "bold",
                }}
              >
                {expense.amount}
                </td>
                
                <td>{expense.date}</td>
                <td>{expense.bank}</td>
                <td>{expense.reason}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;