let express = require('express');
const { enquiryInsert, enquiryList, delEnquiry, editEnquiry, updateEnquiry } = require('../controllers/user/enquiryControl');
let enquiryRouter = express.Router();

enquiryRouter.post("/insert",enquiryInsert);

enquiryRouter.get("/view",enquiryList);

enquiryRouter.delete("/delete/:id",delEnquiry);

enquiryRouter.get("/edit/:id",editEnquiry);

enquiryRouter.put("/update/:id",updateEnquiry);

module.exports= enquiryRouter;