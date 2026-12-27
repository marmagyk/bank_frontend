import { ReactNode } from "react";
import { HTMLInputTypeAttribute } from "react"
import { useTranslation } from "react-i18next"

type CustomInputProps = {
    icon:ReactNode;
    type?:React.HTMLInputTypeAttribute;
    required?:boolean;
    className?:string;
    placeholder:string;

}

function CustomInput({
    icon,
    type      = "text",
    required  =true,
    className = "input-box",
    placeholder 
}:CustomInputProps){
    return(
    <>
        <div>
        </div></>)}
    
export{
    CustomInput
}

export type {
    CustomInputProps
}