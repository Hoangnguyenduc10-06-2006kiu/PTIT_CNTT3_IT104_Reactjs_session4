// Bài 8: lười đổi tên

type Product = {
  readonly id: string;
  name: string;
  price: number;
};

type OrderItem = {
  product: Product;
  quantity: number;
};

type Order = {
  orderId: string;
  customerName: string;
  items: OrderItem[];
  note?: string; 
};

function calculateOrderTotal(order: Order): number {
  let total = 0;
  for (const item of order.items) {
    total += item.product.price * item.quantity;
  }
  return total;
}

function printOrder(order: Order): void {
  console.log(`Đơn hàng: #${order.orderId}`);
  console.log(`Khách hàng: ${order.customerName}`);
  console.log(`Sản phẩm:`);

  order.items.forEach((item) => {
    let subtotal = item.product.price * item.quantity;
    console.log(
      `- ${item.product.name} x ${
        item.quantity
      } → ${subtotal.toLocaleString()} VND`
    );
  });

  let total = calculateOrderTotal(order);
  console.log(`Tổng cộng: ${total.toLocaleString()} VND`);

  if (order.note) {
    console.log(`Ghi chú: ${order.note}`);
  }
}


let testOrder: Order = {
  orderId: "ORDER2025",
  customerName: "Nguyễn Văn A",
  items: [
    {
      product: { id: "SP001", name: "Laptop Asus", price: 15000000 },
      quantity: 1,
    },
    {
      product: { id: "SP002", name: "Chuột không dây", price: 500000 },
      quantity: 2,
    },
    {
      product: { id: "SP003", name: "Bàn phím cơ", price: 1200000 },
      quantity: 1,
    },
  ],
  note: "Giao trước 17h",
};

printOrder(testOrder);
