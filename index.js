import express from "express";
import userData from"./data/data.js"


const app = express();
app.use(express.json());
const PORT = 5050;

app.get("/", (req,res)=>{
    res.status(200).send("Hello Guest !!");
});

// API to get all services
app.get("/api/getservices", (req,res)=>{
    res.status(200).send(userData)
});


// API to add a new service
app.post("/api/addservice", (req,res)=>{
    const{  name, price } = req.body;
    
    const newService = { 
        id: userData.length+1,
         name, 
         price }
         userData.push(newService);
         res.status(201).send({
            message: "Service added successfully",
            services: newService
         });
});

//API to book a service
app.post("/api/bookservice", (req,res)=>{
    const { serviceId } = req.body;
    const service = userData.find(s => serviceId===s.id);
    if(service){
        res.status(200).send({
            message: "Service booked successfully",
            service: service
        });
    }
    else{
        res.status(404).send({ message: "Service not found" });
    }
});

app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`)});

