import { SupplierAddress } from "../../../../../Domain/Value-Objects/address";
import { SupplierCity } from "../../../../../Domain/Value-Objects/city";
import { SupplierContactName } from "../../../../../Domain/Value-Objects/contact-name";
import { SupplierCountry } from "../../../../../Domain/Value-Objects/country";
import { SupplierPhone } from "../../../../../Domain/Value-Objects/phone";
import { SupplierPostalCode } from "../../../../../Domain/Value-Objects/postal-code";
import { Supplier } from "../../../../../Domain/Value-Objects/supplier";
import { SupplierId } from "../../../../../Domain/Value-Objects/supplier-id";
import { SupplierName } from "../../../../../Domain/Value-Objects/supplier-name";
import { SupplierCreatedAt } from "../../../../../Domain/Value-Objects/supplier.created-at";


export class SupplierMapper {

    static toDomain( data: {[key: string]: any} ): Supplier{
        const { id, _id ,supplierName,contactName,address,city,postalCode,country,phone,createdAt } = data;
        return new Supplier(
            new SupplierId(id || _id),
            new SupplierName(supplierName),
            new SupplierContactName(contactName),
            new SupplierAddress(address),
            new SupplierCity(city),
            new SupplierPostalCode(postalCode),
            new SupplierCountry(country),
            new SupplierPhone(phone),
            new SupplierCreatedAt(createdAt),
        )
    }
}