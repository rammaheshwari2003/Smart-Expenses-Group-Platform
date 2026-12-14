import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

const Expenses = ({groupId}) => {

  const [expenses, setExpenses] = useState([]);
  const [error, setError] = useState("");
  const [totalAmount, setTotalAmount] = useState(0);
  

  useEffect(() => {
    const fetchExpenses = async () => {
      try {
        const response = await api.get(`/expenses/group/${groupId}`);
        setExpenses(response.data.expenses);
      } catch (error) {
        setError(error.response?.data?.message);
      }
    };

      const fetchTotal = async () => {
        try {
          const response = await api.get(`/groups/${groupId}/total-expense`);
          setTotalAmount(response.data.totalAmount);
        } catch (error) {
          console.log(error.response?.data || error.message);
        }
      };

       fetchExpenses();
       fetchTotal();
    }, [groupId]);

      const handleDelete = async (id) => {
      try {
        await api.delete(`/expenses/${id}`);
        setExpenses(expenses.filter((e) => e._id !== id));
      } catch (error) {
        setError("Unable to delete expense");
      }
    };

  return (
    <div className="min-h-screen bg-gray-100 p-6 ">
      <div className="max-w-4xl mx-auto">

        <div className="flex justify-between items-center md:flex gap-2 ">
          <h1 className="text-2xl font-bold">Group Expenses</h1>

          <Link
            to={`/groups/${groupId}/add-expense`}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg"
          >Add Expense</Link>
        </div>

        {error && (
          <p className="text-red-600 mt-4">{error}</p>
        )}

        <div className="bg-white p-5 rounded-xl shadow-sm mt-6">
          <p className="text-gray-500">Total Group Expense</p>
          <h2 className="text-2xl font-bold text-blue-600">
            ₹{totalAmount}
          </h2>
        </div>

        <div className="mt-6 space-y-4"> 
          {expenses.length === 0 ? (
            <p className="text-gray-500">No expenses found.</p>
          ) : (
            expenses.map((expense) => (
              <div
                key={expense._id}
                className="bg-white p-5 rounded-xl shadow-sm "
              >
                <div className="flex justify-end mb-2">
                  <button onClick={() => handleDelete(expense._id)}
                   className="bg-red-600 rounded-xl px-2 py-1 text-white text-sm ">
                    X
                  </button>
                </div>  
                <div className="flex justify-between">
                  <h2 className="font-semibold text-lg">
                    {expense.description}
                  </h2>

                  <p className="font-bold text-blue-600">
                    ₹{expense.amount}
                  </p>
                </div>

                <p className="text-gray-500 text-sm mt-2">
                  Paid by: {expense.paidBy?.name}
                </p>

                <p className="text-gray-500 text-sm mt-1">
                  Split: {expense.splitType}
                </p>

                <div className="mt-4">
                <p className="font-medium text-sm mb-2">
                  Member Balance
                </p>

              {expense.participants.map((p, index) => {
                const amount = p.user?._id === expense.paidBy?._id
                  ? expense.amount - p.share
                  : -p.share;
              
                return (
                  <div key={index} className="flex justify-between text-sm py-1">
                    <span>{p.user?.name}</span>
                
                    <span className={amount >= 0 ? "text-green-600" : "text-red-600"}>
                      {amount >= 0 ? "+" : ""}₹{amount.toFixed(2)}
                    </span>
                  </div>
                );
              })}
            </div>
             </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}

export default Expenses;
