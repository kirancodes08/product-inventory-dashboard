import ProductItem from "./ProductItem";
function ProductList() {
  const products = [
    {
      id: 1,
      title: "Laptop",
      price: 1200,
      category: "Electronics",
      inStock: true,
    },
    {
      id: 2,
      title: "T-Shirt",
      price: 25,
      category: "Clothing",
      inStock: true,
    },
    {
      id: 3,
      title: "Sofa",
      price: 450,
      category: "Home",
      inStock: false,
    },
    {
      id: 4,
      title: "Headphones",
      price: 45,
      category: "Electronics",
      inStock: true,
    },
    {
      id: 5,
      title: "Table Lamp",
      price: 30,
      category: "Home",
      inStock: true,
    },
  ];
  const availableProducts = products.filter((product) => product.inStock);
  return (
    <div>
      {availableProducts.map((product) => (
        <ProductItem
          key={product.id}
          title={product.title}
          price={product.price}
          category={product.category}
        />
      ))}
    </div>
  );
}
export default ProductList;
