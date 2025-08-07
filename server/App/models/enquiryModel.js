let mongoose = require('mongoose');
let Schema = mongoose.Schema;
let enquirySchema = new Schema({
    name : {
        type : String,
        required : true
    },
    email : {
        type : String,
        required : true,
        unique : true
    },
    phone : {
        type : String,
        required : true
    },
    massage : {
        type : String,
        required : true
    }
});

let enquiryModel = mongoose.model('EnquiryList', enquirySchema);
module.exports = enquiryModel;