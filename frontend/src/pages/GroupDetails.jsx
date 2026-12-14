import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../services/api";
import Expenses from "./Expenses";

const GroupDetails = () => {
  const { id } = useParams();

  const [group, setGroup] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchGroup = async () => {
      try {
        const response = await api.get(`/groups/get-group/${id}`);
       
        const selectedGroup = response.data.data;

        if (!selectedGroup) {
          setError("Group not found");
          return;
        }

        setGroup(selectedGroup);
        } catch (error) {
          setError(error.response?.data?.message);
        }
      };

      fetchGroup();
     }, [id]);

      if (error) {
        return <p className="p-6 text-red-600">{error}</p>;
      }
    
      if (!group) {
        return <p className="text-gray-500 p-6">Loading group details...</p>;
      }

  return (

    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto">

        <Link to="/all-groups" className="text-blue-600">
          ← Back to Groups
        </Link>

        <div className="bg-white p-6 rounded-xl shadow-sm mt-5 break-words">
          <h1 className="text-2xl font-bold">{group.groupName}</h1>

          <p className="text-gray-500 mt-2">
            {group.description || "No description available"}
          </p>

          <div className="mt-5">
            <p className="font-medium">Invite Code</p>
            <p className="text-blue-600 mt-1">{group.inviteCode}</p>
          </div>

          <div className="mt-6">
            <h2 className="text-lg font-semibold">
              Group Members 
            </h2>

            <div className="mt-3 space-y-2">
              {group.members.map((member) => (
                <div
                  key={member._id}
                  className="bg-gray-50 p-3 rounded-lg"
                >
                  <p className="font-medium">{member.name}</p>
                  <p className="text-sm text-gray-500">{member.email}</p>
                </div>
               ))}
            </div>
          </div>
        </div>

          <Expenses groupId={id}/>
      </div>
    </div>
  );
}

export default GroupDetails;
