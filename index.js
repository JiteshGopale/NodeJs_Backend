import express from "express"
import dotenv from "dotenv"
import multer from "multer"

dotenv.config();

const app = express();

const PORT=4000;

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, "./uploads"),
    filename : (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
})

const upload = multer({storage})

app.get('/',(req,res)=>{
    res.send(`Name is ${process.env.NAME}`)
})

app.post("/upload", upload.array("myFile",5),(req,res)=>{
    res.send({
        message: "File Uploaded Successfully",
        file: req.files,
        length : `${req.files.length}`
    })
})

app.listen(PORT,()=>{
    console.log(`Server listening on PORT no ${PORT}`)
})