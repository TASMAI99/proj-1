import  bcrypt  from 'bcryptjs'
import 'dotenv/config';        // this way — no config() call needed
import User from "./models/User.js"
import connectDB from "./config/db.js"
import Task from "./models/Task.js"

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
        //task seed data
        await Task.deleteMany();

await Task.create({
    title: "Fix login bug",
    description: "Login page throws error on wrong password",
    status: "in progress",
    priority: "high",
    tags: ["bug", "urgent"]
});

await Task.create({
    title: "Design homepage",
    description: "Create wireframe for homepage",
    status: "pending",
    priority: "medium",
    tags: ["design", "frontend"]
});

await Task.create({
    title: "Write documentation",
    description: "Document all API endpoints",
    status: "pending",
    priority: "low",
    tags: ["docs", "backend"]
});

await Task.create({
    title: "Setup database",
    description: "Configure MongoDB connection",
    status: "done",
    priority: "high",
    tags: ["backend", "urgent"]
});

await Task.create({
    title: "Write tests",
    description: "Write unit tests for auth controller",
    status: "pending",
    priority: "medium",
    tags: ["testing", "backend"]
});

        process.exit(0);
    }
    catch(error) {
        console.log("Seed failed:", error.message);
        process.exit(1);
    }

    
}



seed();
