import React from "react";
import {
  Table,
  TableHead,
  TableRow,
  TableHeadCell,
  TableBody,
  TableCell,
} from "flowbite-react";
import axios from "axios";
import { toast } from "react-toastify";

export function EnquiryList({ data, getAllEnquiry, swal, setFormData }) {

  let deleteRow = (id) => {
    swal.fire({
      title: "Are you sure?",
      icon: "warning",
      showCancelButton: true,
    }).then((result) => {
      if (result.isConfirmed) {
        axios.delete(`http://localhost:8020/api/website/enquiry/delete/${id}`)
          .then(() => {
            toast.success("Deleted successfully");
            getAllEnquiry();
          });
      }
    });
  };

  let editRow = (id) => {
    axios.get(`http://localhost:8020/api/website/enquiry/single/${id}`)
      .then((res) => {
        setFormData({
          name: res.data.name,
          email: res.data.email,
          phone: res.data.phone,
          message: res.data.message,
          _id: res.data._id
        });
      });
  };

  return (
    <div className="bg-gray-200 p-4">
      <h2 className="text-2xl font-bold mb-4">Enquiry List</h2>

      <Table>
        <TableHead>
          <TableRow>
            <TableHeadCell>Sr</TableHeadCell>
            <TableHeadCell>Name</TableHeadCell>
            <TableHeadCell>Email</TableHeadCell>
            <TableHeadCell>Phone</TableHeadCell>
            <TableHeadCell>Message</TableHeadCell>
            <TableHeadCell>Delete</TableHeadCell>
            <TableHeadCell>Edit</TableHeadCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {data.length > 0 ? data.map((item, index) => (
            <TableRow key={item._id}>
              <TableCell>{index + 1}</TableCell>
              <TableCell>{item.name}</TableCell>
              <TableCell>{item.email}</TableCell>
              <TableCell>{item.phone}</TableCell>
              <TableCell>{item.message}</TableCell>

              <TableCell>
                <button onClick={() => deleteRow(item._id)}
                  className="bg-red-500 text-white px-3 py-1 rounded mb-2">
                  Delete
                </button>
              </TableCell>

              <TableCell>
                <button onClick={() => editRow(item._id)}
                  className="bg-blue-500 text-white px-3 py-1 rounded mb-2">
                  Edit
                </button>
              </TableCell>
            </TableRow>
          )) : (
            <TableRow>
              <TableCell colSpan="7" className="text-center">
                No Data
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
