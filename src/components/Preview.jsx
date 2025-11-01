import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { Box, Container, display, Stack } from "@mui/system";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import React from "react";

import { FaDownload } from "react-icons/fa6";

const Preview = ({ resumeData }) => {
  const onDownloadClick = async () => {
    //gets the paper element  using dom methods
    let paperElement = document.getElementById("result");

    //creates a canvas (image ) of that element ,html2canvas reurns a promise so handled with async
    //await arguments scale-2 refers to increase resoltion to 2x(to increase quality)
    let paperCanvas = await html2canvas(paperElement, { scale: 2 });   //created canvas
 
    let paperImageData = paperCanvas.toDataURL("image/png");   //canvas to image as png
    console.log(paperImageData);

    //intilalize pdf p-portrait mm-millimeter a4-a4 sheet size
    let pdf=new jsPDF('p','mm','a4')    //default arguments

    let pdfWidth=pdf.internal.pageSize.getWidth()  //takes width from jsPDF

    //equation to get aspect ratio of the pdf that is downloaded
    let pdfHeight=(paperCanvas.height*pdfWidth)/paperCanvas.width

    pdf.addImage(paperImageData,'png',0,0,pdfWidth,pdfHeight)  //x-axis=0 y-axis=0

    pdf.save('resume.pdf')
  };

  return (
    <Container>
      <button className="btn" onClick={onDownloadClick}>
        <FaDownload className="fs-2" />
      </button>

      <Paper  elevation={24} id="result">
        <Typography align="center" variant="h4">
          {resumeData.fullName}
        </Typography>
        <Typography align="center" color="blue">
          {resumeData.jobTitle}
        </Typography>
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <Typography align="center">{resumeData.location}</Typography> |
          <Typography align="center"> {resumeData.email} </Typography> |
          <Typography align="center">{resumeData.phn}</Typography>
        </Box>
        <Box align="center">
          <a href={resumeData.githubl}>{resumeData.githubl}</a> |
          <a href={resumeData.linkdln}>{resumeData.linkdln}</a> |
          <a href={resumeData.portfoliolink}>{resumeData.portfoliolink}</a>
        </Box>

        <Divider sx={{ marginTop: "60px" }}>
          <Typography align="center">Summary</Typography>
        </Divider>
        <Typography>{resumeData.professionalSummary}</Typography>

        <Divider sx={{ marginTop: "60px" }}>
          <Typography align="center">Education</Typography>
        </Divider>
        <Box align="center">
          <Typography variant="h5">{resumeData.courseName}</Typography>
          <Typography>
            {resumeData.collegeName} | {resumeData.university} |{" "}
            {resumeData.yearPass}
          </Typography>
        </Box>

        <Divider sx={{ marginTop: "60px" }}>
          <Typography align="center">Professional Experience</Typography>
        </Divider>

        <Box align="center">
          <Typography variant="h5">{resumeData.jobName}</Typography>
          <Typography>
            {resumeData.companyName} | {resumeData.locatiojob} |{" "}
            {resumeData.jobDuration}
          </Typography>
        </Box>

        <Divider sx={{ marginTop: "60px" }}>
          <Typography align="center">Skills</Typography>
        </Divider>
        <Stack direction={"row"} spacing={2}>
          {resumeData.skills.map((eachSkills, index) => (
            <Button key={index} variant="outlined">
              {eachSkills}
            </Button>
          ))}
        </Stack>
      </Paper>
    </Container>
  );
};

export default Preview;
