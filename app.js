const express = require("express")
const dotenv = require("dotenv")
const connectDb = require("./database/connection")
const { createComplaint, getComplaints, getComplaintById, updateComplaint, deleteComplaint } = require("./controllers/complaintController")
require("dotenv").config() 

const app = express()

connectDb()

app.use(express.json())

app.listen(3000, function(){
    console.log("Server started at port 3000")
})

app.post("/api/complaints", createComplaint)
app.get("/api/complaints", getComplaints)
app.get("/api/complaints/:id", getComplaintById)
app.patch("/api/complaints/:id", updateComplaint)
app.delete("/api/complaints/:id", deleteComplaint)
