import React, { useState } from 'react';

function App() {
  const [transactions, setTransactions] = useState([]);
  const [text, setText] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const addTransaction = (e) => {
    e.preventDefault();
    
    if (!text || !amount) return;

    const newTransaction = {
      id: Math.floor(Math.random() * 1000000),
      text,
      amount: +amount,
      category,
      date
    };

    setTransactions([...transactions, newTransaction]);
    setText('');
    setAmount('');
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(transaction => transaction.id !== id));
  };

  const balance = transactions.reduce((acc, transaction) => acc + transaction.amount, 0);
  
  const income = transactions
    .filter(transaction => transaction.amount > 0)
    .reduce((acc, transaction) => acc + transaction.amount, 0);
  
  const expense = transactions
    .filter(transaction => transaction.amount < 0)
    .reduce((acc, transaction) => acc + transaction.amount, 0);

  const categories = ['Food', 'Transport', 'Housing', 'Entertainment', 'Utilities', 'Healthcare', 'Other'];

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <h1 className="text-3xl font-bold text-center mb-6 text-blue-600">Expense Tracker</h1>
      
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-700">Your Balance</h3>
        <h2 className="text-2xl font-bold my-2">${balance.toFixed(2)}</h2>
        <div className="flex justify-between mt-4">
          <div className="text-center">
            <h4 className="text-gray-600">Income</h4>
            <p className="text-green-500 font-bold">${income.toFixed(2)}</p>
          </div>
          <div className="text-center">
            <h4 className="text-gray-600">Expense</h4>
            <p className="text-red-500 font-bold">${Math.abs(expense).toFixed(2)}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h3 className="text-lg font-semibold mb-4">Add Transaction</h3>
        <form onSubmit={addTransaction}>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2" htmlFor="text">Description</label>
            <input 
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              type="text" 
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Enter description..." 
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2" htmlFor="amount">
              Amount <span className="text-sm text-gray-500">(negative - expense, positive - income)</span>
            </label>
            <input 
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              type="number" 
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount..." 
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2" htmlFor="category">Category</label>
            <select 
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={category} 
              onChange={(e) => setCategory(e.target.value)}
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2" htmlFor="date">Date</label>
            <input 
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              type="date" 
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          <button 
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-md transition duration-200"
            type="submit"
          >
            Add Transaction
          </button>
        </form>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h3 className="text-lg font-semibold mb-4">Transaction History</h3>
        <ul className="space-y-3">
          {transactions.map(transaction => (
            <li 
              key={transaction.id} 
              className={`flex justify-between items-center p-3 rounded-md ${transaction.amount < 0 ? 'bg-red-50 border-l-4 border-red-500' : 'bg-green-50 border-l-4 border-green-500'}`}
            >
              <div>
                <p className="font-medium">{transaction.text}</p>
                <p className="text-sm text-gray-500">
                  {transaction.category} • {transaction.date}
                </p>
              </div>
              <div className="flex items-center">
                <span className={`font-bold ${transaction.amount < 0 ? 'text-red-500' : 'text-green-500'}`}>
                  ${Math.abs(transaction.amount).toFixed(2)}
                </span>
                <button 
                  onClick={() => deleteTransaction(transaction.id)}
                  className="ml-4 text-red-500 hover:text-red-700"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold mb-4">Spending by Category</h3>
        <div className="space-y-2">
          {categories.map(cat => {
            const total = transactions
              .filter(t => t.category === cat && t.amount < 0)
              .reduce((acc, t) => acc + t.amount, 0);
            
            return total < 0 ? (
              <div key={cat} className="flex justify-between items-center py-2 px-3 bg-gray-50 rounded-md">
                <span className="font-medium">{cat}</span>
                <span className="text-red-500 font-bold">${Math.abs(total).toFixed(2)}</span>
              </div>
            ) : null;
          })}
        </div>
      </div>
    </div>
  );
}

export default App;