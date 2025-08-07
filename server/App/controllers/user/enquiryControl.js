const enquiryModel = require("../../models/enquiryModel");

let enquiryInsert = (req,res)=>{
    let {name,email,phone,massage}=req.body;
    let enquiry = new enquiryModel({
        name,
        email,
        phone,
        massage
    });

    enquiry.save().then(()=>{
        res.send("Data Saved");
    }).catch((err)=>{
        res.send({msg:"Error while saving the data", error:err});
    });
};

let enquiryList = async(req,res)=>{
    let data = await enquiryModel.find();
    res.send({status:1, list:data});
};

let delEnquiry = async(req,res)=>{
    let enID = req.params.id;
    let enquiry = await enquiryModel.deleteOne({_id:enID});
    res.send({status:1, massage:"Enquiry deleted succesfully"})
}

let editEnquiry = async(req,res)=>{
    let enID = req.params.id;
    let enquiry = await enquiryModel.findOne({_id:enID});
    res.send({status:1,enquiry})
}

let updateEnquiry = async(req,res)=>{
    let {name,email,phone,massage}=req.body;
    let enID = req.params.id;
    let updateObj={
        name,
        email,
        phone,
        massage
    };
    let enquiry = await enquiryModel.updateOne({_id:enID},updateObj);
    res.send({status:1,enquiry})
}
module.exports = {enquiryInsert, enquiryList, delEnquiry, editEnquiry, updateEnquiry};