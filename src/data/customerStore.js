import { customers as initialCustomers } from "./customers";

// LocalStorage key for customer data
const STORAGE_KEY = "smartstock_customers";

// Load customer data from LocalStorage
const loadCustomers = () => {
  try {
    const savedCustomers = localStorage.getItem(STORAGE_KEY);

    if (savedCustomers) {
      const parsedCustomers = JSON.parse(savedCustomers);

      if (Array.isArray(parsedCustomers)) {
        return parsedCustomers;
      }
    }
  } catch (error) {
    console.error("Failed to load customers:", error);
  }

  // Use initial sample data when no saved data exists
  return [...initialCustomers];
};

// Save customer data to LocalStorage
const saveCustomers = (customers) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(customers));
  } catch (error) {
    console.error("Failed to save customers:", error);
  }
};

// Shared customer data
let customerList = loadCustomers();

// Get the latest customer list
export const getCustomers = () => customerList;

// Listen for customer list changes
const listeners = new Set();

export const subscribeCustomers = (listener) => {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
};

// Update and save customer data
export const updateCustomers = (updater) => {
  customerList =
    typeof updater === "function"
      ? updater(customerList)
      : updater;

  // Save every update automatically
  saveCustomers(customerList);

  // Notify subscribed components
  listeners.forEach((listener) => listener());
};

// Add a new customer
export const addCustomer = (customer) => {
  updateCustomers((previousCustomers) => [
    customer,
    ...previousCustomers,
  ]);
};
