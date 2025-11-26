import React from "react";
import ReactDOM from "react-dom";
import App from "./components/App";
import emojipedia from "./emojipedia"; 
import Entry from "./components/Entry"; 
console.log(emojipedia);
console.log(emojipedia.map(emoji => emoji.meaning.substring(0,100)));

ReactDOM.render(<App />, document.getElementById("root"));


// If you're running this locally in VS Code use the commands:
// npm install
// to install the node modules and
// npm run dev
// to launch your react project in your browser
