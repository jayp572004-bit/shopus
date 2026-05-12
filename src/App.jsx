import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Pages/Home1";
import Cart from "./Pages/Cart";
import Aboutus from "./Pages/Aboutus";
import Contact from "./Pages/Contact";
import Productslider from "./Pages/Productslider";
import Privacy from "./Pages/Privacy";
import Categories from "./Pages/Categories";
import Productdetils from "./Pages/Productdetils";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Home" element={<Home />} />
          <Route path="/Cart/:id" element={<Cart />} />
          <Route path="/Aboutus" element={<Aboutus />} />
          <Route path="/Productslider/:id" element={<Productslider />} />
          <Route path="/Productslider" element={<Productslider/>}/>
          <Route path="/Categories" element={<Categories/>}/>

          <Route path="/Productdetils/:item" element={<Productdetils/>}/>
          <Route path="/Privacy" element={<Privacy/>}/>
          <Route path="/Contact" element={<Contact />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
