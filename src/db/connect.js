// 3 parts 
import { Sequelize } from 'sequelize';
export const sequelize = new Sequelize("blog_app_sequelize" , "root" ,"" ,{
    host:"127.0.0.1" , 
    dialect: "mysql"
})
// check db
export const connectionDB = async ()=>{
   try {
    await sequelize.authenticate()
    console.log("db connection successfully");
    
   } catch (error) {
    console.log("fail to connected " , error.message);
   }
}
// create model
export const syncModels = async()=>{
   await sequelize.sync()
}