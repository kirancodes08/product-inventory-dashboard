function ProductItem(props) {
  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "15px",
        margin: "20px",
        borderRadius: "8px",
        width: "1250px",
      }}
    >
      <h2>{props.title}</h2>
      <h3>Price: ${props.price}</h3>
      <p>Category: {props.category}</p>

      <p>{props.price < 50 ? "Available" : "Premium"}</p>
    </div>
  );
}

export default ProductItem;
