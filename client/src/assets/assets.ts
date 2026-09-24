import { TruckIcon, LeafIcon, ClockIcon, ShieldCheckIcon, MapPinIcon, PhoneIcon, MailIcon } from "lucide-react";
import { SiFacebook, SiX, SiInstagram } from "@icons-pack/react-simple-icons";
import hero_bg from "./hero_bg.jpg";
import hero_bg1 from "./hero_bg1.jpg";
import delivery_truck from "./delivery_truck.png";
import fruits_vegetables from "./fruits_vegetables.png";
import dairy_eggs from "./dairy_eggs.png";
import bakery from "./bakery.png";
import drinks from "./drinks.png";
import pantry_staples from "./pantry_staples.png";
import snacks from "./snacks.png";
import frozen_foods from "./frozen_foods.png";
import personal_care from "./personal_care.png";
import baby_care from "./baby_care.png";
import meat_seafood from "./meat_seafood.png";
import logo from "./logo.png";
import footerlogo from "./footerlogo.png";

export const assets = {
    delivery_truck,
    hero_bg,
    logo,
    footerlogo
};

export const categoriesData = [
    { slug: "fruits-vegetables", name: "Fruits & Vegetables", image: fruits_vegetables },
    { slug: "personal-care", name: "Personal Care", image: personal_care },
    { slug: "pantry-staples", name: "Pantry Staples", image: pantry_staples },
    { slug: "bakery", name: "Bakery", image: bakery },
    { slug: "beverages", name: "Beverages", image: drinks },
    { slug: "meat-seafood", name: "Meat & Seafood", image: meat_seafood },
    { slug: "snacks", name: "Snacks", image: snacks },
    { slug: "frozen-foods", name: "Frozen Foods", image: frozen_foods },
    { slug: "baby-care", name: "Baby Care", image: baby_care },
    { slug: "dairy-eggs", name: "Dairy & Eggs", image: dairy_eggs },
];
export const heroSectionData = {
    description: "From local farms to your table, discover fresh, organic produce chosen with care. Pure quality. Seamless convenience.",
    hero_image: hero_bg1,
    hero_features: [
        { icon: TruckIcon, title: "Free Delivery", desc: "Orders Over $20" },
        { icon: LeafIcon, title: "100% Organic", desc: "Certified Products" },
        { icon: ClockIcon, title: "Same Day", desc: "Express Delivery" },
        { icon: ShieldCheckIcon, title: "Secure Pay", desc: "Safe Checkout" },
    ],
};
export const deliveryPartnerLoginImage = "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=200";

export const appPromoBannerData = {
    title: "Get fresh groceries in minutes",
    description: "Download the Instacart app for exclusive deals, real-time tracking, and the freshest selection delivered right to your door.",
};

export type FooterLink =
    | { label: string; to: string }
    | { label: string; href: string };

export const footerData: {
    brand: {
        description: string;
        socials: Array<{ icon: typeof SiFacebook | typeof SiX | typeof SiInstagram; link: string }>;
    };
    sections: Array<{
        title: string;
        links: FooterLink[];
    }>;
    contact: Array<{
        icon: typeof MapPinIcon | typeof PhoneIcon | typeof MailIcon;
        text: string;
        href?: string;
    }>;
    bottom: {
        copyright: string;
        links: FooterLink[];
    };
} = {
    brand: {
        description: "Bringing fresh, organic groceries straight from local farms to your doorstep. Nourish your home with Earth's finest.",
        socials: [
            { icon: SiFacebook, link: "https://www.facebook.com/profile.php?id=61593953985114" },
            { icon: SiX, link: "https://x.com/curatoyl" },
            { icon: SiInstagram, link: "https://www.instagram.com/curato_admin/" },
        ],
    },
    sections: [
        {
            title: "Quick Links",
            links: [
                { label: "All Products", to: "/products" },
                { label: "Flash Deals", to: "/deals" },
                { label: "Track Order", to: "/orders" },
                { label: "Delivery Partner", to: "/delivery" },
            ],
        },
        {
            title: "Customer Service",
            links: [
                { label: "Products", to: "/products" },
                { label: "Order History", to: "/orders" },
                { label: "Addresses", to: "/addresses" },
                { label: "Privacy Policy", to: "/privacy" },
            ],
        },
    ],

    contact: [
        { icon: MapPinIcon, text: "Banglore, Karnataka, India" },
        { icon: PhoneIcon, text: "+91 8700000122" },
        { icon: MailIcon, text: "curatoadmin@gmail.com", href: "mailto:curatoadmin@gmail.com" },
    ],

    bottom: {
        copyright: "© 2026 Greatstack. All rights reserved.",
        links: [
            { label: "Privacy Policy", to: "/privacy" },
            { label: "Terms of Service", to: "/terms" },
        ],
    },
};

export const statusColors: Record<string, string> = {
    Placed: "bg-blue-100 text-blue-700",
    Confirmed: "bg-indigo-100 text-indigo-700",
    Packed: "bg-purple-100 text-purple-700",
    "Out for Delivery": "bg-orange-100 text-orange-700",
    Delivered: "bg-green-100 text-green-700",
    Cancelled: "bg-red-100 text-red-700",
};

export const iconsForLeafpad = {
    truck: "https://cdn-icons-png.flaticon.com/512/3097/3097180.png",
    destination: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
};

export const dummyProducts = []

export const dummyAdminDashboardData = {
    totalOrders: 1,
    totalUsers: 3,
    totalProducts: 27,
    outOfStock: 0,
    totalPartners: 2,
    recentOrders: [
        {
            shippingAddress: {
                label: "Home",
                address: "Ajantha Apartments, D' Souza Layout, Ashok Nagar",
                city: "Bengaluru",
                state: "Karnataka",
                zip: "560001",
                lat: 12.9716,
                lng: 77.5946,
            },

            liveLocation: {
                lat: 12.9716,
                lng: 77.5946,
                updatedAt: "2026-04-06T08:41:27.211Z",
            },
            id: "69d366617ed7e54198d67dac",
            user: {
                id: "69bb6caf448f2d818db59122",
                name: "Admin",
                email: "admin@example.com",
            },
            items: [
                {
                    product: "69c22613ae75a98c7cd13b3b",
                    name: "Butter Croissant 100g",
                    image: "https://raw.githubusercontent.com/avinashdm/gs-images/main/greencart/zvoeqbvrbrt7atqj0dbu.png",
                    price: 45,
                    quantity: 2,
                    unit: "100g",
                    id: "69d366617ed7e54198d67dad",
                },
                {
                    product: "69c22613ae75a98c7cd13b36",
                    name: "Barley 1kg",
                    image: "https://raw.githubusercontent.com/avinashdm/gs-images/main/greencart/spb5sgy8g24rned9nwog.png",
                    price: 140,
                    quantity: 1,
                    unit: "1kg",
                    id: "69d366617ed7e54198d67dae",
                },
            ],
            paymentMethod: "cash",
            subtotal: 230,
            deliveryFee: 0,
            tax: 18.4,
            total: 248.4,
            status: "Delivered",
            statusHistory: [
                {
                    status: "Placed",
                    note: "Order placed successfully",
                    id: "69d366617ed7e54198d67daf",
                    timestamp: "2026-04-06T07:53:05.769Z",
                },
                {
                    status: "Assigned",
                    note: "Assigned to Rahul",
                    id: "69d366ab7ed7e54198d67dbe",
                    timestamp: "2026-04-06T07:54:19.796Z",
                },
                {
                    status: "Packed",
                    note: "Status updated to Packed",
                    id: "69d366b37ed7e54198d67ddc",
                    timestamp: "2026-04-06T07:54:27.171Z",
                },
                {
                    status: "Out for Delivery",
                    note: "Status updated to Out for Delivery",
                    id: "69d366b57ed7e54198d67e00",
                    timestamp: "2026-04-06T07:54:29.226Z",
                },
                {
                    status: "Delivered",
                    note: "Delivered by partner",
                    id: "69d373207ed7e54198d681b1",
                    timestamp: "2026-04-06T08:47:28.983Z",
                },
            ],
            deliveryPartner: {
                id: "69bbfc3866db7c6cdea47ede",
                name: "Shashank",
                phone: "987654321",
            },
            deliveryOtp: "",
            isPaid: false,
            createdAt: "2026-04-06T07:53:05.774Z",
            updatedAt: "2026-04-06T08:47:28.984Z",
            __v: 4,
        },
    ],
};

export const dummyDeliveryPartnerData = [
    {
        id: "69bbfc6c66db7c6cdea47ee4",
        name: "Tara Saanvi",
        email: "tarasaanvi@gmail.com",
        phone: "987654321",
        avatar: "",
        vehicleType: "scooty",
        isActive: true,
        createdAt: "2026-03-19T13:38:52.827Z",
        updatedAt: "2026-03-19T13:38:52.827Z",
        __v: 0,
    },
    {
        id: "69bbfc3866db7c6cdea47ede",
        name: "Shashank",
        email: "punnashashank46@gmail.com",
        phone: "987654321",
        avatar: "",
        vehicleType: "bike",
        isActive: true,
        createdAt: "2026-03-19T13:38:00.872Z",
        updatedAt: "2026-03-19T13:38:00.872Z",
        __v: 0,
    },
];

export const dummyDashboardOrdersData = [
    {
        shippingAddress: {
            label: "Home",
            address: "Ajantha Apartments, D' Souza Layout, Ashok Nagar",
            city: "Bengaluru",
            state: "Karnataka",
            zip: "560001",
            lat: 12.9716,
            lng: 77.5946,
        },

        liveLocation: {
            lat: 12.9716,
            lng: 77.5946,
            updatedAt: "2026-04-06T08:41:27.211Z",
        },
        id: "69d366617ed7e54198d67dac",
        user: {
            id: "69bb6caf448f2d818db59122",
            name: "Admin",
            email: "admin@example.com",
        },
        items: [
            {
                product: "69c22613ae75a98c7cd13b3b",
                name: "Butter Croissant 100g",
                image: "https://raw.githubusercontent.com/avinashdm/gs-images/main/greencart/zvoeqbvrbrt7atqj0dbu.png",
                price: 45,
                quantity: 2,
                unit: "100g",
                id: "69d366617ed7e54198d67dad",
            },
            {
                product: "69c22613ae75a98c7cd13b36",
                name: "Barley 1kg",
                image: "https://raw.githubusercontent.com/avinashdm/gs-images/main/greencart/spb5sgy8g24rned9nwog.png",
                price: 140,
                quantity: 1,
                unit: "1kg",
                id: "69d366617ed7e54198d67dae",
            },
        ],
        paymentMethod: "cash",
        subtotal: 230,
        deliveryFee: 0,
        tax: 18.4,
        total: 248.4,
        status: "Delivered",
        statusHistory: [
            { status: "Placed", note: "Order placed successfully", id: "69d366617ed7e54198d67daf", timestamp: "2026-04-06T07:53:05.769Z" },
            { status: "Assigned", note: "Assigned to Shashank", id: "69d366ab7ed7e54198d67dbe", timestamp: "2026-04-06T07:54:19.796Z" },
            { status: "Packed", note: "Status updated to Packed", id: "69d366b37ed7e54198d67ddc", timestamp: "2026-04-06T07:54:27.171Z" },
            { status: "Out for Delivery", note: "Status updated to Out for Delivery", id: "69d366b57ed7e54198d67e00", timestamp: "2026-04-06T07:54:29.226Z" },
            { status: "Delivered", note: "Delivered by partner", id: "69d373207ed7e54198d681b1", timestamp: "2026-04-06T08:47:28.983Z" },
        ],
        deliveryPartner: { id: "69bbfc3866db7c6cdea47ede", name: "Shashank", email: "shashank@example.com", phone: "987654321" },
        deliveryOtp: "",
        isPaid: false,
        createdAt: "2026-04-06T07:53:05.774Z",
        updatedAt: "2026-04-06T08:47:28.984Z",
        __v: 4,
    },
    {
        shippingAddress: {
            label: "Home",
            address: "Ajantha Apartments, D' Souza Layout, Ashok Nagar",
            city: "Bengaluru",
            state: "Karnataka",
            zip: "560001",
            lat: 12.9716,
            lng: 77.5946,
        },

        liveLocation: {
            lat: 12.9716,
            lng: 77.5946,
            updatedAt: "2026-04-06T08:41:27.211Z",
        },
        id: "69d366617ed7e54198d67dad",
        user: { id: "69bb6caf448f2d818db59122", name: "Admin", email: "admin@example.com" },
        items: [
            { product: "69c22613ae75a98c7cd13b3b", name: "Butter Croissant 100g", image: "https://raw.githubusercontent.com/avinashdm/gs-images/main/greencart/zvoeqbvrbrt7atqj0dbu.png", price: 45, quantity: 2, unit: "100g", id: "69d366617ed7e54198d67dad" },
            { product: "69c22613ae75a98c7cd13b36", name: "Barley 1kg", image: "https://raw.githubusercontent.com/avinashdm/gs-images/main/greencart/spb5sgy8g24rned9nwog.png", price: 140, quantity: 1, unit: "1kg", id: "69d366617ed7e54198d67dae" },
        ],
        paymentMethod: "cash",
        subtotal: 230,
        deliveryFee: 0,
        tax: 18.4,
        total: 248.4,
        status: "Out for Delivery",
        statusHistory: [
            { status: "Placed", note: "Order placed successfully", id: "69d366617ed7e54198d67daf", timestamp: "2026-04-06T07:53:05.769Z" },
            { status: "Assigned", note: "Assigned to Tara Saanvi", id: "69d366ab7ed7e54198d67dbe", timestamp: "2026-04-06T07:54:19.796Z" },
            { status: "Packed", note: "Status updated to Packed", id: "69d366b37ed7e54198d67ddc", timestamp: "2026-04-06T07:54:27.171Z" },
            { status: "Out for Delivery", note: "Status updated to Out for Delivery", id: "69d366b57ed7e54198d67e00", timestamp: "2026-04-06T07:54:29.226Z" },
        ],
        deliveryPartner: { id: "69bbfc3866db7c6cdea47ede", name: "Tara Saanvi", email: "tara@example.com", phone: "987654321" },
        deliveryOtp: "754730",
        isPaid: false,
        createdAt: "2026-04-06T07:53:05.774Z",
        updatedAt: "2026-04-06T08:47:28.984Z",
        __v: 4,
    },
];

export const dummyCartData = [
    { product: dummyProducts[0], quantity: 1 },
    { product: dummyProducts[1], quantity: 1 },
    { product: dummyProducts[2], quantity: 1 },
];

export const dummyAddressData = [
    {
        label: "Home",
        address: "Ajantha Apartments, D' Souza Layout, Ashok Nagar",
        city: "Bengaluru",
        state: "Karnataka",
        zip: "560001",
        isDefault: true,
        lat: 12.9716,
        lng: 77.5946,
        id: "69d3652df9a340288f1a0f8c"
    },
    {
        label: "Work",
        address: "L-Center, Vydehi RC-1 Block, EPIP Industrial Area, 82, 6th Rd, KIADB Export Promotion Industrial Area, Whitefield",
        city: "Bengaluru",
        state: "Karnataka",
        zip: "560066",
        isDefault: false,
        lat: 12.9698,
        lng: 77.7500,
        id: "69d3652df9a340288f1a0f8d"
    },
];
