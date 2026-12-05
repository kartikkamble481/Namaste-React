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


const jsxHeading = <h1 className="heading">Namaste React using JSX 🚀</h1>

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(jsxHeading);


