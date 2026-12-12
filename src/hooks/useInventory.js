
import { useCallback, useEffect, useMemo, useState } from "react";

import {
  getDresses,
  getStockHistory,
  INVENTORY_UPDATED_EVENT,
  DRESSES_KEY,
  STOCK_HISTORY_KEY,
} from "../services/storage/dressStorage";




// ========================================================================
// 1. CUSTOM HOOK INITIALIZATION
// ========================================================================

export function useInventory() {


  const [dresses, setDresses] = useState(() => getDresses());

  const [stockHistory, setStockHistory] = useState(
    () => getStockHistory()
  );


 
  const [searchTerm, setSearchTerm] = useState("");


  

  const [filters, setFilters] = useState({
    category: "all",
    status: "all",
    minQuantity: "",
    maxQuantity: "",
  });


  

  const [sortBy, setSortBy] = useState("newest");



  // ======================================================================
  // 2. REFRESH INVENTORY DATA
  // ======================================================================

 

  const refreshInventory = useCallback(() => {

    // Load the latest dress records.
    setDresses(getDresses());

    // Load the latest inventory movement records.
    setStockHistory(getStockHistory());

  }, []);



  // ======================================================================
  // 3. SYNCHRONIZE LOCALSTORAGE CHANGES
  // ======================================================================

  

  useEffect(() => {

    // Listen for inventory changes in the current tab.
    window.addEventListener(
      INVENTORY_UPDATED_EVENT,
      refreshInventory
    );


    // Detect LocalStorage changes from other browser tabs.
    const handleStorageChange = (event) => {

      // Refresh only when relevant inventory data changes.
      if (
        event.key === DRESSES_KEY ||
        event.key === STOCK_HISTORY_KEY
      ) {
        refreshInventory();
      }

    };


    // Register the cross-tab storage listener.
    window.addEventListener(
      "storage",
      handleStorageChange
    );


    // Remove listeners to prevent memory leaks.
    return () => {

      window.removeEventListener(
        INVENTORY_UPDATED_EVENT,
        refreshInventory
      );

      window.removeEventListener(
        "storage",
        handleStorageChange
      );

    };

  }, [refreshInventory]);



  // ======================================================================
  // 4. INVENTORY SUMMARY CALCULATIONS
  // ======================================================================

  

  const summary = useMemo(() => {

    // Calculate the total number of available dress units.
    const totalItems = dresses.reduce((total, dress) => {

      const quantity = Math.max(
        0,
        Number(dress.quantity) || 0
      );

      return total + quantity;

    }, 0);


    // Calculate the total financial value of available stock.
    const totalStockValue = dresses.reduce((total, dress) => {

      const price = Number(dress.price) || 0;

      const quantity = Math.max(
        0,
        Number(dress.quantity) || 0
      );

      return total + price * quantity;

    }, 0);


    // Count dress models with low stock (1 to 5 units).
    const lowStockItems = dresses.filter((dress) => {

      const quantity = Number(dress.quantity) || 0;

      return quantity >= 1 && quantity <= 5;

    }).length;


    // Count dress models with no available stock.
    const outOfStock = dresses.filter((dress) => {

      return Number(dress.quantity) === 0;

    }).length;


    // Return all calculated statistics.
    return {

      totalItems,

      totalStockValue,

      lowStockItems,

      outOfStock,

      totalDressModels: dresses.length,

      totalAlerts: lowStockItems + outOfStock,

    };

  }, [dresses]);



  // ======================================================================
  // 5. STOCK STATUS CLASSIFICATION
  // ======================================================================

  /*
  |--------------------------------------------------------------------------
  | getStockStatus(quantity)
  |--------------------------------------------------------------------------
  |
  | Determines the availability status of a dress.
  |
  | Rules:
  | - Quantity greater than 5: In Stock
  | - Quantity from 1 to 5: Low Stock
  | - Quantity equal to 0: Out Of Stock
  |
  | Invalid quantities are classified as invalid rather than
  | incorrectly displaying them as available stock.
  |--------------------------------------------------------------------------
  */

  const getStockStatus = useCallback((quantity) => {

    const stock = Number(quantity);

    // Reject invalid, negative, or non-integer stock quantities.
    if (
      !Number.isFinite(stock) ||
      !Number.isInteger(stock) ||
      stock < 0
    ) {
      return "invalid";
    }

    // No available units.
    if (stock === 0) {
      return "out-of-stock";
    }

    // Limited available units.
    if (stock >= 1 && stock <= 5) {
      return "low-stock";
    }

    // Healthy inventory level.
    return "in-stock";

  }, []);



  // ======================================================================
  // 6. AVAILABLE CATEGORY EXTRACTION
  // ======================================================================

  /*
  |--------------------------------------------------------------------------
  | categories
  |--------------------------------------------------------------------------
  |
  | Extracts unique categories from existing dress records.
  |
  | Steps:
  | 1. Read category values from dresses.
  | 2. Remove empty category values.
  | 3. Remove duplicates using Set.
  | 4. Sort categories alphabetically.
  |
  | This allows the category filter and category chart to use
  | actual dress data instead of hardcoded category names.
  |--------------------------------------------------------------------------
  */

  const categories = useMemo(() => {

    return [

      ...new Set(

        dresses

          .map((dress) => dress.category)

          .filter(Boolean)

      ),

    ].sort((a, b) => a.localeCompare(b));

  }, [dresses]);



  // ======================================================================
  // 7. SEARCH, FILTER, AND SORT INVENTORY
  // ======================================================================

  
  const filteredDresses = useMemo(() => {

    // Create a new array to protect the original state.
    let result = [...dresses];


    // --------------------------------------------------------------------
    // 7.1 SEARCH BY DRESS NAME OR SKU
    // --------------------------------------------------------------------

    if (searchTerm.trim()) {

      const search = searchTerm.trim().toLowerCase();

      result = result.filter((dress) => {

        const dressName = String(
          dress.name || ""
        ).toLowerCase();

        const dressSKU = String(
          dress.sku || ""
        ).toLowerCase();

        return (
          dressName.includes(search) ||
          dressSKU.includes(search)
        );

      });

    }


    // --------------------------------------------------------------------
    // 7.2 FILTER BY CATEGORY
    // --------------------------------------------------------------------

    if (filters.category !== "all") {

      result = result.filter(
        (dress) => dress.category === filters.category
      );

    }


    // --------------------------------------------------------------------
    // 7.3 FILTER BY STOCK STATUS
    // --------------------------------------------------------------------

    if (filters.status !== "all") {

      result = result.filter(
        (dress) =>
          getStockStatus(dress.quantity) === filters.status
      );

    }


    // --------------------------------------------------------------------
    // 7.4 FILTER BY MINIMUM QUANTITY
    // --------------------------------------------------------------------

    if (filters.minQuantity !== "") {

      const minimum = Number(filters.minQuantity);

      result = result.filter(
        (dress) => Number(dress.quantity) >= minimum
      );

    }


    // --------------------------------------------------------------------
    // 7.5 FILTER BY MAXIMUM QUANTITY
    // --------------------------------------------------------------------

    if (filters.maxQuantity !== "") {

      const maximum = Number(filters.maxQuantity);

      result = result.filter(
        (dress) => Number(dress.quantity) <= maximum
      );

    }


    // --------------------------------------------------------------------
    // 7.6 SORT INVENTORY RECORDS
    // --------------------------------------------------------------------

    switch (sortBy) {

      // Highest quantity first.
      case "quantity-high":

        result.sort(
          (a, b) =>
            Number(b.quantity) - Number(a.quantity)
        );

        break;


      // Lowest quantity first.
      case "quantity-low":

        result.sort(
          (a, b) =>
            Number(a.quantity) - Number(b.quantity)
        );

        break;


      // Highest price first.
      case "price-high":

        result.sort(
          (a, b) =>
            Number(b.price) - Number(a.price)
        );

        break;


      // Lowest price first.
      case "price-low":

        result.sort(
          (a, b) =>
            Number(a.price) - Number(b.price)
        );

        break;


      // Alphabetical order: A to Z.
      case "name-a-z":

        result.sort((a, b) =>
          String(a.name || "").localeCompare(
            String(b.name || "")
          )
        );

        break;


      // Reverse alphabetical order: Z to A.
      case "name-z-a":

        result.sort((a, b) =>
          String(b.name || "").localeCompare(
            String(a.name || "")
          )
        );

        break;


      // Oldest dress records first.
      case "oldest":

        result.sort(
          (a, b) =>
            new Date(a.createdAt || 0) -
            new Date(b.createdAt || 0)
        );

        break;


      // Newest dress records first.
      case "newest":

      default:

        result.sort(
          (a, b) =>
            new Date(b.createdAt || 0) -
            new Date(a.createdAt || 0)
        );

        break;

    }


    // Return the final processed inventory list.
    return result;

  }, [
    dresses,
    searchTerm,
    filters,
    sortBy,
    getStockStatus,
  ]);



  // ======================================================================
  // 8. STOCK ALERT GENERATION
  // ======================================================================

  
  const stockAlerts = useMemo(() => {

    return dresses

      .filter((dress) => {

        const status = getStockStatus(dress.quantity);

        return (
          status === "low-stock" ||
          status === "out-of-stock"
        );

      })

      .map((dress) => {

        const status = getStockStatus(dress.quantity);

        return {

          ...dress,

          status,

          message:
            status === "out-of-stock"
              ? "This dress is out of stock."
              : "This dress has low stock.",

        };

      });

  }, [dresses, getStockStatus]);



  // ======================================================================
  // 9. RESET SEARCH, FILTERS, AND SORTING
  // ======================================================================

  
  const resetFilters = useCallback(() => {

    setFilters({

      category: "all",

      status: "all",

      minQuantity: "",

      maxQuantity: "",

    });

    setSearchTerm("");

    setSortBy("newest");

  }, []);




  // ======================================================================
  // 10. RETURN INVENTORY DATA AND FUNCTIONS
  // ======================================================================


  return {

    // Main inventory data.
    dresses,

    stockHistory,


    // Summary statistics.
    summary,


    // Available categories.
    categories,


    // Search state and updater.
    searchTerm,
    setSearchTerm,


    // Filter state and updater.
    filters,
    setFilters,


    // Sorting state and updater.
    sortBy,
    setSortBy,


    // Processed inventory records.
    filteredDresses,


    // Low-stock and out-of-stock alerts.
    stockAlerts,


    // Reusable inventory functions.
    getStockStatus,
    refreshInventory,
    resetFilters,

  };

}


// ========================================================================
// 11. DEFAULT EXPORT
// ========================================================================



export default useInventory;
