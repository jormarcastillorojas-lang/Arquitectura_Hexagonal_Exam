import { ManagerError } from "../../../common/errors/manager.error"


export class EmployeeBirthDate {
         public value:string
         constructor(

                  value:string
         ){
                  this.value = value
                  this.validate()

         }

         public validate(){
                  if (!this.value) throw ManagerError.badRequest("No se ha ingresado el nombre")
                  // if (this.value.trim()) throw ManagerError.badRequest("No se ha ingresado el nombre")
         }
}