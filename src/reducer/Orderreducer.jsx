import { isValidOrder } from "../utils";

const OrderReducer = (state, action) => {
  switch (action.type) {
    case "SET_ORDERS":
      return {
        ...state,
        orders: Array.isArray(action.payload) ? action.payload : [],
        loading: false,
      };

    case "MARK_DELIVERED":
      return {
        ...state,
        orders: state.orders.map((order) => {
          if (order.orderId !== action.payload) {
            return order;
          }

          if (!isValidOrder(order)) {
            return order;
          }

          if ((order.status || "").toLowerCase() === "delivered") {
            return order;
          }

          return { ...order, status: "Delivered" };
        }),
      };

    default:
      console.warn("Unknown action:", action.type);
      return state;
  }
};

export default OrderReducer;
