const element = React.createElement("h1",{},"Hello Arun Kaise Ho");
const li1 = React.createElement("li",{},"Trader");
const li2 = React.createElement("li",{},"Journal");
const li3 = React.createElement("li",{"backgroundColor": "lightgray", }, "Stay consistent & disciplined");
const element1 = React.createElement("ul",{},[li1, li2, li3]);
const div = React.createElement("div",{},[element, element1]);

const Reactroot = ReactDOM.createRoot(document.getElementById("root"));
Reactroot.render(element);
Reactroot.render(element1);
Reactroot.render(div);

// RENDER DELTE OR REMOVE  THE PAST VALUE AFTER THE NEW VALUE/ELEMENT GET INITIALLIZED





