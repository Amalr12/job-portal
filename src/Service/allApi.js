
import {commonApi}  from "./CommonApi"
import {serverURL} from "./ServerURL"

//add job data
export const addJobDataAPI=async(reqBody)=>{
    return await commonApi("POST",`${serverURL}/jobs`,reqBody)
}
//get all job data

export const getAllJobDataAPI= async()=>{
    return await commonApi("GET",`${serverURL}/jobs`,"")
}

//api to delete job
export const deleteJobDataAPI= async(id)=>{
    return await commonApi("DELETE",`${serverURL}/jobs/${id}`,"")
}

//api to edit job
export const getEditJobDataAPI= async(id)=>{
    return await commonApi("GET",`${serverURL}/jobs/${id}`,"")
}

//api to update the edited job
export const updateEditJobDataAPI= async(id,reqBody)=>{
    return await commonApi("PUT",`${serverURL}/jobs/${id}`,reqBody)
}