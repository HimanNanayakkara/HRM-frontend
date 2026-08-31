import { Box, Typography } from "@mui/material";
import LoginLeft from "./components/LoginLeft";
import "./Login.scss";
import LoginForm from "./components/LoginForm";

export default function Login(){
    return(
        <Box className="animatedBackground" >

                <Box className="gradient-blob gradient-blob-a" />
                <Box className="gradient-blob gradient-blob-b" />
                <Box className="gradient-blob gradient-blob-c" />
                <Box className="gradient-blob gradient-blob-d" />

            <Box className ="login-capsule">
                <Box className="login-brand">
                <LoginLeft/>
                </Box>
  
            <Box className="login-content"
                
            >
            <Box className="login-card-header">
            <Typography className="login-title"> Welcome Back</Typography>
            <Typography  className="login-subtitle" > Sign in to your hr+ account </Typography>
            </Box>                
                <LoginForm/>
            </Box>
            </Box>
            
            
            
        </Box>
    )
}