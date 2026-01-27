import { Router } from "express";
import { createForm, getLastForm } from "../controllers/form.js";
const formRoute = Router();

formRoute.post("/add", createForm);
formRoute.get("/get-last-form",getLastForm)

export default formRoute;
