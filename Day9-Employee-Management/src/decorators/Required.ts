export function Required(target: any, propertyKey: string) {

    const storageKey = Symbol(propertyKey);

    Object.defineProperty(target, propertyKey, {
        get: function () {
            return this[storageKey];
        },

        set: function (value: any) {

            if (value === undefined || value === null || value === "") {
                console.log(propertyKey + " is required!");
            } else {
                console.log(propertyKey + " validation successful");
            }

            this[storageKey] = value;
        },

        enumerable: true,
        configurable: true
    });
}