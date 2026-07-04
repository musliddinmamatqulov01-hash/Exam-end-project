import { useState } from "react";
import { 
  Box, 
  Container, 
  Typography, 
  Button, 
  Grid, 
  Breadcrumbs, 
  Link, 
  Divider 
} from "@mui/material";
import { useNavigate } from "react-router";
import { useTranslation } from "react-i18next";

export default function Delivery() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  
  // Ҳолат (state) барои гузариши байни тугмаҳо: 'rules' ё 'cost'
  const [activeTab, setActiveTab] = useState("rules");

  return (
    <Container maxWidth="xl" sx={{ py: 4, bgcolor: "#fff", minHeight: "80vh" }}>
      {/* Навигатсияи болоӣ (Breadcrumbs) */}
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
          {t("Доставка") || "Доставка"}
        </Typography>
      </Breadcrumbs>

      {/* Сарлавҳаи асосӣ ва Тугмаҳои гузариш */}
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 2, mb: 5 }}>
        <Typography variant="h3" sx={{ fontWeight: 800, color: "#1e293b", fontSize: { xs: "28px", md: "40px" } }}>
          {t("Доставка") || "Доставка"}
        </Typography>

        {/* Қисми тугмаҳо, ки аз ин тараф ба он тараф мегузаранд */}
        <Box sx={{ display: "flex", gap: 2 }}>
          <Button
            variant={activeTab === "rules" ? "contained" : "outlined"}
            onClick={() => setActiveTab("rules")}
            sx={{
              px: 3,
              py: 1.2,
              textTransform: "none",
              fontWeight: 600,
              borderRadius: "4px",
              bgcolor: activeTab === "rules" ? "#1e73ff" : "transparent",
              color: activeTab === "rules" ? "#fff" : "#1e73ff",
              borderColor: "#1e73ff",
              "&:hover": {
                bgcolor: activeTab === "rules" ? "#1565c0" : "rgba(30, 115, 255, 0.04)",
                borderColor: "#1565c0"
              }
            }}
          >
            Правила доставки
          </Button>
          <Button
            variant={activeTab === "cost" ? "contained" : "outlined"}
            onClick={() => setActiveTab("cost")}
            sx={{
              px: 3,
              py: 1.2,
              textTransform: "none",
              fontWeight: 600,
              borderRadius: "4px",
              bgcolor: activeTab === "cost" ? "#1e73ff" : "transparent",
              color: activeTab === "cost" ? "#fff" : "#64748b",
              borderColor: activeTab === "cost" ? "#1e73ff" : "#cbd5e1",
              "&:hover": {
                bgcolor: activeTab === "cost" ? "#1565c0" : "rgba(0, 0, 0, 0.04)",
                borderColor: activeTab === "cost" ? "#1565c0" : "#94a3b8"
              }
            }}
          >
            Стоимость услуг
          </Button>
        </Box>
      </Box>

      {/* Намоиши маълумот вобаста ба тугмаи интихобшуда */}
      {activeTab === "rules" ? (
        <Grid container spacing={6}>
          {/* Қисми чап */}
          <Grid item xs={12} md={6}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, color: "#1e293b" }}>
              Правила доставки
            </Typography>
            <Typography variant="body2" sx={{ color: "#475569", mb: 3, lineHeight: 1.7 }}>
              Доставка производится транспортом компании. Водитель не разгружает ТС (если это необходимо — 
              договариваетесь о платной разгрузке с водителем). Мы не сможем доставить заказ в случае если проезд к 
              месту доставки недоступен из-за сложных погодных условий.
            </Typography>
            <Typography variant="body2" sx={{ color: "#475569", mb: 3, lineHeight: 1.7 }}>
              Если к месту разгрузки невозможно подъехать — остановимся как можно ближе, без нарушений ПДД и 
              повреждений транспорта. Водитель службы доставки припаркуется так, чтобы выгрузить товары безопасно, 
              не создавая опасность пешеходам и другим автомобилям.
            </Typography>
            <Typography variant="body2" sx={{ color: "#475569", mb: 4, lineHeight: 1.7 }}>
              После получения и проверки заказа внимательно ознакомьтесь с документами и подпишите их. 
              <Box component="span" sx={{ display: "block", mt: 1, fontWeight: 600, color: "#ef4444" }}>
                Внимание! После подписания акта приёма-передачи претензии по количеству, а также качеству полученного 
                товара не принимаются.
              </Box>
            </Typography>

            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2, color: "#1e293b" }}>
              Для оформления услуги доставки необходимо предоставить следующие данные:
            </Typography>
            <Box component="ul" sx={{ pl: 2, color: "#475569", mb: 4, "& li": { mb: 1, fontSize: "14px" } }}>
              <li>контактное лицо;</li>
              <li>номер телефона контактного лица;</li>
              <li>адрес доставки.</li>
            </Box>

            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, color: "#1e293b" }}>
              Самовывоз
            </Typography>
            <Typography variant="body2" sx={{ color: "#475569", mb: 2, lineHeight: 1.7 }}>
              Если Вы хотите самостоятельно забрать товар, то ждем Вас по адресу: г. Иркутск, ул. Ракитная стр. 4 корп. 11
            </Typography>
            <Typography variant="body2" sx={{ color: "#64748b", fontStyle: "italic" }}>
              При самовывозе — необходимо уточнить время работы склада и наличие товара на складе по: +7 (3952) 648-138.
            </Typography>
          </Grid>

          {/* Қисми рост */}
          <Grid item xs={12} md={6}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, color: "#1e293b" }}>
              Доставка по г. Иркутску, в г. Ангарск, в г. Шелехов
            </Typography>
            <Typography variant="body2" sx={{ color: "#475569", mb: 3, lineHeight: 1.7 }}>
              Стоимость доставки стройматериалов рассчитывается сотрудником компании индивидуально. Услуга 
              доставки стройматериалов выполняется в день оформления заказа или в другой день, по согласованию с 
              клиентом компании.
            </Typography>
            <Typography variant="body2" sx={{ color: "#475569", mb: 3, lineHeight: 1.7 }}>
              Расписание работы службы доставки:<br />
              в будние дни с 09:00 до 18:00,<br />
              в субботу с 09:00 до 14:00.<br />
              Воскресенье — выходной день.
            </Typography>
            <Typography variant="body2" sx={{ color: "#475569", mb: 5 }}>
              Время осуществления доставки с клиентом согласовывается заранее.
            </Typography>

            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, color: "#1e293b" }}>
              Доставка в другие регионы РФ
            </Typography>
            <Typography variant="body2" sx={{ color: "#475569", mb: 2, lineHeight: 1.7 }}>
              Доставка в другие регионы осуществляется любыми транспортными компаниями по согласованию с клиентом 
              компании.
            </Typography>
            <Typography variant="body2" sx={{ color: "#475569", mb: 2, lineHeight: 1.7 }}>
              Доставка в терминалы транспортных компаний в пределах г. Иркутска — от 900 руб.
            </Typography>
            <Typography variant="body2" sx={{ color: "#475569", mb: 2, lineHeight: 1.7 }}>
              Доставка возможна в города и отдаленные населенные пункты Иркутской области, Красноярского края, 
              Республики Бурятии, Республики Саха (Якутия), Хабаровского края, Дальнего Востока, а также другие 
              регионы РФ.
            </Typography>
            <Typography variant="body2" sx={{ color: "#475569", mb: 2, lineHeight: 1.7 }}>
              Стоимость доставки в другие регионы России рассчитывается по тарифам ТК. Зависит от способа доставки, 
              веса, объема доставляемого груза.
            </Typography>
            <Typography variant="body2" sx={{ color: "#475569", lineHeight: 1.7 }}>
              Возможна загрузка полной машины (FTL) «под клиента» в любом направлении, стоимость определяется 
              индивидуально.
            </Typography>
          </Grid>
        </Grid>
      ) : (
        /* Ин қисм вақте нишон дода мешавад, ки тугмаи "Стоимость услуг" пахш шавад */
        <Box sx={{ py: 4, textAlign: "center", bgcolor: "#f8fafc", borderRadius: "8px", border: "1px dashed #cbd5e1" }}>
          <Typography variant="h5" sx={{ fontWeight: 700, color: "#1e293b", mb: 1 }}>
            Расчет стоимости услуг
          </Typography>
          <Typography variant="body1" sx={{ color: "#64748b" }}>
            Здесь будет калькулятор стоимости или таблица тарифов в зависимости от веса и зоны доставки.
          </Typography>
        </Box>
      )}
    </Container>
  );
}