import { Router } from "express"
import { UserRoute } from "./user/infrastructure/adapters/input/routes/user.route";
import { AuthRoute } from "./auth/infrastructure/adapters/input/routes/auth.route";
import { EmployeeRoute } from "./Employees/infrastructure/Adapters/Input/Routes/employee.routes";
export class FactoryRoute {
    constructor(
        private readonly userRoute: UserRoute,
        private readonly authRoute: AuthRoute,
        private readonly employeesRoute: EmployeeRoute,
    ) { }

    get router() {
        const router = Router();

        router.use("/users", this.userRoute.router);
        router.use("/auth", this.authRoute.router);
        router.use("/employees",this.employeesRoute.router)
        return router;
    }
}