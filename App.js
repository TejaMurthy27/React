import ReactDOM from "react-dom/client";
import { resItems } from "./Data";
import HeaderComponent from "./Components/HeaderComponent";
import BodyComponent from "./Components/BodyComponent";
import FooterComponent from "./Components/FooterComponent";
import { useState } from "react";

const AppComponent = () => {
  const [resData,setresData] = useState(resItems);
  return (
    <div>  
       <HeaderComponent />
       <div>
        <button className="btn filter-btn" onClick={() => {
            setresData(resData.filter((item) => item.price > 50));
          }}>Filter orders above 50 rps.</button>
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
