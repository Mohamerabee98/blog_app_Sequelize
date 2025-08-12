// title - content  - userID

import { DataTypes } from "sequelize";
import { sequelize } from "../connect.js";
import { User } from "./user.model.js";

export const Blog = sequelize.define("blogs" , {
    title : {
        type :DataTypes.STRING , 
        allowNull  :false,
        validate : {
            notNull : {args : true , msg : "title required"},
            notEmpty : {args : true , msg : "title can not be empty"},
            len : {args : true , msg : "title must be between 2 and 255"}
        }
    },
    content : {
        type:DataTypes.STRING , 
        allowNull : false ,
    }
},
{
    paranoid : true
}
)

// Associations

User.hasMany(Blog , { 
    onDelete : "CASCADE",
    foreignKey : {name : "user_id"} ,
    allowNull : false
})
Blog.belongsTo(User ,{ onDelete : "CASCADE" , foreignKey : {name : "user_id"} , allowNull : false } )