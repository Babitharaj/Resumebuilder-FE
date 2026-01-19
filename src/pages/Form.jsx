import React, { useState } from 'react'
import StepperComponent from '../components/StepperComponent'
import PreviewComp from '../components/PreviewComp'

const Form = () => {
  const [isFinishClick, setIsFinishClick] = useState(false)
 

  const [resumeData, setResumeData] = useState({
fullName:"",
jobTitle:"",
jobLocation:"",
email:"",
phNo:"",
gitLink:"",
LinkedinLink:"",
portfolioLink:"",
courseName:"",
collegeName:"",
university:"",
yop:"",
jobName:"",
companyName:"",
companyLocation:"",
jobDuration:"",
skills:[],
summary:""

 })//{} is used for multi field form data 
  return (
   <>
   <section>
   
      <div className='row my-5'>
        <div className="col-md-6">
          <StepperComponent resumeData={resumeData} setResumeData={setResumeData} setIsFinishClick={setIsFinishClick} />
        </div>
        <div className="col-md-6">
          <PreviewComp resumeData={resumeData} isFinishClick={isFinishClick} />
        </div>
      </div>
   
   </section>
   </>
  )
}

export default Form