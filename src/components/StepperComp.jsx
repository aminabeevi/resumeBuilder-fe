import React, { useState } from "react";
import Box from "@mui/material/Box";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import { addResume } from "../services/AllApis";
import Swal from "sweetalert2";

const StepperComp = ({ resumeData, setResumeData }) => {
  const [skillsInput, settrSkillsInput] = useState("");

  const [skillsbtn, setskills] = useState([
    "React",
    "MongoDB",
    "Node",
    "Express",
    "Angular",
  ]);

  //array to store all the steps in the stepper , this is used to shopw' the steps in the top of the component
  const steps = [
    "Basic Information",
    "Contact Details",
    "Education details",
    "Work Experience",
    "Skills & Certifications",
    "Review & Submit",
  ];

  //state to handle the current step
  const [activeStep, setActiveStep] = React.useState(0);

  const handleNext = ({ setResumeData, resumeData }) => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleReset = () => {
    setActiveStep(0);
  };
  const pushSkills = (skill) => {
    if (resumeData.skills.includes(skill)) {
      alert(`${skill} already exist`);
    } else {
      setResumeData({ ...resumeData, skills: [...resumeData.skills, skill] });
      //  setSkillArray([...skillArray,skill])
    }
  };

  // post
  const createResume1 = async () => {
    try {
      if (
        resumeData.fullName == "" ||
        resumeData.jobTitle == "" ||
        resumeData.location == "" ||
        resumeData.email == "" ||
        resumeData.phn == "" ||
        resumeData.githubl == "" ||
        resumeData.linkdln == "" ||
        resumeData.portfoliolink == "" ||
        resumeData.courseName == "" ||
        resumeData.collegeName == "" ||
        resumeData.university == "" ||
        resumeData.yearPass == "" ||
        resumeData.jobName == "" ||
        resumeData.companyName == "" ||
        resumeData.locatiojob == "" ||
        resumeData.jobDuration == "" ||
        resumeData.professionalSummary == "" ||
        resumeData.skills == []
      ) {
        Swal.fire({
          icon: "error",
          title: "ERROR",
          text: "PLEASE FILL THE FORM",
        });
      } else {
        let apiResponse = await addResume(resumeData);
        if (apiResponse.status == 201) {
          Swal.fire({
            icon: "success",
            title: "Saved",
            text: "Form saved successfully",
          });
          console.log(apiResponse);
        } else {
          Swal.fire({
            icon: "error",
            title: "ERROR",
            text: "ERROR occured",
          });
        }
        
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "ERROR",
        text: "PLEASE FILL THE FORM",
      });
      console.log(error);
    }
  };

  const renderForm = (currentStep) => {
    switch (currentStep) {
      case 0:
        return (
          <div>
            <Typography variant="h4"> Personal Details </Typography>
            <Box>
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, fullName: e.target.value })
                }
                sx={{ width: "100%" }}
                value={resumeData.fullName}
                id="fname"
                label="Full Name"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, jobTitle: e.target.value })
                }
                value={resumeData.jobTitle}
                sx={{ width: "100%" }}
                id="jobTitle"
                label="Job Title"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, location: e.target.value })
                }
                value={resumeData.location}
                sx={{ width: "100%" }}
                id="jobLocation"
                label="Location"
                variant="standard"
              />
            </Box>
          </div>
        );
      case 1:
        return (
          <div>
            <Typography variant="h4"> Contact Details </Typography>
            <Box>
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, email: e.target.value })
                }
                value={resumeData.email}
                sx={{ width: "100%" }}
                id="email"
                label="E-mail"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, phn: e.target.value })
                }
                value={resumeData.phn}
                sx={{ width: "100%" }}
                id="phnNo"
                label="Phone Number"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, githubl: e.target.value })
                }
                value={resumeData.githubl}
                sx={{ width: "100%" }}
                id="detailsGitLink"
                label="GitHub Profile LInk"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, linkdln: e.target.value })
                }
                value={resumeData.linkdln}
                sx={{ width: "100%" }}
                id="detaisLinkdln"
                label="Linkdln Profile LInk"
                variant="standard"
              />

              <TextField
                onChange={(e) =>
                  setResumeData({
                    ...resumeData,
                    portfoliolink: e.target.value,
                  })
                }
                value={resumeData.portfoliolink}
                sx={{ width: "100%" }}
                id="portfolioDeta"
                label="Portfolio LInk"
                variant="standard"
              />
            </Box>
          </div>
        );
      case 2:
        return (
          <div>
            <Box>
              <Typography variant="h4">
                {" "}
                Educational Details Details{" "}
              </Typography>

              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, courseName: e.target.value })
                }
                value={resumeData.courseName}
                sx={{ width: "100%" }}
                id="courseName"
                label="Course Name"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, collegeName: e.target.value })
                }
                value={resumeData.collegeName}
                sx={{ width: "100%" }}
                id="collegeName"
                label="College Name"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, university: e.target.value })
                }
                value={resumeData.university}
                sx={{ width: "100%" }}
                id="university"
                label="University"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, yearPass: e.target.value })
                }
                value={resumeData.yearPass}
                sx={{ width: "100%" }}
                id="passout year"
                label="Year Of Passout"
                variant="standard"
              />
            </Box>
          </div>
        );
      case 3:
        return (
          <div>
            <Box>
              <Typography variant="h4"> Work Experience </Typography>

              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, jobName: e.target.value })
                }
                value={resumeData.jobName}
                sx={{ width: "100%" }}
                id="jobOrInternshio"
                label="Job or Internship"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, companyName: e.target.value })
                }
                value={resumeData.companyName}
                sx={{ width: "100%" }}
                id="companyName"
                label="Company Name"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, locatiojob: e.target.value })
                }
                value={resumeData.locatiojob}
                sx={{ width: "100%" }}
                id="jobLocation"
                label="Location"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, jobDuration: e.target.value })
                }
                value={resumeData.jobDuration}
                sx={{ width: "100%" }}
                id="jobDuration"
                label="Duration"
                variant="standard"
              />
            </Box>
          </div>
        );
      case 4:
        return (
          <div>
            <Box>
              <Typography variant="h4">Skills & Certifications</Typography>
              <TextField
                onChange={(e) => settrSkillsInput(e.target.value)}
                sx={{ width: "100%", marginBottom: "10px" }}
                id="Skills"
                label="Add Skill"
                variant="standard"
              />
              <Button
                onClick={() => pushSkills(skillsInput)}
                variant="contained"
              >
                ADD
              </Button>

              <Typography>Suggestions</Typography>

              <Box>
                {skillsbtn.map((eachSkill, index) => (
                  <Button
                    onClick={() => pushSkills(eachSkill)}
                    sx={{ marginRight: "10px" }}
                    key={index}
                    variant="outlined"
                  >
                    {eachSkill}
                  </Button>
                ))}
              </Box>
            </Box>
          </div>
        );
      case 5:
        return (
          <div>
            <Box>
              <Divider>
                <Typography variant="h4">Professional Summary</Typography>
              </Divider>
              <TextField
                sx={{ width: "100%", marginBottom: "10px" }}
                onChange={(e) =>
                  setResumeData({
                    ...resumeData,
                    professionalSummary: e.target.value,
                  })
                }
                value={resumeData.professionalSummary}
                id="proffesionalSummary"
                label="Write a short Summary of youreself"
                variant="standard"
                multiline
                defaultValue="I'm a passionate full-stack developer with hands-on experience in React, Node... "
                rows={4}
              />
            </Box>
          </div>
        );
      default:
        break;
    }
  };
  return (
    //div with width 100%
    <Container maxWidth="md">
      {/* stepper intial configuration */}
      <Stepper activeStep={activeStep}>
        {steps.map((label, index) => {
          const stepProps = {};
          const labelProps = {};

          return (
            <Step key={label} {...stepProps}>
              <StepLabel {...labelProps}>{label}</StepLabel>
            </Step>
          );
        })}
      </Stepper>
      {activeStep === steps.length ? (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>
            All steps completed - you&apos;re finished
          </Typography>
          <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
            <Box sx={{ flex: "1 1 auto" }} />
            <Button onClick={handleReset}>Reset</Button>
          </Box>
        </React.Fragment>
      ) : (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
          {renderForm(activeStep)}
          <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
            <Button
              color="inherit"
              disabled={activeStep === 0}
              onClick={handleBack}
              sx={{ mr: 1 }}
            >
              Back
            </Button>
            <Box sx={{ flex: "1 1 auto" }} />

            {activeStep === steps.length - 1 ? (
              <Button onClick={createResume1}>Finish</Button>
            ) : (
              <Button onClick={handleNext}> NEXT </Button>
            )}
          </Box>
        </React.Fragment>
      )}
    </Container>
  );
};

export default StepperComp;
