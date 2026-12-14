import { Link } from "react-router-dom"
const Dashboard = () => {
    
    return (
        <div className="min-h-screen bg-gray-100 p-6">

            <div className="max-auto max-w-5xl">
            
            <h1 className="font-bold text-3xl text-gray-800">
                Smart Expenses Dashboard
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-7">
            <div className="bg-white rounded-xl shadow-sm p-6">
                <h1 className="font-semibold text-xl">Create & Join Group</h1>
                <p className="text-gray-500 mt-3">Create a new group and join using an invite code</p>
                <Link to="/group" className="bg-green-600 rounded-lg text-white px-4 py-2 inline-block mt-5">Create Group</Link>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
                <h1 className="font-semibold text-xl">View Group</h1>
                <p className="text-gray-500 mt-3">View and manage your groups</p>
                <Link to="/all-groups" className="bg-blue-400 rounded-lg text-white px-4 py-2 inline-block mt-5">View Groups</Link>
            </div>
            </div>
            </div>

        </div>
    )
};

export default Dashboard;