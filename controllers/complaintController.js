const Complaint = require("../models/complaintModel")


//creating complaint

exports.createComplaint = async function(req,res){
    const complaint = await Complaint.create(req.body)
    res.json(complaint)
}

//getting all complaints

exports.getComplaints = async function(req,res){
    const complaints = await Complaint.find()
    res.json(complaints)
}

//getting complaint by ID

exports.getComplaintById = async function(req,res){
    const complaint = await Complaint.findById(req.params.id)
    res.json(complaint)
}

//updating complaint

exports.updateComplaint = async function(req,res){
    const complaints = await Complaint.findByIdAndUpdate(
        req.params.id ,
        req.body
    )
    res.json(
        {
            message : "updated successfully !" 
        }
    )
}

//deleting complaint

exports.deleteComplaint = async function(req,res){
    const complaints = await Complaint.findByIdAndDelete(
        req.params.id
    )
    res.json({
        message : "Complaint with given ID deleted successfully !!"
    })
}

