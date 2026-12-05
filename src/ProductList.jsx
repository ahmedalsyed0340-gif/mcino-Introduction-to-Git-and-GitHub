import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "./CartSlice";
import CartItem from "./CartItem";

function ProductList({ onHomeClick }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [showCart, setShowCart] = useState(false);

  const plantsArray = [
    {
      category: "Air Purifying Plants",
      plants: [
        {
          name: "Snake Plant",
          image:
            "https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?auto=format&fit=crop&w=800&q=80",
          description: "Produces oxygen at night and thrives in low light.",
          cost: "$15",
        },
        {
          name: "Spider Plant",
          image:
            "https://images.unsplash.com/photo-1572688484438-313a6e50c333?auto=format&fit=crop&w=800&q=80",
          description: "Filters indoor air and adapts easily to home spaces.",
          cost: "$12",
        },
        {
          name: "Peace Lily",
          image:
            "https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?auto=format&fit=crop&w=800&q=80",
          description: "Removes indoor toxins and adds lush green foliage.",
          cost: "$18",
        },
        {
          name: "Boston Fern",
          image:
            "https://images.unsplash.com/photo-1572688484438-313a6e50c333?auto=format&fit=crop&w=800&q=80",
          description: "Helps humidify dry rooms and purify indoor air.",
          cost: "$14",
        },
        {
          name: "Rubber Plant",
          image:
            "https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?auto=format&fit=crop&w=800&q=80",
          description: "Bold glossy leaves that handle moderate indirect light.",
          cost: "$22",
        },
        {
          name: "ZZ Plant",
          image:
            "https://images.unsplash.com/photo-1572688484438-313a6e50c333?auto=format&fit=crop&w=800&q=80",
          description: "Low-maintenance plant ideal for busy schedules.",
          cost: "$19",
        },
      ],
    },
    {
      category: "Aromatic Fragrant Plants",
      plants: [
        {
          name: "Lavender",
          image:
            "https://images.unsplash.com/photo-1528756565586-4927688e1a2a?auto=format&fit=crop&w=800&q=80",
          description: "Calming scent ideal for sunny windows and patios.",
          cost: "$20",
        },
        {
          name: "Jasmine",
          image:
            "https://images.unsplash.com/photo-1528756565586-4927688e1a2a?auto=format&fit=crop&w=800&q=80",
          description: "Sweet fragrance especially noticeable in the evening.",
          cost: "$17",
        },
        {
          name: "Rosemary",
          image:
            "https://images.unsplash.com/photo-1528756565586-4927688e1a2a?auto=format&fit=crop&w=800&q=80",
          description: "Fresh pine-like aroma and useful culinary herb.",
          cost: "$11",
        },
        {
          name: "Peppermint",
          image:
            "https://images.unsplash.com/photo-1528756565586-4927688e1a2a?auto=format&fit=crop&w=800&q=80",
          description: "Crisp cooling scent that grows quickly in pots.",
          cost: "$10",
        },
        {
          name: "Lemon Balm",
          image:
            "https://images.unsplash.com/photo-1528756565586-4927688e1a2a?auto=format&fit=crop&w=800&q=80",
          description: "Bright citrus aroma with soft green leaves.",
          cost: "$12",
        },
        {
          name: "Gardenia",
          image:
            "https://images.unsplash.com/photo-1528756565586-4927688e1a2a?auto=format&fit=crop&w=800&q=80",
          description: "Classic floral scent with rich white blooms.",
          cost: "$24",
        },
      ],
    },
    {
      category: "Medicinal Plants",
      plants: [
        {
          name: "Aloe Vera",
          image:
            "https://images.unsplash.com/photo-1509423350716-9f2f977f0c94?auto=format&fit=crop&w=800&q=80",
          description: "Soothing gel inside leaves for minor skin care.",
          cost: "$13",
        },
        {
          name: "Chamomile",
          image:
            "https://images.unsplash.com/photo-1509423350716-9f2f977f0c94?auto=format&fit=crop&w=800&q=80",
          description: "Delicate blossoms traditionally brewed for relaxation.",
          cost: "$11",
        },
        {
          name: "Echinacea",
          image:
            "https://images.unsplash.com/photo-1509423350716-9f2f977f0c94?auto=format&fit=crop&w=800&q=80",
          description: "Hardy flowering plant valued in herbal traditions.",
          cost: "$15",
        },
        {
          name: "Tulsi Holy Basil",
          image:
            "https://images.unsplash.com/photo-1509423350716-9f2f977f0c94?auto=format&fit=crop&w=800&q=80",
          description: "Aromatic herb widely used in wellness teas.",
          cost: "$12",
        },
        {
          name: "Calendula",
          image:
            "https://images.unsplash.com/photo-1509423350716-9f2f977f0c94?auto=format&fit=crop&w=800&q=80",
          description: "Bright golden petals used in soothing balms.",
          cost: "$14",
        },
        {
          name: "Comfrey",
          image:
            "https://images.unsplash.com/photo-1509423350716-9f2f977f0c94?auto=format&fit=crop&w=800&q=80",
          description: "Broad-leafed herb suited for garden beds.",
          cost: "$16",
        },
      ],
    },
  ];

  const isAddedToCart = (plantName) =>
    cartItems.some((item) => item.name === plantName);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div>
      <nav>
        <button type="button" onClick={onHomeClick}>
          Home
        </button>
        <button type="button" onClick={() => setShowCart(false)}>
          Plants
        </button>
        <button type="button" onClick={() => setShowCart(true)}>
          Cart ({totalQuantity})
        </button>
      </nav>

      {!showCart ? (
        <div>
          <h1>Paradise Nursery</h1>
          {plantsArray.map((categoryObj) => (
            <div key={categoryObj.category}>
              <h2>{categoryObj.category}</h2>
              <div>
                {categoryObj.plants.map((plant) => {
                  const added = isAddedToCart(plant.name);
                  return (
                    <div key={plant.name}>
                      <img src={plant.image} alt={plant.name} width="180" />
                      <h3>{plant.name}</h3>
                      <p>{plant.description}</p>
                      <p>{plant.cost}</p>
                      <button
                        type="button"
                        disabled={added}
                        onClick={() => handleAddToCart(plant)}
                      >
                        {added ? "Added to Cart" : "Add to Cart"}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={() => setShowCart(false)} />
      )}
    </div>
  );
}

export default ProductList;
