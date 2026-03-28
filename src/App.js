import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import CuisineList from "./pages/CuisineList";
import SubCuisine from "./pages/SubCuisine";
import Packages from "./pages/Packages";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import LearnMore from "./pages/LearnMore";





function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        {/* NEW CUISINE FLOW */}
        <Route path="/kitchens" element={<CuisineList />} />
        <Route path="/kitchens/:cuisine" element={<SubCuisine />} />
        <Route path="/kitchens/:cuisine/:sub" element={<Packages />} />
        <Route path="/learn-more" element={<LearnMore />} />
        


        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
