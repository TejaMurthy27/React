import ReactDOM from "react-dom/client";
import React from "react";

const resItems=[
    {
        foodSrc : "https://raw.githubusercontent.com/programmercloud/foodlover/main/img/menu-1.jpg",
        title : "Food Restaurant | Chineese & Thai",
        location :"Lahore, Pakistan",
        price : "$25.00",
        orderId:10
    },
     {
        foodSrc : "https://raw.githubusercontent.com/programmercloud/foodlover/main/img/menu-2.jpg",
        title : "Italian cuisine",
        location :"Rome",
        price : "$15.00",
        orderId:20
    },
     {
        foodSrc : "https://raw.githubusercontent.com/programmercloud/foodlover/main/img/menu-3.jpg",
        title : "Mexican cuisine",
        location :"Mexico City",
        price : "$95.00",
        orderId:30
    },
     {
        foodSrc : "https://raw.githubusercontent.com/programmercloud/foodlover/main/img/menu-4.jpg",
        title : "Chinese cuisine",
        location :"Hong Kong, China",
        price : "$35.00",
        orderId:40
    },
     {
        foodSrc : "https://raw.githubusercontent.com/programmercloud/foodlover/main/img/menu-5.jpg",
        title : "French cuisine",
        location :"Paris, France",
        price : "$55.00",
        orderId:50
    },
     {
        foodSrc : "https://raw.githubusercontent.com/programmercloud/foodlover/main/img/menu-6.jpg",
        title : "Japanese cuisine",
        location :"Nisshin, Japan",
        price : "$65.00",
        orderId:60
    },
];

const AppComponent = () => {
  return (
    <div>       
      
       <div className="section" id="menu">
      <div className="container">
        <ul className="category">
          <li className="active">All</li>
          <li>Biryani</li>
          <li>Chicken</li>
          <li>Pizza</li>
          <li>Burger</li>
          <li>Pasta</li>
        </ul>
        <HeaderComponent />
        <div className="container">
          <div className="restaurant-menu">            
            {
              resItems.map((item)=> <div key={item.orderId} className="menu-item"><BodyComponent resdata={item} /></div>)
            }
          </div>
        </div>
      </div>
    </div>
      
      <FooterComponent />
    </div>
  );
};


const HeaderComponent = () => {
  return (
    <div className="menu">
      <nav>
        <label className="logo">FoodLover</label>
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Menu</li>
          <li>Reviews</li>
        </ul>
      </nav>
    </div>
  );
}

const BodyComponent = ({resdata}) => {
  return (
  <>
    <img src={resdata.foodSrc} alt="" />
              <div className="title">{resdata.title}</div>
              <div className="location">{resdata.location}</div>
              <span>
                <div className="price">{resdata.price}</div>
                <a className="btn btn-menu">Order Now</a>
                </span>
</>
  );
}

const FooterComponent = () => {
  return(
       <div className="copyright">
        <p>Copyright &copy; 2022. All Rights Reserved.</p>
      </div>
  );
}



const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<AppComponent />);
