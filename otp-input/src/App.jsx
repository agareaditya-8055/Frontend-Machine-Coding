import { useEffect, useState } from "react";
import "./App.css"
import { useRef } from "react";

const App = () => {
  const OTP_INPUT_COUNT = 5;

  const [inputArr, setInputArr] = useState(new Array(OTP_INPUT_COUNT).fill("1"));

  const refArr = useRef([])

  const handleOnChange = (value, index) => {
    if(isNaN(value)) return;
    const newValue = value.trim()
    const newArr = [...inputArr]
    newArr[index] = newValue.slice(-1);
    setInputArr(newArr)
    newValue && refArr.current[index + 1]?.focus();
  }

  const handleOnKeyDown = (e, index) => {
    if(!e.target.value && e.key === "Backspace"){
      refArr.current[index - 1]?.focus();
    }
  }

  useEffect(()=>{
    refArr.current[0].focus()
  }, [])


  return (
    <div>
      <h1>OTP INPUT</h1>

      {inputArr.map((_, index) => (
        <input 
        className="otp-input" 
        key={index} type="text" 
        // inputMode="numeric"
        // maxLength={1}
        value={inputArr[index]} 
        ref={(input) => (refArr.current[index] = input)}
        onChange={(e) => handleOnChange(e.target.value, index)} 
        onKeyDown={(e)=> handleOnKeyDown(e, index)}
        />
      ))}



    </div>
  )
}

export default App;