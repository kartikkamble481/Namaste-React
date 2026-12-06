import React from "react";
import ReactDOM from "react-dom/client";



const root = ReactDOM.createRoot(document.getElementById("root"));


/*  
COMPONENTS 

* header
  - logo
  - nav items
* body
  - search 
  -Restaurant container
  - Reastaurant card
    - food image
    - restaurant name
    - cuisine
    - rating
    - delivery time
* footer
  - copyright
  - links
  - social link
  - Address
  - contact info
*/

const Header = () => {
  return (
    <div className="header-container">
      <div className="logo">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRa8t8lPXKvaImEJC0j1V6FkdBnESHHS_DqAfTCk-5hiw5MXlOscuCKuXM&s=10" alt="Logo" />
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
}

const ResContainer = () => {
  return (
    <>
        <h2 className="search">Search</h2>
    <div className="rescontainer">  
    
        <ResCard />
         <ResCard />
          <ResCard />
           <ResCard />
            <ResCard />
             <ResCard />
              <ResCard />
               <ResCard />
                <ResCard />
                 <ResCard />
                  <ResCard />
                   <ResCard />

    </div>
    </>
  )
}

const ResCard = () => {
  return (
    <div className="rescard"> 
      <img className="res-logo"style={{width: "100%", height: "150px"}}
       src="https://ministryofcurry.com/wp-content/uploads/2024/06/chicken-biryani-5.jpg" alt="Restaurant Logo" />

       <h3 className="res-name">Meghana Restaurant</h3>
       <h4 className="res-cuisine">Cuisine</h4>
       <h4 className="res-rating">4.4  ⭐</h4>
       <h4 className="res-delivery-time">30-45 mins</h4>
    </div>
  )
}





const Applayout = () => {
  return (
    <div className="app">
      <Header />
      <ResContainer />
    </div>
  );
}

             
 root.render(<Applayout />);
 
