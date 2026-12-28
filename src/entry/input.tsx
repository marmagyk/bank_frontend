import type {  HTMLInputTypeAttribute } from "react";


type CustomInputProps = {
    icon:string;
    type?:HTMLInputTypeAttribute;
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
   
        <div className="root">
            <i className={`bx ${icon}`} />

            <input
            type={type}
            className={className}
            required={required}
            placeholder={placeholder}
            />
        </div>
 
        )}
    
export{
    CustomInput
}

export type {
    CustomInputProps
}