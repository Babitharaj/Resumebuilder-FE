import React, { useEffect } from "react";
import Paper from "@mui/material/Paper";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Button from "@mui/material/Button";
import { FaDownload } from "react-icons/fa";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

const PreviewComp = ({ resumeData, isFinishClick,isFromHistory }) => {

useEffect(() => {
      if(isFinishClick){
          onDownload()
      }
    }, [isFinishClick])
   
  const onDownload = async () => {
    //gets the papaer element using DOM method
    let element = document.getElementById(
      resumeData.id ? resumeData.id : "paperEl"
    );

   
    

    //create a canvas (image) of that element, htmlcanvas returns a promise so handled it with async await - scale:2 is for increasing the resolution of the image.
    let canvas = await html2canvas(element, { scale: 2 });
    let imageData = canvas.toDataURL("image/png");
    console.log(imageData);

    // Default export is a4 paper, portrait, using millimeters for units

    let pdf = new jsPDF("p", "mm", "a4");
    let pdfWidth = pdf.internal.pageSize.getWidth();

    let pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    //imageData, imagetype,mx,my,width,height

    pdf.addImage(imageData, "png", 0, 0, pdfWidth, pdfHeight);
    pdf.save("resume.pdf");
  };
  return (
    <>
      <Container>
        <Box className="text-center">
          {isFinishClick && (
            <Button className="btn" onClick={onDownload}>
              <FaDownload />
              Download Resume
            </Button>
          )}
          {isFromHistory && (
            <Button className="btn" onClick={onDownload}>
              <FaDownload />
              Download Resume
            </Button>
          )}
        </Box>
        <Box className="mx-5">
          <Paper
            id={resumeData.id ? resumeData.id : "paperEl"}
            elevation={15}
            className="p-5 text-center"
          >
            <Box className="">
              <Typography className="my-2" variant="h5">
                {resumeData.fullName}
              </Typography>
              <Typography className="fs-6 my-2" variant="h5" color="blue">
                {resumeData.jobTitle}
              </Typography>
              <Typography variant="p" className="fs-6 my-2">
                {resumeData.phNo} || {resumeData.email} ||{" "}
                {resumeData.jobLocation}
              </Typography>
              <Typography className="fs-6 my-2" variant="h5">
                <a href={resumeData.gitLink} target="_blank">
                  {resumeData.gitLink}
                </a>{" "}
                |
                <a href={resumeData.LinkedinLink} target="_blank">
                  {resumeData.LinkedinLink}
                </a>{" "}
                |
                <a href={resumeData.portfolioLink} target="_blank">
                  {resumeData.portfolioLink}
                </a>
              </Typography>
              <Divider variant="middle" flexItem>
                <Typography className="fs-6 my-2" variant="h6">
                  Summary
                </Typography>
              </Divider>
              <Typography variant="p" className="fs-6 my-2">
                {resumeData.summary}
              </Typography>

              <Divider variant="middle" flexItem>
                <Typography className="fs-6 my-2" variant="h6">
                  Education
                </Typography>
              </Divider>

              <Typography className="fs-6 my-2" variant="h5">
                {resumeData.courseName}
              </Typography>
              <Typography variant="p" className="fs-6 my-2">
                {resumeData.collegeName} || {resumeData.university} ||{" "}
                {resumeData.yop}
              </Typography>

              <Divider variant="middle" flexItem>
                <Typography className="fs-6 my-2" variant="h6">
                  Professional Experience
                </Typography>
              </Divider>

              <Typography className="fs-6 my-2" variant="h5">
                {resumeData.jobName}
              </Typography>
              <Typography variant="p" className="fs-6 my-2">
                {resumeData.companyName} || {resumeData.companyLocation} ||{" "}
                {resumeData.jobDuration}
              </Typography>
              <Divider variant="middle" flexItem>
                <Typography className="fs-6 my-2" variant="h6">
                  Skills
                </Typography>
              </Divider>

              {resumeData.skills.length > 0 && (
                <Box className="d-flex gap-3 mt-2">
                  {resumeData.skills.map((eachSkill) => (
                    <Button variant="outlined">{eachSkill}</Button>
                  ))}
                </Box>
              )}
            </Box>
          </Paper>
        </Box>
      </Container>
    </>
  );
};

export default PreviewComp;
