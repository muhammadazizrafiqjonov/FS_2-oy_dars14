import pool from "../db/config.js"


const get  = async(req,res) => {
    const posts = await pool.query("select * from posts")

    res.status(200).json({
        status:200,
        data:posts.rows
    })
}

const post = async(req,res) => {
    const {title, description, userId} = req.body
    await pool.query("insert into posts(title, description, userId) values( $1,$2, $3)", [title, description, userId])

    res.status(201).json({
        status:201,
        message: "Post successfully created"
    })

}

const Delete = async(req,res) => {
    const {id} = req.params

    await pool.query("delete from posts where id = $1", [id])

    res.status(200).json({
        status:200,
        message:"Post successfully deleted"
    })
}

const put = async(req,res) => {
    const {id} = req.params
    const {title, description, userId} = req.body
   
    
    await pool.query("update posts set title = $1, description = $2, userId = $3 where id = $4",[title, description, userId, id])

    res.status(200).json({
        status:200,
        message:"Post successfully updated"
    })
}

export default {
    get,
    post,
    Delete,
    put
}