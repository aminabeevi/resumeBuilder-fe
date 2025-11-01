import { BaseUrl } from "./BaseUrl";
import CommonApi from "./CommonApi";

export const addResume=async(reqBody)=>{
    return await CommonApi("post",`${BaseUrl}/resumeDatas`,reqBody)
}
export const getResume=async()=>{
    return await CommonApi("get",`${BaseUrl}/resumeDatas`,"")   
}
export const deleteResume=async(id)=>{

    return await CommonApi('delete',`${BaseUrl}/resumeDatas/${id}`,{})
}

export const editResume=async(id,reqBody)=>{
return await CommonApi('put',`${BaseUrl}/resumeDatas/${id}`,reqBody)
}