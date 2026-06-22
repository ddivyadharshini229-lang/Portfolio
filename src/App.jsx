import { useState } from "react";
import ProductList from "./component/ProductList";
import Cart from "./component/Cart";
import products from "./data/products";
import "./App.css";

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const existingItem = cart.find(
      (item) => item.id === product.id
    );

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        {
          ...product,
          quantity: 1,
        },
      ]);
    }
  };

  return (
    <div className="app">
      <h1>Mini E-Commerce Cart System</h1>

      <ProductList
        products={products}
        addToCart={addToCart}
      />

      <Cart cart={cart} />
    </div>
  );
}

export default App;