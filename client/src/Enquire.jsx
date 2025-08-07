import React from 'react'
import { Button, Label, Textarea, TextInput} from "flowbite-react";
import {ToastContainer, toast} from "react-toastify"
import EnquiryList from './EnquiryList';
import axios from 'axios';
import { useState } from 'react';
import { useEffect } from 'react';
export default function Enquire() {
    
    let [formData,setFormData]=useState({
        name:'',
        email: '',
        phone: '',
        massage: '',
        _id: ''
    })

    let [enquiryList, setEnquiryList]=useState([]);

    let saveEnquiry=(e)=>{
        e.preventDefault();

        // let formData ={
        //     name: e.target.name.value,
        //     email: e.target.email.value,
        //     phone: e.target.phone.value,
        //     massage: e.target.massage.value
        // }
        if(formData._id){
            axios.put(`http://localhost:8000/api/enquiry/update/${formData._id}`,formData).then((res)=>{
                toast.success("Enquiry Updated Successfully");
                setFormData ({
                    name:'',
                    email: '',
                    phone: '',
                    massage: '',
                    _id: ''
                })
            getData();
            })
        }
        else{
            axios.post('http://localhost:8000/api/enquiry/insert',formData).then((res)=>{
                console.log(res.data);
                toast.success("Enquiry saved successfuly");
                setFormData ({
                    name:'',
                    email: '',
                    phone: '',
                    massage: ''
                })
            getData();
            })
        }
       
    };

    let getData=()=>{
        axios.get('http://localhost:8000/api/enquiry/view').then((res)=>{
            console.log(res.data);
            return res.data;
        }).then((finalData)=>{
            if (finalData.status){
                setEnquiryList(finalData.list);
            }
        })
    }

    let getValue = (e)=>{
        let oldData = {...formData};
        let id = e.target.id;
        let inputValue = e.target.value;
        oldData[id] = inputValue;
        setFormData (oldData);
    }

    useEffect(()=>{
        getData();
    },[])
    
    return (
        <div>
            <ToastContainer/>
            <h1 className='text-[40px] font-bold text-center py-5'>User Enquiry</h1>

            <div className='grid grid-cols-[30%_auto] gap-1'>
                <div className=' bg-white dark:border-gray-700 dark:bg-gray-800 p-4'>
                    <h2 className='text-[20px] font-bold text-white'>Enquiry Form</h2>
                    <form action="" onSubmit={saveEnquiry}>
                        <div className='py-3 text-left'>
                            <Label htmlFor='name'>Name</Label>
                            <TextInput type='text' id='name' value={formData.name}  onChange={getValue} placeholder='Enter Your Name' required shadow />
                        </div>
                        <div className='py-3 text-left'>
                            <Label htmlFor='email'>Email</Label>
                            <TextInput type='email' id='email' value={formData.email} onChange={getValue} placeholder='Enter Your Email' required shadow />
                        </div>
                        <div className='py-2 text-left'>
                            <Label htmlFor='phone' >Phone No.</Label>
                            <TextInput type='text' id='phone' value={formData.phone} onChange={getValue} placeholder='Enter Your Phone No.' required shadow />
                        </div>
                        <div className='py-3 text-left'>
                            <Label htmlFor='text'>Enquiry Massage</Label>
                            <Textarea id='massage' value={formData.massage} onChange={getValue} placeholder='Enter Your Enquiry' required rows={4} shadow />
                        </div>
                        <div className='py-3 flex justify-center'>
                            <Button name="register" type='Submit' className='w-[100%]'>
                                {
                                    formData._id? 'Update' : 'Register'
                                }
                            </Button>
                        </div>
                    </form>
                </div>
                <EnquiryList data={enquiryList} getData={getData} setFormData={setFormData}/>
            </div>
        </div>

    )
}
