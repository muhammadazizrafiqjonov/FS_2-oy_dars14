import express from "express"
import UsersController from "../controllers/users.js"

const router = express.Router()

router
    .get("/all", UsersController.get)
    .post("/create", UsersController.post)
    .delete("/delete/:id",UsersController.Delete)
    .put("/update/:id", UsersController.put)

export default router