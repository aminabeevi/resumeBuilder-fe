import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import React from "react";
import { useState } from "react";

import Modal from "react-bootstrap/Modal";
import { FaEdit } from "react-icons/fa";
import { editResume } from "../services/AllApis";
import Swal from "sweetalert2";

const EditComponent = ({resumeData}) => {         //get props from history destructuring
      

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const[skillInput,setSkillInput]=useState('')
  const [editData,setEditData]=useState(resumeData)

  const onaddSkill=()=>{
    setEditData({...editData,skills:[...editData.skills,skillInput]})
  }

  const handleEdit =async()=>{
        let apiResponse=await editResume(editData.id,editData)
        if(apiResponse.status==200){
           Swal.fire({
  title: "success",
  text: "succesfully edited",
  icon: "success"
});
        }else{
           Swal.fire({
  title: "error",
  text: "something went wrong cant edit",
  icon: "error"
});
        }
        setShow(false)
  }
  return (
    <>
      <Button variant="primary" onClick={handleShow}>
        <FaEdit />
      </Button>

      <Modal
        size="lg"
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton>
          <Modal.Title>Edit Your Resume</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="row">
            <div className="col-6">
              <TextField
              value={editData.fullName}
              onChange={(e)=>setEditData({...editData,fullName:e.target.value})}
                sx={{ width: "100%" }}
                id="fname"
                label="Full Name"
                variant="standard"
              />
              <TextField
               value={editData.jobTitle}
              onChange={(e)=>setEditData({...editData,jobTitle:e.target.value})}
                sx={{ width: "100%" }}
                id="jobTitle"
                label="Job Title"
                variant="standard"
              />

              <TextField
                             value={editData.location}
              onChange={(e)=>setEditData({...editData,location:e.target.value})}
                sx={{ width: "100%" }}
                id="jobLocation"
                label="Location"
                variant="standard"
              />

              <TextField
               value={editData.email}
              onChange={(e)=>setEditData({...editData,email:e.target.value})}
                sx={{ width: "100%" }}
                id="email"
                label="E-mail"
                variant="standard"
              />

              <TextField
               value={editData.phn}
              onChange={(e)=>setEditData({...editData,phn:e.target.value})}
                sx={{ width: "100%" }}
                id="phnNo"
                label="Phone Number"
                variant="standard"
              />
              <TextField
                             value={editData.githubl}
              onChange={(e)=>setEditData({...editData,githubl:e.target.value})}
                sx={{ width: "100%" }}
                id="detailsGitLink"
                label="GitHub Profile LInk"
                variant="standard"
              />

              <TextField
                value={editData.linkdln}
              onChange={(e)=>setEditData({...editData,linkdln:e.target.value})}
                sx={{ width: "100%" }}
                id="detaisLinkdln"
                label="Linkdln Profile LInk"
                variant="standard"
              />

              <TextField
               value={editData.portfoliolink}
              onChange={(e)=>setEditData({...editData,portfoliolink:e.target.value})}
                sx={{ width: "100%" }}
                id="portfolioDeta"
                label="Portfolio LInk"
                variant="standard"
              />
              <TextField
               value={editData.courseName}
              onChange={(e)=>setEditData({...editData,courseName:e.target.value})}
                sx={{ width: "100%" }}
                id="courseName"
                label="Course Name"
                variant="standard"
              />
            </div>
            <div className="col-6">
              <TextField
               value={editData.collegeName}
              onChange={(e)=>setEditData({...editData,collegeName:e.target.value})}
                sx={{ width: "100%" }}
                id="collegeName"
                label="College Name"
                variant="standard"
              />
              <TextField
                value={editData.university}
              onChange={(e)=>setEditData({...editData,university:e.target.value})}
                sx={{ width: "100%" }}
                id="university"
                label="University"
                variant="standard"
              />
              <TextField
                 value={editData.yearPass}
              onChange={(e)=>setEditData({...editData,yearPass:e.target.value})}
                sx={{ width: "100%" }}
                id="passout year"
                label="Year Of Passout"
                variant="standard"
              />

              <TextField
              value={editData.jobName}
              onChange={(e)=>setEditData({...editData,jobName:e.target.value})}
                sx={{ width: "100%" }}
                id="jobOrInternshio"
                label="Job or Internship"
                variant="standard"
              />
              <TextField
               value={editData.companyName}
              onChange={(e)=>setEditData({...editData,companyName:e.target.value})}
                sx={{ width: "100%" }}
                id="companyName"
                label="Company Name"
                variant="standard"
              />
              <TextField
               value={editData.locatiojob}
              onChange={(e)=>setEditData({...editData,locatiojob:e.target.value})}
                sx={{ width: "100%" }}
                id="jobLocation"
                label="Location"
                variant="standard"
              />
              <TextField
               value={editData.jobDuration}
              onChange={(e)=>setEditData({...editData,jobDuration:e.target.value})}
                sx={{ width: "100%" }}
                id="jobDuration"
                label="Duration"
                variant="standard"
              />
              <TextField
               value={editData.professionalSummary}
              onChange={(e)=>setEditData({...editData,professionalSummary:e.target.value})}
                sx={{ width: "100%", marginBottom: "10px" }}
                id="proffesionalSummary"
                label="Write a short Summary of youreself"
                variant="standard"
                multiline
                rows={4}
              />
              <div>
                {/* to display already added skills */}
                  <h6>Skills</h6>
             
             <div className="d-flex gap-2 mb-2">
             {
                editData.skills.map((eachSkill,index)=>(
                    <Button variant="outlined" key={index}>{eachSkill}</Button>
                ))
             }
             </div>
               <div className="d-flex">
                 <TextField
                 onChange={(e)=>setSkillInput(e.target.value)}
                sx={{ width: "50%" }}
                id="Duration"
                label="Skill"
                variant="standard"
              />
              <Button onClick={onaddSkill}>Add skills</Button>
               </div>

              </div>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleEdit}>Save Changes</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default EditComponent;
