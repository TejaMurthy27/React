import ReactDOM from "react-dom/client";
import { resItems } from "./Data";
import HeaderComponent from "./Components/HeaderComponent";
import BodyComponent from "./Components/BodyComponent";
import FooterComponent from "./Components/FooterComponent";
import { useState, useEffect } from "react";

const AppComponent = () => {
  const [resData,setresData] = useState(resItems);
  const [searchItem, setSearchTerm] = useState("");
  let [filteredData,setfilteredData] = useState(resItems);

  useEffect(()=>{console.log("Intial")},[]);

  return (
    <div>  
       <HeaderComponent />
       <div>
        <input type="text" value={searchItem} className="search-box" onChange={(e)=>setSearchTerm(e.target.value)} />
        <button className="btn filter-btn" onClick={() => {
            setresData(filteredData.filter((item) => item.price > 50));
          }}>Filter orders above 50 rps.</button>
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

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<AppComponent />);
