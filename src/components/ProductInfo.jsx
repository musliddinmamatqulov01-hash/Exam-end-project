import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { axiosRequest } from "./axiosRequest";
import { useTranslation } from "react-i18next";
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode, Navigation, Thumbs } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import {
    Box,
    Grid,
    Typography,
    Button,
    IconButton,
    Tabs,
    Tab,
    Breadcrumbs,
    Link,
    Divider,
    InputBase
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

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
        <Box className="flex items-center h-[40px] border border-gray-300 rounded-[4px] overflow-hidden bg-white w-[120px]">
            <IconButton
                onClick={() => onChange(Math.max(1, (Number(value) || 1) - 1))}
                className="h-full w-[40px] rounded-none bg-white hover:bg-gray-50"
                sx={{ p: 0 }}
            >
                <RemoveIcon sx={{ color: "#9ca3af" }} />
            </IconButton>
            <InputBase
                value={value}
                onChange={handleInputChange}
                onBlur={handleBlur}
                inputProps={{ className: "text-center text-sm font-medium p-0", type: "number" }}
                className="h-full flex-1 bg-white text-center border-x border-gray-300"
                sx={{ "& input": { textAlign: "center" } }}
            />
            <IconButton 
                onClick={() => onChange((Number(value) || 1) + 1)}
                className="h-full w-[40px] rounded-none bg-white hover:bg-gray-50"
                sx={{ p: 0 }}
            >
                <AddIcon sx={{ color: "#9ca3af" }} />
            </IconButton>
        </Box>
    );
}

export default function ProductInfo() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { t } = useTranslation();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [qty, setQty] = useState(1);
    const [tabIndex, setTabIndex] = useState(0);
    const [thumbsSwiper, setThumbsSwiper] = useState(null);

    useEffect(() => {
        async function fetchProduct() {
            try {
                // In a real app we would fetch by ID: axiosRequest.get(`/products/${id}`)
                // Here we fetch all and find the one with the matching ID
                const { data } = await axiosRequest.get("/products", {
                    params: { limit: 100 }
                });
                const items = Array.isArray(data?.data) ? data.data
                    : Array.isArray(data?.products) ? data.products
                    : Array.isArray(data?.items) ? data.items
                    : Array.isArray(data) ? data : [];
                
                const found = items.find(p => String(p.id) === String(id));
                setProduct(found || null);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        }
        fetchProduct();
    }, [id]);

    const handleAddToCart = () => {
        if (!product) return;
        try {
            const cart = JSON.parse(localStorage.getItem("cart")) || [];
            const existing = cart.find((c) => c.id === String(product.id));
            
            if (existing) {
                existing.quantity += qty;
            } else {
                cart.push({
                    id: String(product.id),
                    name: product.name,
                    price: product.price,
                    images: product.image,
                    quantity: qty,
                });
            }
            localStorage.setItem("cart", JSON.stringify(cart));
            window.dispatchEvent(new Event("cartUpdated"));
            alert("Илова шуд!");
        } catch (error) {
            console.error("Error updating cart", error);
        }
    };

    if (loading) {
        return <Box sx={{ p: 4, textAlign: 'center' }}>Loading...</Box>;
    }

    if (!product) {
        return <Box sx={{ p: 4, textAlign: 'center' }}>Маҳсулот ёфт нашуд.</Box>;
    }

    return (
        <Box sx={{ maxWidth: 1200, mx: "auto", p: 4, bgcolor: "#fff", minHeight: "100vh" }}>
            <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 4, fontSize: '12px', color: '#666' }}>
                <Link underline="hover" color="inherit" sx={{ cursor: 'pointer' }} onClick={() => navigate('/')}>
                    Главная
                </Link>
                <Link underline="hover" color="inherit" sx={{ cursor: 'pointer' }} onClick={() => navigate('/catalog')}>
                    Каталог
                </Link>
                <Typography color="text.primary" sx={{ fontSize: '12px' }}>{product.name}</Typography>
            </Breadcrumbs>

            <Typography variant="h4" sx={{ fontWeight: 700, color: '#333', mb: 4, fontFamily: 'inherit' }}>
                {product.name}
            </Typography>

            <Grid container spacing={6}>
                {/* Left Side: Images */}
                <Grid item xs={12} md={7}>
                    <Grid container spacing={2}>
                        <Grid item xs={3} sm={2}>
                            <Swiper
                                onSwiper={setThumbsSwiper}
                                direction="vertical"
                                spaceBetween={10}
                                slidesPerView={4}
                                freeMode={true}
                                watchSlidesProgress={true}
                                modules={[FreeMode, Navigation, Thumbs]}
                                style={{ height: '400px' }}
                            >
                                {[1, 2, 3, 4].map((idx) => (
                                    <SwiperSlide key={idx} style={{ height: 'auto', display: 'flex', alignItems: 'center' }}>
                                        <Box sx={{ border: '1px solid #e0e0e0', borderRadius: '4px', p: 0.5, cursor: 'pointer', height: '80px', display: 'flex', justifyContent: 'center', alignItems: 'center', bgcolor: '#fff', '&:hover': { borderColor: '#107eff' } }}>
                                            <img src={product.image} alt={`thumb-${idx}`} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                                        </Box>
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </Grid>
                        <Grid item xs={9} sm={10}>
                            <Swiper
                                spaceBetween={10}
                                navigation={true}
                                thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
                                modules={[FreeMode, Navigation, Thumbs]}
                                style={{ height: '400px', borderRadius: '8px', backgroundColor: '#f9f9f9', '--swiper-navigation-color': '#107eff', '--swiper-navigation-size': '25px' }}
                            >
                                {[1, 2, 3, 4].map((idx) => (
                                    <SwiperSlide key={idx} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                        <img src={product.image} alt={`${product.name} - ${idx}`} style={{ maxWidth: '90%', maxHeight: '90%', objectFit: 'contain' }} />
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </Grid>
                    </Grid>
                </Grid>

                {/* Right Side: Price & Actions */}
                <Grid item xs={12} md={5}>
                    <Typography sx={{ color: '#888', fontSize: '13px', mb: 1 }}>Цена за штуку</Typography>
                    <Typography sx={{ fontWeight: 800, fontSize: '32px', color: '#107eff', mb: 3 }}>
                        {product.price?.toLocaleString("ru-RU")} ₽
                    </Typography>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 4 }}>
                        <QtyStepper value={qty} onChange={setQty} />
                        <Button 
                            variant="contained" 
                            onClick={handleAddToCart}
                            sx={{ 
                                bgcolor: '#107eff', 
                                '&:hover': { bgcolor: '#0b5ed7' },
                                textTransform: 'uppercase',
                                fontWeight: 700,
                                px: 4,
                                height: '40px',
                                borderRadius: '4px',
                                boxShadow: 'none'
                            }}
                        >
                            В КОРЗИНУ
                        </Button>
                    </Box>

                    {/* Dummy variations like in image */}
                    <Box sx={{ mb: 3 }}>
                        <Typography sx={{ fontSize: '13px', color: '#555', mb: 1 }}>Толщина в мм:</Typography>
                        <Box sx={{ display: 'flex', gap: 1 }}>
                            <Button variant="outlined" size="small" sx={{ color: '#555', borderColor: '#e0e0e0' }}>50</Button>
                            <Button variant="outlined" size="small" sx={{ color: '#107eff', borderColor: '#107eff' }}>100</Button>
                            <Button variant="outlined" size="small" sx={{ color: '#555', borderColor: '#e0e0e0' }}>150</Button>
                        </Box>
                    </Box>
                    <Box sx={{ mb: 3 }}>
                        <Typography sx={{ fontSize: '13px', color: '#555', mb: 1 }}>Кол-во шт. в упаковке:</Typography>
                        <Box sx={{ display: 'flex', gap: 1 }}>
                            <Button variant="outlined" size="small" sx={{ color: '#107eff', borderColor: '#107eff' }}>10</Button>
                            <Button variant="outlined" size="small" sx={{ color: '#555', borderColor: '#e0e0e0' }}>20</Button>
                            <Button variant="outlined" size="small" sx={{ color: '#555', borderColor: '#e0e0e0' }}>30</Button>
                        </Box>
                    </Box>
                    <Box>
                        <Typography sx={{ fontSize: '13px', color: '#555', mb: 1 }}>Цвет:</Typography>
                        <Box sx={{ display: 'flex', gap: 1 }}>
                            <Box sx={{ width: 30, height: 20, bgcolor: '#93c5fd', borderRadius: '2px', cursor: 'pointer' }}></Box>
                            <Box sx={{ width: 30, height: 20, bgcolor: '#fca5a5', borderRadius: '2px', cursor: 'pointer' }}></Box>
                            <Box sx={{ width: 30, height: 20, bgcolor: '#bbf7d0', borderRadius: '2px', cursor: 'pointer' }}></Box>
                        </Box>
                    </Box>
                </Grid>
            </Grid>

            {/* Tabs */}
            <Box sx={{ mt: 8, borderBottom: 1, borderColor: 'divider' }}>
                <Tabs value={tabIndex} onChange={(e, val) => setTabIndex(val)} textColor="primary" indicatorColor="primary">
                    <Tab label="Описание товара" sx={{ textTransform: 'none', fontWeight: 600 }} />
                    <Tab label="Характеристики" sx={{ textTransform: 'none', fontWeight: 600 }} />
                    <Tab label="С этим товаром покупают" sx={{ textTransform: 'none', fontWeight: 600 }} />
                </Tabs>
            </Box>

            <Box sx={{ py: 4 }}>
                {tabIndex === 0 && (
                    <Box>
                        <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>Описание</Typography>
                        <Typography sx={{ color: '#555', fontSize: '14px', lineHeight: 1.6, mb: 2 }}>
                            Минеральный утеплитель {product.name} разработан специально для теплоизоляции наружных каркасных стен.
                            Изготовлен из натуральных природных компонентов...
                        </Typography>
                        <Typography sx={{ fontWeight: 600, mb: 1 }}>Особенности:</Typography>
                        <ul style={{ paddingLeft: '20px', color: '#555', fontSize: '14px', lineHeight: 1.8 }}>
                            <li>Простота и удобство в работе: материал легко режется...</li>
                            <li>Материал благодаря своей упругости и прочности держится в конструкции...</li>
                            <li>Долговечность: срок службы не менее 50 лет.</li>
                        </ul>
                    </Box>
                )}
                {tabIndex === 1 && (
                    <Box>
                        <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>Характеристики</Typography>
                        <Grid container spacing={2}>
                            <Grid item xs={6}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dotted #ccc', pb: 1, mb: 2 }}>
                                    <Typography sx={{ color: '#555', fontSize: '14px' }}>Площадь покрытия</Typography>
                                    <Typography sx={{ fontWeight: 600, fontSize: '14px' }}>6 м²</Typography>
                                </Box>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dotted #ccc', pb: 1, mb: 2 }}>
                                    <Typography sx={{ color: '#555', fontSize: '14px' }}>Толщина</Typography>
                                    <Typography sx={{ fontWeight: 600, fontSize: '14px' }}>50 мм</Typography>
                                </Box>
                            </Grid>
                            <Grid item xs={6}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dotted #ccc', pb: 1, mb: 2 }}>
                                    <Typography sx={{ color: '#555', fontSize: '14px' }}>Группа горючести</Typography>
                                    <Typography sx={{ fontWeight: 600, fontSize: '14px' }}>Негорючий</Typography>
                                </Box>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dotted #ccc', pb: 1, mb: 2 }}>
                                    <Typography sx={{ color: '#555', fontSize: '14px' }}>Количество штук в упаковке</Typography>
                                    <Typography sx={{ fontWeight: 600, fontSize: '14px' }}>10</Typography>
                                </Box>
                            </Grid>
                        </Grid>
                    </Box>
                )}
                {tabIndex === 2 && (
                    <Box>
                        <Typography sx={{ color: '#555' }}>Здесь могут быть другие товары...</Typography>
                    </Box>
                )}
            </Box>
        </Box>
    );
}
