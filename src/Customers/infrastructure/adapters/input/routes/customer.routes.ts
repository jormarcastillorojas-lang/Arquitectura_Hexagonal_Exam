import { Router } from "express";
import { CustomerController } from "../controllers/customer.controller";




export class CustomerRoute{
         constructor(
                  private readonly customerController:CustomerController
         ){}

         get router() {
                 const router = Router();
         
                 router.post("/", this.customerController.createCustomer);
                 router.put("/:id", this.customerController.updateCustomer);
                 router.delete("/:id", this.customerController.deleteCustomer);
                 router.get("/:id", this.customerController.findOneCustomerById);
                 router.get("/", this.customerController.findAllCustomer);
                 
         
                 return router;
             }
}