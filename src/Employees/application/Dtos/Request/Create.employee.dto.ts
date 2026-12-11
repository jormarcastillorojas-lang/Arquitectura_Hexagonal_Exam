export class CreateEmployeeRequest {
         constructor(
                  public LastName: string,
                  public FirtsName: string,
                  public BirthDate: string,
                  public Notes: string,
                  public CreatedAt:Date
         ){}

         static validate( data: { [key: string]: any } ): [string | undefined, CreateEmployeeRequest | undefined] {
                  const { LastName,FirtsName,BirthDate,Notes,CreatedAt} = data;

                  if (!LastName) return ["Missing LastName", undefined];
                  if (!FirtsName) return ["Missing FirtsName", undefined];
                  if (!BirthDate) return ["Missing BirthDate", undefined];
                  if (!Notes) return ["Missing Notes", undefined];
                  if (!CreatedAt) return ["Missing CreatedAt", undefined];
                  // if () return ["Description too short", undefined];

                  return [undefined, new CreateEmployeeRequest(LastName, FirtsName,BirthDate,Notes,CreatedAt)];
         }
}