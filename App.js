import ReactDOM from "react-dom/client";
import { resItems } from "./Data";
import HeaderComponent from "./Components/HeaderComponent";
import BodyComponent from "./Components/BodyComponent";
import FooterComponent from "./Components/FooterComponent";
import { useState, useEffect } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import About from "./Components/AboutComponent";
import Contact from "./Components/ContactComponent";
import Error from "./Components/ErrorPageComponent";

const AppComponent = () => {
  const [resData,setresData] = useState(resItems);
  const [searchItem, setSearchTerm] = useState("");
  let [filteredData,setfilteredData] = useState(resItems); 

  useEffect(()=>{console.log("Intial")},[]);

  var onchangeHandler = (e)=>setSearchTerm(e.target.value);
  var filteredAbove50 = () => {
            setresData(filteredData.filter((item) => item.price > 50));
          }

  return (
    <div>  
       <HeaderComponent />
       <div>
        <input type="text" value={searchItem} className="search-box" onChange={onchangeHandler} />
        <button className="btn filter-btn" onClick={filteredAbove50}>Filter orders above 50 rps.</button>
             <button className="btn search-btn" onClick={() => {
            setresData(filteredData.filter((item) => item.title.toLowerCase().includes(searchItem.toLowerCase())));
          }}>Search Item.</button>
       </div>
       <div className="restaurant-menu">            
            {
              resData.map((item)=> <div key={item.orderId} className="menu-item"><BodyComponent resdata={item} /></div>)
            }
          </div>
          <FooterComponent />
    </div>
  );
};

const AppRouter = createBrowserRouter([
  {
    "path": "/",
    "element": <AppComponent />,
    "errorElement": <Error />
  },
  {
     "path": "/about",
      "element": <About />
      },
      {
      "path": "/contact",
      "element": <Contact />
      } 
  
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={AppRouter} />);
