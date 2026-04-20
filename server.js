const express=require("express");
const app=express();
const port=3000;

const userRoutes = require("./routes/userRoutes");
const orderRoutes = require("./routes/orderRoutes");
app.use(express.json());


app.use("/users", userRoutes);
app.use("/orders", orderRoutes);




app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
});