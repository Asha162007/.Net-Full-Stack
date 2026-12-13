export namespace ShoppingUtils {

    export function calculateDiscount(
        price: number,
        discountPercentage: number
    ): number {

        return price * discountPercentage / 100;
    }

    export function calculateTotal(
        price: number,
        quantity: number,
        discount: number = 0
    ): number {

        return (price * quantity) - discount;
    }

    export function generateOrderId(): string {
        return "ORD" + Date.now();
    }
}
