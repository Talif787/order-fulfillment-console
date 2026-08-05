import { Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./app/Layout";
import { NewOrderPage } from "./pages/NewOrderPage";
import { OrderPage } from "./pages/OrderPage";
import { StockPage } from "./pages/StockPage";
import { ShipmentsPage } from "./pages/ShipmentsPage";
import { NotFoundPage } from "./pages/NotFoundPage";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<NewOrderPage />} />
        <Route path="orders/:orderId" element={<OrderPage />} />
        <Route path="stock" element={<StockPage />} />
        <Route path="shipments" element={<ShipmentsPage />} />
        <Route path="404" element={<NotFoundPage />} />
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Route>
    </Routes>
  );
}
