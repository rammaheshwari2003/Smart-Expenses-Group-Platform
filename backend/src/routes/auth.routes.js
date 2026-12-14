const express = require("express");
const router = express.Router();

const authController = require("../controllers/auth.controller");
const { registerSchema, loginSchema } = require("../validations/auth.validation");
const authMiddleware = require("../middlewares/auth.middleware");

const validate = (schema) => {
    return (req, res, next) => {
             if(!req.body) {
                return res.status(400).json({success: false, message: "Please fill all details"});
             }
        const { error } = schema.validate(req.body);
        if(error) {
            return res.status(400).json({success: false, message: error.details[0].message});
        }
        next();
    };
};

router.post("/register", validate(registerSchema), authController.userRegister);
router.post("/login", validate(loginSchema), authController.userLogin);
router.get("/profile", authMiddleware, authController.userProfile);

module.exports = router;