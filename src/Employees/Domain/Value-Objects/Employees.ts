import { EmployeeBirthDate } from "./BirthDate"
import { EmployeeCreatedAt } from "./Employee.created-at"
import { EmployeeId } from "./Employee-id"
import { EmployeFirstName } from "./FirstName"
import { EmployeLastName } from "./LastName"
import { EmployeeNotes } from "./Notes"
import { EmployeePhoto } from "./Photos"


export class Employees {
         public EmployeeID: EmployeeId
         public LastName: EmployeLastName
         public FirstName : EmployeFirstName
         public BirthDate: EmployeeBirthDate
         public Notes: EmployeeNotes
         public Photos: EmployeePhoto
         public CreateAt:EmployeeCreatedAt

         constructor(

          EmployeeID: EmployeeId,
          LastName: EmployeLastName,
          FirstName : EmployeFirstName,
          BirthDate: EmployeeBirthDate,
          Notes: EmployeeNotes,
          Photos:EmployeePhoto,
          CreatedAt:EmployeeCreatedAt
         ){
                  this.EmployeeID= EmployeeID
                  this.LastName= LastName
                  this.FirstName= FirstName
                  this.BirthDate= BirthDate
                  this.Notes= Notes
                  this.Photos= Photos
                  this.CreateAt= CreatedAt
          
         }

         public maptoPrimitive(){
                  return{
                  EmployeeID: this.EmployeeID.value,
                  LastName: this.LastName.value,
                  FirstName : this.FirstName.value,
                  BirthDate: this.BirthDate.value,
                  Notes: this.Notes,
                  Photos: this.Photos,
                  CreateAt: this.CreateAt
                  }
         }
}