import { Router } from "express";
import * as blogServices from "./blog.services.js";

const router  = Router()

router.post('/' , blogServices.addBlog)
router.delete('/soft/:id' , blogServices.softDeleteBlog )
router.delete('/hard/:id' , blogServices.harDeleteBlog )
router.patch("/restore/:id" , blogServices.restoreBlog)
router.get("/" , blogServices.getAllBlogs)
export default router