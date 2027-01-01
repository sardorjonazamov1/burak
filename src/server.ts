
// const person: string = "Martin";
// const count: number = 100;

// Architectual Pattern: BACKEND - MVC, DEPENDENCY INJECTION.  FRONTEND - MVP
//MVC = Model View Controller

// Design Pattern: MIDDLEWARE, DECOTAR

import dotenv from "dotenv";
import mongoose from "mongoose";
import app from "./app";
//console.log("port:", process.env.PORT)

//console.log(process.env.MONGO_URL);
// CLUSTER => DATABASE => COLLECTION => DOCUMENT


dotenv.config();
mongoose.connect(process.env.MONGO_URL as string, {})
.then((data) => {
    console.log("MongoDB cennection is successfull!");
    const PORT = process.env.PORT ?? 3003;
    app.listen(PORT, function() {
        console.log(`This server is running successfully on port: ${PORT}`);
        console.log(`Admin project is on: http://localhost:${PORT}/admin \n`);
    })
}).catch(err => {
    console.log("Error connecting MongoDB!", err)
});
