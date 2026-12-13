import { SignInUseCase } from "./auth/application/use-cases/sign-in.use-case";
import { SignUpUseCase } from "./auth/application/use-cases/sign-up.use-case";
import { AuthController } from "./auth/infrastructure/adapters/input/controllers/auth.controller";
import { AuthRoute } from "./auth/infrastructure/adapters/input/routes/auth.route";
import { MongoDB } from "./common/databases/mongodb/mongo-config";
import { BcryptPasswordHasherAdapter } from "./common/infrastructure/adapters/output/security/bcrypt-password-hasher.adapter";
import { JwtGenerateAdapter } from "./common/infrastructure/adapters/output/security/jwt-generate.adapter";
import { FactoryRoute } from "./factory-route";
import { AppServer } from "./server";
import { CreateUserUseCase } from "./user/application/uses-cases/create-user.use-case";
import { DeleteUserUseCase } from "./user/application/uses-cases/delete-user.use-case";
import { FindAllUsersUseCase } from "./user/application/uses-cases/find-all-users.use-case";
import { FindOneUserByEmailUseCase } from "./user/application/uses-cases/find-one-user-by-email.use-case";
import { FinOneUserByIdUseCase } from "./user/application/uses-cases/find-one-user-by-id.use-case";
import { UpdateUserUseCase } from "./user/application/uses-cases/update-user.use-case";
import { UserController } from "./user/infrastructure/adapters/input/controllers/user.controller";
import { UserRoute } from "./user/infrastructure/adapters/input/routes/user.route";
import { InMemoryUserRepository } from "./user/infrastructure/adapters/output/persistence/in-memory/in-memory-user.repository";
import { MongoUserRepository } from "./user/infrastructure/adapters/output/persistence/mongo/mongo-user.repository";
import { CreateEmployeeUseCase } from "./Employees/application/Use-Cases/create-employee.use-case";
import { UpdateEmployeeUseCase } from "./Employees/application/Use-Cases/update-employee.use-case";
import { DeleteEmployeeUseCase } from "./Employees/application/Use-Cases/delete-employee.uses-case";
import { EmployeedController } from "./Employees/infrastructure/Adapters/Input/controllers/employeed.controller";
import { EmployeeRoute } from "./Employees/infrastructure/Adapters/Input/Routes/employee.routes";
import { MongoEmployeedRepository } from "./Employees/infrastructure/Adapters/Output/persistence/mongo/Mongo.employeed.repository";
import { CustomerRoute } from "./customers/infrastructure/adapters/input/routes/customer.routes";
import { CustomerController } from "./customers/infrastructure/adapters/input/controllers/customer.controller";
import { CreateCustomerUseCase } from "./customers/application/use-cases/create-customer.use-case";
import { MongoCustomerRepository } from "./customers/infrastructure/adapters/output/persistence/mongo/mongo.customer.repository";
import { UpdateCustomerUseCase } from "./customers/application/use-cases/update-customer.use-case";
import { DeleteCustomerUseCase } from "./customers/application/use-cases/delete-customer.use-case";
import { FindAllCustomersUseCase } from "./customers/application/use-cases/find-all-customer.use-case";
import { FinOneCustomerByIdUseCase } from "./customers/application/use-cases/find-one-customer-by-id.use-case";
import { CreateSupplierUseCase } from "./Suppliers/application/use-cases/create-supplier.use-case";
import { UpdateSupplierUseCase } from "./Suppliers/application/use-cases/update-supplier.use-case";
import { DeleteSupplierUseCase } from "./Suppliers/application/use-cases/delete-supplier.use-case";
import { FindAllSuppliersUseCase } from "./Suppliers/application/use-cases/find-all-supplier.use-case";
import { FinOnesupplierByIdUseCase } from "./Suppliers/application/use-cases/find-one-supplier-by-id.use-case";
import { SupplierController } from "./Suppliers/infrastructure/adapters/input/controllers/supplier.controller";
import { SupplierRoute } from "./Suppliers/infrastructure/adapters/input/routes/supplier.routes";
import { MongoSupplierRepository } from "./Suppliers/infrastructure/adapters/output/persistence/mongo/mongo.supplier.repository";

const inMemoryUserRepository = new InMemoryUserRepository()
const mongoUserRepository = new MongoUserRepository()
const mongoEmployeeRepository= new MongoEmployeedRepository()
const mongoCustomerRepository = new MongoCustomerRepository()
const mongoSupplierRepository = new MongoSupplierRepository()

const bcryptPasswordHasherAdapter = new BcryptPasswordHasherAdapter();
const jwtGenerateAdapter = new JwtGenerateAdapter();

//* Use Case (User)
const createUserUseCase = new CreateUserUseCase(mongoUserRepository, bcryptPasswordHasherAdapter);
const updateUserUseCase = new UpdateUserUseCase(mongoUserRepository);
const deleteUserUseCase = new DeleteUserUseCase(mongoUserRepository);
const findOneUserByIdUseCase = new FinOneUserByIdUseCase(mongoUserRepository);
const findOneUserByEmailUseCase = new FindOneUserByEmailUseCase(mongoUserRepository);
const findAllUsersUseCase = new FindAllUsersUseCase(mongoUserRepository);

//* Use Case (Auth)
const signInUseCase = new SignInUseCase(mongoUserRepository, bcryptPasswordHasherAdapter, jwtGenerateAdapter)
const signUpUseCase = new SignUpUseCase(mongoUserRepository, bcryptPasswordHasherAdapter)

//* Use Case(Employee)
const createEmployeeUsercase= new CreateEmployeeUseCase(mongoEmployeeRepository)
const updateEmployeeUsercase= new UpdateEmployeeUseCase(mongoEmployeeRepository)
const deleteEmployeUsercase= new DeleteEmployeeUseCase(mongoEmployeeRepository)

//* Use Case (Customer)
const createCustomerUseCase = new CreateCustomerUseCase(mongoCustomerRepository);
const updateCustomerUseCase = new UpdateCustomerUseCase(mongoCustomerRepository);
const deleteCustomerUseCase = new DeleteCustomerUseCase(mongoCustomerRepository);
const findAllCustomerUseCase = new FindAllCustomersUseCase(mongoCustomerRepository);
const findOneCustomerByIdUseCase = new FinOneCustomerByIdUseCase(mongoCustomerRepository)

const createSupplierUseCase = new CreateSupplierUseCase(mongoSupplierRepository);
const updateSupplierUseCase = new UpdateSupplierUseCase(mongoSupplierRepository);
const deleteSupplierUseCase = new DeleteSupplierUseCase(mongoSupplierRepository);
const findAllSupplierUseCase = new FindAllSuppliersUseCase(mongoSupplierRepository);
const findOneSupplierByIdUseCase = new FinOnesupplierByIdUseCase(mongoSupplierRepository)




//* Controllers (User)
const userController = new UserController(
    createUserUseCase,
    updateUserUseCase,
    deleteUserUseCase,
    findOneUserByIdUseCase,
    findOneUserByEmailUseCase,
    findAllUsersUseCase,
)
//* Controllers (Auth)
const authController = new AuthController(
    signInUseCase,
    signUpUseCase
)

//* Controllers (Employees)
const employeeController = new EmployeedController(
    createEmployeeUsercase,
    updateEmployeeUsercase,
    deleteEmployeUsercase
)

//* Controllers (Customer)
const customerController = new CustomerController(
    createCustomerUseCase,
    updateCustomerUseCase,
    deleteCustomerUseCase,
    findOneCustomerByIdUseCase,
    findAllCustomerUseCase
    

)

const supplierController = new SupplierController(
    createSupplierUseCase,
    updateSupplierUseCase,
    deleteSupplierUseCase,
    findOneSupplierByIdUseCase,
    findAllSupplierUseCase
    

)


//* Routes (User)
const userRoute = new UserRoute(userController);

//* Routes (Auth)
const authRoute = new AuthRoute(authController);

//* Routes (Customers)
const customerRoute = new CustomerRoute(customerController)

//*Routes (Employees)
const employeeRoute = new EmployeeRoute(employeeController)

const supplierRoute = new SupplierRoute(supplierController)


const factory = new FactoryRoute(userRoute, authRoute,employeeRoute,customerRoute,supplierRoute);

export const mongoDB = new MongoDB({
    uri: "mongodb://root:example@localhost:27017/",
    dbName: "hexagono"
});


export const server = new AppServer({ port: 3000, router: factory.router });




