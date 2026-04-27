const getDates = () => {
  const today = new Date();

  return [
    {
      key: "today",
      label: `Today (${today.getDate()})`,
    },
    {
      key: "tomorrow",
      label: `Tomorrow (${new Date(today.getTime() + 86400000).getDate()})`,
    },
    {
      key: "dayAfter",
      label: `Day After (${new Date(today.getTime() + 2 * 86400000).getDate()})`,
    },
  ];
};

export default getDates;