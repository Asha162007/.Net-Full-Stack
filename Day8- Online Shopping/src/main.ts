import { Product } from "./models/Product.js";
import { Customer } from "./models/Customer.js";
import { Admin } from "./models/Admin.js";
import { Storage } from "./generics/Storage.js";
import { ShoppingUtils } from "./utils/ShoppingUtils.js";
interface Order {
    orderId: string;
    customerName: string;
    productName: string;
    quantity: number;
    totalAmount: number;
}

const admin = new Admin(
    101,
    "Asha",
    "asha@gmail.com"
);

admin.login();
admin.displayRole();
const product1 = new Product(1, "Laptop", 50000);
const product2 = new Product(2, "Mobile", 20000);
const product3 = new Product(3, "Headphones", 2000);
console.log("\n===== ADMIN OPERATIONS =====");

admin.addProduct(product1);
admin.addProduct(product2);
admin.addProduct(product3);

admin.updateProduct(1, 45000);
admin.deleteProduct(3);

const products = admin.getProducts();
products.forEach((product) => {
    product.displayProduct();
});
const customer = new Customer(
    201,
    "Rithu",
    "rithu@gmail.com"
);

customer.login();
customer.displayRole();
customer.viewProducts(products);

customer.placeOrder("Laptop");
customer.placeOrder("Mobile", 2);
customer.placeOrder("Laptop", 1, "SAVE10");
const discount = ShoppingUtils.calculateDiscount(
    45000,
    10
);

const total = ShoppingUtils.calculateTotal(
    45000,
    1,
    discount
);

console.log("Discount: ₹" + discount);
console.log("Final Total: ₹" + total);

const orderId = ShoppingUtils.generateOrderId();

console.log("Order ID:", orderId);

const productStorage = new Storage<Product>();
const customerStorage = new Storage<Customer>();
const orderStorage = new Storage<Order>();
productStorage.addItem(product1);
productStorage.addItem(product2);

customerStorage.addItem(customer);
const order: Order = {
    orderId: orderId,
    customerName: customer.name,
    productName: "Laptop",
    quantity: 1,
    totalAmount: total
};
orderStorage.addItem(order);
console.log("\nStored Products:", productStorage.getAllItems());

console.log("\nStored Customers:", customerStorage.getAllItems());

console.log("\nStored Orders:", orderStorage.getAllItems());

