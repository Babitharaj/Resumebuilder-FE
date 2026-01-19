import React from 'react'
import { FaFileCode, FaFileDownload } from "react-icons/fa";
import './ResumeGen.css'
import Typography from "@mui/material/Typography";
import { Link } from "react-router-dom";
import { Box } from "@mui/material";
const ResumeGenerator = () => {
  return (
    <>
     <section id="create">
        <div className="container">
          <div className="row">
            <Typography variant="h5" className="text-center fs-5 my-5">
              Create a job-winning Resume in minutes
            </Typography>

            <div className="col-md-6 d-flex justify-content-center">
              <Box className="box3 text-center">
                <Typography
                  variant="button"
                  gutterBottom
                  sx={{ display: "block" }}
                >
                  <FaFileCode className="text-primary fs-4" />
                </Typography>
                <Typography variant="h5" className="fs-5 mt-3">
                  Add your Information
                </Typography>
                <Typography variant="p" className="mb-2">
                  Add pre-written examples to each.
                </Typography>
                <Typography variant="h5" className="fs-5 mt-3">
                  Step1
                </Typography>
              </Box>
            </div>
            <div className="col-md-6 d-flex justify-content-center">
              <Box className="text-center box3">
                <Typography
                  variant="button"
                  gutterBottom
                  sx={{ display: "block" }}
                >
                  <FaFileDownload className="text-danger fs-4"/>
                </Typography>
                <Typography variant="h5" className="fs-5 mt-3">
                  Download your Resume
                </Typography>
                <Typography variant="p" className="mb-2 fw-5">
                 Download and start applying
                </Typography>
                <Typography variant="h5" className="fs-5 mt-3">
                  Step2
                </Typography>
              </Box>
            </div>

            <Box className="text-center my-5">
              <Link to="/form" className="btn btn-primary ">LET'S START</Link>
            </Box>
          </div>
        </div>
      </section>
    </>
  )
}

export default ResumeGenerator