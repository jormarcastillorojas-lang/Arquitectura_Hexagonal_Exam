export class CreateCustomerRequest {


    constructor(
        public customerName: string,
        public contactName: string,
        public address: string,
        public country: string,
        public city: string,
        public postalCode: string,
        public createdAt: Date,
    ) { }

    static validate(data: { [key: string]: any }): [string | undefined, CreateCustomerRequest | undefined] {
        const { customerName, contactName, address,country,city,postalCode,createdAt } = data;
        

       // 1. customerName
        if (!customerName) return ["customerName es requerido", undefined];
        if (typeof customerName !== "string") return ["customerName debe ser un texto", undefined];
        if (customerName.trim().length < 2) return ["customerName debe tener al menos 2 caracteres", undefined];

        // 2. contactName
        if (!contactName) return ["contactName es requerido", undefined];
        if (typeof contactName !== "string") return ["contactName debe ser un texto", undefined];
        if (contactName.trim().length < 2) return ["contactName debe tener al menos 2 caracteres", undefined];

        // 3. address
        if (!address) return ["address es requerido", undefined];
        if (typeof address !== "string") return ["address debe ser un texto", undefined];
        if (address.trim().length < 5) return ["address debe tener al menos 5 caracteres", undefined];

        // 4. country
        if (!country) return ["country es requerido", undefined];
        if (typeof country !== "string") return ["country debe ser un texto", undefined];
        if (country.trim().length < 2) return ["country debe tener al menos 2 caracteres", undefined];

        // 5. city
        if (!city) return ["city es requerido", undefined];
        if (typeof city !== "string") return ["city debe ser un texto", undefined];
        if (city.trim().length < 2) return ["city debe tener al menos 2 caracteres", undefined];

        // 6. postalCode
        if (!postalCode) return ["postalCode es requerido", undefined];
        if (typeof postalCode !== "string") return ["postalCode debe ser un texto", undefined];
        if (postalCode.trim().length === 0) return ["postalCode no puede estar vacío", undefined];

        // 7. createdAt (validación y conversión a Date)
        if (!createdAt) return ["createdAt es requerido", undefined];

        return [undefined, new CreateCustomerRequest(customerName,contactName,address,country,city,postalCode,createdAt)]
    }

}