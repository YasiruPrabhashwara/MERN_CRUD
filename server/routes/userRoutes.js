import express from "express"

import { create, deleteUser, getAllUsers, getUserById, Update } from "../controller/userController.js"

const route = express.Router();

route.post("/user",create)
route.get("/users",getAllUsers)
route.get("/user/:id",getUserById)
route.put("/update/user/:id",Update)
route.delete("/delete/user/:id",deleteUser)

export default route;