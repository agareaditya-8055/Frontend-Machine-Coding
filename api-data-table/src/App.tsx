// import { useEffect, useState } from "react";


// interface Address {
  //   city : string
  // }
  
  // interface USER {
    //   id : number;
    //   name : string;
    //   email : string;
    //   address : Address;
    // }
    
    // const App = () =>{
      
    //   const [users, setUsers] = useState<USER[]>([]);
    //   const [loading, setLoading] = useState<boolean>(false);
    //   const [error, setError] = useState<string | null>(null);
    //   const [search, setSearch] = useState<string>("");
    
    //   const filteredUsers = users.filter((user)=>{
      //     return(
        //       user?.name.toLowerCase().includes(search.toLowerCase()) ||
        //       user?.email.toLowerCase().includes(search.toLowerCase()) ||
        //       user?.address?.city.toLowerCase().includes(search.toLowerCase())
        //     )
        //   })
        
        
        //   const fetchUsers = async () =>{
          //      try {
            //       setLoading(true);
            //       setError(null);
            //       const response = await fetch("https://jsonplaceholder.typicode.com/users");
            //       if(!response.ok){
              //         throw new Error("Failed to fetch users");
              //       }
              
              //       const data : USER[] = await response.json();
              
              //       setUsers(data);
              //      } catch (error) {
                //       setError(
                  //         error instanceof Error ? error.message : "Something went wrong"
                  //       )
                  //      }finally{
                    //       setLoading(false);
                    //      }
                    //   }
                    
                    
                    //   useEffect(()=>{
                      //     fetchUsers();
                      //   }, [])
                      
                      //   if(loading) return <p>Loading users...</p>
                      
                      //   if (error) return <p>{error}</p>;
                      
                      
                      //   return (
                        //     <div>
                        //       <h1>Users</h1>
                        
                        //       <input 
                        //       type="text"
                        //       placeholder="Search by name, email, city...."
                        //       value={search}
                        //       onChange={(e)=>setSearch(e.target.value)}
                        //       />
                        
                        //       <table>
                        //         <thead>
                        //           <tr>
                        //             <th>ID</th>
                        //             <th>Name</th>
                        //             <th>Email</th>
                        //             <th>City</th>
                        //           </tr>
                        //         </thead>
                        
                        //         <tbody>
                        //           {filteredUsers.map((user)=>{
//             return (
  //             <tr key={user.id}>
  //             <td>{user.id}</td>
  //             <td>{user.name}</td>
  //             <td>{user.email}</td>
  //             <td>{user.address.city}</td>
  //           </tr>
  //             )
  //           })}
  //         </tbody>
  //       </table>
  
  //     </div>  
  //   )
  // }
  
  // export default App;
  
 // -----------------------------------------------------------------------------------------------------------------------------------
  
//   import { useState } from "react";
//   const App = () => {
//   let count = 0;

//   const [value, setValue] = useState(0);

//   console.log('[VALUE] : ', value);
//   console.log('[COUNT] : ', count);

//   return (
//     <button onClick={() => {
//       count++;
//       setValue(value + 1);
//     }}>
//       {value} Click {count}
//     </button>
//   );
// };

// export default App








// -----------------------------------------------------------------------------------------------------------------------











// import { useState, useRef, useEffect } from "react";

// const App = () => {
//   const [count, setCount] = useState(0);
//   const countRef = useRef(count);

//   useEffect(() => {
//     countRef.current = count;
//   }, [count]);

//   const handleClick = () => {
//     setTimeout(() => {
//       console.log("Count:", countRef.current);
//     }, 3000);
//   };

//   return (
//     <>
//       <h2>{count}</h2>
//       <button onClick={handleClick}>Log Count</button>
//       <button onClick={() => setCount(c => c + 1)}>
//         Increment
//       </button>
//     </>
//   );
// };

// export default App;










// import { useState } from "react";

// const App = () => {
//   const [count, setCount] = useState(0);

//   const handleClick = () => {
//     setTimeout(() => {
//       console.log("Count:", count);
//     }, 3000);
//   };

//   return (
//     <>
//       <h2>{count}</h2>

//       <button onClick={handleClick}>
//         Log Count After 3 Seconds
//       </button>

//       <button onClick={() => setCount(count + 1)}>
//         Increment
//       </button>
//     </>
//   );
// };

// export default App;








// import { useState, useRef, useEffect } from "react";

// const App = () => {
//   const [count, setCount] = useState(0);
//   const countRef = useRef(count);

  
//   useEffect(() => {
//     countRef.current = count;
//   }, [count]);

//   const handleClick = () => {
//     setTimeout(() => {
//       console.log("Count:", countRef.current);
//     }, 3000);
//   };
//   console.log('[COUNT REF] : ', countRef);

//   return (
//     <>
//       <h2>{count}</h2>
//       <button onClick={handleClick}>Log Count</button>
//       <button onClick={() => setCount(c => c + 1)}>
//         Increment
//       </button>
//     </>
//   );
// };

// export default App











// import { useState } from "react";
// const App = () => {
//   const [count, setCount] = useState(0);

//   const handleClick = () => {
//     setTimeout(() => {
//       setCount(prev => prev + 1);
//     }, 3000);
//   };

//   return (
//     <>
//       <h2>{count}</h2>
//       <button onClick={handleClick}>Start Timer</button>
//     </>
//   );
// };

// export default App



import { useState, useRef } from "react";

const App = () => {
  const [count, setCount] = useState(0);
  const countRef = useRef(0);

  console.log('[COUNT] : ', count);
  console.log('[COUNT_REF] : ', countRef);
  
  return (
    <>
      <h2>State: {count}</h2>
      <h2>Ref: {countRef.current}</h2>

      <button onClick={() => setCount(c => c + 1)}>
        Update State
      </button>

      <button onClick={() => countRef.current++}>
        Update Ref
      </button>
    </>
  );
};
export default App


















