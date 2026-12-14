const User = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const userRegister = async(req, res) => {
   try {
     const { name, email, mobileNo, password } = req.body;

     const existingUser = await User.findOne({email});
     if(existingUser) {
        return res.status(409).json({success: false, message: "User already exists"});
     }

     const hashPassword = await bcrypt.hash(password, 10);

     const newUser = await User.create({
        name,
        email,
        mobileNo,
        password: hashPassword,
     })

     return res.status(201).json({success: true, message: "User registration successfully", data: newUser});

   } catch (error) {
    return res.status(500).json({success: false, message: "Registration failed", error: error.message});
   }
};

const userLogin = async(req, res) => {
    try {

        const { email, password } = req.body;

        const user = await User.findOne({email});
        if(!user) {
            return res.status(401).json({success: false, message: "Invalid email or password"});
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if(!isPasswordValid) {
            return res.status(401).json({success: false, message: "Invalid email or password"});
        }

        const token = jwt.sign(
            {userId: user._id},
            process.env.JWT_SECRET,
            {expiresIn: "1d"},
        )

        return res.status(201).json({success: true, message: "Login Successfully", token, data: {id:user._id, name:user.name, email:user.email}});

    } catch (error) {
        return res.status(500).json({success: false, message: "Login failed", error: error.message});
    }

};

const userProfile = async(req, res) => {
    try {

        const user = await User.findById(req.user.userId).select("-password");
        if(!user) {
            return res.status(404).json({success: false, message: "User not found"});
        }

        return res.status(200).json({success: true, message: "Profile fetched successfully", data: user});

    } catch (error) {
        return res.status(500).json({success: false, message: "Failed to fetch profile"});
    }
}

module.exports = {
    userRegister,
    userLogin,
    userProfile
};