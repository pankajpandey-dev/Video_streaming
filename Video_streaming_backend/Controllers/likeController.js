import  prisma  from "../DB/db.config.js";

export const fetchlike=async(req,res)=>{
    const likes = await prisma.like.findMany({})

    return res.json({status:200,data:likes})
}

export const showlike = async (req,res) =>{
    const like_id = req.params.id;

    const comments =await prisma.like.findfirst({
        where: {
            id:Number(like_id)
        }
    })

    return res.json({status:200,data:like})
}

export const createlike = async (req,res) =>{
    const {user_id,post_id,like} = req.body

    const newlike = await prisma.like.create({
        data:{
            user_id:Number(user_id),
            post_id:Number(post_id),
            like:like
        }
    })
    return res.json({
        status:200,data:newlike,msg:"Like is created succesfully"
    })
}

export const updatelike = async (req,res) =>{
    const like_id = req.params.id;
    const {like} =req.body

    await prisma.like.update({
        where:{
            id:Number(like_id)
        },
        data:{
            like,
        }
    })
    return res.json({
        status:200,msg:"Like is updated successfully"
    })
}

export const deletelike = async (req,res) =>{
    const like_id=req.params.id;
    const {like}=req.body;

    await prisma.like.delete({
        where:{
            id:Number(like_id)
        }
    })
    return res.json({
        status:200,msg:"Like is deleted succesfully"
    })
}

