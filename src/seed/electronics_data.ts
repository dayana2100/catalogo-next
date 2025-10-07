interface SeedProduct {
    description: string;
    images: string[];
    inStock: number;
    price: number;
    storage: ValidStorage[];
    slug: string;
    tags: string[];
    title: string;
    type: ValidTypes;
    brand: 'Apple'|'Samsung'|'Google'|'Sony';
}

type ValidStorage = '64GB'|'128GB'|'256GB'|'512GB'|'1TB';
type ValidTypes = 'smartphones'|'laptops'|'tablets'|'accessories';

interface SeedData {
    products: SeedProduct[],
}

export const initialData: SeedData = {
    products: [
        {
            description: "The latest smartphone with a stunning display and a powerful camera system.",
            images: ['phone_1.jpg', 'phone_2.jpg'],
            inStock: 150,
            price: 999,
            storage: ['128GB','256GB','512GB'],
            slug: "new_smartphone_pro",
            tags: ['smartphone', 'camera'],
            title: "Smartphone Pro",
            type: 'smartphones',
            brand: 'Apple'
        },
        {
            description: "A lightweight and powerful laptop for professionals on the go.",
            images: ['laptop_1.jpg', 'laptop_2.jpg'],
            inStock: 80,
            price: 1299,
            storage: ['256GB','512GB','1TB'],
            slug: "ultrabook_x1",
            tags: ['laptop', 'ultrabook'],
            title: "Ultrabook X1",
            type: 'laptops',
            brand: 'Google'
        },
        {
            description: "A versatile tablet with a vibrant screen, perfect for media consumption and productivity.",
            images: ['tablet_1.jpg', 'tablet_2.jpg'],
            inStock: 200,
            price: 799,
            storage: ['128GB', '256GB'],
            slug: "galaxy_tab_s8",
            tags: ['tablet', 'android'],
            title: "Galaxy Tab S8",
            type: 'tablets',
            brand: 'Samsung'
        },
        {
            description: "Noise-cancelling over-ear headphones with industry-leading sound quality.",
            images: ['headphones_1.jpg'],
            inStock: 300,
            price: 349,
            storage: [],
            slug: "wh-1000xm5_headphones",
            tags: ['headphones', 'audio', 'noise-cancelling'],
            title: "WH-1000XM5 Headphones",
            type: 'accessories',
            brand: 'Sony'
        },
        {
            description: "The ultimate smartwatch with advanced health monitoring and fitness tracking.",
            images: ['watch_1.jpg'],
            inStock: 250,
            price: 399,
            storage: ['64GB'],
            slug: "apple_watch_series_8",
            tags: ['smartwatch', 'wearable', 'fitness'],
            title: "Apple Watch Series 8",
            type: 'accessories',
            brand: 'Apple'
        },
        {
            description: "A compact and powerful smartphone with an exceptional camera for stunning photos.",
            images: ['pixel_7.jpg'],
            inStock: 180,
            price: 599,
            storage: ['128GB', '256GB'],
            slug: "google_pixel_7",
            tags: ['smartphone', 'camera', 'android'],
            title: "Google Pixel 7",
            type: 'smartphones',
            brand: 'Google'
        },
        {
            description: "A high-performance gaming laptop with a dedicated GPU and high-refresh-rate screen.",
            images: ['gaming_laptop.jpg'],
            inStock: 60,
            price: 1899,
            storage: ['512GB', '1TB'],
            slug: "gaming_laptop_pro",
            tags: ['laptop', 'gaming'],
            title: "Gaming Laptop Pro",
            type: 'laptops',
            brand: 'Sony'
        },
        {
            description: "True wireless earbuds with a comfortable fit and excellent sound for music and calls.",
            images: ['earbuds.jpg'],
            inStock: 400,
            price: 279,
            storage: [],
            slug: "galaxy_buds_2_pro",
            tags: ['earbuds', 'audio', 'wireless'],
            title: "Galaxy Buds 2 Pro",
            type: 'accessories',
            brand: 'Samsung'
        },
        {
            description: "A powerful and portable tablet designed for creativity and productivity.",
            images: ['ipad_pro.jpg'],
            inStock: 120,
            price: 1099,
            storage: ['256GB', '512GB', '1TB'],
            slug: "ipad_pro_m2",
            tags: ['tablet', 'pro', 'creative'],
            title: "iPad Pro M2",
            type: 'tablets',
            brand: 'Apple'
        },
        {
            description: "A portable Bluetooth speaker with deep bass and 360-degree sound.",
            images: ['speaker.jpg'],
            inStock: 220,
            price: 179,
            storage: [],
            slug: "portable_bluetooth_speaker",
            tags: ['speaker', 'audio', 'portable'],
            title: "Portable Bluetooth Speaker",
            type: 'accessories',
            brand: 'Sony'
        }
    ]
}