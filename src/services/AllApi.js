import axiosConfig from "./AxiosConfig"
import { baseUrl } from "./BaseURL"

export const addResumeAPI = async(reqBody)=>{
return await axiosConfig("post",`${baseUrl}/resumeData`,reqBody)
}

export const getResumeDataApi = async()=>{
    return await axiosConfig("get",`${baseUrl}/resumeData`,'')
}

export const deleteResumeData= async(id)=>{
    return await axiosConfig("delete",`${baseUrl}/resumeData/${id}`,{})
}

export const editResumeData = async(id,reqBody)=>{
  return  await axiosConfig("put",`${baseUrl}/resumeData/${id}`,reqBody)
}