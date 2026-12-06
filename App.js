import React from "react";
import ReactDOM from "react-dom/client";

// const heading = React.createElement(
//   "h1",
//   { id: "heading" },
//   "Namaste React "
// );

// console.log(heading);

// JSX using react code 

// jsx (transpiled beore it reaches the js ) - PARCEl - Babel 

// jsx => Babel tranpiles it to React.createElement => ReactElement - (js object) => HTMLElement(render)


// const jsxHeading = <h1 className="heading">Namaste React using JSX 🚀</h1>




// const HeadingComponent = () => {
// return <h1 className="heading">Namaste React using functional component 🚀</h1>
// };

// const Title =  () => (
//   <h1 className="heading">Namaste React 🚀</h1>
// );

// const number = 1000;




// const NastedComponent = () => {
//   return <div className="nasted-component">
//     <Title />
//     {number}
//     <h1 className="headding">Namaste React using JSX 🚀</h1>
//     <h2 className="heading2">Namaste React using nested components</h2>
//   </div>;
// };

// root.render(<NastedComponent />); 

const root = ReactDOM.createRoot(document.getElementById("root"));
 root.render(jsxHeading);

/*  
COMPONENTS 

* header
  - logo
  - nav items
* body
  - search 
  -Restaurant container
  - Reastaurant card
* footer
  - copyright
  - links
  - social link
  - Address
  - contact info
*/

const App = () => {
  return (
    <div className="App">
      
    </div>
  );
}