import { ManagerError } from "../../../common/errors/manager.error"


export class EmployeeNotes {
         public value: string
         constructor(

                  value:string
         ){
                  this.value = value
                  this.validate()

         }

         public validate(){
                  if (!this.value) throw ManagerError.badRequest("Contenido Vacio")
         
         }
}