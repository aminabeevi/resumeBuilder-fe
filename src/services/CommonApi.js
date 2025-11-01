import axios from "axios";

const CommonApi=async(method,url,reqBody)=>{
    let objConfig={
        method:method,
        url:url,
        data:reqBody
    }
    return await axios(objConfig).then((crrt)=>{
        return crrt
    }).catch((err)=>{
        return err
    })
}
export default CommonApi

