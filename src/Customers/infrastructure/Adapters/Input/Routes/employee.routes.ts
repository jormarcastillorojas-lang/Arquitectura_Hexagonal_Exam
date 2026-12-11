import { Router } from "express";
import { EmployeedController } from "../controllers/employeed.controller";



export class EmployeeRoute{
         constructor(
                  private readonly employeedController:EmployeedController
         ){}

         get router() {
                 const router = Router();
         
                 router.post("/", this.employeedController.create);
                 router.put("/", this.employeedController.update);
                 router.delete("/:id", this.employeedController.delete);
                 
         
                 return router;
             }
}