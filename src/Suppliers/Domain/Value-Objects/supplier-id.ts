// Domain/Value-Objects/SupplierId.ts
import { ManagerError } from "../../../common/errors/manager.error";

export class SupplierId {
    public value: string | number;

    constructor(value: string | number) {
        this.value = value;
        this.validate();
    }

    public validate() {
        if (this.value === undefined || this.value === null || String(this.value).trim() === "") {
            throw ManagerError.badRequest("No se ha ingresado el ID del proveedor");
        }
    }
}