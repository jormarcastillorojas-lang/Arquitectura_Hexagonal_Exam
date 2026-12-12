export class EmployeeResponse{
         constructor(
                  public lastName: string,
                  public firstName: string,
                  public birthDate: string,
                  public notes: string,
                  public createdAt:Date
         ){

         }
}