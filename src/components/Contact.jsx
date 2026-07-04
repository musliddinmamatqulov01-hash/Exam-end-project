import { 
  Box, 
  Container, 
  Typography, 
  Grid, 
  Breadcrumbs, 
  Link, 
  Divider 
} from "@mui/material";
import { useNavigate } from "react-router";
import { useTranslation } from "react-i18next";

import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email"; // Инро иваз кардем
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

export default function Contacts() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const offices = [
    {
      id: 1,
      title: "Центральный офис и склад",
      phone: "+7 (3952) 648-138",
      email: "postav.irk@mail.ru",
      whatsapp: "+7 (924) 626-33-40",
      address: "г. Иркутск, ул. Ракитная стр. 4 корп. 11",
      hours: "Пн-Пт с 9:00 до 18:00, сб с 09:00 до 14:00",
      mapUrl: "https://yandex.ru/map-widget/v1/?ll=104.254181%2C52.261896&mode=search&oid=120286829774&ol=biz&z=16"
    },
    {
      id: 2,
      title: "Офис и склад на Трактовой",
      phone: "+7 (3952) 648-988",
      email: "post5447374@gmail.com",
      whatsapp: null, 
      address: "Адрес: г. Иркутск, ул. Трактовая 7/7",
      hours: "Пн-Пт с 9:00 до 18:00, сб с 09:00 до 14:00",
      mapUrl: "https://yandex.ru/map-widget/v1/?ll=104.225010%2C52.311317&mode=search&ol=geo&uri=ymapsbm1%3A%2F%2Fgeo%3Fdata%3DCZosNzk0OTY3NDMS0KLQvtC20LjQutC40YHRgtC%2B0L0sINCY0YDQutGD0YLRgdC6LCDQotGA0LDQutGC0L7QstCw0Y8g0YPQu9C40YbQsCwgNy83IgoN7ZpGBlVbYVRC&z=16"
    }
  ];

  return (
    <Container maxWidth="xl" sx={{ py: 4, bgcolor: "#fff", minHeight: "80vh" }}>
      <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 3 }}>
        <Link 
          underline="hover" 
          color="inherit" 
          onClick={() => navigate("/")} 
          sx={{ cursor: "pointer", fontSize: "14px" }}
        >
          {t("Главная") || "Главная"}
        </Link>
        <Typography color="text.primary" sx={{ fontSize: "14px" }}>
          {t("Контакты") || "Контакты"}
        </Typography>
      </Breadcrumbs>

      <Typography variant="h3" sx={{ fontWeight: 800, color: "#1e293b", mb: 6, fontSize: { xs: "28px", md: "40px" } }}>
        {t("Контакты") || "Контакты"}
      </Typography>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {offices.map((office, index) => (
          <Box key={office.id}>
            <Grid container spacing={4} alignItems="center">
              
              <Grid item xs={12} md={5}>
                <Typography variant="h5" sx={{ fontWeight: 700, color: "#1e293b", mb: 4, fontSize: "20px" }}>
                  {office.title}
                </Typography>

                <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
                  {/* Телефон */}
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <PhoneIcon sx={{ color: "#1e4ed8", fontSize: "20px" }} />
                    <Link href={`tel:${office.phone.replace(/[^0-9+]/g, '')}`} underline="none" sx={{ color: "#334155", fontWeight: 500, "&:hover": { color: "#1e4ed8" } }}>
                      {office.phone}
                    </Link>
                  </Box>

<Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
  <EmailIcon sx={{ color: "#1e4ed8", fontSize: "20px" }} /> 
  <Link 
    href={`mailto:${office.email}`} 
    underline="none" 
    sx={{ color: "#334155", fontWeight: 500, "&:hover": { color: "#1e4ed8" } }}
  >
    {office.email}
  </Link>
</Box>

                  {office.whatsapp && (
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                      <WhatsAppIcon sx={{ color: "#25d366", fontSize: "20px" }} />
                      <Link href={`https://wa.me/${office.whatsapp.replace(/[^0-9]/g, '')}`} target="_blank" underline="none" sx={{ color: "#334155", fontWeight: 500, "&:hover": { color: "#25d366" } }}>
                        {office.whatsapp}
                      </Link>
                    </Box>
                  )}

                  <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2 }}>
                    <LocationOnIcon sx={{ color: "#1e4ed8", fontSize: "20px", mt: 0.3 }} />
                    <Typography sx={{ color: "#334155", fontWeight: 500 }}>
                      {office.address}
                    </Typography>
                  </Box>

                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <AccessTimeIcon sx={{ color: "#1e4ed8", fontSize: "20px" }} />
                    <Typography sx={{ color: "#475569", fontSize: "14px" }}>
                      {office.hours}
                    </Typography>
                  </Box>
                </Box>
              </Grid>

              {/* Қисми Харитаи интерактивӣ (Рост) */}
              <Grid item xs={12} md={7}>
                <Box 
                  sx={{ 
                    width: "100%", 
                    height: { xs: "250px", sm: "350px" }, 
                    borderRadius: "8px", 
                    overflow: "hidden", 
                    boxShadow: "0px 4px 12px rgba(0,0,0,0.05)",
                    border: "1px solid #e2e8f0"
                  }}
                >
                  <iframe 
                    src={office.mapUrl} 
                    width="100%" 
                    height="100%" 
                    frameBorder="0" 
                    allowFullScreen={true}
                    style={{ position: "relative", border: 0 }}
                    title={office.title}
                  />
                </Box>
              </Grid>

            </Grid>

            {index < offices.length - 1 && (
              <Divider sx={{ my: 6, borderColor: "#f1f5f9" }} />
            )}
          </Box>
        ))}
      </Box>
    </Container>
  );
}