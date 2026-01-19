import React from "react";
import "./Home.css";
import { FaRegFile } from "react-icons/fa";
import Typography from "@mui/material/Typography";
import { Link } from "react-router-dom";
import { Box } from "@mui/material";

const Home = () => {
  const testiImag = [
    {
      img: "../assets/grid1.png",
      testiName: "asdfghj",
    },
    {
      img: "../assets/grid2.png",
      testiName: "wertyu",
    },
    {
      img: "/assets/grid7.png",
      testiName: "bnmcvbn",
    },
    {
      img: "/assets/grid1.png",
      testiName: "asdfghj",
    },
    {
      img: "/assets/grid2.png",
      testiName: "wertyu",
    },
    {
      img: "/assets/grid7.png",
      testiName: "bnmcvbn",
    },
    {
      img: "/assets/grid1.png",
      testiName: "asdfghj",
    },
    {
      img: "/assets/grid2.png",
      testiName: "wertyu",
    },
    {
      img: "/assets/grid7.png",
      testiName: "bnmcvbn",
    },
    {
      img: "/assets/grid1.png",
      testiName: "asdfghj",
    },
    {
      img: "/assets/grid2.png",
      testiName: "wertyu",
    },
    {
      img: "/assets/grid7.png",
      testiName: "bnmcvbn",
    },
  ];
  return (
    <>
      <section
        id="bannerImg"
        className="d-flex justify-content-center align-items-center"
      >
        <div className="box1 rounded border text-center">
          <Typography
            variant="h4"
            component={"h6"}
            className="text-light fs-4 mt-3"
          >
            Designed to get hired.{" "}
            <span className="mx-2 fs-4">
              <FaRegFile />
            </span>
          </Typography>
          <Typography variant="h5" className="fs-5 mt-3">
            Your skills, your story,your next job -all in one
          </Typography>
          <Link to="/resumeGen" className="btn btn-primary mt-3 fw-500">
            Make your Resume
          </Link>
        </div>
      </section>

      <section id="tool">
        <Box className="container">
          <Box className="row">
            <Typography variant="h5" className="text-center fs-5 mt-3">
              Tools
            </Typography>

            <Box className="col-md-6">
              <Typography variant="h5" className="fs-5 mt-3">
                Resume
              </Typography>
              <Typography variant="p" className="">
                Create unlimited new resumes and easily edit them afterwants.
              </Typography>
              <Typography variant="h5" className="fs-5 mt-3">
                Cover Letters
              </Typography>
              <Typography variant="p" className="">
                Easily write professional cover letters.
              </Typography>

              <Typography variant="h5" className="fs-5 mt-3">
                Jobs
              </Typography>
              <Typography variant="p" className="">
                Automatically receives new and reelevant job postings.
              </Typography>

              <Typography variant="h5" className="fs-5 mt-3">
                Applications
              </Typography>
              <Typography variant="p" className="">
                Effortlessly manage and track your job application in an
                organized manner.
              </Typography>
            </Box>
            <Box className="col md-6">
              <Box className="d-flex justify-content-center align-items-center">
                <img
                  className="img-fluid w-50"
                  src="https://cdn-images.zety.com/images/zety/landings/builder/resume-builder-jumbotron-image@3x.png"
                  alt={"reumetemplate"}
                  loading="lazy"
                />
              </Box>
            </Box>
          </Box>
        </Box>
      </section>

      <section id="box2"></section>

      <section id="testimony">
        <Box className="container">
          <Box className="row">
            <Typography variant="h5" className="text-center fs-5 my-3">
              Testimony
            </Typography>

            <Box className="col-md-6 p-4">
              <Typography variant="h5" className="fs-5 mt-3">
                Trusted by professionals worldwide
              </Typography>
              <Typography variant="p" className="mb-2">
                Al Live Career. we don't just help you create resumes - we help
                you land the job. Whether you're a seasoned professional or just
                starting out. our tools are designed to set result.
              </Typography>

              <Typography variant="p" className="mt-3">
                In fact, users who used LiveCareer report getting hired an
                average of 48 days faster.
              </Typography>

              <Typography variant="p" className="mt-2">
                Join thousands of job-seekers who've fast-tracked their careers
                with a resume that truly stands out.
              </Typography>
            </Box>
            <Box className="col-md-6">
              <Box className="row">
                {testiImag.map((eachTesti, i) => (
                  <Box className="col-md-3" key={i} gap={2}>
                    <img
                      className="img-fluid w-50"
                      src="../assets/grid1.png"
                      alt={eachTesti.testiName}
                      loading="lazy"
                    />
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>
        </Box>
      </section>
     
    </>
  );
};

export default Home;
