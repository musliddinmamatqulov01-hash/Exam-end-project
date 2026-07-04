import { NavLink, Outlet, useNavigate, useLocation } from 'react-router';
import { removeToken } from './token';
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next"; 
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Button,
  InputBase,
  Badge,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Divider,
  Container,
  Grid,
  ButtonGroup,
  BottomNavigation,
  BottomNavigationAction,
  Paper,
  Menu,
  MenuItem
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import PhoneIcon from "@mui/icons-material/Phone";
import SearchIcon from "@mui/icons-material/Search";
import GridViewIcon from "@mui/icons-material/GridView";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import LogoutIcon from "@mui/icons-material/Logout";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import BusinessIcon from "@mui/icons-material/Business";
import TelegramIcon from "@mui/icons-material/Telegram";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import InstagramIcon from "@mui/icons-material/Instagram";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteIcon from "@mui/icons-material/Delete";
import LanguageIcon from "@mui/icons-material/Language";
import HomeIcon from "@mui/icons-material/Home";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import CloseIcon from "@mui/icons-material/Close";

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false); 
  const [catalogAnchorEl, setCatalogAnchorEl] = useState(null);
  
  const [cartItems, setCartItems] = useState(() => {
    return JSON.parse(localStorage.getItem("cart")) || [];
  });

  const navigate = useNavigate();
  const location = useLocation();
  const { t, i18n } = useTranslation();

  useEffect(() => {
    const updateCart = () => {
      setCartItems(JSON.parse(localStorage.getItem("cart")) || []);
    };
    window.addEventListener("cartUpdated", updateCart);
    return () => window.removeEventListener("cartUpdated", updateCart);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token"); 
    localStorage.removeItem("user"); 
    if (typeof removeToken === 'function') removeToken();
    navigate("/login"); 
  };

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleCatalogOpen = (event) => {
    setCatalogAnchorEl(event.currentTarget);
  };

  const handleCatalogClose = () => {
    setCatalogAnchorEl(null);
  };

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  const handleIncrement = (id) => {
    const updated = cartItems.map(item => item.id === id ? { ...item, quantity: item.quantity + 1 } : item);
    setCartItems(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const handleDecrement = (id) => {
    const updated = cartItems.map(item => 
      item.id === id ? { ...item, quantity: item.quantity > 1 ? item.quantity - 1 : 1 } : item
    );
    setCartItems(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const handleRemoveItem = (id) => {
    const updated = cartItems.filter(item => item.id !== id);
    setCartItems(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const isCatalogOpen = Boolean(catalogAnchorEl);

  // Масирҳо (paths) барои пайвандҳои асосӣ мувофиқи хоҳиши шумо
  const navItems = [
    { key: "delivery", label: t("nav.delivery") || "Интиқол", path: "about" },
    { key: "payment", label: t("nav.payment") || "Пардохт", path: "payments" },
    { key: "about", label: t("Контакты") || "Дар бораи мо", path: "products" }
  ];

  const catalogCategories = [
    { id: "1", name: t("cat.thermal") || "Қабати гармидиҳӣ (Теплоизоляция)" },
    { id: "2", name: t("cat.sheets") || "Маводи варақӣ" },
    { id: "3", name: t("cat.roofing") || "Бом ва новадонҳо" },
    { id: "4", name: t("cat.fences") || "Деворҳо" },
    { id: "5", name: t("cat.blocks") || "Блокҳои сохтмонӣ" },
    { id: "6", name: t("cat.mixtures") || "Омехтаҳои хушк, профилҳо" },
    { id: "7", name: t("cat.membranes") || "Мембранаҳо" },
    { id: "8", name: t("cat.bitumen") || "Маҳсулоти битумӣ" },
    { id: "9", name: t("cat.cement") || "Бетон, семент" },
    { id: "10", name: t("cat.metal") || "Маҳсулоти филизӣ ва шишапластик" },
    { id: "11", name: t("cat.hardware") || "Қулфу калид ва мехҳо" },
    { id: "12", name: t("cat.garden") || "Боғ ва полиз" },
    { id: "13", name: t("cat.windows") || "Тирезаҳои ПВХ" },
    { id: "14", name: t("cat.floor") || "Фарши гарм" },
    { id: "15", name: t("cat.timber") || "Маводи чӯбӣ" }
  ];

  const LanguageSelector = () => (
    <ButtonGroup size="small" variant="outlined" aria-label="Language switcher" sx={{ height: "32px" }}>
      <Button 
        onClick={() => changeLanguage('tj')} 
        sx={{ 
          bgcolor: i18n.language === 'tj' ? '#1e4ed8' : 'transparent', 
          color: i18n.language === 'tj' ? '#fff' : 'inherit',
          '&:hover': { bgcolor: i18n.language === 'tj' ? '#1d4ed8' : 'rgba(0,0,0,0.04)' },
          fontWeight: 600,
          fontSize: '12px'
        }}
      >
        TJ
      </Button>
      <Button 
        onClick={() => changeLanguage('ru')} 
        sx={{ 
          bgcolor: i18n.language === 'ru' ? '#1e4ed8' : 'transparent', 
          color: i18n.language === 'ru' ? '#fff' : 'inherit',
          '&:hover': { bgcolor: i18n.language === 'ru' ? '#1d4ed8' : 'rgba(0,0,0,0.04)' },
          fontWeight: 600,
          fontSize: '12px'
        }}
      >
        RU
      </Button>
    </ButtonGroup>
  );

  const drawer = (
    <Box sx={{ width: 280, p: 2, background: "#111827", height: "100%", color: "#fff", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <Box>
        <Typography variant="h6" sx={{ my: 2, fontWeight: 700, px: 2, color: "#3b82f6" }}>
          {t("brandName") || "СохтмонМаркет"}
        </Typography>
        <Divider sx={{ borderColor: "rgba(255,255,255,0.1)" }} />
        
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, px: 2, my: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: '#94a3b8' }}>
            <LanguageIcon fontSize="small" />
            <Typography variant="body2">{t("languageLabel") || "Забон:"}</Typography>
          </Box>
          <LanguageSelector />
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", bgcolor: "rgba(255,255,255,0.05)", borderRadius: "8px", px: 2, py: 0.5, mb: 2 }}>
          <InputBase placeholder={`${t("search") || "Ҷустуҷӯ"}...`} sx={{ color: "inherit", flex: 1, fontSize: "14px" }} />
          <SearchIcon sx={{ color: "#94a3b8" }} />
        </Box>

        <List>
          {navItems.map((item) => (
            <ListItem key={item.key} disablePadding sx={{ mb: 0.5 }}>
              <Button 
                fullWidth 
                onClick={() => { navigate(item.path); handleDrawerToggle(); }}
                sx={{ color: "#fff", justifyContent: "flex-start", textTransform: "none", px: 2, py: 1, "&:hover": { bgcolor: "rgba(255,255,255,0.05)" } }}
              >
                <ListItemText primary={item.label} primaryTypographyProps={{ fontSize: "15px", fontWeight: 500 }} />
              </Button>
            </ListItem>
          ))}
        </List>
      </Box>

      <Box sx={{ p: 2 }}>
        <Button 
          variant="outlined" 
          color="error" 
          fullWidth 
          startIcon={<LogoutIcon />}
          onClick={handleLogout}
          sx={{ textTransform: "none" }}
        >
          {t("logout") || "Баромад"}
        </Button>
      </Box>
    </Box>
  );

  const cartDrawer = (
    <Box sx={{ width: { xs: "100vw", sm: 380 }, p: 3, height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <Box sx={{ overflowY: "auto", flexGrow: 1 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 700, color: "#1e293b" }}>
            {t("cart.title") || "Сабад"} ({totalItems})
          </Typography>
          <IconButton onClick={() => setCartOpen(false)} color="inherit">
            <CloseIcon />
          </IconButton>
        </Box>
        <Divider sx={{ mb: 2 }} />

        {cartItems.length === 0 ? (
          <Box sx={{ py: 8, color: "#64748b", textAlign: 'center' }}>
            <ShoppingCartIcon sx={{ fontSize: 60, color: "#cbd5e1", mb: 2 }} />
            <Typography variant="body1">{t("cart.empty") || "Сабади шумо холӣ аст"}</Typography>
          </Box>
        ) : (
          <List disablePadding>
            {cartItems.map((item) => (
              <Box key={item.id} sx={{ mb: 2, p: 1.5, bgcolor: "#f8fafc", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, color: "#1e293b", mb: 1 }}>
                  {item.name}
                </Typography>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Typography variant="body2" sx={{ fontWeight: 700, color: "#1e4ed8" }}>
                    {item.price * item.quantity} TJS
                  </Typography>
                  
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1, bgcolor: "#fff", border: "1px solid #cbd5e1", borderRadius: "6px", p: 0.5 }}>
                    <IconButton size="small" onClick={() => handleDecrement(item.id)} sx={{ p: 0.5 }}>
                      <RemoveIcon fontSize="small" />
                    </IconButton>
                    <Typography sx={{ minWidth: 20, textAlign: "center", fontWeight: 600, fontSize: "14px" }}>
                      {item.quantity}
                    </Typography>
                    <IconButton size="small" onClick={() => handleIncrement(item.id)} sx={{ p: 0.5 }}>
                      <AddIcon fontSize="small" />
                    </IconButton>
                  </Box>

                  <IconButton color="error" size="small" onClick={() => handleRemoveItem(item.id)}>
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                </Box>
              </Box>
            ))}
          </List>
        )}
      </Box>

      {cartItems.length > 0 && (
        <Box sx={{ pt: 2, borderTop: "1px solid #e2e8f0" }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
            <Typography sx={{ fontWeight: 600, color: "#64748b" }}>{t("cart.total") || "Ҷамъ:"}</Typography>
            <Typography sx={{ fontWeight: 700, color: "#1e293b", fontSize: "18px" }}>{totalPrice} TJS</Typography>
          </Box>
          <Button variant="contained" fullWidth sx={{ bgcolor: "#1e73ff", py: 1.2, textTransform: "none", fontWeight: 600, borderRadius: "8px", "&:hover": { bgcolor: "#1565c0" } }}>
            {t("cart.checkout") || "Расмийгардонии фармоиш"}
          </Button>
        </Box>
      )}
    </Box>
  );

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      
      <AppBar position="static" color="default" elevation={0} sx={{ bgcolor: "#fff", borderBottom: "1px solid #e2e8f0" }}>
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ justifyContent: "space-between", py: { xs: 1, md: 2 } }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <IconButton
                color="inherit"
                edge="start"
                onClick={handleDrawerToggle}
                sx={{ mr: 1, display: { xs: "block", md: "none" }, color: "#1e293b" }}
              >
                <MenuIcon />
              </IconButton>

              <Box sx={{ display: "flex", alignItems: "center", gap: 1, cursor: "pointer" }} onClick={() => navigate('/')}>
                <Box sx={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                  <Box sx={{ width: 22, height: 4, bgcolor: "#1e4ed8", borderRadius: 1 }} />
                  <Box sx={{ width: 22, height: 4, bgcolor: "#3b82f6", borderRadius: 1 }} />
                  <Box sx={{ width: 22, height: 4, bgcolor: "#60a5fa", borderRadius: 1 }} />
                </Box>
                <Typography variant="h6" component="div" sx={{ fontWeight: 800, color: "#1e293b", letterSpacing: "0.5px", fontSize: { xs: "18px", sm: "22px" } }}>
                  {t("brandName") || "СохтмонМаркет"}
                </Typography>
              </Box>

              <Typography variant="body2" sx={{ display: { xs: "none", md: "block" }, color: "#64748b", ml: { xs: 1, lg: 3 }, borderLeft: "1px solid #cbd5e1", pl: { xs: 1, lg: 3 }, fontSize: { xs: "11px", sm: "14px" } }}>
                {t("subTitle") || "Аз корхона бе миёнаравҳо"}
              </Typography>
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", gap: { xs: 1.5, md: 3 } }}>
              <Box sx={{ display: { xs: "none", md: "flex" }, gap: 3 }}>
                {navItems.map((item) => (
                  <Button 
                    key={item.key} 
                    onClick={() => navigate(item.path)}
                    sx={{ color: "#334155", textTransform: "none", fontWeight: 500, "&:hover": { color: "#1e4ed8" } }}
                  >
                    {item.label}
                  </Button>
                ))}
              </Box>

              <Box 
                sx={{ display: "flex", alignItems: "center", gap: 1, color: "#1e293b", cursor: "pointer" }}
               
              >
                <IconButton sx={{ color: "#1e4ed8", p: { xs: 0.5, sm: 1 } }}>
                  <PhoneIcon sx={{ fontSize: "24px" }} />
                </IconButton>
                <Typography sx={{ fontWeight: 700, fontSize: "15px", display: { xs: "none", sm: "block" }, "&:hover": { color: "#1e4ed8" } }}>
                  8-800-550-01-09
                </Typography>
              </Box>

              <Button 
                onClick={handleLogout} 
                variant="text" 
                color="error" 
                startIcon={<LogoutIcon />}
                sx={{ textTransform: "none", display: { xs: "none", md: "flex" } }}
              >
                {t("logout") || "Баромад"}
              </Button>

              <Box sx={{ display: { xs: "none", md: "block" } }}>
                <LanguageSelector />
              </Box>

              <IconButton onClick={() => setCartOpen(true)} sx={{ display: { xs: "none", md: "flex" }, bgcolor: "#f1f5f9", p: 1.5, "&:hover": { bgcolor: "#e2e8f0" } }}>
                <Badge badgeContent={totalItems} color="error" sx={{ "& .MuiBadge-badge": { fontWeight: 700, fontSize: "11px" } }}>
                  <ShoppingCartIcon sx={{ color: "#1e4ed8" }} />
                </Badge>
              </IconButton>
            </Box>
          </Toolbar>

          <Box sx={{ display: "flex", alignItems: "center", gap: 2, pb: 2, pt: { xs: 1, md: 0 } }}>
            <Button
              variant="contained"
              startIcon={<GridViewIcon />}
              onClick={handleCatalogOpen}
              sx={{
                bgcolor: "#1e73ff", px: { xs: 2, md: 4 }, py: 1.2, borderRadius: "4px", fontWeight: 600, textTransform: "uppercase", boxShadow: "none",
                display: { xs: "none", md: "flex" }, 
                "&.MuiButton-root": { boxShadow: "none" },
                "&:hover": { bgcolor: "#1565c0", boxShadow: "none" }
              }}
            >
              {t("catalog") || "Каталог"}
            </Button>

            <Menu
              anchorEl={catalogAnchorEl}
              open={isCatalogOpen}
              onClose={handleCatalogClose}
              disableScrollLock
              slotProps={{
                paper: {
                  elevation: 4,
                  sx: {
                    width: 280,
                    mt: 1,
                    borderRadius: "0px 0px 4px 4px",
                    border: "1px solid #e0e0e0",
                    boxShadow: "0px 4px 10px rgba(0,0,0,0.05)",
                   '& .MuiList-root:': { padding: 0 }
                  }
                }
              }}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left',
              }}
              transformOrigin={{
                vertical: 'top',
                horizontal: 'left',
              }}
            >
              {catalogCategories.map((category) => (
                <MenuItem
                  key={category.id}
                  onClick={() => { navigate(`/catalog/${category.id}`); handleCatalogClose(); }}
                  sx={{
                    py: 1.2,
                    px: 3,
                    display: "flex",
                    justify: "space-between",
                    color: "#555",
                    fontSize: "14px",
                    fontFamily: "inherit",
                    "&:hover": {
                      bgcolor: "#f0f0f0",
                      color: "#1e73ff",
                      '& .MuiSvgIcon-root': { color: "#1e73ff" }
                    }
                  }}
                >
                  <Typography sx={{ fontSize: "14px", fontWeight: 500 }}>
                    {category.name}
                  </Typography>
                  {parseInt(category.id) <= 11 && (
                    <ChevronRightIcon sx={{ fontSize: "16px", color: "#ccc" }} />
                  )}
                </MenuItem>
              ))}
            </Menu>

            <Box sx={{ display: "flex", flex: 1, alignItems: "center", border: "1px solid #cbd5e1", borderRadius: "4px", overflow: "hidden", height: "46px" }}>
              <InputBase placeholder={t("search") || "Ҷустуҷӯ"} sx={{ ml: 2, flex: 1, fontSize: "16px", color: "#334155" }} />
              <Button sx={{ bgcolor: "#1e4ed8", color: "#fff", height: "100%", px: 3, borderRadius: 0, minWidth: "auto", "&:hover": { bgcolor: "#1d4ed8" } }}>
                <SearchIcon />
              </Button>
            </Box>

            <Box sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", gap: 0.5, color: "#1e4ed8", cursor: "pointer", pl: 2 }}>
              <LocationOnIcon fontSize="small" />
              <Typography variant="body2" sx={{ fontWeight: 600, color: "#334155" }}>{t("city") || "Шаҳр"}</Typography>
              <KeyboardArrowDownIcon fontSize="small" sx={{ color: "#94a3b8" }} />
            </Box>
          </Box>
        </Container>

        <Drawer variant="temporary" open={mobileOpen} onClose={handleDrawerToggle} ModalProps={{ keepMounted: true }} sx={{ display: { xs: "block", md: "none" }, "& .MuiDrawer-paper": { boxSizing: "border-box", width: 280, border: "none" } }}>
          {drawer}
        </Drawer>

        <Drawer anchor="right" open={cartOpen} onClose={() => setCartOpen(false)} sx={{ "& .MuiDrawer-paper": { boxSizing: "border-box", border: "none" } }}>
          {cartDrawer}
        </Drawer>
      </AppBar>

      <Box component="main" sx={{ flexGrow: 1, p: { xs: 1, md: 3 }, bgcolor: "#f8fafc", pb: { xs: 10, md: 3 } }}>
        <Container maxWidth="xl">
          <Outlet />
        </Container>
      </Box>

      <Box component="footer" sx={{ bgcolor: "#1e222b", paddingLeft:10, color: "#94a3b8", py: 6, mt: 'auto', borderTop: "4px solid #3b82f6" }}>
        <Container maxWidth="xl">
          <Grid container spacing={20}>
            
            <Grid item xs={12} md={4}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                <Box sx={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                  <Box sx={{ width: 18, height: 3, bgcolor: "#3b82f6" }} />
                  <Box sx={{ width: 18, height: 3, bgcolor: "#60a5fa" }} />
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 800, color: "#fff", letterSpacing: "0.5px" }}>
                  {t("brandName") || "СохтмонМаркет"}
                </Typography>
              </Box>

              <Typography variant="h5" sx={{ color: "#fff", fontWeight: 700, mb: 0.5, cursor: "pointer" }} onClick={() => navigate('/about')}>
                8-800-550-01-09
              </Typography>
              <Typography variant="body2" sx={{ color: "#94a3b8", mb: 2 }}>
                postav.irk@mail.ru
              </Typography>

              <Box sx={{ display: "flex", gap: 1.5, mb: 2 }}>
                <IconButton size="small" sx={{ color: "#3b82f6", bgcolor: "rgba(255,255,255,0.03)", "&:hover": { bgcolor: "rgba(255,255,255,0.08)" } }}>
                  <TelegramIcon fontSize="small" />
                </IconButton>
                <IconButton size="small" sx={{ color: "#25d366", bgcolor: "rgba(255,255,255,0.03)", "&:hover": { bgcolor: "rgba(255,255,255,0.08)" } }}>
                  <WhatsAppIcon fontSize="small" />
                </IconButton>
                <IconButton size="small" sx={{ color: "#0077ff", bgcolor: "rgba(255,255,255,0.03)", "&:hover": { bgcolor: "rgba(255,255,255,0.08)" } }}>
                  <Typography variant="body2" sx={{ fontWeight: 700, fontSize: 12 }}>VK</Typography>
                </IconButton>
                <IconButton size="small" sx={{ color: "#e1306c", bgcolor: "rgba(255,255,255,0.03)", "&:hover": { bgcolor: "rgba(255,255,255,0.08)" } }}>
                  <InstagramIcon fontSize="small" />
                </IconButton>
              </Box>

              <Typography variant="body2" sx={{ color: "#475569" }}>
                © 2026 {t("allRightsReserved") || "Ҳамаи ҳуқуқҳо ҳифз шудаанд"}
              </Typography>
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <Typography variant="subtitle1" sx={{ color: "#fff", fontWeight: 700, mb: 2 }}>
                {t("footer.infoTitle") || "Маълумот"}
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                <Typography onClick={() => navigate('/payments')} variant="body2" sx={{ cursor: "pointer", "&:hover": { color: "#3b82f6" } }}>
                  {t("nav.payment") || "Пардохт"}
                </Typography>
                <Typography onClick={() => navigate('/delivery')} variant="body2" sx={{ cursor: "pointer", "&:hover": { color: "#3b82f6" } }}>
                  {t("nav.delivery") || "Интиқол"}
                </Typography>
                <Typography variant="body2" sx={{ cursor: "pointer", "&:hover": { color: "#3b82f6" }, fontSize: "13px" }}>
                  {t("footer.privacyPolicy") || "Сиёсати махфият"}
                </Typography>
                <Typography variant="body2" sx={{ cursor: "pointer", "&:hover": { color: "#3b82f6" }, fontSize: "13px" }}>
                  {t("footer.personalDataConsent") || "Ризоият барои коркарди маълумот"}
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <Typography variant="subtitle1" sx={{ color: "#fff", fontWeight: 700, mb: 2 }}>
                {t("footer.officeTitle") || "Дафтар"}
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, cursor: "pointer" }} onClick={() => navigate('/about')}>
                  <LocationOnIcon sx={{ color: "#3b82f6" }} fontSize="small" />
                  <Typography variant="body2" sx={{ color: "#e2e8f0" }}>
                    {t("footer.addressDetail") || "Суроғаи мо"}
                  </Typography>
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, cursor: "pointer" }} onClick={() => navigate('/about')}>
                  <PhoneIcon sx={{ color: "#3b82f6" }} fontSize="small" />
                  <Typography variant="body2" sx={{ color: "#e2e8f0" }}>
                    8-800-550-01-09
                  </Typography>
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <AccessTimeIcon sx={{ color: "#3b82f6" }} fontSize="small" />
                  <Typography variant="body2" sx={{ color: "#e2e8f0" }}>
                    {t("footer.workHours") || "Соатҳои корӣ"}
                  </Typography>
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, cursor: "pointer", "&:hover": { color: "#3b82f6" } }}>
                  <BusinessIcon sx={{ color: "#3b82f6" }} fontSize="small" />
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {t("footer.regionalWarehouses") || "Анборҳои минтақавӣ"}
                  </Typography>
                </Box>
              </Box>
            </Grid>

          </Grid>
        </Container>
      </Box>

      <Paper paper sx={{ position: 'fixed', bottom: 0, left: 0, right: 0, display: { xs: 'block', md: 'none' }, zIndex: 1100, borderTop: '1px solid #e2e8f0' }} elevation={3}>
        <BottomNavigation showLabels sx={{ height: 65 }}>
          <BottomNavigationAction 
            label="Асосӣ" 
            icon={<HomeIcon />} 
            onClick={() => navigate('/')}
            sx={{ color: location.pathname === '/' ? '#1e4ed8' : '#64748b' }}
          />
          <BottomNavigationAction 
            label="Интиқол" 
            icon={<LocalShippingIcon />} 
            onClick={() => navigate('/delivery')}
            sx={{ color: location.pathname === '/delivery' ? '#1e4ed8' : '#64748b' }}
          />
          <BottomNavigationAction 
            label="Маҳсулот" 
            icon={<GridViewIcon />} 
            onClick={() => navigate('/products')}
            sx={{ color: location.pathname === '/products' ? '#1e4ed8' : '#64748b' }}
          />
          <BottomNavigationAction 
            label="Пардохт" 
            icon={<AccountBalanceWalletIcon />} 
            onClick={() => navigate('/payments')}
            sx={{ color: location.pathname === '/payments' ? '#1e4ed8' : '#64748b' }}
          />
          <BottomNavigationAction 
            label="Сабад" 
            icon={
              <Badge badgeContent={totalItems} color="error">
                <ShoppingCartIcon />
              </Badge>
            } 
            onClick={() => setCartOpen(true)}
            sx={{ color: cartOpen ? '#1e4ed8' : '#64748b' }}
          />
        </BottomNavigation>
      </Paper>

    </Box>
  );
}