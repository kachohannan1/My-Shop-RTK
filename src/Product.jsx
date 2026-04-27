import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem } from "./redux/slice";
import { useEffect } from "react";
import { fetchProducts } from "./redux/productSlice";
const Product = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchProducts());
  }, []);

  const productSelector = useSelector((state) => state.products.items);
  console.log(productSelector);

  const cartSelector = useSelector((state) => state.cart.items);
  console.log(cartSelector.length);

  return (
    <div className="grid">
      {productSelector.length &&
        productSelector.map((item) => (
          <div className="cart" key={item.id}>
            <div className="img">
              <img src={item.thumbnail} />
            </div>
            <div className="content">
              <div className="title">{item.title}</div>
              <div className="brand">{item.brand}</div>
              <div className="price">{item.price}</div>
              <div className="rating">{item.rating}</div>
              {cartSelector.find((cartItem) => cartItem.id === item.id) ? (
                <button
                  onClick={() => dispatch(removeItem(item))}
                  className="btn-color"
                >
                  Remove from Cart
                </button>
              ) : (
                <button onClick={() => dispatch(addItem(item))} className="btn">
                  Add to Cart
                </button>
              )}
            </div>
          </div>
        ))}
    </div>
  );
};

export default Product;

//
// <div className="product-card">
// <div className="product-image">
//         <img
//           src="headphone.png"
//           alt="Product"
//         />
//       </div>

//       <div className="product-info">
//         <h1>Wireless Headphones</h1>
//         <p className="price">$129.99</p>

//         <p className="description">
//           Experience high-quality sound with these wireless headphones.
//           Featuring noise cancellation, long-lasting battery life,
//           and a sleek modern design for everyday use.
//         </p>

//         <button onClick={()=>dispatch(addItem(1))} className="btn">Add to Cart</button><br/><br/>
//         <button onClick={()=>dispatch(removeItem(1))} className="btn-1">Remove from Cart</button>
//       </div>
//  </div>
