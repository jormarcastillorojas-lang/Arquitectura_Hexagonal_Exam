import { ManagerError } from "../../../common/errors/manager.error";

export class CustomerCountry {
    public value: string;

    constructor(value: string) {
        this.value = value;
        this.validate();
        
    }

    public validate() {
        if (!this.value || String(this.value).trim()==="") {
            throw ManagerError.badRequest("No se ha ingresado el país");
        }
    }
}