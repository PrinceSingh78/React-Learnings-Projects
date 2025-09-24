import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(12);
 const [val,setVal] = useState("Prince")
  return (
    <div>
      <h1>My name is : {val}</h1>
      <h1>Count Component - {count}</h1>   {/* this will display the current count */}

        <button onClick={() => setVal("Rohit")} className='bg-gray-200 w-full rounded-2xl'>
        Change
      </button>

      <button onClick={() => setCount(count + 1)} className='bg-gray-200 w-full rounded-2xl mt-3'>
        Increment
      </button>
      <button onClick={() => setCount(count - 1)} className='bg-gray-200 w-full rounded-2xl mt-3'>
        Decrement
      </button>
    </div>
  );
}

export default Counter;
