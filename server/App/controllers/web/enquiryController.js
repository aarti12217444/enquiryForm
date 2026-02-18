const enquiryModel = require("../../models/enquiry.model");

let enquiryInsert = (req, res) => {
  let { name, email, phone, message } = req.body;

  let enquiry = new enquiryModel({ name, email, phone, message });

  enquiry.save()
    .then(() => res.send({ status: 1, message: "Enquiry saved successfully" }))
    .catch((err) => res.send({ status: 0, message: "Error saving enquiry", error: err }));
};

let enquiryList = async (req, res) => {
  let enquiry = await enquiryModel.find();
  res.send({ status: 1, enquiryList: enquiry });
};

let enquiryDelete = async (req, res) => {
  try {
    let enId = req.params.id;
    await enquiryModel.deleteOne({ _id: enId });

    res.send({ status: 1, message: "Deleted successfully" });
  } catch (err) {
    res.status(500).send({ status: 0, message: err.message });
  }
};

let enquirySingle = async (req, res) => {
  let data = await enquiryModel.findById(req.params.id);
  res.send(data);
};

let enquiryEdit = async (req, res) => {
  try {
    let enId = req.params.id;
    let { name, email, phone, message } = req.body;

    let updated = await enquiryModel.findByIdAndUpdate(
      enId,
      { name, email, phone, message },
      { new: true }
    );

    res.send({ status: 1, message: "Updated successfully", data: updated });
  } catch (err) {
    res.status(500).send({ status: 0, message: err.message });
  }
};

module.exports = {
  enquiryInsert,
  enquiryList,
  enquiryDelete,
  enquirySingle,
  enquiryEdit
};
