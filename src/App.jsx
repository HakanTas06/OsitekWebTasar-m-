import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Hizmetlerimiz from "./pages/Hizmetlerimiz";
import BizKimiz from "./pages/BizKimiz";
import Blog from "./pages/Blog";
import Iletisim from "./pages/Iletisim";

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/hizmetlerimiz" element={<Hizmetlerimiz />} />
        <Route path="/biz-kimiz" element={<BizKimiz />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/iletisim" element={<Iletisim />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
