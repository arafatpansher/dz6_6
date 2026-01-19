import { useParams } from "react-router-dom";
import { Card, Button, Image } from "antd";
import { products } from "../data/products";
import { useCartStore } from "../store/useCartStore";

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));
  const addToCart = useCartStore((state) => state.addToCart);

  if (!product) return <p>Продукт не найден</p>;

  return (
    <Card style={{ maxWidth: 500 }}>
      <Image
        src={product.image}
        alt={product.title}
        width="100%"
        style={{ marginBottom: 20 }}
      />

      <h2>{product.title}</h2>
      <p>
        <strong>Цена:</strong> {product.price}$
      </p>
      <p>{product.description}</p>

      <Button type="primary" onClick={() => addToCart(product)}>
        Добавить в корзину
      </Button>
    </Card>
  );
}
