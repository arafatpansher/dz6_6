import { List, Button, Image } from "antd";
import { useCartStore } from "../store/useCartStore";

export default function Cart() {
  const { cart, removeFromCart } = useCartStore();

  return (
    <List
      header={<h2>Корзина</h2>}
      dataSource={cart}
      renderItem={(item) => (
        <List.Item
          actions={[
            <Button danger onClick={() => removeFromCart(item.id)}>
              Удалить
            </Button>,
          ]}
        >
          <List.Item.Meta
            avatar={<Image src={item.image} width={60} />}
            title={item.title}
            description={`${item.price}$`}
          />
        </List.Item>
      )}
    />
  );
}
