const router = require("express").Router()
const {signin, signup, getuser, signout} = require("../controllers/auth.controller")

const multer = require("multer")
const storage = multer.diskStorage({
    destination: (req, res, cb) =>{
        cb(null, 'uploads/')
    },
    filename: (req, file, cb)=> {
        cb(null,  Date.now() + '-' + file.originalname)
    }
})
const upload = multer({storage: storage})

router.post("/signin",  signin)
router.post("/signup", upload.single("profilePic"), signup)
router.get("/signout", signout)
router.get("/user", getuser)
module.exports = router