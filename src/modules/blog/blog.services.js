
import { Blog } from "../../db/models/blog.model.js";
import { User } from "../../db/models/user.model.js";

export const addBlog = async (req, res, next) => {
  try {
    const createdBlog = await Blog.create(req.body);
    return res
      .status(201)
      .json({
        success: true,
        message: "blog created successfully",
        data: createdBlog,
      });
  } catch (error) {
    return res.status(500).json({ success: false, error });
  }
};
export const softDeleteBlog = async(req, res, next)=>{

try {
  const result = await Blog.destroy({where : {id : req.params.id } })

  if(result == 0 ){
      return res.status(404).json({success :false , message : "blog not found"})
  }
    return res.status(200).json({success :true , message: "blog deleted successfully"})


} catch (error) {
  return res.status(500).json({success :false , error})
}
}

// hard Delete ==> force : true
export const harDeleteBlog = async(req, res, next)=>{

try {
  const result = await Blog.destroy({where : {id : req.params.id } ,force :true })

  if(result == 0 ){
      return res.status(404).json({success :false , message : "blog not found"})
  }
    return res.status(200).json({success :true , message: "blog deleted successfully"})


} catch (error) {
  return res.status(500).json({success :false , error})
}
}


// restore of blog 

export const restoreBlog = async(req,res,next)=>{
  try {
    
const count =await Blog.restore({where : {id : req.params.id}})

    if(count ==0)
    {
      return res.status(404).json({success :false , message : "blog not found"})
    }
          return res.status(200).json({success :true , message : "blog restored successfully "})


  } catch (error) {
    return res.status(500).json({success:false , error})
  }
  
}


// get All blogs

export const getAllBlogs =async (req,res,next)=>{
try {
  
  const blogs = await Blog.findAll(
    {
      attributes: ['title' , 'content'],
      include : {model : User , attributes : ['userName']}
  }
)
  return res.status(200).json({success : true , data : blogs})
} catch (error) {
  return res.status(500).json({success : false , error})
}

}