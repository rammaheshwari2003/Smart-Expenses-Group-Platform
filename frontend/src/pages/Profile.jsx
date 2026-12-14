import { useEffect, useState } from "react";
import api from "../services/api";

const Profile = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const getProfile = async () => {
      try {
        const response = await api.get("/auth/profile");
        setUser(response.data.data);
      } catch (error) {
        console.log(error);
      }
    };

    getProfile();
  }, []);

  if (!user) return <p className="p-6">Loading profile...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">My Profile</h1>

      <div className="bg-white p-6 rounded-xl shadow-sm max-w-lg">
        <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-2xl font-bold mb-4">
          {user.name?.charAt(0).toUpperCase()}
        </div>

        <p className="text-gray-500 text-sm">Full Name</p>
        <p className="font-semibold mb-4">{user.name}</p>

          <p className="text-gray-500 text-sm">Email Address</p>
          <p className="font-semibold mb-4">{user.email}</p>
       
         <p className="text-gray-500 text-sm">Mobile No.</p>
         <p className="font-semibold">{user.mobileNo}</p>
      </div>
    </div>
  );
};

export default Profile;