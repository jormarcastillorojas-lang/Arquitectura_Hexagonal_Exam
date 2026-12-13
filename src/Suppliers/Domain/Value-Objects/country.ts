// Domain/Value-Objects/SupplierCountry.ts
import { ManagerError } from "../../../common/errors/manager.error";

export class SupplierCountry {
    public value: string;

    constructor(value: string) {
        this.value = value;
        this.validate();
    }

    public validate() {
        if (!this.value || !this.value.trim()) {
            throw ManagerError.badRequest("No se ha ingresado el país del proveedor");
        }
    }
}