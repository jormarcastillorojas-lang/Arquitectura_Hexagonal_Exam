import { EmployeeBirthDate } from "./birth-date"
import { EmployeeCreatedAt } from "./employee.created-at"
import { EmployeeId } from "./employee-id"
import { EmployeFirstName } from "./first-name"
import { EmployeLastName } from "./last-name"
import { EmployeeNotes } from "./notes"
import { EmployeePhoto } from "./photos"


export class Employees {
         public employeeid: EmployeeId
         public lastName: EmployeLastName
         public firstName : EmployeFirstName
         public birthDate: EmployeeBirthDate
         public notes: EmployeeNotes
         public photos: EmployeePhoto
         public createAt:EmployeeCreatedAt

         constructor(

          employeeid: EmployeeId,
          lastName: EmployeLastName,
          firstName : EmployeFirstName,
          birthDate: EmployeeBirthDate,
          notes: EmployeeNotes,
          photos:EmployeePhoto,
          createdAt:EmployeeCreatedAt
         ){
                  this.employeeid= employeeid
                  this.lastName= lastName
                  this.firstName= firstName
                  this.birthDate= birthDate
                  this.notes= notes
                  this.photos= photos
                  this.createAt= createdAt
          
         }

         public maptoPrimitive(){
                  return{
                  employeeid: this.employeeid.value,
                  lastName: this.lastName.value,
                  firstName : this.firstName.value,
                  birthDate: this.birthDate.value,
                  notes: this.notes,
                  photos: this.photos,
                  createAt: this.createAt
                  }
         }
}