import { useDispatch } from "react-redux";
import { clearItems } from "./redux/slice";
import "./App.css";
import Header from "./Header";
import Product from "./Product";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import CartList from "./CartList";

function App() {
  const dispatch = useDispatch();
  return (
    <div>
      {/* <button onClick={()=>dispatch(clearItems())} className="btn-2">Clear Cart</button> */}
      <BrowserRouter>
        <Header />

        <Routes>
          <Route path="/" element={<Product />}></Route>
          <Route path="/cart" element={<CartList />}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
