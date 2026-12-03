const ProductCard = ({title, image}:{title : string, image : string}) =>{
    return (
       <div className="product_card">
          <img src={image} alt={title} />
          <h2>{title}</h2>
        </div>
    )
  }
  export default ProductCard