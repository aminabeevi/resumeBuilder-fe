import React, { useState } from 'react'
import { Col, Row } from 'react-bootstrap'

import Preview from '../components/Preview'
import StepperComp from '../components/StepperComp'

const Form = () => {
  const[resumeData,setResumeData]=useState({
    fullName:"",
    jobTitle:"",
    location:"",
    email:"",
    phn:"",
    githubl:"",
    linkdln:"",
    portfoliolink:"",
    courseName:"",
    collegeName:"",
    university:"",
    yearPass:"",
    jobName:"",
    companyName:"",
    locatiojob:"",
    jobDuration:"",
    professionalSummary:"",
    skills:[]
  })
  console.log(resumeData.skills)
  return (
    <Row className='mt-5'>
        <Col lg={6} sm={12}>
        <StepperComp setResumeData={setResumeData} resumeData={resumeData} />
        
        </Col>
        <Col lg={6} sm={12}>
        <Preview resumeData={resumeData}/>
        </Col>
    </Row>
  )
}

export default Form