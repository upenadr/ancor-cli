import React, { useState } from "react";
import "./index.css";
import ReactDOM from "react-dom";
import Wrapper from "./components/Wrapper";
import { createRoot } from "react-dom/client";
const container = document.getElementById("root");
const root = createRoot(container);

const App = () => {
  return <Wrapper />;
};
export default App;
root.render(<App />);
