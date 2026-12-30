import type {
    HTMLInputTypeAttribute,
    ChangeEventHandler
} from "react";

type CustomInputProps = {
    icon:string;
    type?:HTMLInputTypeAttribute;
    required?:boolean;
    className?:string;
    placeholder?:string;
    value?: string;
    onChange?: ChangeEventHandler<HTMLInputElement>;
    minLength?:number;
    maxLength?:number;
    id?:string
}

function CustomInput({
    icon,
    type      = "password",
    required  =true,
    className ,
    placeholder = "*******",
    value,
    onChange,
    minLength,
    maxLength,
    id
}:CustomInputProps){
    return(
   
        <div className="input-box">
            <i className={`bx ${icon}`} />

            <input
            type={type}
            className={className}
            required={required}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            minLength={minLength}
            maxLength={maxLength}
            id={id}
            />
        </div>
 
        )}
    
export{
    CustomInput
}

export type {
    CustomInputProps
}