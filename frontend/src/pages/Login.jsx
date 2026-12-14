import { useState } from "react";
import {Link, useNavigate} from "react-router-dom"
import api from "../services/api";

const Login = () => {

    const [input, setInput] = useState({});
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const handleInput = (e) =>{
        const {name, value} = e.target;
        setInput({...input, [name]:value})
    }

    const handleSubmit = async(e) => {
        e.preventDefault();
        setError("");
        try {
            const response = await api.post("/auth/login", input);
            localStorage.setItem("token", response.data.token)
            navigate("/dashboard");
        } catch (error) {
            setError(error.response?.data?.message);
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
            <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-md">
        <h1 className="font-bold text-blue-600 text-3xl text-center mb-6">
        Smart Expense
        </h1>

        {error && (
          <p className="bg-red-100 text-red-600 p-3 rounded mb-4 text-sm">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="text-sm font-medium mb-1 block">Email</label>
                <input 
                type="email"
                name="email"
                value={input.email}
                onChange={handleInput}
                placeholder="Enter your email"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 "
                required
                />
            </div>
            <div>
                <label className="text-sm font-medium mb-1 block">Password</label>
                <input type="password"
                name="password"
                value={input.password}
                onChange={handleInput} 
                placeholder="Enter your password"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 "
                required
                />
            </div>
            <button type="submit" className="w-full text-white bg-blue-600 rounded-lg py-2"
            >Login</button>
        </form>

        <p className="text-sm text-center text-gray-600 mt-5">Don't have an account? {""}
        <Link to="/register" className="text-blue-600 font-medium">Register</Link></p>

        </div>
        </div>
    )
};

export default Login;