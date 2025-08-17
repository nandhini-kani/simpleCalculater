import { useState } from "react";

const SimpleCalculater = () => {
  const [input, setinput] = useState("0");

  const handleClick = (value) => {
    if (input === "0" && !isNaN(value)) {
      setinput(value);
    } else {
      setinput(input + value);
    }
  };

  const clear = () => {
    setinput("0");
  };

  const calculate = () => {
    try {
      const result = eval(input); // simple calculation
      setinput(String(result));
    } catch {
      setinput("Error");
    }
  };

  return (
    <div className="flex w-full h-screen bg-gray-100 justify-center items-center">
      <div className="h-[450px] w-80 bg-white rounded-md shadow-2xl">
        <div className="flex justify-center mt-2">
          <div className="w-[300px] text-right p-6 bg-gray-300 rounded">
            {input}
          </div>
        </div>
        <div className="grid grid-cols-4">
          <button onClick={clear} className="p-4 w-[60px] bg-red-300 mt-4 rounded ml-2">C</button>
          <button onClick={()=>handleClick("(")} className="p-4 w-[60px] bg-violet-300 mt-4 rounded ml-2 ">(</button>
          <button onClick={()=>handleClick(")")} className="p-4 w-[60px] bg-violet-300 mt-4 rounded ml-2">)</button>
          <button onClick={()=>handleClick("/")} className="p-4 w-[60px] bg-violet-300 mt-4 rounded ml-2">/</button>

          <button onClick={()=>handleClick("7")} className="p-4 w-[60px] bg-gray-300 mt-4 rounded ml-2">7</button>
          <button onClick={()=>handleClick("8")} className="p-4 w-[60px] bg-gray-300 mt-4 rounded ml-2">8</button>
          <button onClick={()=>handleClick("9")} className="p-4 w-[60px] bg-gray-300 mt-4 rounded ml-2">9</button>
          <button onClick={()=>handleClick("*")} className="p-4 w-[60px] bg-violet-300 mt-4 rounded ml-2">*</button>

          <button onClick={()=>handleClick("4")} className="p-4 w-[60px] bg-gray-300 mt-4 rounded ml-2">4</button>
          <button onClick={()=>handleClick("5")} className="p-4 w-[60px] bg-gray-300 mt-4 rounded ml-2">5</button>
          <button onClick={()=>handleClick("6")} className="p-4 w-[60px] bg-gray-300 mt-4 rounded ml-2">6</button>
          <button onClick={()=>handleClick("-")} className="p-4 w-[60px] bg-violet-300 mt-4 rounded ml-2">-</button>

          <button onClick={() => handleClick("1")} className="p-4 w-[60px] bg-gray-300 mt-4 rounded ml-2">1</button>
          <button onClick={() => handleClick("2")} className="p-4 w-[60px] bg-gray-300 mt-4 rounded ml-2">2</button>
          <button onClick={() => handleClick("3")} className="p-4 w-[60px] bg-gray-300 mt-4 rounded ml-2">3</button>
          <button onClick={() => handleClick("+")} className="p-4 w-[60px] bg-violet-300 mt-4 rounded ml-2">+</button>

          <button onClick={() => handleClick("0")} className="p-4 w-[140px] bg-gray-300 mt-4 rounded ml-2">0</button>
          <button onClick={() => handleClick(".")} className="p-4 w-[60px] bg-gray-300 mt-4 rounded ml-[90px]">.</button>
          <button onClick={calculate} className="p-4 w-[60px] bg-sky-300 mt-4 rounded ml-[90px]">=</button>
        </div>
      </div>
    </div>
  );
};

export default SimpleCalculater;
