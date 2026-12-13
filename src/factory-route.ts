import { Router } from "express"
import { UserRoute } from "./user/infrastructure/adapters/input/routes/user.route";
import { AuthRoute } from "./auth/infrastructure/adapters/input/routes/auth.route";
import { EmployeeRoute } from "./Employees/infrastructure/Adapters/Input/Routes/employee.routes";
import { CustomerRoute } from "./customers/infrastructure/adapters/input/routes/customer.routes";
import { SupplierRoute } from "./Suppliers/infrastructure/adapters/input/routes/supplier.routes";
export class FactoryRoute {
    constructor(
        private readonly userRoute: UserRoute,
        private readonly authRoute: AuthRoute,
        private readonly employeesRoute: EmployeeRoute,
        private readonly customerRoute: CustomerRoute,
        private readonly supplierRoute: SupplierRoute
    ) { }

    get router() {
        const router = Router();

        router.use("/users", this.userRoute.router);
        router.use("/auth", this.authRoute.router);
        router.use("/employees",this.employeesRoute.router)
        router.use("/customer",this.customerRoute.router)
        router.use("/supplier",this.supplierRoute.router)
        return router;
    }
}