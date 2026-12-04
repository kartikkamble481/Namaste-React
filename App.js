import React from "react";
import ReactDOM from "react-dom/client";

const root = ReactDOM.createRoot(document.getElementById("root"));
    

      const heading2 = React.createElement(
        "h2",
        { id: "heading2" },
        "Namaste React by kartik kamble 🚀",
      );  
      root.render(heading2);  

      const parent = React.createElement("div" , {id:"parent"},
         React.createElement("div",{id:"child"},
          React.createElement("h1",{},"heyy babe my self kartik")));

      root.render(parent); 

      
      // const kartik = React.createElement("h1" , {id:"kartik"},"dfvdfvdhvbrjb");

      // root.render(kartik); 

        