import { ManagerError } from "../../../common/errors/manager.error"


export class EmployeLastName {
         public value: string
         constructor(

                  value:string
         ){
                  this.value = value
          
                  this.validate()
         }

         public validate(){
                  if (!this.value) throw ManagerError.badRequest("No se ha ingresado el Apellido")
                  if (this.value.length>10) throw ManagerError.badRequest("el Apellido es muy Largo")
                  if (this.value.length<4) throw ManagerError.badRequest("Apellido muy Corto")
         }
}