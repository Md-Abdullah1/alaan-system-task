import React from "react";
import { useState } from "react";

const Stores = () => {
  const [itemQuantity, setItemQuantity] = useState("");
  const [counters, setCounters] = useState([
    { id: 1, customers: [] },
    { id: 2, customers: [] },
    { id: 3, customers: [] },
    { id: 4, customers: [] },
    { id: 5, customers: [] },
  ]);

  const getTotalItems = (customers) => {
    return customers.reduce((sum, customer) => sum + customer, 0);
  };

  const addItemsToCounter = () => {
    const qty = parseInt(itemQuantity);

    if (isNaN(qty) || qty <= 0) {
      alert("Please enter a valid quantity greater than 0");
      return;
    }

    // Find counter with minimum total items
    const minCounter = counters.reduce((min, counter) => {
      const minTotal = getTotalItems(min.customers);
      const currentTotal = getTotalItems(counter.customers);
      return currentTotal < minTotal ? counter : min;
    });

    // Add new customer to the counter with minimum items
    setCounters(
      counters.map((counter) =>
        counter.id === minCounter.id
          ? { ...counter, customers: [...counter.customers, qty] }
          : counter
      )
    );

    setItemQuantity("");
  };

  const resetCounters = () => {
    setCounters(counters.map((counter) => ({ ...counter, customers: [] })));
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      addItemsToCounter();
    }
  };

  const removeCustomer = (counterId, customerIndex) => {
    setCounters(
      counters.map((counter) =>
        counter.id === counterId
          ? {
              ...counter,
              customers: counter.customers.filter(
                (_, idx) => idx !== customerIndex
              ),
            }
          : counter
      )
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex items-center gap-3 mb-8">
            <ShoppingCart className="w-8 h-8 text-indigo-600" />
            <h1 className="text-3xl font-bold text-gray-800">
              Smart Checkout System
            </h1>
          </div>

          <div className="mb-8 p-6 bg-indigo-50 rounded-xl">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Enter Customer's Item Quantity
            </label>
            <div className="flex gap-3">
              <input
                type="number"
                value={itemQuantity}
                onChange={(e) => setItemQuantity(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Enter quantity..."
                className="flex-1 px-4 py-3 border-2 border-indigo-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-lg"
                min="1"
              />
              <button
                onClick={addItemsToCounter}
                className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors flex items-center gap-2 shadow-md"
              >
                <Plus className="w-5 h-5" />
                Add Customer
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
            {counters.map((counter) => {
              const totalItems = getTotalItems(counter.customers);
              const allTotals = counters.map((c) => getTotalItems(c.customers));
              const minItems = Math.min(...allTotals);
              const minCounterIndex = allTotals.indexOf(minItems);
              const isMinCounter = counter.id === counters[minCounterIndex].id;

              return (
                <div
                  key={counter.id}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    isMinCounter
                      ? "bg-green-50 border-green-400 shadow-lg"
                      : "bg-gray-50 border-gray-200"
                  }`}
                >
                  <div className="text-center mb-3">
                    <div
                      className={`text-sm font-semibold mb-1 ${
                        isMinCounter ? "text-green-700" : "text-gray-600"
                      }`}
                    >
                      Counter {counter.id}
                      {isMinCounter && (
                        <span className="block text-xs mt-1">
                          ✓ Next Available
                        </span>
                      )}
                    </div>
                    <div
                      className={`text-3xl font-bold ${
                        isMinCounter ? "text-green-600" : "text-gray-800"
                      }`}
                    >
                      {totalItems}
                    </div>
                    <div className="text-xs text-gray-500">total items</div>
                    <div className="text-xs text-gray-500 mt-1">
                      {counter.customers.length} customer
                      {counter.customers.length !== 1 ? "s" : ""}
                    </div>
                  </div>

                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {counter.customers.map((items, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between bg-white p-2 rounded-lg shadow-sm"
                      >
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4 text-indigo-500" />
                          <span className="text-sm font-medium text-gray-700">
                            {items} items
                          </span>
                        </div>
                        <button
                          onClick={() => removeCustomer(counter.id, idx)}
                          className="text-red-500 hover:text-red-700 text-xs font-semibold"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-between items-center pt-6 border-t border-gray-200">
            <div className="text-gray-600">
              <span className="font-semibold">Total Items:</span>{" "}
              <span className="text-2xl font-bold text-indigo-600">
                {counters.reduce(
                  (sum, counter) => sum + getTotalItems(counter.customers),
                  0
                )}
              </span>
              <span className="ml-4 font-semibold">Total Customers:</span>{" "}
              <span className="text-2xl font-bold text-indigo-600">
                {counters.reduce(
                  (sum, counter) => sum + counter.customers.length,
                  0
                )}
              </span>
            </div>
            <button
              onClick={resetCounters}
              className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
            >
              Reset All Counters
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stores;
