import React from "react";
import { useState } from "react";

const App = () => {
  let [count, setCount] = useState(0);

  function incrementHandler() {
    setCount(count + 1);
  }
  function decrementHandler() {
    setCount(count - 1);
  }
  function resetHandler() {
    setCount(0);
  }

  return (
    <div className="w-full h-screen flex justify-center items-center flex-col bg-[#344155]">
      <h1 className="text-4xl text-blue-800 font-semibold">
        Increment And Decrement
      </h1>

      <div className="flex items-center  mt-5">
        <button
          className="px-4 py-2 text-2xl bg-white text-black border-r-2"
          onClick={incrementHandler}
        >
          Increment
        </button>
        <div className="text-2xl font-bold bg-white px-4 py-2">{count}</div>
        <button
          className="px-4 py-2 text-2xl bg-white text-black border-l-2 "
          onClick={decrementHandler}
        >
          Decrement
        </button>
      </div>
      <button
        className="px-4 py-2 bg-blue-400 text-black rounded-2xl mt-5"
        onClick={resetHandler}
      >
        Reset
      </button>
    </div>
  );
};

export default App;
