import User from './models/User.js'
import bcrypt from 'bcrypt'
import connectToDatabase from './db/db.js'
const userRegister = async () => {
    await connectToDatabase();
    try{
//for creating user 
// Q. when admin is changed what then

        const hashPassword = await bcrypt.hash("admin",10)
        const newUser = new User({
            name: "admin", 
            email: "admin@gmail.com",
            password: hashPassword,
            role: "admin"
        })
        await newUser.save()
        console.log("admin user created");
        process.exit(0);

    }catch(error){
        console.log(error);
        process.exit(1);
    }

}
userRegister();