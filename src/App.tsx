import React, { useContext, useEffect } from "react";
import { AppContext } from "./context";
import Slider from "./Slider";
import CartSummary from "./CartSummary";
import "./App.css";

const App: React.FC = () => {
  const { items, setItems } = useContext(AppContext);

  useEffect(() => {
    // initialize items only once
    if (items.length === 0) {
      setItems([
        {
          item_name: "",
          item_cost: 8.5,
          item_quantity: 0,
          description: "Classic pizza with fresh tomatoes, mozzarella and basil.",
          stock: 12,
          image: "https://th.bing.com/th/id/OIP.PY5zQl0PhEtHkwXxfS-lNQHaHa?w=193&h=192&c=7&r=0&o=7&cb=12&dpr=1.1&pid=1.7&rm=3",
        },
        {
          item_name: "Sushi Platter",
          item_cost: 18.0,
          item_quantity: 0,
          description: "Assorted nigiri and rolls, served with wasabi and soy.",
          stock: 6,
          image: "https://www.wasabiko.com/wp-content/uploads/2023/02/Wasabiko-Sushi-Poke-Manassas-Virginia-Web-Menu-Header-Platter.jpg",
        },
        {
          item_name: "Cheeseburger",
          item_cost: 7.25,
          item_quantity: 0,
          description: "Juicy beef patty, cheddar, pickles and special sauce.",
          stock: 20,
          image: "https://tse3.mm.bing.net/th/id/OIP.nOWf5KBiVWOC_DzU5bSw8QHaEr?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3",
        },
        {
          item_name: "Caesar Salad",
          item_cost: 6.0,
          item_quantity: 0,
          description: "Crisp romaine, parmesan, croutons and creamy Caesar dressing.",
          stock: 10,
          image:
            "https://natashaskitchen.com/wp-content/uploads/2019/01/Caesar-Salad-Recipe-3.jpg",
        },
      ]);
    }
  }, [items, setItems]);

  const addToCart = (name: string) => {
    setItems(
      items.map((i) =>
        i.item_name === name && i.item_quantity < i.stock
          ? { ...i, item_quantity: i.item_quantity + 1 }
          : i
      )
    );
  };

  const decrease = (name: string) => {
    setItems(
      items.map((i) =>
        i.item_name === name && i.item_quantity > 0
          ? { ...i, item_quantity: i.item_quantity - 1 }
          : i
      )
    );
  };

  return (
    <div className="app-root">
      <header className="header">
        <div className="brand">
          <h1>HotBite</h1>
          <p>Delicious food delivered fast</p>
        </div>
      </header>

      <main className="main">
        <div className="left-column">
          <Slider />
          <section className="featured-card">
            <img
              src="https://natashaskitchen.com/wp-content/uploads/2019/01/Caesar-Salad-Recipe-3.jpg"
              alt="Featured"
            />
            <div className="featured-info">
              <h3>Chef's Special</h3>
              <p className="desc">Try our seasonal chef's special — available for a limited time.</p>
              <p className="featured-price">₱12.50</p>
            </div>
          </section>
        </div>

        <div className="right-column">
          <section className="product-list">
            <h2>Menu</h2>
            <div className="product-grid">
              {items.map((item) => (
                <div className="product-card" key={item.item_name}>
                  <img
                    src={item.image ?? "https://via.placeholder.com/140x100?text=Food"}
                    alt={item.item_name}
                  />
                  <div className="product-info">
                    <h3>{item.item_name}</h3>
                    <p className="desc">{item.description}</p>
                    <p className="stock">{item.stock} available</p>
                    <div className="price-row">
                      <p className="price">₱{item.item_cost.toFixed(2)}</p>
                      <div className="qty-controls">
                        <button onClick={() => decrease(item.item_name)} disabled={item.item_quantity === 0}>
                          −
                        </button>
                        <span className="qty">{item.item_quantity}</span>
                        <button onClick={() => addToCart(item.item_name)} disabled={item.item_quantity >= item.stock}>
                          +
                        </button>
                      </div>
                    </div>

                    <div className="product-actions">
                      <button
                        className="btn-add"
                        onClick={() => addToCart(item.item_name)}
                        disabled={item.stock === 0}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <CartSummary />
        </div>
      </main>
    </div>
  );
};

export default App;
