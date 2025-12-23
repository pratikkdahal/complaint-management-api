const mongoose = require("mongoose")
const schema = mongoose.Schema
const complaintSchema = new schema(
    {
    name : String ,
    email : String ,
    title : String ,
    description : String ,
    category : String ,
    //enums in mongodb
    //creating priority enum
    priority : {
        type : String ,
        enum : ["low" , "medium" , "high"],
        default : "low"
    } ,
    //creating status enum
    status : {
        type : String ,
        enum : ["pending", "in-progress", "resolved"],
        default : "pending"
    },
    },
    { timestamps : true},  // i used Mongoose timestamps so createdAt and updatedAt are handled automatically
    // createdAt : Date ,
    // updatedAt : Date
)
const Complaint = mongoose.model("complaint", complaintSchema)
module.exports = Complaint