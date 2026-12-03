import  bcrypt  from 'bcryptjs'
import 'dotenv/config';        // this way — no config() call needed
import User from "./models/User.js"
import {connectDB} from "./config/db.js"

async function seed() {
    try {
        await connectDB()
        await User.deleteMany()

        await User.create({
            name: "Test admin",
            email: "admin@test.com",
            password: await bcrypt.hash("696969", 10),
            role: "admin",
        });

        await User.create({
            name: "Test viewer",
            email: "viewer@test.com",
            password: await bcrypt.hash("636363", 10),
            role: "viewer",
        });

        console.log(await User.countDocuments());

        console.log("Seed done: user created");
        process.exit(0);
    }
    catch(error) {
        console.log("Seed failed:", error.message);
        process.exit(1);
    }
}

seed();
