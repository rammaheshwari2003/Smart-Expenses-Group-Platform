const express = require("express");
const app = express();
const cors = require("cors");
require("dotenv").config();

const mongooseConnect = require("./src/config/db");
const authRoutes = require("./src/routes/auth.routes");
const groupRoutes = require("./src/routes/group.routes");
const expenseRoutes = require("./src/routes/expense.routes");

app.use(cors());
app.use(express.json());
mongooseConnect();

app.use("/api/auth", authRoutes);
app.use("/api/groups", groupRoutes);
app.use("/api/expenses", expenseRoutes); 

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Backend is running"
  });
});


const PORT = process.env.PORT || 5000;

app.listen(PORT, ()=> {
    console.log(`Server is running on port: ${PORT}`);
});