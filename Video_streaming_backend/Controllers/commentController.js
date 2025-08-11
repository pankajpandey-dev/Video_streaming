import prisma from "../DB/db.config.js";

export const fetchComment = async (req,res) => {
    const comments = await prisma.comment.findMany({})

    return res.json({status:200, data:comments})
}

export const showComment = async (req,res) => {
    const comment_id = req.params.id;
    
    const comments = await prisma.comment.findFirst({
        where:{
            id:Number(comment_id)
        }
    })

    return res.json({status:200, data:comments})
}

export const createComment = async (req,res) => {
    const {user_id, post_id, comment} = req.body

    const newComment = await prisma.comment.create({
        data:{
            user_id:Number(user_id),
            post_id:Number(post_id),
            comment:comment
        }
    })
    return res.json({
        status:200,data:newComment,msg:"Comment is created Succesfully"
    })
}

export const updateComment = async (req,res) => {
    const comment_id = req.params.id;
    const {comment}= req.body;

    await prisma.comment.update({
        where:{
            id:Number(comment_id)
        },
        data:{
            comment,
        }
    })
    return res.json({
        status:200,msg:"Comment is updated successfully"
    })
}


export const deleteCommnet = async (req,res) => {
    const comment_id = req.params.id

    await prisma.comment.delete({
        where:{
            id:Number(comment_id),
        }
    })

    return res.json({
        status:200 , msg: "Comment is deleted successfully"
    })
}