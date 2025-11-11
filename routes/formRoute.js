import { Router } from "express";
import { createForm } from "../controllers/form.js";
const formRoute = Router();

formRoute.post("/add", createForm);

export default formRoute;
