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

export default BodyComponent;