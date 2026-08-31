import { Box, Typography } from "@mui/material";
import logo from "../../../assets/logo.png"

export default function LoginLeft(){

    return(
        <Box 
    sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
    }}
>
            <Box component="img"
            src= {logo}
            sx={{height:"50px", width:"150px"}}>
                
            </Box>
            <Typography >
                Work + Culture
            </Typography>
        </Box>
    )
}