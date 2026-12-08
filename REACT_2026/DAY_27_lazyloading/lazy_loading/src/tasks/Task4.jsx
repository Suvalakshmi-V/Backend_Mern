
import { useState, useEffect, useMemo } from "react";

const Task4 = () => {

    const [expenses, setExpenses] = useState(() => {

        return JSON.parse(localStorage.getItem("expenses")) || [];

    });

    const [name, setName] = useState("");
    const [amount, setAmount] = useState("");
    const [date, setDate] = useState("");
    const [month, setMonth] = useState("");

    useEffect(() => {

        localStorage.setItem("expenses", JSON.stringify(expenses));

    }, [expenses]);

    const handleAddExpense = (e) => {

        e.preventDefault();

        if (!name.trim() || !amount || !date || Number(amount) <= 0) {

            alert("Please enter valid expense details");
            return;

        }

        const newExpense = {
            id: Date.now(),
            name: name.trim(),
            amount: Number(amount),
            date
        };

        setExpenses((prev) => [...prev, newExpense]);

        setName("");
        setAmount("");
        setDate("");

    };

    const handleDelete = (id) => {

        setExpenses((prev) =>
            prev.filter((item) => item.id !== id)
        );

    };

    const filteredExpenses = useMemo(() => {

        return expenses.filter((item) => {

            return month === "" || item.date.startsWith(month);

        });

    }, [expenses, month]);

    const expenseCount = filteredExpenses.length;

    const totalAmount = useMemo(() => {

        return filteredExpenses.reduce(
            (total, item) => total + item.amount,
            0
        );

    }, [filteredExpenses]);

    return (

        <div>

            <h1 className="text-2xl font-bold mb-5">
                Expense Tracker
            </h1>

            <form
                onSubmit={handleAddExpense}
                className="border rounded-lg p-5 mb-6 grid grid-cols-1 md:grid-cols-4 gap-4"
            >

                <input
                    type="text"
                    placeholder="Expense name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="border p-2 rounded"
                />

                <input
                    type="number"
                    placeholder="Amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="border p-2 rounded"
                />

                <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="border p-2 rounded"
                />

                <button
                    type="submit"
                    className="bg-gray-700 text-white rounded p-2"
                >
                    Add Expense
                </button>

            </form>

            <div className="mb-5">

                <label className="font-semibold mr-3">
                    Filter by Month:
                </label>

                <input
                    type="month"
                    value={month}
                    onChange={(e) => setMonth(e.target.value)}
                    className="border p-2 rounded"
                />

                <button
                    onClick={() => setMonth("")}
                    className="ml-3 border px-3 py-2 rounded"
                >
                    Clear
                </button>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">

                <div className="bg-gray-100 p-5 rounded-lg">
                    <h2 className="text-gray-600">
                        Total Expenses
                    </h2>

                    <p className="text-2xl font-bold">
                        {expenseCount}
                    </p>
                </div>

                <div className="bg-gray-100 p-5 rounded-lg">
                    <h2 className="text-gray-600">
                        Total Amount
                    </h2>

                    <p className="text-2xl font-bold">
                        ₹{totalAmount.toFixed(2)}
                    </p>
                </div>

            </div>

            <div className="space-y-3">

                {filteredExpenses.length === 0 ? (

                    <p>No expenses found.</p>

                ) : (

                    filteredExpenses.map((item) => (

                        <div
                            key={item.id}
                            className="border rounded-lg p-4 flex justify-between items-center"
                        >

                            <div>

                                <h3 className="font-bold">
                                    {item.name}
                                </h3>

                                <p className="text-gray-600 text-sm">
                                    {item.date}
                                </p>

                                <p className="font-semibold">
                                    ₹{item.amount.toFixed(2)}
                                </p>

                            </div>

                            <button
                                onClick={() => handleDelete(item.id)}
                                className="bg-red-600 text-white px-3 py-2 rounded"
                            >
                                Delete
                            </button>

                        </div>

                    ))

                )}

            </div>

        </div>

    );

};

export default Task4;
