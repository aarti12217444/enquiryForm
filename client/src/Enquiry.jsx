import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from 'sweetalert2/dist/sweetalert2.js'
import { ToastContainer, toast } from "react-toastify";
import { Button, Label, Textarea, TextInput } from "flowbite-react";
// import { Table } from "flowbite-react";


import { EnquiryList } from "./enquiry/EnquiryList";

export default function Enquiry({data}) {
  let [enquiryList, setEnquiryList] = useState([]);
  let [formData, setFormData]=useState({
    name:"",
    email:"",
    phone:"",
    message:"",
    _id:""
  })

  

  let saveEnquiry = (e) => {
    e.preventDefault();

if(formData._id){
  axios.put(`http://localhost:8020/api/website/enquiry/update/${formData._id}`, formData)
    .then(() => {
      toast.success("Updated");
      setFormData({ name:"", email:"", phone:"", message:"", _id:"" });
      getAllEnquiry();
    });
 }else{
    axios.post("http://localhost:8020/api/website/enquiry/insert", formData)
      .then(response => {
        console.log("Enquiry saved successfully:", response.data);
        toast.success("Enquiry saved successfully!");

        setFormData({
        name:"",
        email:"",
        phone:"",
        message:""
    })
    getAllEnquiry()
      })
      .catch(error => {
        console.error("Error saving enquiry:", error);
        toast.error("Failed to save enquiry. Please try again.");
      });
 }
    
  }

  let getAllEnquiry=()=>{
    axios.get("http://localhost:8020/api/website/enquiry/view")
    .then((res)=>{
      return res.data
    }).then((finalData)=>{
      if(finalData.status){
        setEnquiryList(finalData.enquiryList)
      }
    })
  }

   
let getValue=(e)=>{
  let inputName= e.target.name
  let inputValue= e.target.value
  let oldData={...formData}
  oldData[inputName]=inputValue;
  setFormData(oldData)
}
  useEffect(() => {
    getAllEnquiry()
  },[])

  let searchGithub = () => {
  Swal.fire({
    title: "Submit your Github username",
    input: "text",
    inputAttributes: { autocapitalize: "off" },
    showCancelButton: true,
    confirmButtonText: "Look up",
    showLoaderOnConfirm: true,

    preConfirm: async (login) => {
      try {
        const response = await fetch(`https://api.github.com/users/${login}`);

        if (!response.ok) {
          return Swal.showValidationMessage("User not found");
        }

        return response.json();
      } catch (error) {
        Swal.showValidationMessage(`Request failed: ${error}`);
      }
    },

    allowOutsideClick: () => !Swal.isLoading()
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire({
  title: `${result.value.login}'s avatar`,
  imageUrl: result.value.avatar_url,
  imageWidth: 200,
  showCancelButton: true,
  confirmButtonText: "Open GitHub Profile"
}).then((res) => {
  if (res.isConfirmed) {
    window.open(result.value.html_url, "_blank");
  }
});

    }
  });
};

  return (
    <div className="bg-gray-100 min-h-screen p-6">
      <ToastContainer />
      <h1 className="text-4xl text-center font-bold mb-6">User Enquiry</h1>

      <button
  onClick={searchGithub}
  className="bg-purple-600 text-white px-4 py-2 rounded mb-4"
>
  Search GitHub Avatar
</button>


      {/* GRID LAYOUT */}
      <div className="grid grid-cols-[30%_auto] gap-10">
        {/* LEFT FORM SECTION */}
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-bold mb-4">Enquiry Details</h2>

          <form onSubmit={saveEnquiry}>
            <div className="mb-4">
              <Label htmlFor="name" value="Your Name" />
              <TextInput
                type="text"
                value={formData.name}
                onChange={getValue}
                name="name"
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="mb-4">
              <Label htmlFor="email" value="Your Email" />
              <TextInput
                type="email"
                value={formData.email}
                onChange={getValue}
                name="email"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="mb-4">
              <Label htmlFor="phone" value="Your Phone Number" />
              <TextInput
                type="text"
                value={formData.phone}
                onChange={getValue}
                name="phone"
                placeholder="Enter your phone number"
                required
              />
            </div>

            <div className="mb-6">
              <Label htmlFor="message" value="Your Message" />
              <Textarea
                name="message"
                value={formData.message}
                onChange={getValue}
                placeholder="Enter your message"
                rows={4}
                required
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700"
            >{formData._id?"Update":"Submit"}
              Submit
            </Button>
          </form>
        </div>

        {/* RIGHT SIDE EMPTY (future table area) */}
        <EnquiryList data={enquiryList} getAllEnquiry={getAllEnquiry} swal={Swal} setFormData={setFormData}/>
      </div>
    </div>
  );
}


