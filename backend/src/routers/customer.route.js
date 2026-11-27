import express from "express";
import CustomerController from "../controllers/customer.contoller.js";

const customerRouter = express.Router();

customerRouter.post("/", CustomerController.create);
customerRouter.get("/", CustomerController.findAllCustomers);

export default customerRouter;
