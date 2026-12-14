import { useEffect, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";

const AllGroups=()=>{

    const [data, setData] = useState([]);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    
    const fetchGroups = async() =>{
        try {
            const response = await api.get("/groups/get-all-group");
            setData(response.data.data)
        } catch (error) {
            setError(error.response?.data?.message);
        }
    }

    useEffect(()=>{
        fetchGroups();
    },[]);

    const handleDelete = async (id) => {
      try {
        await api.delete(`/groups/delete/${id}`);
        setData(data.filter((e) => e._id !== id));
        setSuccess("Group deleted successfully");
      } catch (error) {
        setError("Unable to delete group");
      }
    };

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <div className="mx-auto max-w-5xl">
             <h1 className="font-bold text-3xl text-gray-800">My All Groups</h1>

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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {!data || data.length === 0 ? ( <p className="text-gray-500 mt-5">No Groups Found</p>) : ( 
                data.map((group) => (
            <div key={group._id} className="bg-white rounded-xl shadow-sm p-6 mt-5">
                <div className="flex justify-end mb-2">
                  <button onClick={() => handleDelete(group._id)}
                   className="bg-red-600 rounded-xl px-2 py-1 text-white text-sm ">
                    X
                  </button>
                </div> 
            <p>Group Name: {group.groupName}</p>
            <p>Description: {group.description}</p>
            <p>Invite Code: {group.inviteCode}</p>
            <Link to={`/groups/${group._id}`} className="bg-blue-600 text-white rounded-xl px-4 py-2 inline-block mx-auto mt-2">View</Link>
        </div>
            ))
            )}
        
          </div>
         </div>
       </div>
    )
};

export default AllGroups;