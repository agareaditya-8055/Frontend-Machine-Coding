import { useEffect, useState } from 'react';
import './App.css'

const App = () =>{

  const ENDPOINT = "https://dummyjson.com/recipes/search?q="

  const [data, setData] = useState([]);
  const [showData, setShowData] = useState(false);
  const [input, setInput] = useState("");
  const [cacheData, setCacheData] = useState({})


  const fetchData = async () => {

    if(cacheData[input]){
      console.log("[CACHED DATA] : ", input)
      setData(cacheData[input]);
      return;
    }

    console.log("[API CALLED] : ", input)
    const res = await fetch(`${ENDPOINT}${input}`);
    const result = await res.json();
    setData(result?.recipes); 
    setCacheData(prev => ({...prev, [input] : result?.recipes}))
  }

  useEffect(()=>{
    const timer = setTimeout(fetchData, 300);
    return ()=>{
      clearTimeout(timer);
    }
  }, [input])

  return (
    <div className='parent-wrapper'>
      <h1>Autocomplete Search Bar</h1>

      <input className="input-bar" placeholder='Search by name ....' type="text" value={input} onChange={(e)=>setInput(e.target.value)} onFocus={()=> setShowData(true)} onBlur={()=>setShowData(false)} />
      
      {showData && (
      <div className='data-container'>
        {data.map((item)=>(
            <span className='data' key={item?.id}>
              {item?.name}
            </span>
          ))}
      </div>
      )}
    </div>
  )
}

export default App;