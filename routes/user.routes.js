import { Router } from "express";
import { registerUser } from "../controllers/user.controller.js";

//for files we need to upload the multer middleware

import {upload} from "../middlewares/multer.middleware.js"

const router=Router()

router.route("/register").post(upload.fields([
  {
    name: "avatar",
    maxcount:1
  },
  {
    name: "coverImage",
    maxcount : 1
  }
])),(registerUser)

export default router;