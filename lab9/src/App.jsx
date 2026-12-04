import { HashRouter, Routes, Route } from "react-router-dom";
import Search from "./pages/Search";
import RecipeDetails from "./pages/RecipeDetails";
import "./App.css";

function App() {
    return (
        <HashRouter>
            <Routes>
                <Route path="/" element={<Search />} />
                <Route path="/recipe/:id" element={<RecipeDetails />} />
            </Routes>
        </HashRouter>
    );
}

export default App;