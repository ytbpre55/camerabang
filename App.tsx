/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React from 'react';

// --- SVG Icon Components ---
const Icon = ({ children, className = '' }) => <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>{children}</svg>;
const MenuIcon = () => <Icon><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" /></Icon>;
const PhoneIcon = () => <Icon><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></Icon>;
const LocationIcon = () => <Icon><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></Icon>;
const UserIcon = () => <Icon><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></Icon>;
const CartIcon = () => <Icon><path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></Icon>;
const SearchIcon = () => <Icon><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></Icon>;
const IndoorCameraIcon = () => <Icon><path d="M16.25 9.12c0 2.2-1.9 4-4.25 4s-4.25-1.8-4.25-4 1.9-4 4.25-4 4.25 1.8 4.25 4Z" /><path d="M18.4 18.92c-1.3-1.9-3.6-3.2-6.4-3.2s-5.1 1.3-6.4 3.2" /><path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" /></Icon>;
const OutdoorCameraIcon = () => <Icon><path d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /><path d="M2 12.83V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.17M17 9l4-4-4 4ZM7 9l-4-4 4 4Z" /></Icon>;
const NvrIcon = () => <Icon><path d="M2 15h20M7 2v13m10-13v13m-5 4h0" /><rect width="18" height="4" x="3" y="15" rx="1" /></Icon>;
const AccessoriesIcon = () => <Icon><path d="M12 8a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" /><path d="M18.33 6H21v12H3V6h2.67" /><path d="M3 12h18" /></Icon>;
const KitIcon = () => <Icon><path d="M15.5 2H8.6c-.4 0-.8.2-1.1.5-.3.3-.5.7-.5 1.1V14h9V3.6c0-.4-.2-.8-.5-1.1-.3-.3-.7-.5-1.1-.5Z" /><path d="M3 7.5h2M3 12h2" /><path d="M19 7.5h2M19 12h2" /><path d="M12 18H3.5c-.4 0-.8-.2-1.1-.5-.3-.3-.5-.7-.5-1.1V8" /><path d="M12 18h8.5c.4 0 .8-.2 1.1-.5.3-.3.5-.7.5-1.1V8" /></Icon>;
const ZaloIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M16.6 5.92c-.32 0-.64.04-.95.11c-.34-.92-1-1.68-1.82-2.22c-.93-.62-2.02-.95-3.15-.95c-.32 0-.64.03-.95.08c-1.98.3-3.63 1.6-4.5 3.32c-.22.45-.36.93-.43 1.42c-1.17.72-1.9 1.95-1.9 3.32c0 2.16 1.76 3.92 3.92 3.92h8.37c2.16 0 3.92-1.76 3.92-3.92c0-1.8-1.22-3.3-2.88-3.77c.1-.48.15-.97.15-1.47c0-1.7-.9-3.2-2.26-3.84Z M14.33 13.39l-1.54 1.25l1.03 1.83c.2.36-.04.81-.46.81h-1.5c-.31 0-.58-.18-.7-.46l-1.07-1.9l-1.07 1.9c-.12.28-.4.46-.7.46h-1.5c-.42 0-.66-.45-.46-.81l1.03-1.83l-1.54-1.25c-.32-.26-.23-.76.15-.9l1.83-.68l.8-1.9c.12-.3.42-.49.74-.49c.32 0 .62.19.74.49l.8 1.9l1.83.68c.38.14.47.64.15.9Z" /></svg>;
const MessengerIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="m12 2.002c-5.523 0-10 3.86-10 8.625c0 2.924 1.802 5.51 4.544 7.02l-1.255 3.766a.5.5 0 0 0 .666.666l3.766-1.255c.95.337 1.967.516 3.013.516c5.523 0 10-3.86 10-8.625S17.523 2.002 12 2.002Zm1.04 10.45-2.08 2.08c-.287.287-.768.12-1.21-.324l-2.03-2.03c-.445-.445-.607-.926-.324-1.21l2.08-2.08c.287-.287.768-.12 1.21.324l2.03 2.03c.445.445.607.926.324 1.21Z" /></svg>;


// --- Mock Data ---
const categories = [
    { name: "Camera trong nhà", icon: <IndoorCameraIcon /> },
    { name: "Camera ngoài trời", icon: <OutdoorCameraIcon /> },
    { name: "Đầu ghi hình", icon: <NvrIcon /> },
    { name: "Phụ kiện", icon: <AccessoriesIcon /> },
    { name: "Bộ KIT Imou", icon: <KitIcon /> },
];

const hotSaleProducts = [
    { name: "Camera 3 ống kính ngoài trời Imou IPC-S7DP-11M0WED...", price: "1.650.000₫", oldPrice: "2.500.000₫", discount: "34%", imageUrl: "https://placehold.co/200x200/ffffff/333?text=Camera+S7DP", badge: "HOT!", status: "Sắp cháy hàng" },
    { name: "Camea IPC-C22SP (Cue 2E)", price: "395.000₫", oldPrice: "790.000₫", discount: "50%", imageUrl: "https://placehold.co/200x200/ffffff/333?text=Camera+C22SP", badge: "BEST SELLER", status: "Sắp cháy hàng" },
    { name: "Camera IPC-A32EP (Ranger 2, 3MP)", price: "400.000₫", oldPrice: "810.000₫", discount: "51%", imageUrl: "https://placehold.co/200x200/ffffff/333?text=Camera+A32EP", badge: "BEST SELLER", status: "Sắp cháy hàng" },
    { name: "Camera IPC-A52P (Ranger 2 5MP)", price: "550.000₫", oldPrice: "1.170.000₫", discount: "53%", imageUrl: "https://placehold.co/200x200/ffffff/333?text=Camera+A52P", badge: "BEST SELLER", status: "Sắp cháy hàng" },
    { name: "Camera IPC-GK2DP-5M0WED (Ranger Dual 5MP)", price: "850.000₫", oldPrice: "2.180.000₫", discount: "61%", imageUrl: "https://placehold.co/200x200/ffffff/333?text=Camera+GK2DP", badge: "BEST SELLER", status: "Sắp cháy hàng" },
    { name: "Camera IPC-S2XP-10M0WED 2 mắt", price: "1.250.000₫", oldPrice: "2.500.000₫", discount: "50%", imageUrl: "https://placehold.co/200x200/ffffff/333?text=Camera+S2XP", badge: "HOT!", status: "Sắp cháy hàng" },
    { name: "Camera Cruiser SC 4G", price: "1.750.000₫", oldPrice: "2.800.000₫", discount: "38%", imageUrl: "https://placehold.co/200x200/ffffff/333?text=Cruiser+SC", badge: "BEST SELLER", status: "Sắp cháy hàng" },
    { name: "Camera Ranger Mini 3MP-5MP", price: "450.000₫", oldPrice: "900.000₫", discount: "50%", imageUrl: "https://placehold.co/200x200/ffffff/333?text=Ranger+Mini", badge: "", status: "Sắp cháy hàng" },
    { name: "Camera IPC-S41FAP", price: "890.000₫", oldPrice: "1.500.000₫", discount: "41%", imageUrl: "https://placehold.co/200x200/ffffff/333?text=Camera+S41FAP", badge: "BEST SELLER", status: "Sắp cháy hàng" },
    { name: "Camera Imou Cruiser 2 5MP", price: "1.050.000₫", oldPrice: "1.950.000₫", discount: "46%", imageUrl: "https://placehold.co/200x200/ffffff/333?text=Cruiser+2", badge: "BEST SELLER", status: "Sắp cháy hàng" },
];

// --- Page Components ---
const Header = () => {
    const searchTags = ["A32EP", "A52P", "S2XP", "S7XP", "K2MP", "S3EP", "S7EP", "S7UP", "GS7EP"];
    return (
        <header className="bg-[#f9a01b] text-white shadow-md">
            <div className="max-w-screen-xl mx-auto px-4">
                <div className="flex items-center justify-between py-3">
                    <h1 className="text-4xl font-bold">IMOU</h1>
                    <div className="flex-1 mx-8">
                        <div className="relative">
                            <input type="text" placeholder="Bạn cần tìm gì..." className="w-full py-2 px-4 rounded-md text-gray-800 focus:outline-none" />
                            <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#f39c12] p-1 rounded-md">
                                <SearchIcon />
                            </button>
                        </div>
                        <div className="flex items-center gap-3 mt-1 text-xs">
                            {searchTags.map(tag => <a href="#" key={tag} className="hover:underline">{tag}</a>)}
                        </div>
                    </div>
                    <div className="flex items-center gap-6">
                        <a href="#" className="flex items-center gap-2 text-sm"><PhoneIcon /><p>0911.123.456<br />0987.654.321</p></a>
                        <a href="#" className="flex items-center gap-2 text-sm"><LocationIcon />Hệ thống<br />cửa hàng</a>
                        <a href="#" className="flex items-center gap-2 text-sm"><UserIcon />Tài khoản<br />Đăng nhập</a>
                        <a href="#" className="flex items-center gap-2 text-sm"><CartIcon />Giỏ hàng</a>
                    </div>
                </div>
            </div>
        </header>
    );
};

const Sidebar = () => (
    <aside className="w-64 flex-shrink-0">
        <div className="bg-[#2c3e50] text-white p-3 flex items-center gap-2 rounded-t-md">
            <MenuIcon />
            <h2 className="font-bold">DANH MỤC SẢN PHẨM</h2>
        </div>
        <ul className="bg-white border border-gray-200 rounded-b-md">
            {categories.map((cat, index) => (
                <li key={cat.name} className={`border-b border-gray-200 last:border-b-0`}>
                    <a href="#" className="flex items-center gap-3 p-3 text-gray-700 hover:bg-gray-100">
                        {React.cloneElement(cat.icon, { className: 'w-5 h-5 text-orange-500' })}
                        <span>{cat.name}</span>
                    </a>
                </li>
            ))}
        </ul>
    </aside>
);

const MainContent = () => (
    <div className="flex-1">
        <div className="flex items-center gap-6 border-b pb-2 text-gray-600">
            <a href="#" className="flex items-center gap-2 hover:text-orange-500"><CartIcon /> <span>Hướng dẫn mua hàng</span></a>
            <a href="#" className="flex items-center gap-2 hover:text-orange-500"><LocationIcon /> <span>Hệ thống cửa hàng</span></a>
        </div>
        <div className="mt-4">
            <img src="https://placehold.co/930x350/f9a01b/ffffff?text=CÔNG+NGHỆ+GHI+HÌNH+THÔNG+MINH" alt="Hero Banner" className="w-full rounded-md" />
        </div>
        <div className="grid grid-cols-4 gap-4 mt-2">
            <img src="https://placehold.co/225x80/cccccc/333?text=Featured+1" alt="Featured Product" className="rounded"/>
            <img src="https://placehold.co/225x80/cccccc/333?text=Featured+2" alt="Featured Product" className="rounded"/>
            <img src="https://placehold.co/225x80/cccccc/333?text=Featured+3" alt="Featured Product" className="rounded"/>
            <img src="https://placehold.co/225x80/cccccc/333?text=Featured+4" alt="Featured Product" className="rounded"/>
        </div>
    </div>
);

const CategorySection = () => (
    <section className="my-8 bg-white p-6 rounded-md shadow">
        <h2 className="text-center font-bold text-xl mb-6 uppercase text-gray-700">Danh mục sản phẩm</h2>
        <div className="flex justify-around">
            {categories.map(cat => (
                <a href="#" key={cat.name} className="flex flex-col items-center gap-2 text-gray-600 hover:text-orange-500">
                    <div className="w-20 h-20 border-2 border-orange-200 rounded-full flex items-center justify-center">
                         {React.cloneElement(cat.icon, { className: 'w-10 h-10 text-orange-500' })}
                    </div>
                    <span>{cat.name}</span>
                </a>
            ))}
        </div>
    </section>
);

const ProductCard = ({ product }) => (
    <div className="bg-white border-2 border-red-200 rounded-lg p-2 text-center relative group overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1">
        {product.badge && <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full z-10 font-bold">{product.badge}</div>}
        <img src={product.imageUrl} alt={product.name} className="w-full h-40 object-cover mx-auto mb-2" />
        <p className="font-semibold text-sm h-10 leading-tight mb-2">{product.name}</p>
        <div className="flex items-center justify-center gap-2">
            <span className="text-red-500 font-bold">{product.price}</span>
            <span className="text-gray-500 line-through text-xs">{product.oldPrice}</span>
        </div>
        <div className="my-1">
            <span className="bg-orange-100 text-orange-600 text-xs font-semibold px-2 py-0.5 rounded-full">-{product.discount}</span>
        </div>
        <div className="bg-pink-100 text-red-500 text-sm py-1 mt-2 rounded-full font-semibold">
            <p>🔥 {product.status}</p>
        </div>
    </div>
);

const HotSaleSection = () => (
    <section className="bg-red-600 mt-8 py-6">
        <div className="max-w-screen-xl mx-auto px-4">
            <div className="text-white">
                <h2 className="text-2xl font-bold uppercase">SẢN PHẨM HOT SALE</h2>
                <div className="bg-yellow-400 text-red-700 font-bold text-sm p-2 rounded-md mt-2">
                    BẢN TIN KHUYẾN MÃI 🎁 Từ 3 triệu - Chiết khấu giá tốt cho Đại lý! 🎁 Tặng ngay đế gắn tường khi mua camera! 🚚
                </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-4">
                {hotSaleProducts.map((product, index) => <ProductCard key={index} product={product} />)}
            </div>
        </div>
    </section>
);

const Footer = () => (
    <footer className="bg-white mt-8 py-8 px-4 border-t">
        <div className="max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 text-sm text-gray-600">
            <div>
                <h3 className="font-bold text-lg mb-2 text-gray-800">CÔNG TY TNHH TECH ONLINE VIỆT NAM</h3>
                <p><strong>Trụ sở chính:</strong> Số 123, đường ABC, Phường XYZ, Quận 1, TP. Hồ Chí Minh</p>
                <p><strong>Chi nhánh Hà Nội:</strong> Tầng 5, tòa nhà DEF, Cầu Giấy, Hà Nội</p>
                <p><strong>Chi nhánh Đà Nẵng:</strong> Số 456, đường GHI, Quận Hải Châu, Đà Nẵng</p>
            </div>
            <div>
                <h3 className="font-bold text-lg mb-2 text-gray-800">CHÍNH SÁCH BÁN HÀNG</h3>
                <ul>
                    <li className="mb-1"><a href="#" className="hover:underline">Chính sách bảo mật</a></li>
                    <li className="mb-1"><a href="#" className="hover:underline">Chính sách giao nhận</a></li>
                    <li className="mb-1"><a href="#" className="hover:underline">Chính sách bảo hành</a></li>
                    <li className="mb-1"><a href="#" className="hover:underline">Chính sách đổi trả</a></li>
                    <li className="mb-1"><a href="#" className="hover:underline">Chính sách thanh toán</a></li>
                </ul>
            </div>
            <div>
                <h3 className="font-bold text-lg mb-2 text-gray-800">HỖ TRỢ KHÁCH HÀNG</h3>
                <p>Hỗ trợ sử dụng 24/24</p>
                <p><strong>Hotline:</strong> 1900 1234</p>
                <p><strong>Email:</strong> support@imouhome.vn</p>
            </div>
            <div>
                <h3 className="font-bold text-lg mb-2 text-gray-800">KẾT NỐI VỚI CHÚNG TÔI</h3>
                 <div className="flex space-x-4 mt-2">
                    <a href="#" aria-label="Facebook"><Icon className="h-8 w-8 text-blue-600"><path fill="currentColor" d="M12 2.04C6.5 2.04 2 6.53 2 12.06c0 5.52 4.5 10.02 10 10.02s10-4.5 10-10.02C22 6.53 17.5 2.04 12 2.04zM16.5 12.62h-2.1v6.88h-3.48v-6.88H9.36V9.88h1.56V8.13c0-1.28.62-2.58 2.6-2.58l2.32.02v2.54h-1.6c-.28 0-.56.28-.56.7v1.07h2.16l-.28 2.74z"/></Icon></a>
                    <a href="#" aria-label="Youtube"><Icon className="h-8 w-8 text-red-600"><path fill="currentColor" d="M12 2.04c-5.51 0-9.96 4.45-9.96 9.96s4.45 9.96 9.96 9.96 9.96-4.45 9.96-9.96S17.51 2.04 12 2.04zm4.94 11.1c-.13.48-.48.83-.96.96-1.34.36-6.68.36-6.68 0-.48-.13-.83-.48-.96-.96-.36-1.34-.36-4.04 0-5.38.13-.48.48-.83.96-.96 1.34-.36 6.68-.36 6.68 0 .48.13.83.48.96.96.36 1.34.36 4.04 0 5.38zm-5.9-3.23v2.86l2.48-1.43-2.48-1.43z"/></Icon></a>
                </div>
            </div>
        </div>
    </footer>
);

const FloatingButtons = () => (
    <div className="fixed right-4 bottom-10 flex flex-col gap-3 z-50">
        <a href="tel:0911123456" className="bg-red-500 text-white rounded-full p-3 shadow-lg hover:bg-red-600 transition-colors" aria-label="Call Hotline"><PhoneIcon /></a>
        <a href="#" className="bg-blue-500 text-white rounded-full p-3 shadow-lg hover:bg-blue-600 transition-colors" aria-label="Chat on Zalo"><ZaloIcon /></a>
        <a href="#" className="bg-blue-600 text-white rounded-full p-3 shadow-lg hover:bg-blue-700 transition-colors" aria-label="Chat on Messenger"><MessengerIcon /></a>
    </div>
);

function App() {
    return (
        <div className="bg-white min-h-screen">
            <Header />
            <main className="max-w-screen-xl mx-auto px-4">
                <div className="flex flex-col lg:flex-row gap-4 mt-4">
                    <Sidebar />
                    <MainContent />
                </div>
                <CategorySection />
            </main>
            <HotSaleSection />
            <Footer />
            <FloatingButtons />
        </div>
    );
}

export default App;