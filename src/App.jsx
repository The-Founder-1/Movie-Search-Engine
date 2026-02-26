import {BrowserRouter as Router, Routes, Route} from "react-router-dom";
import Home from "./HomePageFolder/Home";
import DiscoverPage from "./DiscoveryPageFolder/DiscoverPage";
import { createRoot } from "react-dom/client";


const root = createRoot(document.getElementById('root'));
function App() {
  return (
    <main>
     <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Discover" element={<DiscoverPage />} />
      </Routes>
     </Router>
    </main>
  )
}

export default root.render(<App />);
