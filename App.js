import React from "react";
import ReactDOM from "react-dom/client";

const root = ReactDOM.createRoot(document.getElementById("root"));

const FALLBACK_IMAGE =
  "https://ministryofcurry.com/wp-content/uploads/2024/06/chicken-biryani-5.jpg";

const restaurants = [
  {
    id: "101",
    name: "Meghana Foods",
    rating: 4.5,
    cuisines: ["Biryani", "Andhra", "North Indian"],
    deliveryTimeMins: 26,
    costForTwo: 500,
    currency: "₹",
    imageUrl:
      "https://ministryofcurry.com/wp-content/uploads/2024/06/chicken-biryani-5.jpg",
  },
  {
    id: "102",
    name: "Truffles",
    rating: 4.6,
    cuisines: ["American", "Burgers", "Continental"],
    deliveryTimeMins: 30,
    costForTwo: 650,
    currency: "₹",
    imageUrl:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "103",
    name: "Empire Restaurant",
    rating: 4.2,
    cuisines: ["North Indian", "Kebabs", "Biryani"],
    deliveryTimeMins: 24,
    costForTwo: 450,
    currency: "₹",
    imageUrl:
      "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "104",
    name: "Beijing Bites",
    rating: 4.1,
    cuisines: ["Chinese", "Asian", "Momos"],
    deliveryTimeMins: 29,
    costForTwo: 400,
    currency: "₹",
    imageUrl:
      "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "105",
    name: "The Pizza Bakery",
    rating: 4.7,
    cuisines: ["Italian", "Pizza", "Desserts"],
    deliveryTimeMins: 34,
    costForTwo: 800,
    currency: "₹",
    imageUrl:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "106",
    name: "Rameshwaram Cafe Express",
    rating: 4.8,
    cuisines: ["South Indian", "Dosa", "Idli"],
    deliveryTimeMins: 20,
    costForTwo: 250,
    currency: "₹",
    imageUrl:
      "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "107",
    name: "Nandhana Palace",
    rating: 4.3,
    cuisines: ["Andhra", "Biryani", "Seafood"],
    deliveryTimeMins: 28,
    costForTwo: 600,
    currency: "₹",
    imageUrl:
      "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "108",
    name: "Leon's Burgers & Wings",
    rating: 4.4,
    cuisines: ["Burgers", "Fast Food", "Beverages"],
    deliveryTimeMins: 22,
    costForTwo: 420,
    currency: "₹",
    imageUrl:
      "https://images.unsplash.com/photo-1608039755401-742074f0548d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "109",
    name: "Chai Point",
    rating: 4.3,
    cuisines: ["Tea", "Snacks", "Sandwiches"],
    deliveryTimeMins: 18,
    costForTwo: 250,
    currency: "₹",
    imageUrl:
      "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "110",
    name: "Smoor Lounge",
    rating: 4.6,
    cuisines: ["Desserts", "Cafe", "Bakery"],
    deliveryTimeMins: 25,
    costForTwo: 700,
    currency: "₹",
    imageUrl:
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "111",
    name: "Kanti Sweets",
    rating: 4.4,
    cuisines: ["Sweets", "Mithai", "Street Food"],
    deliveryTimeMins: 21,
    costForTwo: 300,
    currency: "₹",
    imageUrl:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "112",
    name: "A2B - Adyar Ananda Bhavan",
    rating: 4.2,
    cuisines: ["South Indian", "Sweets", "North Indian"],
    deliveryTimeMins: 27,
    costForTwo: 350,
    currency: "₹",
    imageUrl:
      "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "113",
    name: "Burger King",
    rating: 4.0,
    cuisines: ["Burgers", "American", "Fast Food"],
    deliveryTimeMins: 23,
    costForTwo: 350,
    currency: "₹",
    imageUrl:
      "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "114",
    name: "Subway",
    rating: 4.1,
    cuisines: ["Healthy Food", "Salads", "Sandwiches"],
    deliveryTimeMins: 25,
    costForTwo: 400,
    currency: "₹",
    imageUrl:
      "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "115",
    name: "California Burrito",
    rating: 4.5,
    cuisines: ["Mexican", "Bowls", "Salads"],
    deliveryTimeMins: 27,
    costForTwo: 500,
    currency: "₹",
    imageUrl:
      "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "116",
    name: "Faasos Wraps & Rolls",
    rating: 4.0,
    cuisines: ["Rolls", "Fast Food", "North Indian"],
    deliveryTimeMins: 24,
    costForTwo: 320,
    currency: "₹",
    imageUrl:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "117",
    name: "Behrouz Biryani",
    rating: 4.4,
    cuisines: ["Biryani", "Mughlai", "Kebabs"],
    deliveryTimeMins: 32,
    costForTwo: 650,
    currency: "₹",
    imageUrl:
      "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "118",
    name: "Oven Story Pizza",
    rating: 4.2,
    cuisines: ["Pizza", "Italian", "Fast Food"],
    deliveryTimeMins: 29,
    costForTwo: 550,
    currency: "₹",
    imageUrl:
      "https://images.unsplash.com/photo-1565299507177-b0ac66763828?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "119",
    name: "Third Wave Coffee",
    rating: 4.5,
    cuisines: ["Cafe", "Coffee", "Bakery"],
    deliveryTimeMins: 20,
    costForTwo: 450,
    currency: "₹",
    imageUrl:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "120",
    name: "Punjabi By Nature",
    rating: 4.3,
    cuisines: ["North Indian", "Punjabi", "Tandoor"],
    deliveryTimeMins: 35,
    costForTwo: 750,
    currency: "₹",
    imageUrl:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80",
  },
];

const Header = () => {
  return (
    <div className="header-container">
      <div className="logo">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRa8t8lPXKvaImEJC0j1V6FkdBnESHHS_DqAfTCk-5hiw5MXlOscuCKuXM&s=10"
          alt="Logo"
        />
      </div>
      <div className="nav-items">
        <ul>
          <li>Home</li>
          <li>About Us</li>
          <li>Contact Us</li>
        </ul>
      </div>
    </div>
  );
};

const ResCard = ({ resData }) => {
  const {
    name,
    cuisines,
    rating,
    costForTwo,
    currency,
    deliveryTimeMins,
    imageUrl,
  } = resData;

  return (
    <div className="rescard">
      <img
        className="res-logo"
        style={{ width: "100%", height: "150px", objectFit: "cover" }}
        src={imageUrl || FALLBACK_IMAGE}
        alt={name}
        onError={(e) => {
          e.currentTarget.src = FALLBACK_IMAGE;
        }}
      />
      <h3 className="res-name">{name}</h3>
      <p className="res-cuisine">{cuisines.join(", ")}</p>
      <p className="res-rating">★ {rating}</p>
      <p className="res-cost">
        {currency}
        {costForTwo} FOR TWO
      </p>
      <p className="res-time">{deliveryTimeMins} mins</p>
    </div>
  );
};

const ResContainer = () => {
  return (
    <>
      <h2 className="search">Search</h2>
      <div className="rescontainer">
        {restaurants.map((restaurant) => (
          <ResCard key={restaurant.id} resData={restaurant} />
        ))}
      </div>
    </>
  );
};

const Applayout = () => {
  return (
    <div className="app">
      <Header />
      <ResContainer />
    </div>
  );
};

root.render(<Applayout />);