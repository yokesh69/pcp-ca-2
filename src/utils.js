export const isValidOrder = (order) => {
  if (!order || typeof order !== "object") {
    return false;
  }

  const items = Array.isArray(order.items) ? order.items : [];
  const hasValidItems =
    items.length > 0 && items.every((item) => Number(item?.quantity) > 0);
  const totalAmount = Number(order.totalAmount);
  const hasValidTotal = Number.isFinite(totalAmount);

  return hasValidItems && hasValidTotal;
};
