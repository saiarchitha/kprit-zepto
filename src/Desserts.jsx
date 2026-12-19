
import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";
import { toast } from "react-toastify";
import "./Desserts.css";

function Desserts() {

  const dispatch = useDispatch();

  const desserts = [
    {
      id: 101,
      name: "Chocolate Cake",
      price: 199,
      weight: "500 g",
      emoji: "🍰",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500"
    },
    {
      id: 102,
      name: "Ice Cream",
      price: 99,
      weight: "1 item",
      emoji: "🍨",
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500"
    },
    {
      id: 103,
      name: "Chocolate Brownie",
      price: 149,
      weight: "250 g",
      emoji: "🍫",
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500"
    },
    {
      id: 104,
      name: "Cupcake",
      price: 79,
      weight: "2 pieces",
      emoji: "🧁",
      image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=500"
    },
    {
      id: 105,
      name: "Donut",
      price: 89,
      weight: "2 pieces",
      emoji: "🍩",
      image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500"
    },
    {
      id: 106,
      name: "Strawberry Cake",
      price: 249,
      weight: "500 g",
      emoji: "🍓",
      image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500"
    },
    {
      id: 107,
      name: "Black Forest Cake",
      price: 299,
      weight: "500 g",
      emoji: "🎂",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500"
    },
    {
      id: 108,
      name: "Vanilla Ice Cream",
      price: 89,
      weight: "500 ml",
      emoji: "🍦",
      image: "https://images.unsplash.com/photo-1501446529957-6226bd447c46?w=500"
    },
    {
      id: 109,
      name: "Chocolate Ice Cream",
      price: 119,
      weight: "500 ml",
      emoji: "🍫",
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500"
    },
    
    {
      id: 113,
      name: "Cheesecake",
      price: 229,
      weight: "300 g",
      emoji: "🍰",
      image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500"
    },
    {
      id: 114,
      name: "Macarons",
      price: 159,
      weight: "6 pieces",
      emoji: "🍬",
      image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=500"
    },
    {
      id: 115,
      name: "Waffles",
      price: 129,
      weight: "2 pieces",
      emoji: "🧇",
      image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=500"
    },
    {
      id: 116,
      name: "Pancakes",
      price: 119,
      weight: "3 pieces",
      emoji: "🥞",
      image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=500"
    },
    {
      id: 117,
      name: "Pudding",
      price: 89,
      weight: "200 g",
      emoji: "🍮",
      image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500"
    },
    
   
    {
      id: 120,
      name: "Red Velvet Cake",
      price: 279,
      weight: "500 g",
      emoji: "❤️",
      image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=500"
    }
  ];

  const handleAddToCart = (dessert) => {

    dispatch(addToCart(dessert));

    toast.success(`${dessert.name} added to cart!`, {
      position: "top-right",
      autoClose: 2000
    });

  };

  return (

    <div className="desserts-page">

      <div className="desserts-heading">

        <h1>Our Delicious Desserts 🍰</h1>

        <p>Choose your favourite sweets and desserts</p>

      </div>

      <div className="desserts-container">

        {desserts.map((dessert) => (

          <div className="dessert-card" key={dessert.id}>

            <img
              src={dessert.image}
              alt={dessert.name}
              onError={(e) => {
                e.target.style.display = "none";
              }}
            />

            <h2>
              {dessert.emoji} {dessert.name}
            </h2>

            <p className="dessert-weight">
              {dessert.weight}
            </p>

            <h3>
              ₹{dessert.price}
            </h3>

            <button
              type="button"
              onClick={() => handleAddToCart(dessert)}
            >
              + ADD
            </button>

          </div>

        ))}

      </div>

    </div>

  );

}

export default Desserts;
