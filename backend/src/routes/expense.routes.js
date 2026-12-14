
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/auth.middleware");

const expenseController = require("../controllers/expense.controller");

router.use(authMiddleware);

router.post("/", expenseController.createExpense);
router.get("/group/:groupId", expenseController.getGroupExpenses);
router.delete("/:expenseId", expenseController.deleteExpense);

module.exports = router;
