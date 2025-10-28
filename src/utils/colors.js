export const getColorByStock = (qty) => {
  if (qty <= 3) return "red";
  if (qty <= 8) return "orange";
  return "limegreen";
};
