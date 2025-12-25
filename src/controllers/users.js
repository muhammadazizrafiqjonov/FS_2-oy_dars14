import pool from "../db/config.js"


const get  = async(req,res) => {
    const users = await pool.query("select * from users")

    res.status(200).json({
        status:200,
        data:users.rows
    })
}

const post = async(req,res) => {
    const {name,age,phone,email,password} = req.body
    await pool.query("insert into users(name , age, phone, email, password) values( $1,$2, $3, $4, $5)", [name, age, phone, email, password])

    res.status(201).json({
        status:201,
        message: "User successfully created"
    })

}

const Delete = async(req,res) => {
    const {id} = req.params

    await pool.query("delete from users where id = $1", [id])

    res.status(200).json({
        status:200,
        message:"User successfully deleted"
    })
}

const put = async(req,res) => {
    const {id} = req.params
    const {name,age,phone,email,password} = req.body
   
    
    await pool.query("update users set name = $1, age = $2, phone = $3, email = $4, password = $5 where id = $6",[name, age, phone, email, password,id])

    res.status(200).json({
        status:200,
        message:"User successfully updated"
    })
}

export default {
    get,
    post,
    Delete,
    put
}