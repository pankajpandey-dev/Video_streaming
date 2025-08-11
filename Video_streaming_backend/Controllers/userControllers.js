import prisma  from "../DB/db.config.js";


export const fetchUser = async (req, res) =>{
    const users = await prisma.user.findMany({
        include:{
            post:true,
            comment:true
        }
    });

    return res.json({status:200, data:users})

}

export const showUser = async (req, res) => {
    const userId = req.params.id;

    const users = await prisma.user.findFirst({
        where:{
            id:Number(userId)
        }
    })
    return res.json({status:200 , data:users})
}




export const createUser = async (req , res) =>{
    const {name, email, password} = req.body

    const findUser = await prisma.user.findFirst({
        where: {
            email: email,
        }
    })

    if(findUser){
        return res.json({status:400, message:"Email is already taken . Please choose another"})
    }

    const newUser = await prisma.user.create({
        data:{
            name:name,
            email:email,
            password:password
        }
    })

    return res.json({
        status:200, data:newUser, message:"User is succesfully created!!"
    })

}

export const updateUser =async (req, res) =>{
    const UserId = req.params.id;
    const {name,email,password} = req.body;

    await prisma.user.update({
        where:{
            id:Number(UserId)
        },
        data:{
            name,
            password,
            email
        }
    })

    return res.json({
        status:200 , msg:"User is updated Succesfully"
    })

 }

 export const deleteUser = async (req,res) => {
    const userId = req.params.id;
    
    await prisma.user.delete({
        where:{
            id:Number(userId)
        }
    })
    return res.json({
        status:200 , msg:"User is deleted Succesfully"
    })
 }
