interface PAGINATION_PROPS {
    currentPage : number, 
    setCurrentPage : React.Dispatch<React.SetStateAction<number>>, 
    totalPages:number, 
    handlePageChange : (index:number) => void
}

const Pagination = ({currentPage, setCurrentPage, totalPages, handlePageChange}:PAGINATION_PROPS) =>{

    return (
        <div className="pagination_container">
        <button disabled={currentPage === 0} onClick={()=>setCurrentPage(prev => prev - 1)} className="pagination_box">
          ◀
        </button>
        {[...Array(totalPages)].map((_, index)=>(
          <button key={index} className={`pagination_box ${currentPage === index ? "active" : ""}`} onClick={() => handlePageChange(index)}>{index + 1}</button>
        ))}
        <button disabled={currentPage === totalPages-1} onClick={()=>setCurrentPage(prev=>prev + 1)} className="pagination_box">
          ▶
        </button>
      </div>
    )
}

export default Pagination;