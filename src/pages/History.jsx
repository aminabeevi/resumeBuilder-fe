import React, { useEffect, useState } from 'react'
import { Col, Row } from 'react-bootstrap'
import { deleteResume, getResume } from '../services/AllApis'
import Preview from '../components/Preview'
  import { MdDelete } from "react-icons/md";
import Swal from 'sweetalert2';
import EditComponent from '../components/EditComponent';

const History = () => {

  const[data,setData]=useState([])


  useEffect(()=>{
     loadResume()
  },[])

  const loadResume=async()=>{
      
    let apiResponse=await getResume()
console.log(apiResponse)
    //get method status is 200
    if(apiResponse.status==200){
      setData(apiResponse.data)      //store data
     
    }
    else{
      Swal.fire({
        title:"error",
        text:"sonething went wrong cant load data",
        icon:"error"
      })
    }
  }

  const onDeleteClick=async(id)=>{

    let apiResponse=await deleteResume(id)

    if(apiResponse.status==200){
       Swal.fire({
        title:"success",
        text:"successfull deleted",
        icon:"success"
      })
      loadResume()
    }else{
  Swal.fire({
        title:"error",
        text:"something wnet wrong cant delete data",
        icon:"error"
      })
    }

  }
  return (
    <> 
    <h1 className='text-center mt-3'>History Page</h1>

    {
      data.length>0?( <Row> 

        {
          data.map((eachResume,index)=>(
            <Col md={6} key={index}>
              <div className='d-flex justify-content-end me-5'>
               <MdDelete onClick={()=>onDeleteClick(eachResume.id)} className='fs-1 text-danger fw-bold' />
              
               <EditComponent resumeData={eachResume}/>
              </div>
             
              <Preview resumeData={eachResume}/>
            </Col>
          ))
        }
      </Row>):<h1>No History found</h1>  //conditional rendering
    } 
    </>
  )
}

export default History