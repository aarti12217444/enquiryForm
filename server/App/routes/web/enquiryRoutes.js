// let express = require('express');
// let {enquiryInsert, enquiryList, enquiryDelete, enquiryEdit } = require('../../controllers/web/enquiryController');
// let enquiryRoutes = express.Router();
// const e=require('cors');


// enquiryRoutes.post("/insert",enquiryInsert);
// enquiryRoutes.put("/edit/:id",enquiryEdit);
// enquiryRoutes.get("/view",enquiryList);
// enquiryRoutes.delete("/delete/:id",enquiryDelete);
// enquiryRoutes.put("/update/:id",updateRow);
// enquiryRoutes.get("/single/:id", enquirySingle);


// module.exports=enquiryRoutes; 
const express = require("express");
const router = express.Router();
const e=require('cors');

const {
  enquiryInsert,
  enquiryList,
  enquiryDelete,
  enquirySingle,
  enquiryEdit
} = require("../../controllers/web/enquiryController");

router.post("/insert", enquiryInsert);
router.get("/view", enquiryList);
router.delete("/delete/:id", enquiryDelete);
router.get("/single/:id", enquirySingle);
router.put("/update/:id", enquiryEdit);

module.exports = router;
