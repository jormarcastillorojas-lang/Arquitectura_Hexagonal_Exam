import { ManagerError } from "../../../common/errors/manager.error"


export class EmployeFirstName {
         public value: string
         constructor(

                  value:string
         ){
                  this.value = value
                  this.validate()

         }

         public validate(){
                  if (!this.value) throw ManagerError.badRequest("No se ha ingresado el nombre")
                  if (this.value.length>15) throw ManagerError.badRequest("el Nombre es muy Largo")
                  if (this.value.length<4) throw ManagerError.badRequest("Nombre muy Corto")
         }
}