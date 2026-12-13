import { SupplierAddress } from "../Value-Objects/address";
import { SupplierCity } from "../Value-Objects/city";
import { SupplierContactName } from "../Value-Objects/contact-name";
import { SupplierCountry } from "../Value-Objects/country";
import { SupplierPhone } from "../Value-Objects/phone";
import { SupplierPostalCode } from "../Value-Objects/postal-code";
import { SupplierId } from "../Value-Objects/supplier-id";
import { SupplierName } from "../Value-Objects/supplier-name";
import { SupplierCreatedAt } from "../Value-Objects/supplier.created-at";

export class UpdateSupplierCommand {
    constructor(
        public supplierid: SupplierId,
        public supplierName: SupplierName,
        public contactName: SupplierContactName,
        public address: SupplierAddress,
        public city: SupplierCity,
        public postalCode: SupplierPostalCode,
        public country: SupplierCountry,
        public phone: SupplierPhone,
        public createdAt: SupplierCreatedAt
    ) {}
}