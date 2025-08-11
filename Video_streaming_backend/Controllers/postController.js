import prisma from "../DB/db.config.js";

export const fetchPost = async (req,res) =>{
    const posts = await prisma.post.findMany({
        include:{
            comment:true,
        }
        
    })

    return res.json({status:200, data:posts})
}

export const showPost = async (req,res) => {
    const postid = req.params.id;

    const posts= await prisma.post.findFirst({
        where: {
            id : Number(postid)
        }
    })
    return res.json({status:200, data:posts})
}

export const createPost = async (req, res) => {
    const {user_id, title, description} = req.body

    await prisma.post.update({
        where:{
            id:Number(post_id)
        },
        data:{
            comment_count:{
                increment:1
            }
        }
    })

    const  newPost = await prisma.post.create({
        data:{
            user_id:Number(user_id),
            title:title,
            description:description
        }
    })

    return res.json({
        status:200, data:newPost, message:"Post is created succesfully"
    })
}

export const updatePost = async (req,res) =>{
    const post_id = req.params.id;
    const {title,description} = req.body;

    await prisma.post.update({
        where:{
            id:Number(post_id)
        },
        data:{
            title,
            description,
        },
    })
    return res.json({
        status:200,msg:"Post is updated succesfully"
    })
}

export const deletePost = async (req,res) => {
    const post_id = req.params.id

    await prisma.post.update({
        where:{
            id:Number(post_id)
        },
        data:{
            comment_count:{
                decrement:1
            }
        }
    })

    await prisma.post.delete({
        where:{
            id:Number(post_id)
        }
    })
    return res.json({
        status:200, msg:"Post is deleted successfully"
    })
}