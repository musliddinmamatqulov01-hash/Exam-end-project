import { 
  Box, 
  Container, 
  Typography, 
  Grid, 
  Breadcrumbs, 
  Link 
} from "@mui/material";
import { useNavigate } from "react-router";
import { useTranslation } from "react-i18next";

// Иконкаҳои стандартӣ ва бехатар барои Material-UI
import QrCodeScannerIcon from "@mui/icons-material/QrCodeScanner";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import DescriptionIcon from "@mui/icons-material/Description";

export default function Payment() {
  const navigate = useNavigate();
  const { t } = useTranslation();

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
          {t("Оплата") || "Оплата"}
        </Typography>
      </Breadcrumbs>

      {/* Сарлавҳаи асосӣ */}
      <Typography variant="h3" sx={{ fontWeight: 800, color: "#1e293b", mb: 6, fontSize: { xs: "28px", md: "40px" } }}>
        {t("Оплата") || "Оплата"}
      </Typography>

      <Grid container spacing={4}>
        {/* Қисми 1: Намудҳои пардохт (Сутуни чап) */}
        <Grid item xs={12} md={5}>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
            
            {/* QR-код */}
            <Box sx={{ display: "flex", gap: 2.5, alignItems: "flex-start" }}>
              <QrCodeScannerIcon sx={{ color: "#1e73ff", fontSize: "40px", mt: 0.5 }} />
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 700, color: "#1e293b", mb: 1, fontSize: "18px" }}>
                  QR-кодом
                </Typography>
                <Typography variant="body2" sx={{ color: "#475569", lineHeight: 1.6 }}>
                  Оплата моментально поступает на счёт продавца и позволяет избежать кассовых разрывов.
                </Typography>
              </Box>
            </Box>

            {/* Наличными */}
            <Box sx={{ display: "flex", gap: 2.5, alignItems: "flex-start" }}>
              <AccountBalanceWalletIcon sx={{ color: "#1e73ff", fontSize: "40px", mt: 0.5 }} />
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 700, color: "#1e293b", mb: 1, fontSize: "18px" }}>
                  Наличными
                </Typography>
                <Typography variant="body2" sx={{ color: "#475569", lineHeight: 1.6 }}>
                  Прямая передача денег продавцу «из рук в руки».
                </Typography>
              </Box>
            </Box>

            {/* Безналичный расчет */}
            <Box sx={{ display: "flex", gap: 2.5, alignItems: "flex-start" }}>
              <DescriptionIcon sx={{ color: "#1e73ff", fontSize: "40px", mt: 0.5 }} />
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 700, color: "#1e293b", mb: 1, fontSize: "18px" }}>
                  Безналичный расчет
                </Typography>
                <Typography variant="body2" sx={{ color: "#475569", lineHeight: 1.6 }}>
                  Перевод осуществляется на основании указанных в реквизитах данных организации.
                </Typography>
              </Box>
            </Box>

          </Box>
        </Grid>

        {/* Қисми 2: Матнҳои тавзеҳотӣ (Сутуни байн) */}
        <Grid item xs={12} md={4}>
          <Typography variant="body2" sx={{ color: "#475569", lineHeight: 1.8, mb: 4 }}>
            Мы любим животных и стараемся поддерживать тех из них, кому не посчастливилось иметь ласковых хозяев и тёплый кров. Один из проверенных способов это сделать — помочь благотворительному фонду «Луч Добра». Благодаря их труду ежегодно сотни питомцев находят свой новый дом.
          </Typography>
          <Typography variant="body2" sx={{ color: "#475569", lineHeight: 1.8 }}>
            Противоположная точка зрения подразумевает, что независимые государства лишь добавляют фракционных разногласий и представлены.
          </Typography>
        </Grid>

        {/* Қисми 3: Реквизитҳои пардохт (Сутуни рост) */}
        <Grid item xs={12} md={3}>
          <Typography variant="h6" sx={{ fontWeight: 700, color: "#1e293b", mb: 3, fontSize: "16px" }}>
            Платежные реквизиты:
          </Typography>
          
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5, color: "#475569", fontSize: "14px" }}>
            <Typography variant="body2">ООО "Поставщик"</Typography>
            <Typography variant="body2">ИНН 7713522570 / КПП 771301001</Typography>
            <Typography variant="body2">Расчетный счет № 40702810400180000662</Typography>
            <Typography variant="body2">ОАО «ОТП Банк» г. Москва</Typography>
            <Typography variant="body2">Корр. Счет № 30101810000000000311</Typography>
            <Typography variant="body2">БИК 044525311</Typography>
          </Box>
        </Grid>

      </Grid>
    </Container>
  );
}