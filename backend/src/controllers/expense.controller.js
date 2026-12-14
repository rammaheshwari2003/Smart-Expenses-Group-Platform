
const Expense = require("../models/expense.model");
const Group = require("../models/group.model");
const { calculateShares } = require("../utils/expense.utils");

// Create Expense
const createExpense = async (req, res) => {
  try {
    const { groupId, description, amount, participants, splitType } = req.body;

    if (!groupId || !description || !amount || !participants?.length) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields",
      });
    }

    const group = await Group.findById(groupId);

    if (!group) {
      return res.status(404).json({
        success: false,
        message: "Group not found",
      });
    }

    const userId = req.user.userId;

    const isMember = group.members.some(
      (member) => member.toString() === userId
    );

    if (!isMember) {
      return res.status(403).json({
        success: false,
        message: "You are not a member of this group",
      });
    }

    const paidBy = req.body.paidBy || userId;

    const isPayerMember = group.members.some(
      (member) => member.toString() === paidBy
    );

    if (!isPayerMember) {
      return res.status(400).json({
        success: false,
        message: "Payer must be a group member",
      });
    }

    let calculatedParticipants;

    try {
      calculatedParticipants = calculateShares(
        amount,
        participants,
        splitType || "equal"
      );
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    const expense = await Expense.create({
      group: groupId,
      description,
      amount,
      paidBy,
      participants: calculatedParticipants,
      splitType: splitType || "equal",
    });

    res.status(201).json({
      success: true,
      message: "Expense created successfully",
      expense,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to create expense",
    });
  }
};

const getGroupExpenses = async (req, res) => {
  try {
    const { groupId } = req.params;

    const group = await Group.findById(groupId);

    if (!group) {
      return res.status(404).json({
        success: false,
        message: "Group not found",
      });
    }

    const isMember = group.members.some(
      (member) => member.toString() === req.user.userId
    );

    if (!isMember) {
      return res.status(403).json({
        success: false,
        message: "You are not a member of this group",
      });
    }

    const expenses = await Expense.find({ group: groupId })
      .populate("paidBy", "name email")
      .populate("participants.user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      totalExpenses: expenses.length,
      expenses,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch expenses",
    });
  }
};

const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findByIdAndDelete(req.params.expenseId);

    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.json({
      success: true,
      message: "Expense deleted successfully"
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createExpense,
  getGroupExpenses,
  deleteExpense
};
