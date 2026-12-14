import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import api from "../services/api";

const AddExpense = () => {
  const { groupId } = useParams();
  const navigate = useNavigate();

  const [members, setMembers] = useState([]);
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [paidBy, setPaidBy] = useState("");
  const [splitType, setSplitType] = useState("equal");
  const [participants, setParticipants] = useState([]);
  const [error, setError] = useState("");
  const id = groupId;

  useEffect(() => {
    const fetchGroup = async () => {
      try {
        const response = await api.get(`/groups/get-group/${id}`);

        const group = response.data.data;

        if (group) {
          setMembers(group.members);
          setPaidBy(group.members[0]?._id || "");
          setParticipants(
            group.members.map((member) => ({
              user: member._id,
              selected: true,
              share: "",
              percentage: "",
            }))
          );
          } else {
          setError("Group not found");
          }
        } catch (error) {
          setError("Unable to load group members");
        }
       };

        fetchGroup();
      }, [groupId]);

      const handleParticipantChange = (userId, checked) => {
        setParticipants((prev) =>
          prev.map((item) =>
            item.user === userId ? { ...item, selected: checked } : item
          ));
      };

      const handleShareChange = (userId, field, value) => {
        setParticipants((prev) =>
          prev.map((item) =>
            item.user === userId ? { ...item, [field]: value } : item
          ));
      };

      const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
      
        const selectedParticipants = participants.filter(
          (item) => item.selected
        );

    if (selectedParticipants.length === 0) {
      setError("Select at least one participant");
      return;
    }

    const payloadParticipants = selectedParticipants.map((item) => ({
      user: item.user,
      ...(splitType === "exact" && { share: Number(item.share) }),
      ...(splitType === "percentage" && {
        percentage: Number(item.percentage),
      }),
    }));

    try {
      await api.post("/expenses", {
        groupId,
        description,
        amount: Number(amount),
        paidBy,
        splitType,
        participants: payloadParticipants,
      });

      navigate(`/groups/${id}`);
    } catch (error) {
      setError(error.response?.data?.message || "Unable to add expense");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow-sm">

        <Link to={`/groups/${id}`} className="text-blue-600">← Back</Link>

        <h1 className="text-2xl font-bold mb-6 mt-4">Add Expense</h1>

        {error && (
          <p className="bg-red-100 text-red-600 p-3 rounded mb-4">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            placeholder="Expense description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            className="w-full border rounded-lg p-3"
          />

          <input
            type="number"
            placeholder="Amount"
            min="0.01"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
            className="w-full border rounded-lg p-3"
          />

          <div>
            <label className="font-medium">Paid By</label>
            <select
              value={paidBy}
              onChange={(e) => setPaidBy(e.target.value)}
              required
              className="w-full border rounded-lg p-3 mt-2"
            >
              {members.map((member) => (
                <option key={member._id} value={member._id}>
                  {member.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="font-medium">Split Method</label>
            <select
              value={splitType}
              onChange={(e) => setSplitType(e.target.value)}
              className="w-full border rounded-lg p-3 mt-2"
            >
              <option value="equal">Equal</option>
              <option value="exact">Exact Amount</option>
              <option value="percentage">Percentage</option>
            </select>
          </div>

          <div>
            <h2 className="font-semibold mb-3">Select Participants</h2>

            {members.map((member) => {
              const participant = participants.find(
                (item) => item.user === member._id
              );

              return (
                <div key={member._id} className="border rounded-lg p-3 mb-3">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={participant?.selected || false}
                      onChange={(e) =>
                        handleParticipantChange(member._id, e.target.checked)
                      }
                    />{member.name}</label>

                  {participant?.selected && splitType !== "equal" && (
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder={
                        splitType === "exact" ? "Share amount" : "Percentage"
                      }
                      value={
                        splitType === "exact"
                          ? participant.share
                          : participant.percentage
                      }
                      onChange={(e) =>
                        handleShareChange(
                          member._id,
                          splitType === "exact" ? "share" : "percentage",
                          e.target.value
                        )
                      }
                      className="w-full border rounded-lg p-2 mt-3"
                      required
                    />
                  )}
                </div>
              );
            })}
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
          >Save Expense</button>

        </form>
      </div>
    </div>
  );
}

export default AddExpense;
