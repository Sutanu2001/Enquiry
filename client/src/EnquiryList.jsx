import React from 'react'
import {Table, TableBody, TableCell, TableHead, TableHeadCell, TableRow } from "flowbite-react";
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
export default function EnquiryList({data, getData, setFormData}) {

    let deleteRow=(delID)=>{
        axios.delete(`http://localhost:8000/api/enquiry/delete/${delID}`)
        .then((res)=>{
            toast.success('Enquiry Deleted Successfully')
            getData();
        });
    }

    let editRow=(editID)=>{
        axios.get(`http://localhost:8000/api/enquiry/edit/${editID}`)
        .then((res)=>{
            let data = res.data;
            setFormData(data.enquiry);
        });
    }
    
  return (
    <div className='dark:bg-gray-800 py-4'>
        <ToastContainer/>
                    <h2 className='text-[20px] font-bold text-white'>Enquiry List</h2>
                    <div className="overflow-x-auto">
                        <Table hoverable>
                            <TableHead>
                                <TableRow>
                                    <TableHeadCell>SR No.</TableHeadCell>
                                    <TableHeadCell>Name</TableHeadCell>
                                    <TableHeadCell>Email</TableHeadCell>
                                    <TableHeadCell>Phone No.</TableHeadCell>
                                    <TableHeadCell>Massage</TableHeadCell>
                                    <TableHeadCell>
                                        <span className="sr-only">Edit</span>
                                    </TableHeadCell>
                                    <TableHeadCell>
                                        <span className="sr-only">Delete</span>
                                    </TableHeadCell>
                                </TableRow>
                            </TableHead>
                            <TableBody className="divide-y">
                                {
                                    data.length >=1 ?
                                    data.map((items,index)=>{
                                        return(
                                            <TableRow key={index} className="bg-white dark:border-gray-700 dark:bg-gray-800">
                                    <TableCell>{index+1}</TableCell>
                                    <TableCell className="whitespace-nowrap font-medium text-gray-900 dark:text-white">
                                        {items.name}
                                    </TableCell>
                                    <TableCell>{items.email}</TableCell>
                                    <TableCell>{items.phone}</TableCell>
                                    <TableCell>{items.massage}</TableCell>
                                    <TableCell>
                                        <button onClick={()=>{editRow(items._id)}} className='bg-blue-500 text-white px-4 rounded-md'>Edit</button>
                                    </TableCell>
                                    <TableCell>
                                        <button onClick={()=>{deleteRow(items._id)}} className='bg-red-500 text-white px-4 rounded-md'>Delete</button>
                                    </TableCell>
                                </TableRow>
                                        )
                                    })
                                    :
                                    <h2 className='text-center'>No Data Found</h2>
                                }
                                
                            </TableBody>
                        </Table>
                    </div>
                </div>
  )
}
