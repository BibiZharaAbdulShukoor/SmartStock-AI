import { customers as initialCustomers } from "./customers";

const STORAGE_KEY = "smartstock_customers";

const initialCustomersById = new Map(
  initialCustomers.map((customer) => [String(customer.id), customer])
);

// Keep customer segments separate from customer statuses
const normalizeCustomer = (customer) => {
  const initialCustomer = initialCustomersById.get(String(customer.id));

  return {
    ...initialCustomer,
    ...customer,
    avatar: customer.avatar || initialCustomer?.avatar || "",
    segment: ["VIP", "Regular", "New"].includes(customer.segment)
      ? customer.segment
      : initialCustomer?.segment || "Regular",
  };
};

const loadCustomers = () => {
  try {
    const savedCustomers = localStorage.getItem(STORAGE_KEY);

    if (savedCustomers) {
      const parsedCustomers = JSON.parse(savedCustomers);

      if (Array.isArray(parsedCustomers)) {
        const normalizedCustomers = parsedCustomers.map(normalizeCustomer);

        localStorage.setItem(STORAGE_KEY, JSON.stringify(normalizedCustomers));

        return normalizedCustomers;
      }
    }
  } catch (error) {
    console.error("Failed to load customers:", error);
  }

  return initialCustomers.map(normalizeCustomer);
};

const saveCustomers = (customers) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(customers));
  } catch (error) {
    console.error("Failed to save customers:", error);
  }
};

let customerList = loadCustomers();

export const getCustomers = () => customerList;

const listeners = new Set();

export const subscribeCustomers = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const updateCustomers = (updater) => {
  const updatedCustomers =
    typeof updater === "function"
      ? updater(customerList)
      : updater;

  customerList = updatedCustomers.map(normalizeCustomer);

  saveCustomers(customerList);
  listeners.forEach((listener) => listener());
};

export const addCustomer = (customer) => {
  updateCustomers((previousCustomers) => [
    customer,
    ...previousCustomers,
  ]);
};
