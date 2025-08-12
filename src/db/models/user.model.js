import { DataTypes } from "sequelize";
import { sequelize } from "../connect.js";

// create model

export const User = sequelize.define("users" , {
    userName : {
        field :"user_name" ,
        type: DataTypes.STRING,
        allowNull : false,
    },
    email : {
        type : DataTypes.STRING, 
        unique: true , 
        allowNull : false , 
        validate : {
            notNull: true ,
            notEmpty : true ,
            isEmail : {args:true , msg : "must be a Valid Email"}
        }
    },
    password : {
        type : DataTypes.STRING,
        allowNull  :false 
    },
    dob:{
        type : DataTypes.DATEONLY,
        set(value){
            const yearOfDOB = new Date(value).getFullYear()
            const yearOfNow = new Date().getFullYear()
            this.setDataValue("age"  ,yearOfNow - yearOfDOB)
            this.setDataValue("dob" , value)
        }
    },
    age:{
        type : DataTypes.INTEGER
    },
    role:{
        type : DataTypes.ENUM("user" , "admin"),
        defaultValue : ("user")
    }
})