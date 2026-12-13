// Domain/Value-Objects/SupplierContactName.ts
import { ManagerError } from "../../../common/errors/manager.error";

export class SupplierContactName {
    public value: string;

    constructor(value: string) {
        this.value = value;
        this.validate();
    }

    public validate() {
        if (!this.value || !this.value.trim()) {
            throw ManagerError.badRequest("No se ha ingresado el nombre de contacto del proveedor");
        }
    }
}