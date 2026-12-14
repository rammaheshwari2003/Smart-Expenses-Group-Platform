const Group = require("../models/group.model");
const Expense = require("../models/expense.model");

const createGroup = async(req, res) => {
    try {
        const { groupName, description } = req.body;
        if (!groupName) {
            return res.status(400).json({success: false, message: "Group name is required"});
        }

        const generatedInviteCode = async() => {
            
            const inviteCode = groupName.split(' ')[0].toLowerCase().replace(/\s+/g, '-') + '-' + Math.random().toString(36).substr(2, 5);
            const existingGroup = await Group.findOne({ inviteCode });
            if (existingGroup) {
                return generatedInviteCode();
            }
            return inviteCode;
        };

        const inviteCode = await generatedInviteCode();

        const newGroup = await Group.create({
            groupName,
            description,
            createdBy: req.user.userId,
            inviteCode,
            members: [req.user.userId],
        });

        return res.status(201).json({success: true, message: "Group created successfully", data: newGroup});

    } catch (error) {
        return res.status(500).json({success: false, message: "Group creation failed"});
    }
};

const joinGroup = async(req, res) => {
    try {

        const { inviteCode } = req.body;
        if(!inviteCode) {
            return res.status(400).json({success: false, message: "Invite code is required"});
        }

        const group = await Group.findOne({ inviteCode });
        if(!group){
            return res.status(404).json({success: false, message: "Invalid invite code"});
        }

        const userId = req.user.userId;

        const alreadyMember = group.members.includes(userId);
        if(alreadyMember) {
            return res.status(400).json({success: false, message: "Already a member of the group"});
        }

        const updatedGroup = await Group.findByIdAndUpdate( group._id,
            { $addToSet: { members: userId } },
            { new: true },
        );

        return res.status(200).json({success: true, message: "Join group successfully", data: updatedGroup});

    } catch (error) {
        return res.status(500).json({success: false, message: "Unable to join group"});
    }
};

const getAllGroup = async(req, res) => {
    try {
        const group = await Group.find({members: req.user.userId})
                      .populate("createdBy", "name email")
                      .populate("members", "name email")
                      .sort({ createdAt: -1 });

        res.status(200).json({ success: true, message: "Group fetched successfully", data: group });

    } catch (error) {
        console.log(error.message)
        return res.status(500).json({ success: false, message: "Unable to fetch group"});
    }
};

const getGroup = async(req, res) => {
    try {
        const group = await Group.findOne({_id: req.params.id, members: req.user.userId})
                      .populate("createdBy", "name email")
                      .populate("members", "name email")
                      .sort({ createdAt: -1 });

        res.status(200).json({ success: true, message: "Group details fetched successfully", data: group });

    } catch (error) {
        console.log(error.message)
        return res.status(500).json({ success: false, message: "Unable to fetch group details"});
    }
};

const deleteGroup = async (req, res) => {
  try {
    const group = await Group.findByIdAndDelete(req.params.id);

    if (!group) {
      return res.status(404).json({ message: "Group not found" });
    }

    res.json({
      success: true,
      message: "Group deleted successfully"
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getTotalGroupExpense = async (req, res) => {
  try {
    const expenses = await Expense.find({
      group: req.params.groupId
    });

    let totalAmount = 0;

    expenses.forEach((expense) => {
      totalAmount += expense.amount;
    });

    res.json({
      success: true,
      totalAmount
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
    createGroup,
    joinGroup,
    getGroup,
    getAllGroup,
    deleteGroup,
    getTotalGroupExpense
}