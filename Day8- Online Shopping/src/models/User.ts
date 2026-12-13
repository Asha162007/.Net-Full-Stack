export abstract class User {
    constructor(
        public userId: number,
        public name: string,
        public email: string
    ) {}

    // Abstract method
    abstract displayRole(): void;

    // Concrete method
    login(): void {
        console.log(`${this.name} logged in successfully.`);
    }
}
