import { useState } from "react";
import { setToken } from "./token";
import { useNavigate } from "react-router";
import { axiosRequest } from "./axiosRequest";
import { 
  Box, 
  Button, 
  TextField, 
  Typography, 
  Paper, 
  Alert, 
  CircularProgress,
  IconButton,
  InputAdornment
} from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    
    try {
      const response = await axiosRequest.post('auth/login', {
        email: email,
        password: password
      });
      
      if (!response.data.token) {
        setError("Токен нодуруст аст. Дубора кӯшиш кунед.");
        setIsLoading(false);
        return;
      }
      
      setToken(response.data.token);
      navigate("/");
    } catch (error) {
      console.error(error);
      setError("Email ё рамз нодуруст аст.");
    } finally {
      setIsLoading(false);
    }
  }

  const textFieldStyle = {
    mb: 2.5,
    "& .MuiInputLabel-root": { color: "#94a3b8" },
    "& .MuiInputLabel-root.Mui-focused": { color: "#6366f1" },
    "& .MuiOutlinedInput-root": {
      color: "#fff",
      borderRadius: "14px",
      background: "rgba(255, 255, 255, 0.02)",
      transition: "all 0.2s ease-in-out",
      "& fieldset": { borderColor: "rgba(255, 255, 255, 0.08)" },
      "&:hover fieldset": { borderColor: "rgba(255, 255, 255, 0.2)" },
      "&.Mui-focused fieldset": { borderColor: "#6366f1", boxShadow: "0 0 12px rgba(99, 102, 241, 0.2)" },
    },
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        margin: 0,
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "radial-gradient(circle at 50% 50%, #1e1b4b 0%, #0f172a 100%)",
        position: "relative",
        overflow: "hidden",
        px: 2,
        py: 6,
      }}
    >
      <Box sx={{
        position: "absolute", top: "20%", left: "25%", width: "350px", height: "350px",
        background: "radial-gradient(circle, rgba(99,102,241,0.15) 0%, rgba(0,0,0,0) 70%)", filter: "blur(40px)", pointerEvents: "none"
      }} />
      <Box sx={{
        position: "absolute", bottom: "15%", right: "25%", width: "400px", height: "400px",
        background: "radial-gradient(circle, rgba(139,92,246,0.12) 0%, rgba(0,0,0,0) 70%)", filter: "blur(50px)", pointerEvents: "none"
      }} />

      <Paper
        elevation={0}
        sx={{
          maxWidth: 420,
          width: "100%",
          p: { xs: 4, sm: 5 },
          borderRadius: "28px",
          background: "rgba(255, 255, 255, 0.03)",
          backdropFilter: "blur(25px)",
          WebkitBackdropFilter: "blur(25px)",
          border: "1px solid rgba(255, 255, 255, 0.08)",
          boxShadow: "0 30px 60px -15px rgba(0, 0, 0, 0.6)",
          zIndex: 1
        }}
      >
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", mb: 4 }}>
          <Box
            sx={{
              p: 1.8,
              borderRadius: "18px",
              background: "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 12px 24px rgba(99, 102, 241, 0.3)",
              mb: 2.5,
            }}
          >
            <LockOutlinedIcon sx={{ color: "#fff", fontSize: 26 }} />
          </Box>
          
          <Typography 
            variant="h4" 
            component="h1" 
            sx={{ color: "#fff", fontWeight: 800, letterSpacing: "-0.03em", mb: 1, fontSize: { xs: "1.75rem", sm: "2rem" } }}
          >
            Хуш омадед
          </Typography>
          
          <Typography variant="body2" sx={{ color: "#64748b", textAlign: "center", fontWeight: 500 }}>
            Барои идома додан, лутфан ворид шавед
          </Typography>
        </Box>

        <Box component="form" onSubmit={handleSubmit} noValidate>
          <TextField
            required
            fullWidth
            id="email"
            label="Почтаи электронӣ"
            name="email"
            autoComplete="email"
            autoFocus
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="misol@gmail.com"
            InputLabelProps={{ shrink: true }}
            sx={textFieldStyle}
          />
          
          <TextField
            required
            fullWidth
            name="password"
            label="Рамз"
            type={showPassword ? "text" : "password"}
            id="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            InputLabelProps={{ shrink: true }}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label="toggle password visibility"
                    onClick={() => setShowPassword(!showPassword)}
                    edge="end"
                    sx={{ color: "#64748b" }}
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={textFieldStyle}
          />

          {error && (
            <Alert 
              severity="error" 
              variant="outlined"
              sx={{ 
                mb: 3, 
                borderRadius: "14px", 
                color: "#f87171", 
                borderColor: "rgba(239, 68, 68, 0.2)",
                background: "rgba(239, 68, 68, 0.05)",
                fontWeight: 500,
                "& .MuiAlert-icon": { color: "#f87171" }
              }}
            >
              {error}
            </Alert>
          )}

          <Button
            type="submit"
            fullWidth
            variant="contained"
            disabled={isLoading}
            sx={{
              py: 1.6,
              borderRadius: "14px",
              textTransform: "none",
              fontSize: "0.95rem",
              fontWeight: 600,
              background: "linear-gradient(90deg, #6366f1 0%, #8b5cf6 100%)",
              boxShadow: "0 6px 20px rgba(99, 102, 241, 0.35)",
              transition: "all 0.2s ease-in-out",
              "&:hover": {
                background: "linear-gradient(90deg, #4f46e5 0%, #7c3aed 100%)",
                boxShadow: "0 8px 25px rgba(99, 102, 241, 0.5)",
              },
              "&:active": {
                transform: "scale(0.98)",
              },
            }}
          >
            {isLoading ? (
              <CircularProgress size={24} sx={{ color: "#fff" }} />
            ) : (
              "Ворид шудан"
            )}
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}