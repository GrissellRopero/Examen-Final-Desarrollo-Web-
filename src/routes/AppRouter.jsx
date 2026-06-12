import { BrowserRouter, Routes, Route } from "react-router-dom";
import MenuLayout from "../layouts/MenuLayout";
import ProductosPage from "../features/producto/pages/ProductosPage";
import ProductoDetallePage from "../features/producto/pages/ProductoDetallePage";
import UsuariosPage from "../features/usuarios/pages/UsuariosPage";
function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MenuLayout />}>
          <Route path="/"element={<ProductosPage />}/>
          <Route path="/productos" element={<ProductosPage />}/>
          <Route path="/usuarios" element={<UsuariosPage />} />
          <Route path="/producto/:id" element={<ProductoDetallePage />}/>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
export default AppRouter;