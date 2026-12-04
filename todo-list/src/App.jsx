import { useState } from "react";
import "./App.css"

const App = () => {

  {/**
    
    [
    {
      id : 1,
      name : Aditya,
      isCompleted : true
    },
    {
      id : 1,
      name : Aditya,
      isCompleted : true
    },
    
    ]
    
    */}

  const [data, setData] = useState([]);
  const [input, setInput] = useState("");

  const handleClick = () => {
     if (!input.trim()) return;

    const obj = {
      id: Math.random(),
      name: input,
      isCompleted: false
    }
    setData(prev => ([...prev, obj]));
    setInput("");
  }


  const handleToggle = (id) => {
    setData(prev => prev.map(item => (item?.id === id ? { ...item, isCompleted: !item?.isCompleted } : item)))
  }

  const handleDelete = (id) => {
    setData( prev => prev.filter((item)=> (
      item?.id !== id
    )))
  }


  console.log('[DATA] : ', data);




  return (
    <div className="parent-container">
      <h1>TODO LIST</h1>

      <div className="container">
        <div className="input-container">
          <input className="input-box" type="text" value={input} onChange={e => setInput(e.target.value)} />
          <button className="btn" onClick={handleClick}>Add</button>
        </div>

        <div className="todo-list-container">
          <ul className="todo-list">
            {data?.map((item) => (
              <div key={item?.id} className="todo-box">
                <div className="todo-container" >
                  <input type="checkbox" checked={item?.isCompleted} onChange={() => handleToggle(item?.id)} ></input>
                  <li className="todo">{item?.name}</li>
                </div>
                <button className="dlt-btn" onClick={() => handleDelete(item?.id)}>DELETE</button>
              </div>
            ))}
          </ul>
        </div>
      </div>

    </div>
  )
}

export default App;