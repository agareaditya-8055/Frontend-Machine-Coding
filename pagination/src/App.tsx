// FILE IMPORTS
import { useEffect, useState } from "react";
import './App.css'
import ProductCard from "./ProductCard";
import Pagination from "./Pagination";
import { ITEM_PER_PAGE, ENDPOINT } from './constant';

// INTERFACE FOR PRODUCT
interface PRODUCT {
  id : number;
  title : string;
  thumbnail : string
}

const App = () => {
  // STATES
  const [products, setProducts] = useState<PRODUCT[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(0);
  const [input, setInput] = useState<string>("");
  
  // FETCH PRODUCTS FUNCTION
  const fetchProducts = async() =>{
    const res = await fetch(ENDPOINT);
    const data = await res.json();
    setProducts(data?.products);
  }

  // USEEFFECT SIDE EFECT
  useEffect(()=>{
    fetchProducts();
  }, [])
  
  // CALCULATION FOR PAGINATION
  const totalPages = Math.ceil(products?.length / ITEM_PER_PAGE)
  const start = currentPage * ITEM_PER_PAGE;
  const end = start + ITEM_PER_PAGE;

  // HANDLER FUNCTION
  const handlePageChange = (curr: number) => {
           setCurrentPage(curr);

    };

    // FILTER DATA BY SEARECH
    const filteredProducts = products.filter((item)=>(
      item?.title.toLowerCase().includes(input)
    ))


  
  return (
    <div>
      <h1>Pagination</h1>

      <input type="text" placeholder="Search by title..." value={input} onChange={(e)=> {
        setInput(e.target.value);
         setCurrentPage(0);
        }} />

      <div className="product_container">
        {filteredProducts?.length === 0 ? <>No product found</> : 
         (
          filteredProducts?.slice(start, end).map((item)=>(
            <ProductCard 
            key={item.id} 
            title={item.title} 
            image={item.thumbnail} 
            />
          ))
         )
        }
      </div>

      <Pagination 
      currentPage={currentPage} 
      setCurrentPage={setCurrentPage} 
      totalPages={totalPages} 
      handlePageChange={handlePageChange} 
      />

    </div>
  )
}

export default App;