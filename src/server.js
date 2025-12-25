import express from "express"
import {config} from "dotenv"
import { UsersRouters, PostsRouters } from "./routers/index.js"
config()

const server = express()
server.use(express.json())
// console.log("salom")

server.use("/users",UsersRouters)
server.use("/posts",PostsRouters)

server.listen(process.env.PORT, () => console.log("Server is running on port:", process.env.PORT))


// users uchun sample : 
//  "name":"ali",
//  "age":26,
//  "phone":"9981564232",
//  "email":"ali@gmail.com",
//  "password":123456

//  posts uchun sample : 
