import "./App.css";
import CreateProductPage from "./pages/CreateProductPage.jsx";
import EditProductPage from "./pages/EditProductPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import ViewProductPage from "./pages/ViewProductPage.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="" element={<HomePage/>}> </Route>
          <Route path="/product/view/:productId" element={<ViewProductPage/>}> </Route>
          <Route path="/product/edit/:productId" element={<EditProductPage/>}> </Route>
          <Route path="/product/create" element={<CreateProductPage/>}> </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
