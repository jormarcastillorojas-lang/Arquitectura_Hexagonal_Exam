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

        if(!customerName) return ["customername es requerido", undefined];
        if(!contactName) return ["contactname es requerido", undefined];
        if(!address) return ["address es requerido", undefined];
        if(!country) return ["country es requerido", undefined];
        if(!city) return ["city es requerido", undefined];
        if(!postalCode) return ["postalCode es requerido", undefined];
        if(!createdAt) return ["createAt es requerido", undefined];

        return [undefined, new CreateCustomerRequest(customerName,contactName,address,country,city,postalCode,createdAt)]
    }

}