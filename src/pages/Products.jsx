import { Card, Button, Select, Row, Col } from "antd";
import { Link } from "react-router-dom";
import { useState } from "react";
import { products } from "../data/products";
import { useCartStore } from "../store/useCartStore";

const { Option } = Select;

export default function Products() {
  const [category, setCategory] = useState("all");
  const addToCart = useCartStore((state) => state.addToCart);

  const filteredProducts =
    category === "all"
      ? products
      : products.filter((p) => p.category === category);

  return (
    <>
      <Select
        value={category}
        onChange={setCategory}
        style={{ width: 200, marginBottom: 20 }}
      >
        <Option value="all">Все</Option>
        <Option value="phones">Телефоны</Option>
        <Option value="laptops">Ноутбуки</Option>
      </Select>

      <Row gutter={[16, 16]}>
        {filteredProducts.map((product) => (
          <Col span={6} key={product.id}>
            <Card
              hoverable
              cover={
                <img
                  alt={product.title}
                  src={product.image}
                  style={{ height: 200, objectFit: "contain" }}
                />
              }
            >
              <h3>{product.title}</h3>
              <p>{product.price}$</p>

              <Link to={`/product/${product.id}`}>Подробнее</Link>

              <Button
                type="primary"
                block
                style={{ marginTop: 10 }}
                onClick={() => addToCart(product)}
              >
                В корзину
              </Button>
            </Card>
          </Col>
        ))}
      </Row>
    </>
  );
}

