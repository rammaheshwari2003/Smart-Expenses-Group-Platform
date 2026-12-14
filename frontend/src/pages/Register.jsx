import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

const Register = () => {

    const [input, setInput] = useState({});
    const [error, setError] = useState("");
    const navigate = useNavigate();
    
    const handleInput = (e) => {
        const { name, value } = e.target;
        setInput({...input, [name]:value});
    }

    const handleSubmit = async(e) => {
        e.preventDefault();
        setError("");
        try {
            await api.post("/auth/register", input);
            navigate("/login");

        } catch (error) {
            setError(error.response?.data?.message)
        }
    }

      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
        <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-md">
        <h1 className="text-center font-bold text-gray-800 text-3xl mb-6">Create Account</h1>

        {error && (
          <p className="bg-red-100 text-red-600 p-3 rounded mb-4 text-sm">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block font-medium text-sm mb-1">Name</label>
                <input type="text" placeholder="Enter your name"
                name="name"
                value={input.name}
                onChange={handleInput}
                className="w-full border boder-gray-300 rounded-lg px-3 py-3" 
                required 
                />
            </div>
            <div>
                <label className="block font-medium text-sm mb-1">Email</label>
                <input type="email" placeholder="Enter your email"
                name="email"
                value={input.email}
                onChange={handleInput}
                className="w-full border border-gray-300 rounded-lg px-3 py-2" 
                required
                />
            </div>
            <div>
                <label className="block font-medium text-sm mb-1">Mobile No.</label>
                <input type="number" placeholder="Enter your mobile no."
                name="mobileNo"
                value={input.mobileNo}
                onChange={handleInput} 
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
                required
                />
            </div>
            <div>
                <label className="block font-medium text-sm mb-1">Password</label>
                <input type="password" placeholder="Enter your password"
                name="password"
                value={input.password}
                onChange={handleInput} 
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
                required />
            </div>
            <button type="submit" className="w-full text-white bg-blue-600 rounded-lg py-2">Register</button>
        </form>

        <p className="text-sm text-center mt-5 text-gray-600">Already have an account? {""}
            <Link to="/login" className="text-blue-600 font-medium">Login</Link>
        </p>

    </div>
    </div>
    )
};

export default Register;