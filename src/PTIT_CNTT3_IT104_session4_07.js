// Bài 8: lười đổi tên
function calculateOrderTotal(order) {
    var total = 0;
    for (var _i = 0, _a = order.items; _i < _a.length; _i++) {
        var item = _a[_i];
        total += item.product.price * item.quantity;
    }
    return total;
}
function printOrder(order) {
    console.log("\u0110\u01A1n h\u00E0ng: #".concat(order.orderId));
    console.log("Kh\u00E1ch h\u00E0ng: ".concat(order.customerName));
    console.log("S\u1EA3n ph\u1EA9m:");
    order.items.forEach(function (item) {
        var subtotal = item.product.price * item.quantity;
        console.log("- ".concat(item.product.name, " x ").concat(item.quantity, " \u2192 ").concat(subtotal.toLocaleString(), " VND"));
    });
    var total = calculateOrderTotal(order);
    console.log("T\u1ED5ng c\u1ED9ng: ".concat(total.toLocaleString(), " VND"));
    if (order.note) {
        console.log("Ghi ch\u00FA: ".concat(order.note));
    }
}
var testOrder = {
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
