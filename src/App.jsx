import CategoriesPage from "./Components/Categories/CategoriesPage";
import ContactPage from "./Components/Contact/ContactPage";
import HomePage from "./Components/Home/HomePage";
import ShopPage from "./Components/Shop/ShopPage";
import LoginPage from "./Components/Login/LoginPage";
import SignUpPage from "./Components/SignUp/SignUpPage";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {

  return (
    <div> 
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/Shop" element={<ShopPage />} />
        <Route path="/Categories" element={<CategoriesPage />} />
        <Route path="/Contact" element={<ContactPage />} />
        <Route path="/Login" element={<LoginPage />} />
        <Route path="/SignUp" element={<SignUpPage />} />
      </Routes>
   </BrowserRouter>   
    </div>
  )
}

export default App;
