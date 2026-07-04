import { useEffect, useState } from "react";
import { axiosRequest } from "./axiosRequest";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";

import {
    Box,
    Card,
    CardContent,
    Typography,
    IconButton,
    InputBase,
    Button,
    Skeleton,
    Snackbar,
    Alert,
    Grid,
} from "@mui/material";

import RemoveIcon from "@mui/icons-material/Remove";
import AddIcon from "@mui/icons-material/Add";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

function QtyStepper({ value, onChange }) {
    const handleInputChange = (e) => {
        const val = e.target.value;
        if (val === "") {
            onChange("");
            return;
        }
        const num = Number(val);
        if (!isNaN(num) && num >= 1) {
            onChange(num);
        }
    };

    const handleBlur = () => {
        if (value === "" || value < 1) {
            onChange(1);
        }
    };

    return (
        <Box className="flex items-center h-[32px] border border-gray-200 rounded-[4px] overflow-hidden bg-white">
            <IconButton
                size="small"
                onClick={() => onChange(Math.max(1, (Number(value) || 1) - 1))}
                className="h-full w-[32px] rounded-none bg-white hover:bg-gray-50"
                sx={{ p: 0 }}
            >
                <RemoveIcon fontSize="small" sx={{ color: "#9ca3af", fontSize: "16px" }} />
            </IconButton>
            <InputBase
                value={value}
                onChange={handleInputChange}
                onBlur={handleBlur}
                inputProps={{ className: "text-center text-xs font-medium p-0", type: "number" }}
                className="h-full w-[36px] bg-white text-center border-x border-gray-200"
                sx={{ "& input": { textAlign: "center" } }}
            />
            <IconButton 
                size="small" 
                onClick={() => onChange((Number(value) || 1) + 1)}
                className="h-full w-[32px] rounded-none bg-white hover:bg-gray-50"
                sx={{ p: 0 }}
            >
                <AddIcon fontSize="small" sx={{ color: "#9ca3af", fontSize: "16px" }} />
            </IconButton>
        </Box>
    );
}

function addToCart(item, qty) {
    try {
        const cart = JSON.parse(localStorage.getItem("cart")) || [];
        const existing = cart.find((c) => c.id === String(item.id));
        const finalQty = Number(qty) || 1;

        if (existing) {
            existing.quantity += finalQty;
        } else {
            cart.push({
                id: String(item.id),
                name: item.name,
                price: item.price,
                images: item.image,
                quantity: finalQty,
            });
        }
        localStorage.setItem("cart", JSON.stringify(cart));
        window.dispatchEvent(new Event("cartUpdated"));
    } catch (error) {
        console.error("Error updating cart", error);
    }
}

function SkeletonCard() {
    return (
        <Card sx={{ minWidth: 240, maxWidth: 240, borderRadius: "4px", border: "1px solid #f3f4f6" }} elevation={0}>
            <Skeleton variant="rectangular" height={160} />
            <CardContent className="flex flex-col items-center p-3">
                <Skeleton variant="text" width="60%" height={12} sx={{ my: 1 }} />
                <Skeleton variant="text" width="90%" height={24} />
                <Skeleton variant="text" width="50%" height={20} sx={{ my: 1 }} />
                <Skeleton variant="rectangular" width="100%" height={32} sx={{ borderRadius: 1 }} />
            </CardContent>
        </Card>
    );
}

export default function CatalogPage() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [qty, setQty] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [snackbar, setSnackbar] = useState({ open: false, msg: "" });

    async function getProducts() {
        setLoading(true);
        setError(null);
        try {
            const { data } = await axiosRequest.get("/products", {
                params: { page: 1, limit: 12 }, 
                timeout: 10000,
            });

            const items = Array.isArray(data?.data) ? data.data
                : Array.isArray(data?.products) ? data.products
                : Array.isArray(data?.items) ? data.items
                : Array.isArray(data) ? data : [];

            setProducts(items);
        } catch (err) {
            console.error(err);
            setError(t("catalog.errorLoad"));
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        getProducts();
    }, []);

    const handleAddToCart = (item) => {
        const count = Number(qty[item.id]) || 1;
        addToCart(item, count);
        setSnackbar({ open: true, msg: t('catalog.addedToCartMsg', { name: item.name }) });
    };

    const handleCardClick = (id) => {
        console.log(`Гузариш ба саҳифаи маҳсулоти ID: ${id}`);
        navigate(`/product/${id}`);
    };

    return (
        <Box className="max-w-[1200px] mx-auto p-4 bg-white min-h-screen">
            
            <div className="flex justify-between items-center border-b border-gray-100 pb-3 mb-6">
                <Typography variant="h5" fontWeight="bold" className="text-[#333] text-xl">
                    {t('catalog.title') || "Теплоизоляция"}
                </Typography>
                <Button
                    variant="contained"
                    disableElevation
                    sx={{ 
                        backgroundColor: "#107eff", 
                        "&:hover": { backgroundColor: "#0062cc" }, 
                        textTransform: "uppercase", 
                        fontSize: "11px",
                        fontWeight: "bold",
                        borderRadius: "2px",
                        px: 3
                    }}
                >
                    {t('catalog.viewAll') || "Смотреть все"}
                </Button>
            </div>

            {error && (
                <Box className="p-3 mb-4 rounded-md bg-red-50 border border-red-200 color-red-600 text-center">
                    {error}
                </Box>
            )}

            <Grid container spacing={3} justifyContent="center" sx={{ py: 4, width: "100%", margin: 0 }}>
                {loading
                    ? Array.from({ length: 8 }).map((_, i) => (
                        <Grid item key={i} xs={12} sm={6} md={4} lg={3} sx={{ display: "flex", justifyContent: "center" }}>
                            <SkeletonCard />
                        </Grid>
                    ))
                    : products.map((item) => (
                        <Grid item key={item.id || Math.random()} xs={12} sm={6} md={4} lg={3} sx={{ display: "flex", justifyContent: "center" }}>
                            <Card
                                elevation={0}
                                sx={{
                                    minWidth: 240,
                                    maxWidth: 240,
                                    borderRadius: "4px",
                                    border: "1px solid #f0f0f0",
                                    background: "#ffffff",
                                    display: "flex",
                                    flexDirection: "column",
                                    p: 2,
                                    "&:hover": { boxShadow: "0 6px 16px rgba(0,0,0,0.06)" },
                                    transition: "all 0.2s ease-in-out"
                                }}
                            >
                                <Box 
                                    onClick={() => handleCardClick(item.id)}
                                    className="cursor-pointer overflow-hidden aspectRatio-[4/3] mb-3 flex items-center justify-center h-[140px]"
                                >
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}
                                        onError={(e) => {
                                            e.currentTarget.onerror = null;
                                            e.currentTarget.src = "https://placehold.co/200x140?text=No+Image";
                                        }}
                                    />
                                </Box>

                                <Box className="flex justify-center gap-1 mb-3">
                                    <span className="w-4 h-[3px] bg-[#107eff] rounded-full"></span>
                                    <span className="w-4 h-[3px] bg-gray-200 rounded-full"></span>
                                    <span className="w-4 h-[3px] bg-gray-200 rounded-full"></span>
                                    <span className="w-4 h-[3px] bg-gray-200 rounded-full"></span>
                                </Box>

                                <Typography
                                    onClick={() => handleCardClick(item.id)}
                                    align="center"
                                    className="cursor-pointer hover:text-[#107eff] transition-colors"
                                    sx={{
                                        fontSize: "12px",
                                        color: "#444",
                                        fontWeight: "400",
                                        minHeight: "34px",
                                        maxHeight: "34px",
                                        overflow: "hidden",
                                        display: "-webkit-box",
                                        WebkitLineClamp: 2,
                                        WebkitBoxOrient: "vertical",
                                        lineHeight: 1.4,
                                        mb: 1.5,
                                    }}
                                >
                                    {item.name}
                                </Typography>

                                {/* Нарх */}
                                <Typography
                                    align="center"
                                    sx={{ color: "#107eff", fontWeight: "bold", fontSize: "15px", mb: 2, mt: "auto" }}
                                >
                                    {item.price?.toLocaleString("ru-RU")} ₽{item.unit ? `/${item.unit}.` : "/шт."}
                                </Typography>

                                <Box className="flex items-center justify-between gap-2 w-full mt-auto">
                                    <QtyStepper
                                        value={qty[item.id] !== undefined ? qty[item.id] : 1}
                                        onChange={(v) => setQty((prev) => ({ ...prev, [item.id]: v }))}
                                    />
                                    <IconButton
                                        onClick={() => handleAddToCart(item)}
                                        sx={{
                                            background: "#107eff",
                                            color: "#fff",
                                            borderRadius: "2px",
                                            width: 34,
                                            height: 32,
                                            flexShrink: 0,
                                            "&:hover": { background: "#0062cc" },
                                        }}
                                    >
                                        <ShoppingCartIcon sx={{ fontSize: "18px" }} />
                                    </IconButton>
                                </Box>
                            </Card>
                        </Grid>
                    ))}
            </Grid>

            <Snackbar
                open={snackbar.open}
                autoHideDuration={2500}
                onClose={() => setSnackbar({ ...snackbar, open: false })}
                anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
            >
                <Alert severity="success" variant="filled" onClose={() => setSnackbar({ ...snackbar, open: false })} sx={{ width: "100%" }}>
                    {snackbar.msg}
                </Alert>
            </Snackbar>
        </Box>
    );
}