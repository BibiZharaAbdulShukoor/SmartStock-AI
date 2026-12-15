// EXAMPLES — call only after the corresponding business action succeeds.
import {
  notifyOrderCreated,
  notifyOrderDelivered,
  notifyRentalDue,
  notifyLowStock,
  notifyOutOfStock,
  notifyCustomerRegistered,
  notifyStaffActivity,
} from "./services/notificationEvents";

// Orders page, after order creation succeeds:
// notifyOrderCreated({ id: "#ORD-1250", customer: "Sara Ahmadzai", total: "AFN 4,500" });
// Orders page, after delivery status is saved:
// notifyOrderDelivered({ id: "#ORD-1245", customer: "Sara" });

// Rentals page, after a rental is saved or when due-date checking runs:
// notifyRentalDue({ dress: "Royal Evening Gown", customer: "Mina", days: 1 });

// Inventory page, after stock quantity is updated:
// if (quantity === 0) notifyOutOfStock({ dress: "Lavender Dream Dress" });
// else if (quantity <= 5) notifyLowStock({ dress: "Lavender Dream Dress", quantity, threshold: 5 });

// Customers page, after customer registration succeeds:
// notifyCustomerRegistered({ customer: "Fatima Karimi" });

// Staff page, after a staff action succeeds:
// notifyStaffActivity({ staff: "Mariam", action: "updated a rental record" });

// Important: due-date and low-stock checks should be called by your business logic
// when data is loaded/updated. This UI-only module cannot run background jobs while closed.
