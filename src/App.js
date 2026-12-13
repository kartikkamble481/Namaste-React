import React from "react";
import ReactDOM from "react-dom/client";
import Header from "./componnts/Header";
import Body from "./componnts/Body";
import { CDN_URL } from "./componnts/utils/constant";


const FALLBACK_IMAGE = {CDN_URL};


const Applayout = () => {
  return (
    <div className="app">
      <Header />
      <Body />
    </div>
  );
};


const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<Applayout />);