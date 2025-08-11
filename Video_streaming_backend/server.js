import "dotenv/config";
import express from 'express';
import router from "./routes/user/Index.js";

const app = express();
app.use(express.json());
app.use(express.urlencoded({extended:false}));

const PORT = process.env.PORT || 4000

app.get("/health",(req,res)=>{
    return res.send("OK");
})

app.use(router);


app.listen(PORT,()=> console.log(`Server is running on PORT:${PORT}`))