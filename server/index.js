let express = require('express');
let app = express();
let cors = require('cors');
require('dotenv').config();
let mongoose = require('mongoose');
let enquiryRoutes = require('./App/routes/web/enquiryRoutes');

app.use(cors());
app.use(express.json());


//Routes
app.use('/api/website/enquiry',enquiryRoutes);

//connect to MongoDB
mongoose.connect(process.env.DBURL).then(()=>{
  console.log("Connected to MongoDB");
  app.listen(process.env.PORT || 3000,()=>{
    console.log("Server is running on port "+process.env.PORT)
  });
}).catch((err)=> { console.log(err)});

//http://localhost:8020/api/website/enquiry/insert 