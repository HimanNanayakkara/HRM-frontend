import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup"
import { Button, TextField, Typography } from "@mui/material";
import { useState } from "react";
import { useAuth } from "../../../context/AuthContext";
import "../Login.scss";
import { useNavigate } from "react-router-dom";

type LoginData={
    username: string;
    password:string;
}

const schema = yup.object({
    username: yup
        .string()
        .required("Username is required"),

    password: yup
        .string()
        .required("Password is required"),
});

export default function LoginForm(){
    const navigate = useNavigate();
    const { login } = useAuth();
    const [serverError, setServerError] = useState("");
    const{register,handleSubmit,formState:{errors,isSubmitting}}=useForm<LoginData>({resolver:yupResolver(schema),
        defaultValues:{
            username:"",
            password:"",
        },
        mode:"onBlur"
    })
    const onSubmit= async(data:LoginData)=>{
        setServerError("")
        try{
            await login(data.username,data.password);
            navigate("/dashboard");
            console.log("API URL:", import.meta.env.VITE_API_URL);
            
        } catch(error){
            setServerError("Invalid usernme or pw")
            console.log("API URL:", import.meta.env.VITE_API_URL);
        }
        
    }
    return(
        <>
        {serverError && (
            <Typography className="server-error">
                {serverError}
            </Typography>
        )}
        <form className="login-form" onSubmit={handleSubmit(onSubmit)}>
            <TextField
                className="login-input"
                label="Username"
                {...register("username")}
                error={!!errors.username}
                helperText={errors.username?.message}
            />
            <TextField
                className="login-input"
                label="Password"
                type="password"
                {...register("password")}
                error={!!errors.password}
                helperText={errors.password?.message}
            />
            <Button  className="login-button" type ="submit" disabled={isSubmitting}> {isSubmitting ? "Signing in..." : "Sign in"} </Button>
        </form>
        </>
    )
}