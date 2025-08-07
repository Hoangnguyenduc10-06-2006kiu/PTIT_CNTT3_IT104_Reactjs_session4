/*Tạo kiểu dữ liệu cho một sản phẩm bán hàng như sau : 
Product = {

     id: string;

     name: string;

     price: number;

     category: {

       id: string;

       name: string;

  };

     discount?: number; // optional

};

Khởi tạo một mảng listProduct gồm 3 sản phẩm mẫu.
Viết hàm getFinalPrice(product: Product): number tính giá sau giảm nếu có discount, ngược lại trả lại giá gốc.
Viết hàm printProductInfo(product: Product): void in ra thông tin như ví dụ sau: */

type Product = {
  id: string;

  name: string;

  price: number;

  category: {
    id: string;

    name: string;
  };

  discount?: number ;
};

let listProduct: any = [
  {
    id: "P001",
    name: "Áo thun nam",
    price: 250000,
    category: {
      id: "C1",
      name: "Thời trang",
    },
    discount: 10,
  },
  {
    id: "P002",
    name: "quần nam",
    price: 200000,
    category: {
      id: "C1",
      name: "Thời trang",
    },
    discount: 10,
  },
  {
    id: "P003",
    name: "mũ nam",
    price: 20000,
    category: {
      id: "C1",
      name: "Thời trang",
    },
  },
];

function getFinalPrice(Product: Product) {
  if (Product.discount ) {
    return Product.price * (1 - Product.discount / 100);
  }
  return Product.price
}
function printProductInfo(Product: Product) {
    console.log(`ten: ${Product.name}`);
    console.log(`Gia goc: ${Product.price}`);
    console.log(`gia sau giam: ${getFinalPrice(Product)}`);
    console.log(`ten: ${Product.category.name}`)
}
printProductInfo(listProduct[0]);
