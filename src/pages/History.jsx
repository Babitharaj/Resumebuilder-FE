import React, { useEffect, useState } from "react";
import Typography from "@mui/material/Typography";
import { deleteResumeData, editResumeData, getResumeDataApi } from "../services/AllApi";
import PreviewComp from "../components/PreviewComp";
import { Box, Divider, TextField } from "@mui/material";
import { MdDelete } from "react-icons/md";
import Swal from "sweetalert2";
import Button from "@mui/material/Button";
import Modal from "@mui/material/Modal";
import { MdEdit } from "react-icons/md";

const History = () => {
  const [data, setData] = useState([]);

  //for modal
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  //edit data

  const [editData, setEditData] = useState({
    fullName: "",
    jobTitle: "",
    jobLocation: "",
    email: "",
    phNo: "",
    gitLink: "",
    LinkedinLink: "",
    portfolioLink: "",
    courseName: "",
    collegeName: "",
    university: "",
    yop: "",
    jobName: "",
    companyName: "",
    companyLocation: "",
    jobDuration: "",
    skills: [],
    summary: "",
  });

  //for edit skill field
  
const [skillInp, setSkillInp] = useState("")

const addSkill=()=>{
  if(skillInp !=""){
     if (editData.skills.includes(skillInp)) {
      alert("Skill is already added");
    } else {
    setEditData({...editData,skills:[...editData.skills,skillInp]})
    }
  }
}


  useEffect(() => {
    getAllResumeData();
  }, []);

  //for modal style
  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 800,
    bgcolor: "background.paper",
    border: "2px solid #000",
    boxShadow: 24,
    p: 4,
  };

  const getAllResumeData = async () => {
    try {
      let apiResp = await getResumeDataApi();
      if (apiResp.status == 200) {
        setData(apiResp.data);
      } else {
        Swal.fire({
          title: "Error!",
          text: "Something went wrong while getting resume data",
          icon: "error",
        });
      }
    } catch (error) {
      Swal.fire({
        title: "Error!",
        text: "Something went wrong while getting resume data",
        icon: "error",
      });
    }
  };

  const onDeleteClick = async (id) => {
    try {
      let apiResponse = await deleteResumeData(id);
      if (apiResponse.status == 200) {
        Swal.fire({
          title: "Delete!",
          text: "Sucessfully Deleted",
          icon: "success",
        });
        getAllResumeData();
      } else {
        Swal.fire({
          title: "Error!",
          text: "Something went wrong while delete data",
          icon: "error",
        });
      }
    } catch (error) {
      Swal.fire({
        title: "Error!",
        text: "Something went wrong while delete data",
        icon: "error",
      });
    }
  };


  const onEditClick = async()=>{
    try {
      let apiResp = await editResumeData(editData.id,editData)

      if (apiResp.status ==200) {
        Swal.fire({
        title: "Edited!",
        text: "Successfully Edited",
        icon: "success",
      });
      getAllResumeData()
      handleClose()

      } else {
        Swal.fire({
        title: "Error!",
        text: "Something went wrong while Edit data",
        icon: "error",
      });
      }

    } catch (error) {
      Swal.fire({
        title: "Error!",
        text: "Something went wrong while Edit data",
        icon: "error",
      });
    }
  }
  return (
    <>
      <Typography className="text-center fw-bold my-3 fs-3" variant="h5">
        History
      </Typography>
      {data.length > 0 ? (
        <Box className="row my-5">
          {data.map((eachResume, i) => (
            <Box className="col-md-6" key={i}>
              <button
                className="btn btn-danger"
                onClick={() => onDeleteClick(eachResume.id)}
                variant="outlined"
              >
                Delete <MdDelete />
              </button>
              <button className="btn btn-warning ms-2" onClick={()=>{
                setEditData(eachResume)
                handleOpen()
              }}>
                Edit <MdEdit />
              </button>
              <PreviewComp resumeData={eachResume} isFromHistory={true}/>
            </Box>
          ))}
        </Box>
      ) : (
        <Typography className="text-center fw-bold my-3" variant="h5">
          No Resume Added
        </Typography>
      )}

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Edit Resume
          </Typography>
          <Box className="row d-flex justify-content-between">
            <div className="col-md-6">
              <TextField
              onChange={(e)=>setEditData({...editData,fullName:e.target.value})}
              value={editData.fullName}
                className="w-100"
                id="standard-basic"
                label="Full Name"
                variant="standard"
              />
              <TextField
              onChange={(e)=>setEditData({...editData,jobTitle:e.target.value})}
              value={editData.jobTitle}
                className="w-100"
                id="standard-basic"
                label="Job Title"
                variant="standard"
              />
              <TextField
              onChange={(e)=>setEditData({...editData,jobLocation:e.target.value})}
              value={editData.jobLocation}
                className="w-100"
                id="standard-basic"
                label="Location"
                variant="standard"
              />
              <TextField
              onChange={(e)=>setEditData({...editData,email:e.target.value})}
              value={editData.email}
                className="w-100"
                id="standard-basic"
                label="Email"
                variant="standard"
              />
              <TextField
               onChange={(e)=>setEditData({...editData,phNo:e.target.value})}
              value={editData.phNo}
                className="w-100"
                id="standard-basic"
                label="Phone Number"
                variant="standard"
              />
              <TextField
               onChange={(e)=>setEditData({...editData,gitLink:e.target.value})}
              value={editData.gitLink}
                className="w-100"
                id="standard-basic"
                label="GitHub Profile Link"
                variant="standard"
              />
              <TextField
               onChange={(e)=>setEditData({...editData,LinkedinLink:e.target.value})}
              value={editData.LinkedinLink}
                className="w-100"
                id="standard-basic"
                label="LinkedIn Profile Link"
                variant="standard"
              />
              <TextField
               onChange={(e)=>setEditData({...editData,portfolioLink:e.target.value})}
              value={editData.portfolioLink}
                className="w-100"
                id="standard-basic"
                label="Portfolio Link"
                variant="standard"
              />

              <TextField
               onChange={(e)=>setEditData({...editData,courseName:e.target.value})}
              value={editData.courseName}
                className="w-100"
                id="standard-basic"
                label="Course Name"
                variant="standard"
              />
            </div>
            <div className="col-md-6">
              <TextField
              onChange={(e)=>setEditData({...editData,collegeName:e.target.value})}
              value={editData.collegeName}
                className="w-100"
                id="standard-basic"
                label="College Name"
                variant="standard"
              />
              <TextField
              onChange={(e)=>setEditData({...editData,university:e.target.value})}
              value={editData.university}
                className="w-100"
                id="standard-basic"
                label="University"
                variant="standard"
              />
              <TextField
              onChange={(e)=>setEditData({...editData,yop:e.target.value})}
              value={editData.yop}
                className="w-100"
                id="standard-basic"
                label="Year of Passout"
                variant="standard"
              />
              <TextField
              onChange={(e)=>setEditData({...editData,jobName:e.target.value})}
              value={editData.jobName}
                className="w-100"
                id="standard-basic"
                label="Job or Internship"
                variant="standard"
              />
              <TextField
              onChange={(e)=>setEditData({...editData,companyName:e.target.value})}
              value={editData.companyName}
                className="w-100"
                id="standard-basic"
                label="Company Name"
                variant="standard"
              />
              <TextField
              onChange={(e)=>setEditData({...editData,companyName:e.target.value})}
              value={editData.companyName}
                className="w-100"
                id="standard-basic"
                label="Location"
                variant="standard"
              />
              <TextField
              onChange={(e)=>setEditData({...editData,jobDuration:e.target.value})}
              value={editData.jobDuration}
                className="w-100"
                id="standard-basic"
                label="Duration"
                variant="standard"
              />
          

              <TextField
              onChange={(e)=>setEditData({...editData,summary:e.target.value})}
              value={editData.summary}
               className="w-100 my-2"
                id="standard-basic"
                label="Write a short summary of yourself"
                variant="standard"
              />

              <Divider className="my-2">
                Skills
              </Divider>
              {editData.skills.map((eachSkill)=>(
                <Button className="me-2" variant="outlined">{eachSkill}</Button>
              ))}
                 <Box>
                   <TextField
                   onChange={(e)=>setSkillInp(e.target.value)}
                className="w-100 my-2"
                id="standard-basic"
                label="Add Skills"
                variant="standard"
              />
              <Button variant ="contained" onClick={addSkill}>Add Skill</Button>
                 </Box>

            </div>


          </Box>

          <div>
            <Button onClick={handleClose} variant="contained">Cancel</Button>
             <Button onClick={onEditClick} variant="contained">Submit</Button>
          </div>
        </Box>
      </Modal>
    </>
  );
};

export default History;
