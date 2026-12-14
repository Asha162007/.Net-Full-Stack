"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Required = Required;
function Required(target, propertyKey) {
    const storageKey = Symbol(propertyKey);
    Object.defineProperty(target, propertyKey, {
        get: function () {
            return this[storageKey];
        },
        set: function (value) {
            if (value === undefined || value === null || value === "") {
                console.log(propertyKey + " is required!");
            }
            else {
                console.log(propertyKey + " validation successful");
            }
            this[storageKey] = value;
        },
        enumerable: true,
        configurable: true
    });
}
