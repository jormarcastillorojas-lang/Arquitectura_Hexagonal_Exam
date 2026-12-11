export class UpdateEmployeeRequest {
         constructor(
                  public id:string,
                  public LastName: string,
                  public FirtsName: string,
                  public BirthDate: string,
                  public Notes: string,
                  public CreatedAt:Date
         ){}

         static validate( data: { [key: string]: any } ): [string | undefined, UpdateEmployeeRequest| undefined] {
                  const { id,LastName,FirtsName,BirthDate,Notes,CreatedAt} = data;

                  if (!id) return ["Missing LastName", undefined];
                  if (!LastName) return ["Missing LastName", undefined];
                  if (!FirtsName) return ["Missing FirstName", undefined];
                  if (!BirthDate) return ["Missing LastName", undefined];
                  if (!Notes) return ["Missing LastName", undefined];
                  if (!CreatedAt) return ["Missing LastName", undefined];
                  // if () return ["Description too short", undefined];

                  return [undefined, new UpdateEmployeeRequest(id,LastName, FirtsName,BirthDate,Notes,CreatedAt)];
         }
}