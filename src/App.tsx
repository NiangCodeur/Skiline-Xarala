 
//import Home from "./page/Home.tsx";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import HomePage from "./page/Home.tsx";
import AboutPage from "./page/About.tsx";
import ContactPage from "./page/Contact.tsx";
import ServicesPage from "./page/services/Services.tsx";
import LoginPage from "./page/auth/Login.tsx";
import SignUpPage from "./page/auth/SignUp.tsx";
import DetailServices from "./page/services/DetailServices.tsx";
//import DetailServices from "./dashbord/Dashbord.js"
import Dashbord from "./dashbord/Dashbord.js";




 export default function App() {
   return (  
    <BrowserRouter>
      {/* Routes */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
       <Route path="/services" element={<ServicesPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>

      <Routes>
        <Route path="/services/:service" element={<DetailServices />} />
      </Routes> 

      <Routes>
        <Route path="/sign_in" element={<LoginPage />} />
        <Route path="/sign_up" element={<SignUpPage />} />
      </Routes> 
      <Routes>
        <Route path="/dashbord" element={<Dashbord />} />
      </Routes>
    </BrowserRouter>
   )
 }


