// Domain/Value-Objects/SupplierAddress.ts
import { ManagerError } from "../../../common/errors/manager.error";

export class SupplierAddress {
    public value: string;

    constructor(value: string) {
        this.value = value;
        this.validate();
    }

    public validate() {
        if (!this.value || !this.value.trim()) {
            throw ManagerError.badRequest("No se ha ingresado la dirección del proveedor");
        }
    }
}