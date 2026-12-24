import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

import {
  addCustomer,
  getCustomers,
  updateCustomers,
} from "../../data/customerStore";

import useNotifications from "../../hooks/useNotifications";
import useDresses from "../../hooks/useDresses";
import useOrders from "../../hooks/useOrders";

import CustomerPurchaseSection from "../../components/customers/CustomerPurchaseSection";

import {
  getDressById,
  updateDressQuantity,
} from "../../services/storage/dressStorage";

import { getOrders } from "../../services/storage/orderStorage";

import {
  ArrowLeft,
  UserRound,
  Mail,
  Phone,
  MapPin,
  Camera,
  Save,
  X,
  FileText,
  Users,
} from "lucide-react";

const getToday = () => {
  const date = new Date();
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().slice(0, 10);
};

const emptyPurchaseData = {
  dressId: "",
  category: "",
  color: "",
  size: "",
  sizeQuantities: {},
  quantity: "",
  purchaseDate: getToday(),
  price: "",
  paymentMethod: "Cash",
};

function AddCustomerPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { id: routeCustomerId } = useParams();

  const { addNotification } = useNotifications();
  const { dresses } = useDresses();

  const { createOrder, editOrder, removeOrder } = useOrders();

  // --------------------------------------------------
  // EDIT MODE
  // --------------------------------------------------

  const editOrderId = location.state?.editOrderId || null;
  const editPurchaseItemId = location.state?.editPurchaseItemId || null;

  const isEditPurchase = Boolean(editOrderId);

  const [customerId, setCustomerId] = useState(routeCustomerId || "");

  const [originalOrder, setOriginalOrder] = useState(null);
  const [originalItem, setOriginalItem] = useState(null);
  const [originalDressId, setOriginalDressId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    status: "Active",
    segment: "Regular",
    notes: "",
  });

  const [profileImage, setProfileImage] = useState("");
  const [message, setMessage] = useState("");

  const [purchaseEnabled, setPurchaseEnabled] = useState(false);

  const [purchaseData, setPurchaseData] = useState({
    ...emptyPurchaseData,
  });

  const [loadingEditData, setLoadingEditData] = useState(isEditPurchase);

  // --------------------------------------------------
  // LOAD CUSTOMER AND EXISTING PURCHASE
  // --------------------------------------------------

  useEffect(() => {
    if (!isEditPurchase) return;

    const customers = getCustomers();

    const customer = customers.find(
      (item) => String(item.id) === String(routeCustomerId),
    );

    if (!customer) {
      setMessage("Customer could not be found.");
      setLoadingEditData(false);
      return;
    }

    const orders = getOrders();

    const order = orders.find(
      (item) => String(item.id) === String(editOrderId),
    );

    if (!order) {
      setMessage("The original purchase could not be found.");
      setLoadingEditData(false);
      return;
    }

    const orderItems = Array.isArray(order.items) ? order.items : [];

    let selectedItem = null;

    if (editPurchaseItemId) {
      selectedItem = orderItems.find(
        (item) => String(item.id) === String(editPurchaseItemId),
      );
    }

    // If item ID is unavailable, use the first order item.
    if (!selectedItem && orderItems.length > 0) {
      selectedItem = orderItems[0];
    }

    if (!selectedItem) {
      selectedItem = {
        dressId: order.dressId,
        dressName: order.dressName,
        category: order.category,
        color: order.color,
        size: order.size,
        sizes: order.sizes,
        quantity: order.quantity,
        price: order.price,
        subtotal: order.subtotal,
        total: order.total,
      };
    }

    setCustomerId(customer.id);

    setFormData({
      name: customer.name || "",
      email: customer.email || "",
      phone: customer.phone || "",
      address: customer.address || "",
      city: customer.city || "",
      status: customer.status || "Active",
      segment: customer.segment || "Regular",
      notes: customer.notes || "",
    });

    setProfileImage(customer.avatar || "");

    const itemSizes = selectedItem.sizes || order.sizes || [];

    let sizeQuantities = {};

    if (Array.isArray(itemSizes)) {
      itemSizes.forEach((item) => {
        if (item.size) {
          sizeQuantities[item.size] = Number(item.quantity) || 0;
        }
      });
    }

    // Backward compatibility for orders containing only size.
    if (Object.keys(sizeQuantities).length === 0 && selectedItem.size) {
      const sizes = String(selectedItem.size)
        .split(",")
        .map((size) => size.trim())
        .filter(Boolean);

      if (sizes.length === 1) {
        sizeQuantities[sizes[0]] = Number(
          selectedItem.quantity || order.quantity || 1,
        );
      } else {
        sizes.forEach((size) => {
          sizeQuantities[size] = 1;
        });
      }
    }

    const selectedDressId = selectedItem.dressId || order.dressId || "";

    const selectedDress = getDressById(selectedDressId);

    const quantity = Number(selectedItem.quantity ?? order.quantity ?? 1);

    const price = Number(selectedItem.price ?? order.price ?? 0);

    setPurchaseData({
      dressId: selectedDressId,

      category:
        selectedItem.category ||
        order.category ||
        selectedDress?.category ||
        "",

      color: selectedItem.color || order.color || selectedDress?.color || "",

      size: selectedItem.size || order.size || "",

      sizeQuantities:
        Object.keys(sizeQuantities).length > 0 ? sizeQuantities : {},

      quantity,

      purchaseDate:
        order.purchaseDate || order.createdAt?.slice(0, 10) || getToday(),

      price,

      paymentMethod: order.paymentMethod || "Cash",
    });

    setOriginalOrder(order);
    setOriginalItem(selectedItem);
    setOriginalDressId(selectedDressId);

    setPurchaseEnabled(true);
    setLoadingEditData(false);
  }, [isEditPurchase, editOrderId, editPurchaseItemId, routeCustomerId]);

  // --------------------------------------------------
  // FORM HANDLERS
  // --------------------------------------------------

  const handlePurchaseChange = (field, value) => {
    setPurchaseData((previous) => ({
      ...previous,
      [field]: value,
    }));

    setMessage("");
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setMessage("");
  };

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (file) {
      setProfileImage(URL.createObjectURL(file));
    }
  };

  // --------------------------------------------------
  // PURCHASE DATA HELPERS
  // --------------------------------------------------

  const getSelectedSizes = () => {
    return Object.entries(purchaseData.sizeQuantities || {})
      .filter(([, quantity]) => Number(quantity) > 0)
      .map(([size, quantity]) => ({
        size,
        quantity: Number(quantity),
      }));
  };

  const getPurchaseQuantity = () => {
    return getSelectedSizes().reduce((sum, item) => sum + item.quantity, 0);
  };

  const validatePurchase = () => {
    const selectedDress = getDressById(purchaseData.dressId);

    if (!selectedDress) {
      setMessage("Please select a valid dress.");
      return null;
    }

    const selectedSizes = getSelectedSizes();

    const quantity = selectedSizes.reduce(
      (sum, item) => sum + item.quantity,
      0,
    );

    const price = Number(purchaseData.price);

    if (selectedSizes.length === 0 || quantity < 1) {
      setMessage("Please select at least one size and enter its quantity.");
      return null;
    }

    const invalidQuantity = selectedSizes.some(
      (item) => !Number.isInteger(item.quantity) || item.quantity < 1,
    );

    if (invalidQuantity) {
      setMessage("Each size quantity must be a positive whole number.");
      return null;
    }

    if (!Number.isFinite(price) || price < 0) {
      setMessage("Please enter a valid purchase price.");
      return null;
    }

    if (!purchaseData.category?.trim() || !purchaseData.color?.trim()) {
      setMessage("Please select the dress category and color.");
      return null;
    }

    if (!purchaseData.purchaseDate) {
      setMessage("Please select the purchase date.");
      return null;
    }

    return {
      selectedDress,
      selectedSizes,
      quantity,
      price,
      total: quantity * price,
    };
  };

  // --------------------------------------------------
  // INVENTORY UPDATE FOR EDIT
  // --------------------------------------------------

  const updateInventoryForEdit = ({
    oldDressId,
    newDressId,
    oldQuantity,
    newQuantity,
    customerName,
  }) => {
    const oldDress = getDressById(oldDressId);
    const newDress = getDressById(newDressId);

    if (!oldDress || !newDress) {
      throw new Error("The selected dress could not be found in inventory.");
    }

    const oldStock = Number(oldDress.quantity ?? oldDress.stock ?? 0);

    const newStock = Number(newDress.quantity ?? newDress.stock ?? 0);

    // Same dress: update only the quantity difference.
    if (String(oldDressId) === String(newDressId)) {
      const correctedStock = oldStock + oldQuantity - newQuantity;

      if (correctedStock < 0) {
        throw new Error(
          `Not enough stock. Available quantity including the previous purchase is ${
            oldStock + oldQuantity
          }.`,
        );
      }

      if (correctedStock === oldStock) {
        return {
          changed: false,
          rollback: () => {},
        };
      }

      const result = updateDressQuantity(
        oldDress.id,
        correctedStock,
        "SALE_EDIT",
        `Purchase edited for ${customerName}. Quantity changed from ${oldQuantity} to ${newQuantity}.`,
      );

      if (!result?.changed) {
        throw new Error("Inventory could not be updated.");
      }

      return {
        changed: true,

        rollback: () => {
          updateDressQuantity(
            oldDress.id,
            oldStock,
            "ORDER_ROLLBACK",
            "Inventory restored after purchase editing failed.",
          );
        },
      };
    }

    // Different dress: restore old dress and deduct new dress.
    if (newQuantity > newStock) {
      throw new Error(
        `Only ${newStock} item(s) are available for the selected dress.`,
      );
    }

    const restoredOldStock = oldStock + oldQuantity;

    const restoreResult = updateDressQuantity(
      oldDress.id,
      restoredOldStock,
      "SALE_EDIT",
      `Previous purchase quantity restored for ${customerName}.`,
    );

    if (!restoreResult?.changed) {
      throw new Error("The previous dress stock could not be restored.");
    }

    const deductResult = updateDressQuantity(
      newDress.id,
      newStock - newQuantity,
      "SALE_EDIT",
      `New purchase quantity recorded for ${customerName}.`,
    );

    if (!deductResult?.changed) {
      updateDressQuantity(
        oldDress.id,
        oldStock,
        "ORDER_ROLLBACK",
        "Previous inventory restored after failed edit.",
      );

      throw new Error("The new dress stock could not be updated.");
    }

    return {
      changed: true,

      rollback: () => {
        updateDressQuantity(
          oldDress.id,
          oldStock,
          "ORDER_ROLLBACK",
          "Previous dress stock restored.",
        );

        updateDressQuantity(
          newDress.id,
          newStock,
          "ORDER_ROLLBACK",
          "New dress stock restored.",
        );
      },
    };
  };

  // --------------------------------------------------
  // EDIT EXISTING ORDER
  // --------------------------------------------------

  const handleEditPurchase = ({ name, email, phone, purchase }) => {
    if (!originalOrder || !originalItem) {
      setMessage("Original purchase information is missing.");
      return;
    }

    const { selectedDress, selectedSizes, quantity, price, total } = purchase;

    const oldQuantity = Number(
      originalItem.quantity ?? originalOrder.quantity ?? 0,
    );

    const oldDressId = originalItem.dressId || originalOrder.dressId;

    let inventoryUpdate = null;

    try {
      // First update inventory.
      inventoryUpdate = updateInventoryForEdit({
        oldDressId,
        newDressId: selectedDress.id,
        oldQuantity,
        newQuantity: quantity,
        customerName: name,
      });

      const updatedItem = {
        ...originalItem,

        dressId: selectedDress.id,
        dressName: selectedDress.name,

        category: purchaseData.category.trim(),
        color: purchaseData.color.trim(),

        size: selectedSizes.map((item) => item.size).join(", "),

        sizes: selectedSizes,

        quantity,
        price,
        subtotal: total,
        total,
      };

      const orderItems = Array.isArray(originalOrder.items)
        ? [...originalOrder.items]
        : [];

      if (orderItems.length > 0) {
        let itemIndex = -1;

        if (editPurchaseItemId) {
          itemIndex = orderItems.findIndex(
            (item) => String(item.id) === String(editPurchaseItemId),
          );
        }

        if (itemIndex < 0) {
          itemIndex = orderItems.findIndex(
            (item) => String(item.dressId) === String(oldDressId),
          );
        }

        if (itemIndex < 0) itemIndex = 0;

        orderItems[itemIndex] = {
          ...orderItems[itemIndex],
          ...updatedItem,
        };
      } else {
        orderItems.push(updatedItem);
      }

      // Recalculate order totals.
      const orderSubtotal = orderItems.reduce((sum, item) => {
        const itemTotal = Number(
          item.total ??
            item.subtotal ??
            Number(item.price || 0) * Number(item.quantity || 0),
        );

        return sum + itemTotal;
      }, 0);

      const discount = Number(originalOrder.discount || 0);

      const orderTotal = Math.max(0, orderSubtotal - discount);

      const updatedOrder = {
        ...originalOrder,

        customerId,
        customerName: name,
        customerEmail: email,
        customerPhone: phone,

        purchaseDate: purchaseData.purchaseDate,

        // Keep the original order ID and order number.
        items: orderItems,

        // Update main fields for compatibility with other pages.
        dressId: selectedDress.id,
        dressName: selectedDress.name,

        category: purchaseData.category.trim(),
        color: purchaseData.color.trim(),

        size: selectedSizes.map((item) => item.size).join(", "),

        sizes: selectedSizes,

        quantity,
        price,

        subtotal: orderSubtotal,
        total: orderTotal,

        paymentMethod: purchaseData.paymentMethod,

        orderHistory: [
          ...(originalOrder.orderHistory || []),
          {
            id: `HIS-${Date.now()}`,
            action: "Purchase Updated",
            note: `Purchase quantity changed from ${oldQuantity} to ${quantity}.`,
            date: new Date().toISOString(),
          },
        ],
      };

      // Update the SAME order.
      const orderUpdated = editOrder(originalOrder.id, updatedOrder);

      if (!orderUpdated) {
        inventoryUpdate.rollback();

        setMessage("Order could not be updated. Inventory was restored.");

        return;
      }

      // Update customer purchase history.
      const customers = getCustomers();

      const customer = customers.find(
        (item) => String(item.id) === String(customerId),
      );

      if (!customer) {
        // Restore order and inventory if customer is missing.
        editOrder(originalOrder.id, originalOrder);
        inventoryUpdate.rollback();

        setMessage("Customer could not be found.");
        return;
      }

      const oldOrderKeys = [originalOrder.id, originalOrder.orderNumber].filter(
        Boolean,
      );

      const updatedPurchases = (customer.purchases || []).map((item) => {
        const matchesOrder = oldOrderKeys.some(
          (key) => String(item.orderStorageId || item.orderId) === String(key),
        );

        if (!matchesOrder) return item;

        return {
          ...item,

          orderId: originalOrder.orderNumber || originalOrder.id,

          orderStorageId: originalOrder.id,

          item: selectedDress.name,
          dressId: selectedDress.id,

          category: purchaseData.category.trim(),
          color: purchaseData.color.trim(),

          size: selectedSizes.map((item) => item.size).join(", "),

          sizes: selectedSizes,

          date: purchaseData.purchaseDate,

          amount: total,
          quantity,

          status: originalOrder.orderStatus || "Completed",
        };
      });

      // If the purchase was not already in the customer history,
      // add it instead of losing the edited purchase.
      const historyContainsOrder = updatedPurchases.some(
        (item) => String(item.orderStorageId) === String(originalOrder.id),
      );

      if (!historyContainsOrder) {
        updatedPurchases.push({
          orderId: originalOrder.orderNumber || originalOrder.id,

          orderStorageId: originalOrder.id,

          item: selectedDress.name,
          dressId: selectedDress.id,

          category: purchaseData.category.trim(),
          color: purchaseData.color.trim(),

          size: selectedSizes.map((item) => item.size).join(", "),

          sizes: selectedSizes,

          date: purchaseData.purchaseDate,

          amount: total,
          quantity,

          status: originalOrder.orderStatus || "Completed",
        });
      }

      const updatedCustomer = {
        ...customer,

        name,
        email,
        phone,

        address: formData.address.trim(),
        city: formData.city.trim(),

        status: formData.status,
        segment: formData.segment,

        notes: formData.notes.trim(),

        avatar: profileImage || customer.avatar || "",

        purchases: updatedPurchases,

        totalOrders: updatedPurchases.length,

        totalSpent: updatedPurchases.reduce(
          (sum, item) => sum + Number(item.amount || 0),
          0,
        ),

        activities: [
          ...(customer.activities || []),
          {
            title: "Purchase Updated",

            description: `${selectedDress.name} purchase updated. Quantity changed from ${oldQuantity} to ${quantity}.`,

            date: new Date().toISOString(),
          },
        ],
      };

      updateCustomers((previousCustomers) =>
        previousCustomers.map((item) =>
          String(item.id) === String(customerId) ? updatedCustomer : item,
        ),
      );

      addNotification({
        sourceId: `purchase-updated-${originalOrder.id}`,
        type: "customer",
        priority: "info",

        title: "Purchase Updated",

        description: `${name}'s purchase has been updated.`,

        createdAt: new Date().toISOString(),

        target: `/admin/customers/${customerId}`,

        icon: "shopping-bag",
      });

      navigate(`/admin/customers/${customerId}`);
    } catch (error) {
      console.error("Purchase update failed:", error);

      // Restore inventory and original order if necessary.
      if (inventoryUpdate) {
        try {
          editOrder(originalOrder.id, originalOrder);

          inventoryUpdate.rollback();
        } catch (rollbackError) {
          console.error("Rollback failed:", rollbackError);
        }
      }

      setMessage(
        error.message || "Purchase could not be updated. Please try again.",
      );
    }
  };

  // --------------------------------------------------
  // ADD NEW CUSTOMER AND PURCHASE
  // --------------------------------------------------

  const handleAddCustomer = ({ name, email, phone, purchase }) => {
    const now = new Date().toISOString();
    const newCustomerId = `CUS-${Date.now()}`;

    let createdOrder = null;
    let stockChanged = false;

    let originalStock = null;
    let selectedDress = null;

    const { selectedSizes, quantity, price, total } = purchase || {};

    try {
      if (purchaseEnabled) {
        selectedDress = purchase.selectedDress;

        originalStock = Number(
          selectedDress.quantity ?? selectedDress.stock ?? 0,
        );

        if (quantity > originalStock) {
          setMessage(`Only ${originalStock} item(s) are available in stock.`);
          return;
        }

        const orderNumber = `ORD-${Date.now()}`;

        const stockResult = updateDressQuantity(
          selectedDress.id,
          originalStock - quantity,
          "SALE",
          `In-store sale ${orderNumber} for ${name}`,
        );

        if (!stockResult?.changed) {
          setMessage("Inventory could not be updated. No order was created.");
          return;
        }

        stockChanged = true;

        createdOrder = createOrder({
          orderNumber,

          customerId: newCustomerId,

          customerName: name,
          customerEmail: email,
          customerPhone: phone,

          orderType: "In-Store",

          purchaseDate: purchaseData.purchaseDate,

          dressId: selectedDress.id,
          dressName: selectedDress.name,

          category: purchaseData.category.trim(),
          color: purchaseData.color.trim(),

          size: selectedSizes.map((item) => item.size).join(", "),

          sizes: selectedSizes,

          quantity,
          price,

          subtotal: total,
          discount: 0,
          total,

          paymentMethod: purchaseData.paymentMethod,

          paymentStatus: "Paid",
          orderStatus: "Completed",

          notes: "In-store purchase recorded from customer profile.",

          items: [
            {
              dressId: selectedDress.id,
              dressName: selectedDress.name,

              category: purchaseData.category.trim(),
              color: purchaseData.color.trim(),

              size: selectedSizes.map((item) => item.size).join(", "),

              sizes: selectedSizes,

              quantity,
              price,

              subtotal: total,
              total,
            },
          ],
        });

        if (!createdOrder) {
          updateDressQuantity(
            selectedDress.id,
            originalStock,
            "ORDER_ROLLBACK",
            "Stock restored because order creation failed.",
          );

          setMessage("The order could not be saved. Inventory was restored.");

          return;
        }
      }

      const newCustomer = {
        ...formData,

        id: newCustomerId,

        name,
        email,
        phone,

        address: formData.address.trim(),
        city: formData.city.trim(),

        notes: formData.notes.trim(),

        joinDate: now.slice(0, 10),

        totalOrders: createdOrder ? 1 : 0,

        totalSpent: createdOrder ? total : 0,

        avatar: profileImage,

        purchases: createdOrder
          ? [
              {
                orderId: createdOrder.orderNumber || createdOrder.id,

                orderStorageId: createdOrder.id,

                item: selectedDress.name,
                dressId: selectedDress.id,

                category: purchaseData.category.trim(),
                color: purchaseData.color.trim(),

                size: selectedSizes.map((item) => item.size).join(", "),

                sizes: selectedSizes,

                date: purchaseData.purchaseDate,

                amount: total,
                quantity,

                status: "Completed",
              },
            ]
          : [],

        activities: [
          {
            title: createdOrder
              ? "Customer Added with Purchase"
              : "Customer Added",

            description: createdOrder
              ? `Customer profile created and an in-store purchase of ${total.toFixed(2)} recorded.`
              : "New customer profile created.",

            date: now,
          },
        ],
      };

      addCustomer(newCustomer);

      const customerSaved = getCustomers().some(
        (customer) => String(customer.id) === String(newCustomerId),
      );

      if (!customerSaved) {
        if (createdOrder) {
          removeOrder(createdOrder.id);
        }

        if (stockChanged && selectedDress) {
          updateDressQuantity(
            selectedDress.id,
            originalStock,
            "ORDER_ROLLBACK",
            "Stock restored because customer creation failed.",
          );
        }

        setMessage(
          "Customer profile could not be saved. The purchase was rolled back.",
        );

        return;
      }

      addNotification({
        sourceId: `customer-added-${newCustomerId}`,

        type: "customer",
        priority: "info",

        title: "New Customer Added",

        description: createdOrder
          ? `${name} was added with an in-store purchase.`
          : `${name} has been added to your customer list.`,

        createdAt: now,

        target: `/admin/customers/${newCustomerId}`,

        icon: "user-round",
      });

      navigate(`/admin/customers/${newCustomerId}`);
    } catch (error) {
      console.error("Customer creation failed:", error);

      if (createdOrder) {
        removeOrder(createdOrder.id);
      }

      if (stockChanged && selectedDress) {
        updateDressQuantity(
          selectedDress.id,
          originalStock,
          "ORDER_ROLLBACK",
          "Stock restored after customer registration failed.",
        );
      }

      setMessage(error.message || "Something went wrong. Please try again.");
    }
  };

  // --------------------------------------------------
  // MAIN SUBMIT
  // --------------------------------------------------

  const handleSubmit = (event) => {
    event.preventDefault();
    setMessage("");

    if (loadingEditData) return;

    const name = formData.name.trim();
    const email = formData.email.trim().toLowerCase();
    const phone = formData.phone.trim();

    if (!name || !email || !phone) {
      setMessage("Please fill in all required fields.");
      return;
    }

    const existingCustomers = getCustomers();

    const emailExists = existingCustomers.some(
      (customer) =>
        customer.email?.trim().toLowerCase() === email &&
        String(customer.id) !== String(customerId),
    );

    if (emailExists) {
      setMessage("A customer with this email already exists.");
      return;
    }

    let purchase = null;

    if (purchaseEnabled) {
      purchase = validatePurchase();

      if (!purchase) return;
    }

    if (isEditPurchase) {
      if (!purchaseEnabled) {
        setMessage(
          "The existing purchase cannot be disabled. Edit its details instead.",
        );
        return;
      }

      handleEditPurchase({
        name,
        email,
        phone,
        purchase,
      });

      return;
    }

    handleAddCustomer({
      name,
      email,
      phone,
      purchase,
    });
  };

  // --------------------------------------------------
  // STYLES
  // --------------------------------------------------

  const inputClass =
    "mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--heading)] outline-none transition placeholder:text-[var(--text-secondary)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/10";

  const labelClass = "text-sm font-medium text-[var(--heading)]";

  // --------------------------------------------------
  // LOADING
  // --------------------------------------------------

  if (loadingEditData) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-sm text-[var(--text-secondary)]">
        Loading purchase information...
      </div>
    );
  }

  // --------------------------------------------------
  // PAGE
  // --------------------------------------------------

  return (
    <div className="min-h-screen space-y-6 bg-[var(--background)] p-4 text-[var(--heading)] sm:p-6 lg:p-8">
      {/* PAGE HEADER */}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <button
            type="button"
            onClick={() =>
              navigate(
                isEditPurchase
                  ? `/admin/customers/${customerId}`
                  : "/admin/customers",
              )
            }
            className="mt-1 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-2.5 text-[var(--heading)] transition hover:bg-[var(--light-beige)]"
            aria-label="Back"
          >
            <ArrowLeft size={19} />
          </button>

          <div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {isEditPurchase ? "Edit Customer Purchase" : "Add New Customer"}
            </h1>

            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              {isEditPurchase
                ? "Update the existing customer purchase information."
                : "Create a new customer profile for your boutique."}
            </p>
          </div>
        </div>
      </div>

      {/* CUSTOMER FORM */}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* PROFILE IMAGE */}

        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
          <div className="mb-5 flex items-center gap-2">
            <UserRound size={19} className="text-[var(--primary)]" />

            <h2 className="font-semibold">Customer Profile</h2>
          </div>

          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-2 border-[var(--border)] bg-[var(--light-beige)]">
              {profileImage ? (
                <img
                  src={profileImage}
                  alt="Customer profile preview"
                  className="h-full w-full object-cover"
                />
              ) : (
                <UserRound size={38} className="text-[var(--primary)]" />
              )}
            </div>

            <div>
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-2.5 text-sm font-medium transition hover:bg-[var(--light-beige)]">
                <Camera size={17} />
                Upload Profile Image
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>

              <p className="mt-2 text-xs text-[var(--text-secondary)]">
                Select an image from your device.
              </p>
            </div>
          </div>
        </section>

        {/* PERSONAL INFORMATION */}

        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
          <div className="mb-6 flex items-center gap-2">
            <UserRound size={19} className="text-[var(--primary)]" />

            <h2 className="font-semibold">Personal Information</h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label className={labelClass}>
                Full Name <span className="text-red-500">*</span>
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter customer full name"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className={labelClass}>
                Email Address <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <Mail
                  size={17}
                  className="absolute left-4 top-[22px] text-[var(--text-secondary)]"
                />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="customer@example.com"
                  className={`${inputClass} pl-11`}
                  required
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>
                Phone Number <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <Phone
                  size={17}
                  className="absolute left-4 top-[22px] text-[var(--text-secondary)]"
                />

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+93 70 123 4567"
                  className={`${inputClass} pl-11`}
                  required
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>City</label>

              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="Enter city"
                className={inputClass}
              />
            </div>

            <div className="md:col-span-2">
              <label className={labelClass}>Address</label>

              <div className="relative">
                <MapPin
                  size={17}
                  className="absolute left-4 top-[22px] text-[var(--text-secondary)]"
                />

                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter complete address"
                  className={`${inputClass} pl-11`}
                />
              </div>
            </div>
          </div>
        </section>

        {/* CUSTOMER CLASSIFICATION */}

        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
          <div className="mb-6 flex items-center gap-2">
            <Users size={19} className="text-[var(--primary)]" />

            <h2 className="font-semibold">Customer Classification</h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label className={labelClass}>Customer Status</label>

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="Blocked">Blocked</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>Customer Segment</label>

              <select
                name="segment"
                value={formData.segment}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="Regular">Regular</option>
                <option value="VIP">VIP</option>
                <option value="New">New</option>
              </select>
            </div>
          </div>
        </section>

        {/* PURCHASE SECTION */}

        <CustomerPurchaseSection
          enabled={purchaseEnabled}
          onToggle={setPurchaseEnabled}
          purchaseData={purchaseData}
          onChange={handlePurchaseChange}
          dresses={dresses}
          editingPurchase={isEditPurchase}
          availableStock={
            isEditPurchase &&
            String(purchaseData.dressId) === String(originalDressId)
              ? Number(
                  getDressById(originalDressId)?.quantity ??
                    getDressById(originalDressId)?.stock ??
                    0,
                ) +
                Number(originalItem?.quantity ?? originalOrder?.quantity ?? 0)
              : undefined
          }
        />

        {/* CUSTOMER NOTES */}

        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
          <div className="mb-5 flex items-center gap-2">
            <FileText size={19} className="text-[var(--primary)]" />

            <h2 className="font-semibold">Customer Notes</h2>
          </div>

          <label className={labelClass}>Additional Notes</label>

          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows={4}
            placeholder="Add customer preferences, interests, or other important information..."
            className={`${inputClass} resize-y`}
          />
        </section>

        {/* ERROR MESSAGE */}

        {message && (
          <div
            role="alert"
            className="rounded-xl border border-[var(--border)] bg-[var(--light-beige)] p-4 text-sm text-[var(--heading)]"
          >
            {message}
          </div>
        )}

        {/* FORM ACTIONS */}

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() =>
              navigate(
                isEditPurchase
                  ? `/admin/customers/${customerId}`
                  : "/admin/customers",
              )
            }
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-6 py-3 text-sm font-semibold text-[var(--heading)] transition hover:bg-[var(--light-beige)]"
          >
            <X size={17} />
            Cancel
          </button>

          <button
            type="submit"
            disabled={loadingEditData}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Save size={17} />

            {isEditPurchase ? "Update Purchase" : "Save Customer"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddCustomerPage;
