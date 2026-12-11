import { EmployeeBirthDate } from "./BirthDate"
import { EmployeeCreatedAt } from "./Employee.created-at"
import { EmployeeId } from "./Employee-id"
import { EmployeFirstName } from "./FirstName"
import { EmployeLastName } from "./LastName"
import { EmployeeNotes } from "./Notes"


export class Employees {
         public EmployeeID: EmployeeId
         public LastName: EmployeLastName
         public FirstName : EmployeFirstName
         public BirthDate: EmployeeBirthDate
         public Notes: EmployeeNotes
         public CreateAt:EmployeeCreatedAt
         constructor(

          EmployeeID: EmployeeId,
          LastName: EmployeLastName,
          FirstName : EmployeFirstName,
          BirthDate: EmployeeBirthDate,
          Notes: EmployeeNotes,
          CreatedAt:EmployeeCreatedAt
         ){
                  this.EmployeeID= EmployeeID
                  this.LastName= LastName
                  this.FirstName= FirstName
                  this.BirthDate= BirthDate
                  this.Notes= Notes
                  this.CreateAt= CreatedAt
          
         }

         public maptoPrimitive(){
                  return{
                  EmployeeID: this.EmployeeID.value,
                  LastName: this.LastName.value,
                  FirstName : this.FirstName.value,
                  BirthDate: this.BirthDate.value,
                  Notes: this.Notes,
                  CreateAt: this.CreateAt
                  }
         }
}