const express = require("express");
const router = express.Router();

const groupController = require("../controllers/group.controller");
const authMiddleware = require("../middlewares/auth.middleware");

router.post("/create-group", authMiddleware, groupController.createGroup);
router.post("/join-group", authMiddleware, groupController.joinGroup);
router.get("/get-group/:id", authMiddleware, groupController.getGroup);
router.get("/get-all-group", authMiddleware, groupController.getAllGroup);
router.delete("/delete/:id", groupController.deleteGroup);
router.get("/:groupId/total-expense", groupController.getTotalGroupExpense);

module.exports = router;