
import { User } from "./User";
import { Product } from "./Product";

export class Customer extends User {

    constructor(
        userId: number,
        name: string,
        email: string
    ) {
        super(userId, name, email);
    }

    displayRole(): void {
        console.log("Role: Customer");
    }
    placeOrder(productName: string): void;

    placeOrder(productName: string, quantity: number): void;

    placeOrder(
        productName: string,
        quantity: number,
        couponCode: string
    ): void;

    placeOrder(
        productName: string,
        quantity: number = 1,
        couponCode?: string
    ): void {

        console.log("\n----- Order Details -----");
        console.log("Product:", productName);
        console.log("Quantity:", quantity);

        if (couponCode) {
            console.log("Coupon Code:", couponCode);
        }

        console.log("Order placed successfully!");
    }

    viewProducts(products: Product[]): void {
        console.log("\nAvailable Products:");

        products.forEach((product) => {
            product.displayProduct();
        });
    }
}
