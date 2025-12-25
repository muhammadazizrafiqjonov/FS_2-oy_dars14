import express from "express"
import PostsController from "../controllers/posts.js"

const router = express.Router()

router
    .get("/all", PostsController.get)
    .post("/create", PostsController.post)
    .delete("/delete/:id",PostsController.Delete)
    .put("/update/:id", PostsController.put)

export default router