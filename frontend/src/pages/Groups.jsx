import { useState } from "react";
import api from "../services/api"

const Groups = () => {

    const [input, setInput] = useState({});
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [inviteCode, setInviteCode] = useState("");

    const handleInput = (e) =>{
        const { name, value } = e.target;
        setInput({...input, [name]:value});
        setSuccess("")
    }

    const handleCreateGroup = async(e) =>{
        e.preventDefault();
        setError("");
        try {
            const response = await api.post("/groups/create-group",input);
            setSuccess(response.data?.message);
            setInput("");
        } catch (error) {
            setError(error.response?.data?.message);
        }
    }

    const handleJoinGroup = async(e) =>{
        e.preventDefault();
        try {
            const response = await api.post("/groups/join-group", {inviteCode});
            setError("");
            setInviteCode("");
            setSuccess(response.data?.message);
        } catch (error) {
            setError(error.response?.data?.message);
        }
    }

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <div className="mx-auto max-w-5xl">
                <h1 className="font-bold text-gray-800 text-3xl">My Groups</h1>
                
                {error && (
          <p className="bg-red-100 text-red-600 p-3 rounded mt-4 mb-4 text-sm">
            {error}
          </p>
          )}
                {success && (
          <p className="bg-green-600 text-white p-3 rounded mt-4 mb-4 text-sm">
            {success}
          </p>
          )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-5">


            <form onSubmit={handleCreateGroup} className="bg-white rounded-lg shadow-sm space-y-4 p-6">
                <h2 className="font-semibold text-xl">Create Group</h2>
                <input type="text"
                placeholder="Enter group name"
                name="groupName"
                value={input.groupName}
                onChange={handleInput}
                className="w-full border rounded-lg p-3"
                 />
                <textarea
                placeholder="Description"
                name="description"
                value={input.description}
                onChange={handleInput}
                className="w-full border rounded-lg p-3" 
                />
                <button type="submit" className="bg-blue-600 text-white rounded-lg px-4 py-2">Create Group</button>
            </form>

            <form onSubmit={handleJoinGroup} className="bg-white rounded-lg shadow-sm space-y-4 p-6">
                <h2 className="font-semibold text-xl">Join Group</h2>
                <input type="text" 
                placeholder="Enter invite code"
                value={inviteCode}
                onChange={(e)=> setInviteCode(e.target.value)}
                className="w-full border rounded-lg p-3" />
                <button className="bg-green-600 text-white rounded-lg px-4 py-2">Join Group</button>
            </form>

            </div>
          </div>
        </div>
    )
};

export default Groups;