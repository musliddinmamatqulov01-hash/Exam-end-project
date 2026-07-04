import { Box, Typography, Button, Container } from "@mui/material";
import { useNavigate } from "react-router";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <Container 
      maxWidth="md" 
      sx={{ 
        display: "flex", 
        flexDirection: "column", 
        alignItems: "center", 
        justifyContent: "center", 
        minHeight: "75vh", 
        textAlign: "center",
        backgroundColor: "#fff",
        py: 6
      }}
    >
      {/* Иконкаи калони кӯк (Доира ва X) */}
      <Box sx={{ color: "#1e73ff", display: "flex", justifyContent: "center", mb: 2 }}>
        <CancelOutlinedIcon sx={{ fontSize: "100px", fontWeight: 100 }} />
      </Box>

      {/* Рақами 404 */}
      <Typography 
        variant="h1" 
        sx={{ 
          fontSize: { xs: "60px", md: "80px" }, 
          fontWeight: 700, 
          color: "#1e293b", 
          lineHeight: 1,
          mb: 1
        }}
      >
        404
      </Typography>

      {/* Навиштаҷоти Ошибка */}
      <Typography 
        variant="h6" 
        sx={{ 
          fontWeight: 700, 
          color: "#1e293b", 
          mb: 3,
          fontSize: "18px"
        }}
      >
        Ошибка
      </Typography>

      {/* Матнҳои тавзеҳотӣ */}
      <Box sx={{ maxWidth: "600px", mb: 5 }}>
        <Typography variant="body2" sx={{ color: "#64748b", lineHeight: 1.7, fontSize: "14px" }}>
          Возможно, вы попытались зайти на несуществующую или удалённую страницу.
        </Typography>
        <Typography variant="body2" sx={{ color: "#64748b", lineHeight: 1.7, fontSize: "14px" }}>
          Нам очень жаль, что вы не нашли страницу, которую искали. Попробуйте начать с главной.
        </Typography>
      </Box>

      {/* Тугмаи гузариш ба саҳифаи асосӣ */}
      <Button
        variant="contained"
        onClick={() => navigate("/")}
        sx={{
          bgcolor: "#1e73ff",
          color: "#fff",
          px: 5,
          py: 1.5,
          fontSize: "14px",
          fontWeight: 600,
          borderRadius: "4px",
          textTransform: "uppercase", // Ҳарфҳои калон айнан мисли расм
          boxShadow: "none",
          "&:hover": {
            bgcolor: "#1565c0",
            boxShadow: "none"
          }
        }}
      >
        На главную
      </Button>
    </Container>
  );
}