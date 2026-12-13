import { User } from "./User";
import { Product } from "./Product";
import { ProductOperations } from "../interfaces/ProductOperations";

export class Admin extends User implements ProductOperations {

    protected products: Product[] = [];

    constructor(
        userId: number,
        name: string,
        email: string
    ) {
        super(userId, name, email);
    }

    displayRole(): void {
        console.log("Role: Admin");
    }
    addProduct(product?: Product): void {
        if (!product) {
            console.log("Please provide a product to add.");
            return;
        }

        this.products.push(product);
        console.log("Product added successfully!");
    }
    updateProduct(productId?: number, newPrice?: number): void {
        const product = this.products.find(
            (p) => p.getProductId() === productId
        );

        if (product && newPrice !== undefined) {
            product.setPrice(newPrice);
            console.log("Product updated successfully!");
        } else {
            console.log("Product not found or price missing.");
        }
    }

    deleteProduct(productId?: number): void {
        const index = this.products.findIndex(
            (p) => p.getProductId() === productId
        );

        if (index !== -1) {
            this.products.splice(index, 1);
            console.log("Product deleted successfully!");
        } else {
            console.log("Product not found.");
        }
    }

    getProducts(): Product[] {
        return this.products;
    }
}
