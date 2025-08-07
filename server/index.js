let express = require("express");
let mongoose = require("mongoose");
let cors = require('cors');
const enquiryRouter = require("./App/routes/enquiryRoute");
let app = express();
require("dotenv").config();

mongoose.connect(process.env.DBurl).then(()=>{
    console.log("DB connected");
    app.listen(process.env.port || 3000,()=>{
        console.log("Server is running");
    })
}).catch((err) => {console.log(err)});

app.use(express.json());
app.use(cors())
//routes
app.use('/api/enquiry',enquiryRouter);
