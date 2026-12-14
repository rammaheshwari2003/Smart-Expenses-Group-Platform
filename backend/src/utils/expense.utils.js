
const calculateShares = (amount, participants, splitType) => {
  if (!amount || !participants?.length) {
    throw new Error("Amount and participants are required");
  }

  let shares = [];

  if (splitType === "equal") {
    const totalPaise = Math.round(Number(amount) * 100);
    const baseShare = Math.floor(totalPaise / participants.length);
    const remainder = totalPaise % participants.length;

    shares = participants.map((participant, index) => ({
      user: participant.user,
      share: (baseShare + (index < remainder ? 1 : 0)) / 100,
    }));
  }

  else if (splitType === "exact") {
    shares = participants.map((participant) => ({
      user: participant.user,
      share: Number(participant.share),
    }));

    const total = shares.reduce((sum, item) => sum + item.share, 0);

    if (Math.abs(total - Number(amount)) > 0.001) {
      throw new Error("Exact shares must equal total amount");
    }
  }

  else if (splitType === "percentage") {
    const totalPercentage = participants.reduce(
      (sum, item) => sum + Number(item.percentage),
      0
    );

    if (Math.abs(totalPercentage - 100) > 0.001) {
      throw new Error("Total percentage must be 100");
    }

    const totalPaise = Math.round(Number(amount) * 100);
    let remainingPaise = totalPaise;

    shares = participants.map((participant, index) => {
      let sharePaise;

      if (index === participants.length - 1) {
        sharePaise = remainingPaise;
      } else {
        sharePaise = Math.round(
          totalPaise * Number(participant.percentage) / 100
        );
        remainingPaise -= sharePaise;
      }

      return {
        user: participant.user,
        share: sharePaise / 100,
      };
    });
  }

  else {
    throw new Error("Invalid split type");
  }

  return shares;
};

module.exports = { calculateShares };
