// Domain/Value-Objects/SupplierName.ts
import { ManagerError } from "../../../common/errors/manager.error";

export class SupplierName {
    public value: string;

    constructor(value: string) {
        this.value = value;
        this.validate();
    }

    public validate() {
        if (!this.value || !this.value.trim()) {
            throw ManagerError.badRequest("No se ha ingresado el nombre del proveedor");
        }
    }
}