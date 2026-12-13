export class UpdateSupplierRequest {


    constructor(
        public supplierId: string,
        public supplierName: string,
        public contactName: string,
        public address: string,
        public country: string,
        public city: string,
        public postalCode: string,
        public phone: string,
        public createdAt: Date,
    ) { }

    static validate(data: { [key: string]: any }): [string | undefined, UpdateSupplierRequest | undefined] {
        const { supplierId, supplierName, contactName, address, country, city, postalCode, phone, createdAt } = data;

        // 1. supplierId
        if (!supplierId) return ["supplierId es requerido", undefined];
        if (typeof supplierId !== "string") return ["supplierId debe ser un texto", undefined];
        if (supplierId.trim().length === 0) return ["supplierId no puede estar vacío", undefined];

        // 2. supplierName
        if (!supplierName) return ["supplierName es requerido", undefined];
        if (typeof supplierName !== "string") return ["supplierName debe ser un texto", undefined];
        if (supplierName.trim().length < 2) return ["supplierName debe tener al menos 2 caracteres", undefined];

        // 3. contactName
        if (!contactName) return ["contactName es requerido", undefined];
        if (typeof contactName !== "string") return ["contactName debe ser un texto", undefined];
        if (contactName.trim().length < 2) return ["contactName debe tener al menos 2 caracteres", undefined];

        // 4. address
        if (!address) return ["address es requerido", undefined];
        if (typeof address !== "string") return ["address debe ser un texto", undefined];
        if (address.trim().length < 5) return ["address debe tener al menos 5 caracteres", undefined];

        // 5. country
        if (!country) return ["country es requerido", undefined];
        if (typeof country !== "string") return ["country debe ser un texto", undefined];
        if (country.trim().length < 2) return ["country debe tener al menos 2 caracteres", undefined];

        // 6. city
        if (!city) return ["city es requerido", undefined];
        if (typeof city !== "string") return ["city debe ser un texto", undefined];
        if (city.trim().length < 2) return ["city debe tener al menos 2 caracteres", undefined];

        // 7. postalCode
        if (!postalCode) return ["postalCode es requerido", undefined];
        if (typeof postalCode !== "string") return ["postalCode debe ser un texto", undefined];
        if (postalCode.trim().length === 0) return ["postalCode no puede estar vacío", undefined];

        if (!phone) return ["phone es requerido", undefined];
        if (typeof phone !== "string") return ["phone debe ser un texto", undefined];
        if (phone.trim().length === 0) return ["phone no puede estar vacío", undefined];

        // 8. createdAt (validación y conversión a Date)
        if (!createdAt) return ["createdAt es requerido", undefined];

        return [undefined, new UpdateSupplierRequest(supplierId, supplierName, contactName, address, country, city, postalCode, phone, createdAt)]
    }

}