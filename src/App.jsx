import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { Layout, Menu } from "antd";

import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";

const { Header, Content } = Layout;

export default function App() {
  return (
    <BrowserRouter>
      <Layout style={{ minHeight: "100vh" }}>
        <Header>
          <Menu theme="dark" mode="horizontal">
            <Menu.Item key="products">
              <Link to="/">Продукты</Link>
            </Menu.Item>
            <Menu.Item key="cart">
              <Link to="/cart">Корзина</Link>
            </Menu.Item>
          </Menu>
        </Header>

        <Content style={{ padding: 24 }}>
          <Routes>
            <Route path="/" element={<Products />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
          </Routes>
        </Content>
      </Layout>
    </BrowserRouter>
  );
}
