import React from "react";
import { useState } from "react";

const Stores = () => {
  const [itemsCount, setItemsCount] = useState(null);
  const [storeCounters, setStoreCounters] = useState([]);

  const handleAddItems = () => {
    if (itemsCount > 0) {
      // let firstIndex =1
      // let lastIndex =1
      // let resultIndex = 0;
      let sumOfArrays = [];
      for (let i = 0; i < storeCounters?.length; i++) {
        let count = storeCounters[i].reduce((sum, count) => {
          sum = sum + count;
        });
        sumOfArrays.push(count);
      }
      if(sumOfArrays.length == 0){
        const counters = storeCounters[0]?.push(itemsCount)
        setStoreCounters(counters)
      }else{
        const indexToPush = sumOfArrays.max()
        const counters = storeCounters[indexToPush]?.push(itemsCount)
        setStoreCounters(counters)

      }
      console.log(sumOfArrays,storeCounters,itemsCount)
    }
  };
  return (
    <div className="store-container">
      <div className="storer-title">
        <h3>Checkout system</h3>
      </div>
      <div className="title-container">
        <input
          type="number"
          placeholder="quantity of items"
          value={itemsCount}
          onChange={(e) => {
            setItemsCount(e.target.value);
          }}
        />
        <button onClick={handleAddItems}>Add items</button>
      </div>
      <div className="stores-wrapper">
        {storeCounters?.length > 0 &&
          storeCounters.map((counter, i) => {
            return (
              <div className="store-counter" key={i}>
                <span>counter {i + 1}</span>
                <span>{counter?.length || 0} items </span>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default Stores;
