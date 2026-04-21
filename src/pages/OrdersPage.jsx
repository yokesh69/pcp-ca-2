import { useOrder } from "../context/Ordercontext";
import OrderItem from "../components/OrderItem";
import { isValidOrder } from "../utils";

const OrdersPage = () => {
  const { orders, loading, dispatch } = useOrder();

  const validOrders = (Array.isArray(orders) ? orders : []).filter(isValidOrder);

  const pendingOrders = validOrders.filter(
    (order) => (order.status || "").toLowerCase() !== "delivered",
  );

  const markDelivered = (orderId) => {
    dispatch({ type: "MARK_DELIVERED", payload: orderId });
  };

  if (loading) {
    return <p>Loading orders...</p>;
  }

  return (
    <section>
      <h1>Valid Orders</h1>
      <ul>
        {pendingOrders.map((order) => (
          <OrderItem
            key={order.orderId}
            order={order}
            onMarkDelivered={markDelivered}
          />
        ))}
      </ul>
    </section>
  );
};

export default OrdersPage;
