import React from "react";
import ReactDOM from "react-dom/client";

const parent = React.createElement("div",{"id":"parent"},
    React.createElement("div", {"id":"child"}, 
        [React.createElement("h1",{},"React with h1 elements"),
            React.createElement("h2",{},"React with h2 elements"),
            React.createElement("h3",{},"React with h3 elements")
        ]));


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);