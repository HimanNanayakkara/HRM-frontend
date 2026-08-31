import { Box,  Typography } from "@mui/material";
import LoginForm from "./LoginForm";
import "../Login.scss";

export default function LoginCard(){
    return(
        <Box className="login-card">
            <Box className="login-card-header">
            <Typography variant = "h4" sx={{
                fontWeight: 600,
                color: "#204B57",
                mb: 1,
            }}> Welcome Back</Typography>
            <Typography sx={{  color: "#6B7C85" }}  > Sign in to your hr+ account </Typography>
            </Box>
            <Box>
                <LoginForm/>
            </Box>
                
        </Box>
    );
}