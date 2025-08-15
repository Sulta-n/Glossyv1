import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Pages/Home";
import NotFound from "./Pages/NotFound";
import Nav from "./componenets/Nav";
import Footer from "./componenets/Footer";
import About from "./Pages/About";

function App() {
  return (
    <div className="min-h-screen overflow-x-hidden background-gradient m-auto px-5">
      <BrowserRouter>
        <Nav />
        {/* Main content */}
        <Routes>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
