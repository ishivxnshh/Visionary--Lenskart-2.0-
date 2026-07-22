import { Product, Category, Testimonial, CartItem, Order, WishlistItem } from "@/types";

export interface Article {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: "Craftsmanship" | "Technology" | "Style Guide" | "Vision Health";
  readTime: string;
  date: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  coverImage: string;
  excerpt: string;
  featured?: boolean;
  content?: string[];
}

export interface StoreLocation {
  id: string;
  name: string;
  city: string;
  address: string;
  phone: string;
  hours: string;
  services: string[];
  image: string;
  distance?: string;
}

// ─── ARTICLES MOCK DATA ────────────────────────────────────────────────────────
export const ARTICLES: Article[] = [
  {
    id: "art-1",
    slug: "titanium-revolution-in-modern-eyewear",
    title: "The Titanium Revolution: Aerospace Metallurgy Meets Optics",
    subtitle: "How Grade 5 Titanium redefined weightlessness in luxury frame design.",
    category: "Technology",
    readTime: "5 min read",
    date: "October 18, 2024",
    author: {
      name: "Dr. Aris Thorne",
      role: "Head of Optical Engineering",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuABTWstO9tLD4HeluSBN3DARIPMNWZo-m6o78-l0UwYuKeKL5mWzo3HYm9yGn5Um2MsbwNBKOy08R3u6uFW61jxth52QXoIqYeOOCR44F79GkbEhk4Qc53s69ZUMJDjlwIMQTcwVK_4ujRqjoNHMwSu5FVv9PFU1aJUcLiYRJSE_Zo5ToFWP9H1wG-5bf8oLoLmkW4sUXy9up0sURi9sC72rPqeMLivyWxghZ3IbnEgfygn1_vAXvFA",
    },
    coverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuAYqijSK5QESz5Sp3dTykVJCAfCnOm9fE612-etDeVPnPnQoTZaAeD1FbIT98rF0IPB_-_F2qqBdtWjNwJCKBODHDZ6ZHG2jUb5VVPZJ7Bs9KnT8nd0iwQ2rhsQb6dKSIB_K2gqpKaedlK0baOjXQms4i_B468KXj-08_CJfg6bO8zqME-pCwnUyCtX2rvRyFiAV__SYL4shvwueJfUEFdvQNxVMaobBSImAOPBLGlOETXZlO5Kp0tx",
    featured: true,
    excerpt: "Explore the journey of sculpting high-purity titanium blocks into ultra-resilient, hypoallergenic frames weighing less than 14 grams.",
    content: [
      "Titanium is not merely a material; it is a design philosophy. When we first set out to construct frames weighing under 15 grams, traditional metals proved inadequate under stress-strain analysis.",
      "By utilizing Grade 5 Beta-Titanium—an alloy originally developed for aerospace turbine blades—our engineers unlocked flexibility without structural memory loss.",
      "Each frame undergoes 120 hours of micro-milling and hand-polishing with diamond paste to achieve our signature matte obsidian and brushed gunmetal finishes.",
    ],
  },
  {
    id: "art-2",
    slug: "art-of-japanese-acetate-polishing",
    title: "Hand-Buffing Italian & Japanese Acetate: A 48-Hour Ritual",
    subtitle: "Why bio-based cotton acetates develop unmatched luster.",
    category: "Craftsmanship",
    readTime: "7 min read",
    date: "October 12, 2024",
    author: {
      name: "Kenzo Takahashi",
      role: "Master Artisan",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDsACqn9oG-WDtSMUn6Tjzc3JXrFsW_vS0FwOwiPG4LmSxwsj0SXy0CAlOKKJ39tzKtNBAl4fEq8002L5rqFQ9CXhja0jvDjyw4wmNgssxwOT1bn_AMvGQTtpRblY5JVpvP6aOvEGgncCzqkeX_3WxBrUJHGd5JzT9v5yeOLhGRMZpQI0kQPHmVWqbXtHvsCeoYVC3l9Y3O_nTMfA4yn2UDk79SiasSOVmHhKVIIz4ITX1M5G",
    },
    coverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuDcotkzaXDh8_Q_mAXMrVCYGdW7Ycyq1lS891Kw80PCRmTLPggrFTcWaFguUwmyterSIz6_5CeTlTHkbkQjnmil2f99LfYHvDQ-hiGc-S37JFLaQrIBSvBbz_ga8HS4wXJyXGoD8ysfSmM-UtOF5DqiKTTMx9Yhz3F3sruUaboOL3XUxQwAG567VKIBYPj23vNob8AAi1PGj-dkNcp2cJ2QI2mBuP0sriMi2AER1e52KNVcdaBDOkTk",
    excerpt: "From organic cotton fibers to hand-carved temple bevels, discover the traditional hand-tumbling techniques behind Visionary frames.",
    content: [
      "Natural acetate begins its life as organic wood pulp and cotton fibers. Unlike petroleum plastics, cellulose acetate breathes, flexes, and conforms over time to the wearer's anatomy.",
      "Our hand-buffing process uses specialized clay granules and walnut shell husk media in wooden barrels for 48 uninterrupted hours.",
    ],
  },
  {
    id: "art-3",
    slug: "face-shape-guide-2024",
    title: "Proportions & Geometry: The Definitive Frame Matching Guide",
    subtitle: "Choosing optical silhouettes based on structural facial angles.",
    category: "Style Guide",
    readTime: "4 min read",
    date: "September 28, 2024",
    author: {
      name: "Elena Vance",
      role: "Creative Director",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDaGOs2zjq-uFaFkkcsMmekAi2Q3ycMAQ6hlkqtnE_z9TxHh3etJJZoLoVQd8wIvswxfOGWTfOhFxIK74k6kDX7iZniDKgbRBUS61P8lwE4MvWt5RXC3gKqj5yYwkfP2sevClmOCENpeQID63XkMmReLEIRHwkz_JixZWC4IqHToRGuB5VjyXvytKREBLCjX0WrW87TMGJgXuSj7QyYpSi0jQnbA-DcBo7eCSglx9Cw1bi1dKV-DB6X",
    },
    coverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuCW5oP_uTrzp_VYk3wzRNUtu-_RuWZuY4IjSgII8RZu6d2Tsa2XNQXoUqe7bdrP22ZNuw7uhdVNJk6NxBY_neSqK-8dfmo8Ir8SgfHeWxJHH_Oo9y0W71Lx8QwLT2Lasv2JPH_4SVeNL9Dha_yGMhhcnAjmuucOpCWIe6nEYKmnP7xeG2CRuoXOiOXJVdj6TEAS3wIgOInhxAC4I5vWSTJ44-zHCzU5bf3d_8A_5gynBc1T33iWG0vK",
    excerpt: "Harmonize high cheekbones, strong jawlines, and brow arches with contrast geometry and balanced bridge widths.",
    content: [
      "Eyewear design operates on the law of visual contrast. Angular jawlines pair best with rounded curves, while soft contours find definition in geometric bridges.",
    ],
  },
  {
    id: "art-4",
    slug: "digital-eye-strain-blue-light-science",
    title: "Understanding HEV Light: The Science of High-Clarity Blue Blockers",
    subtitle: "Protecting retinal health in an era of multi-screen work environments.",
    category: "Vision Health",
    readTime: "6 min read",
    date: "September 15, 2024",
    author: {
      name: "Dr. Aris Thorne",
      role: "Head of Optical Engineering",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuABTWstO9tLD4HeluSBN3DARIPMNWZo-m6o78-l0UwYuKeKL5mWzo3HYm9yGn5Um2MsbwNBKOy08R3u6uFW61jxth52QXoIqYeOOCR44F79GkbEhk4Qc53s69ZUMJDjlwIMQTcwVK_4ujRqjoNHMwSu5FVv9PFU1aJUcLiYRJSE_Zo5ToFWP9H1wG-5bf8oLoLmkW4sUXy9up0sURi9sC72rPqeMLivyWxghZ3IbnEgfygn1_vAXvFA",
    },
    coverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuD_bfm1FFF9MT6oGeOndKD2lPIQP_Ei41x8Jd_EpRJHpsbPX9uvNzuZKi4rM1HUoWtwAQ-r38vMWQSZnfuVAIsUuV5vOP-UggWi3Jjw2HZGDW10YyDfEqJm2KUE8OYIg5T4RgliVyvP_WWqf21AjS9hbMXMHWbdEmP7zI8kBStBNcTco8k372ghhcVbGctOfHU8ngxmkYXRY16MGFcSkZrEqsnScgcVYbK80QFmTSysxXq3OjP5NaAo",
    excerpt: "Why standard yellow-tinted lenses are obsolete and how zero-color-shift coatings preserve natural color rendering.",
    content: [
      "Modern OLED displays emit peak radiation in the 415–455nm spectrum. Our anti-reflective blue-blocking lenses selective filter harmful frequencies without altering color fidelity.",
    ],
  },
];

// ─── STORES MOCK DATA ─────────────────────────────────────────────────────────
export const STORE_LOCATIONS: StoreLocation[] = [
  {
    id: "store-milan",
    name: "Visionary Atelier Milan",
    city: "Milan, Italy",
    address: "Via Montenapoleone 14, 20121 Milano",
    phone: "+39 02 7600 1234",
    hours: "Mon – Sat: 10:00 - 19:30 | Sun: Closed",
    services: ["Full Eye Examination", "Custom Bespoke Fitting", "3D Face Scanning", "SAME-DAY LENS CUTTING"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDcotkzaXDh8_Q_mAXMrVCYGdW7Ycyq1lS891Kw80PCRmTLPggrFTcWaFguUwmyterSIz6_5CeTlTHkbkQjnmil2f99LfYHvDQ-hiGc-S37JFLaQrIBSvBbz_ga8HS4wXJyXGoD8ysfSmM-UtOF5DqiKTTMx9Yhz3F3sruUaboOL3XUxQwAG567VKIBYPj23vNob8AAi1PGj-dkNcp2cJ2QI2mBuP0sriMi2AER1e52KNVcdaBDOkTk",
    distance: "0.8 km away",
  },
  {
    id: "store-nyc",
    name: "Visionary Flagship SoHo",
    city: "New York, USA",
    address: "142 Spring Street, SoHo, NY 10012",
    phone: "+1 (212) 555-0192",
    hours: "Daily: 11:00 - 20:00",
    services: ["Advanced Optometry Clinic", "Titanium Customization Lab", "AR Try-On Studio"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAYqijSK5QESz5Sp3dTykVJCAfCnOm9fE612-etDeVPnPnQoTZaAeD1FbIT98rF0IPB_-_F2qqBdtWjNwJCKBODHDZ6ZHG2jUb5VVPZJ7Bs9KnT8nd0iwQ2rhsQb6dKSIB_K2gqpKaedlK0baOjXQms4i_B468KXj-08_CJfg6bO8zqME-pCwnUyCtX2rvRyFiAV__SYL4shvwueJfUEFdvQNxVMaobBSImAOPBLGlOETXZlO5Kp0tx",
    distance: "2.4 km away",
  },
  {
    id: "store-tokyo",
    name: "Visionary Omotesando Lab",
    city: "Tokyo, Japan",
    address: "5-7-4 Minamiaoyama, Minato City, Tokyo 107-0062",
    phone: "+81 3 6427 8901",
    hours: "Mon – Sun: 11:00 - 20:00",
    services: ["Master Crafting Studio", "Comprehensive Retina Scan", "Private Viewing Suite"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCW5oP_uTrzp_VYk3wzRNUtu-_RuWZuY4IjSgII8RZu6d2Tsa2XNQXoUqe7bdrP22ZNuw7uhdVNJk6NxBY_neSqK-8dfmo8Ir8SgfHeWxJHH_Oo9y0W71Lx8QwLT2Lasv2JPH_4SVeNL9Dha_yGMhhcnAjmuucOpCWIe6nEYKmnP7xeG2CRuoXOiOXJVdj6TEAS3wIgOInhxAC4I5vWSTJ44-zHCzU5bf3d_8A_5gynBc1T33iWG0vK",
    distance: "5.1 km away",
  },
];

// ─── EXISTING MOCK EXPORTS RE-EXPORTED BELOW ──────────────────────────────────
export const PRODUCTS: Product[] = [
  {
    id: "the-zenith",
    name: "The Zenith",
    subtitle: "Matte Obsidian",
    series: "Handcrafted Series",
    price: 345,
    category: "eyeglasses",
    badge: "limited",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBnceShE86M9V9ukTh0VDzqp3WvY4SiO8VUpmCKP1-IprtK98ETvywhCV6jMns8dk4JwaylHhn1dNj9cvEcp2If4R1PHQ9sdiaQF2xzCt9Y5SWmZ8UrwEp6fbUcvshswtzED_AMqN3QmlR4j7qxL0c54Sgoz1-jvIXFXgsBpOJEwXrJkCePvovGZiyTkr2ut1J_1UEstNcIZFobua3YohbE1NF1KPs8StqaXb6jkDwPVsz5Ff0sIQug",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuASOPViZXRF4gfjKVh68m_XgPHxGSsb5Bi6IXL5AhrmSyfv7xC5tLiHsS3mAAqNgcgFsR89lPIWphMp_iGK9DuzRnZ_TgyKqW0N0LXTo6UN-czu8rp2XcntHyOoLA-qi6RhnreJOdXrRSZt_2Bs4Wr_oqaDpkO1388TH4ueyjDN2DcAkLcOq0WdGpr3BNjYiWAHHABPQ2ni5M_1PLoP-p0nw8impsfKjNGjPcYyyEhfOE5OT3wsQHl-",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB__-va5wMnFUBRJN9sVYdVjk5ZDx-4eBxwAbjDrjy2pfMFuQbFwwsLQqfvgQ9o8_L4vqsIQcu48DwYK9L0HjNRbLr1rbLKHANVRKUmDvTStXK5OMIxOA0HMPGmCwyIT9ZAea8z2kt5FQsyDpltUDdNGZr7QyKbQaIROcVLYFYynqR94l0CCRwQyoa7hwvZuxbzOmF33GfRYJ1XDjELXtUBnTbFzkI2CMOPlU1I2iIv6QRrpP_s7Urm",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDQp-ZQH3ELRy55JaN6Vetu6wspW30tjrMRffM1nvCGNHxQfZdYu-ySI8qFB8Ejt9PmfUSROS87oHdQbYX6aAmWicK_kt1IVCILFoiIbSH8m1XuHNaUR5Jtg9EQ_sz5zGZCHVBrVr_L1JBTti0U58YJnjG5xZa5U3TMe7yWW9G09ASVlq_aupWWNMj9R4lvFfe2hDRFKGlgQdcBJKlEEt_nbuJSDGEGejfCrSdqInP-SHYEg2_4afoh",
    ],
    hoverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuDnmkoQtZInk6ilq989hqwEvdhKlL43eW8g34ICOUJad-v1aGOc8ogK2XJ9DRZrwrIiGmVm-UspZQ7iVTNyZX4Vr6FzTY4R2oykfP7WqOXE13bbCe8btMBtNKpPWog8iQEi6tUDkIaxDWCti2gXRK53SxRDobp2bXYErwRiS20hJ4jhzrFdpDksTCfPHey-6lspUm_dTObhK5oNUYRRW6qanyXXj3X1aeCEME0sILvZEE1-XJtqP902",
    colors: [
      { name: "Matte Obsidian", hex: "#1a1a1a", isActive: true },
      { name: "Deep Forest", hex: "#064e3b" },
      { name: "Silver Slate", hex: "#94a3b8" },
    ],
    lensTypes: [
      { id: "blue-light", name: "Blue Light", icon: "contrast" },
      { id: "sun", name: "Sun", icon: "light_mode" },
      { id: "clear", name: "Clear", icon: "blur_on" },
    ],
    rating: 4.9,
    reviewCount: 128,
    description: "Handcrafted from premium acetate with a distinctive geometric bridge and precision-beveled edges. The Zenith is built for those who demand perfection in every detail.",
    specs: [
      { label: "Material", value: "Handcrafted Acetate" },
      { label: "Weight", value: "24g" },
      { label: "Frame Width", value: "142mm" },
      { label: "Bridge", value: "18mm" },
      { label: "Temple Length", value: "145mm" },
      { label: "UV Protection", value: "100% UVA/UVB" },
    ],
    inStock: true,
    stockCount: 12,
  },
  {
    id: "aero-frame",
    name: "Aero Frame",
    subtitle: "Polished Silver",
    series: "Titanium Series",
    price: 410,
    category: "eyeglasses",
    badge: "titanium",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDJUKJrS6Uzp93YYRLCuKXfAwWffW9YZjZBrK-JOOx1UvmuUikH3fPCai4DLV0oIunj5s6wk_Auc-b2h_xa-2MIZAiOmtB4HQ2KLNiaDhscKeFEX8cVypdKrZBeHrRRx0MCXZl4wDjqE2YjjfZysYeLD385tgLzd4xIHgmg3eAHOdeyQfsFyKf5Grj6foV9Y7wd-XHRODqwIAzA7S6TLKJj0bhlVW4oMweGJWWjWyq0hTtJ1ZejrcQv",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB98OKixfj3FJgnBocUL4AWSFbN9pI63iQQRIGuFVvI6WbGuXvXG5QRvNAQhdnYczr5OYDZIKyDbJ8il0xQBjKLUx8ncxNg0P7ggT8S_xTaSr2ybw_eWOHOxFq2QwtYUB2On0A6VnirFH-_ad9Zt2fMgAZbG1uW0A3tI9qeQYdUcDCRcGivYc40YVjlAGdNgauuq0w5O68Rv8Ga8ctQiThP7V_gHG2XMLYH0Oz3_Cq3gi_IU16Tz2Kk",
    ],
    hoverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuDd7Fh8d4d1z8wnmiL3yOfuc_X_HY1Q1wmxmEJKHILrCjDjDQYBEIwEBaPZiPYANNcJLCdWRoGN3HRda5bk4xKEwyxEFsYNlaDRRSNOduEjpAMXqrnunsc3z7puLT_5MQqhTgOP4SLQNziVIorTShq5e7Va-9NDluUehga6gEwCu4xVjSwmMzbjvGANQ8tDBctgTT7ZGfLPYUhZFPnMB_NOG9hmATut6AswXvS-59bKKCpKC_yYATQc",
    colors: [
      { name: "Polished Silver", hex: "#e2e8f0", isActive: true },
      { name: "Rose Gold", hex: "#d4a0a0" },
      { name: "Matte Black", hex: "#1a1a1a" },
    ],
    lensTypes: [
      { id: "blue-light", name: "Blue Light", icon: "contrast" },
      { id: "clear", name: "Clear", icon: "blur_on" },
      { id: "sun", name: "Sun", icon: "light_mode" },
    ],
    rating: 4.8,
    reviewCount: 94,
    description: "Precision-engineered from aerospace-grade titanium. At just 12g, the Aero Frame delivers unparalleled comfort without sacrificing structural integrity.",
    specs: [
      { label: "Material", value: "Aerospace Titanium" },
      { label: "Weight", value: "12g" },
      { label: "Frame Width", value: "138mm" },
      { label: "Bridge", value: "16mm" },
      { label: "Temple Length", value: "140mm" },
      { label: "UV Protection", value: "100% UVA/UVB" },
    ],
    inStock: true,
  },
  {
    id: "emerald-wayfarer",
    name: "Emerald Wayfarer",
    subtitle: "Translucent Emerald",
    series: "Signature Color",
    price: 290,
    category: "sunglasses",
    badge: "new",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDSCmGeW09flnk39gX8ekZL5ckkM3WeIH-X_2XRXCeYPlDRDCoGzE8FFV5WBtiSHYFKTCiD0mr7D1MGXAsa8SdXmdGRognJe1jiw3ElZZOMJEo9OFNqqznFCoYRb8NzakIw9x3JieDhFuK_0J53g7VVbVf9Jgbc2poyuQfgmAb3dOjmfk2KTWjSxsSMYVf499TCb7XpfysXE0DY_31Sy0HlKin2tzgMXPUWJse6mSC0S2ddGIc-JJaV",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDPZvsVpoxfZCHCHfVXJgv2N1U-HjP9nC1Z6qiW6XaINIaMSVts05Z3nXcUkojSliB-_7Wqo5ygZryjyS1MlogxFtWiKjrjoA2c28Nhx9W9KYowkKG7i3qH6pg0U6eSRV_Cler-vGx15Ev2dsKeBJu2QVZhJRVaK5qauR8CyfZMdjnCYuJ22dKZ7-OaxfRR-RNQZNBQzb0X2LQlyhMJ4tWD0cFBoFvxBGE4u1SiCcr0Xr9DVo4LfGGk",
    ],
    hoverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuDmzjT8IOL2iDBOdzPv5Fcdd8zzL6nPttZZ0ni7g53GKPjttV-FEertdKlWKhTIuRI20HruHKrGo3f99XuhQTCsPC-ew31KP2ppOOjZrxFbMTNoTF5rM5AHz0r7bZZ1C6V1Cgxxfy6nuI0W3HgHdSBL-gy5DJRR-XSkoaOrmM9E7zDbhDulsT9VmBHwYtbiLM8pWxm5yBN06qVhaDAG2of1T9ohyZFXZrX6RxCGux_Ri5wkisfG6V8R",
    colors: [
      { name: "Translucent Emerald", hex: "#065f46", isActive: true },
      { name: "Amber Honey", hex: "#92400e" },
      { name: "Crystal Clear", hex: "#e2e8f0" },
    ],
    lensTypes: [
      { id: "sun", name: "Sun", icon: "light_mode" },
      { id: "polarized", name: "Polarized", icon: "wb_twilight" },
    ],
    rating: 4.7,
    reviewCount: 67,
    description: "Classic wayfarer silhouette reimagined in our signature translucent emerald acetate. Each frame is individually hand-polished to reveal the material's natural depth.",
    specs: [
      { label: "Material", value: "Premium Acetate" },
      { label: "Weight", value: "28g" },
      { label: "Frame Width", value: "148mm" },
      { label: "Bridge", value: "20mm" },
      { label: "Temple Length", value: "145mm" },
      { label: "UV Protection", value: "100% UVA/UVB" },
    ],
    inStock: true,
  },
  {
    id: "the-architect",
    name: "The Architect",
    subtitle: "Dark Tortoiseshell",
    series: "Artisan Line",
    price: 380,
    category: "eyeglasses",
    badge: "bestseller",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB0_65DC3e4ZCp6NgYEGwrhwmca8_WPYDZDUt05NZz2EyQ9p0xgqMkEStpy9i1rcNom4qeGLgbJlgss9JrUrod_uG1-4iLhcDVrH5ZU6qzEvHCAg26Sh_7Z4lPRDRIZ30ZXnmKGwHWeOtDQzMqpgul9uqzDaXbE40sQ5aPTEzi94H3TEylh378-G2AMinqWDiqUzfckVoYkIF_WvlfKNP25DJS_q7DO0iQFfLadzRCetwBr7v5YqRzg",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuChyFDkPW4cC-bs0rD2J6eEv4F3vutlcjNsPXVzxLUsNIyqlebYB9Omvq3b1XZM1ho-TlZP6fK_eL9zn3tsTT_lhny9qVl4J0AgzwSl_OPhWKukUY_VFaYok9SN-6zZ7jg96f0Z-XLmgH2jDlmPTyWT-FWbHr1UXZeUCZgX2d7hOZ_h1jpbwHI6V1xJvuyZoO0QBzNdyi9E8KlEx8Lf7Fjp9ftTmdEHK2Z2zJvZuuOYZCWffmhhyVtm",
    ],
    hoverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuDcieYPD5QTq0GcAaFxFKTUfOZhEO--WfPRo8ewm5g3_zrCkiGdz80Bm7OGWIkk157zAQ8B0Tin-flRvfO95D6gd8u5Th9BqRaZPhyeyJiSa8x1UcQs6cqtI-nHxCnwvL9ImrHhLMpX5CkUUlv0-pJIpltzApn-W8960lfWleJbPuUl2mVomhISWjvvo1Ye6dGmTy-iiF461bKf09Yw4hhXSQx6uNBQEIz2dElZ-oePvR8OXC1ZGf-j",
    colors: [
      { name: "Dark Tortoiseshell", hex: "#78350f", isActive: true },
      { name: "Classic Black", hex: "#1a1a1a" },
      { name: "Honey Gold", hex: "#92400e" },
    ],
    lensTypes: [
      { id: "blue-light", name: "Blue Light", icon: "contrast" },
      { id: "clear", name: "Clear", icon: "blur_on" },
    ],
    rating: 4.9,
    reviewCount: 203,
    description: "Circular frames in rich tortoiseshell acetate with a bold, intellectual silhouette. The Architect is for those whose work demands both precision and presence.",
    specs: [
      { label: "Material", value: "Italian Acetate" },
      { label: "Weight", value: "26g" },
      { label: "Frame Width", value: "140mm" },
      { label: "Bridge", value: "19mm" },
      { label: "Temple Length", value: "145mm" },
      { label: "UV Protection", value: "100% UVA/UVB" },
    ],
    inStock: true,
  },
  {
    id: "observer-titanium",
    name: "Observer Titanium",
    subtitle: "Matte Black",
    series: "Apex Series",
    price: 385,
    category: "eyeglasses",
    badge: "titanium",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB98OKixfj3FJgnBocUL4AWSFbN9pI63iQQRIGuFVvI6WbGuXvXG5QRvNAQhdnYczr5OYDZIKyDbJ8il0xQBjKLUx8ncxNg0P7ggT8S_xTaSr2ybw_eWOHOxFq2QwtYUB2On0A6VnirFH-_ad9Zt2fMgAZbG1uW0A3tI9qeQYdUcDCRcGivYc40YVjlAGdNgauuq0w5O68Rv8Ga8ctQiThP7V_gHG2XMLYH0Oz3_Cq3gi_IU16Tz2Kk",
    ],
    hoverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuDd7Fh8d4d1z8wnmiL3yOfuc_X_HY1Q1wmxmEJKHILrCjDjDQYBEIwEBaPZiPYANNcJLCdWRoGN3HRda5bk4xKEwyxEFsYNlaDRRSNOduEjpAMXqrnunsc3z7puLT_5MQqhTgOP4SLQNziVIorTShq5e7Va-9NDluUehga6gEwCu4xVjSwmMzbjvGANQ8tDBctgTT7ZGfLPYUhZFPnMB_NOG9hmATut6AswXvS-59bKKCpKC_yYATQc",
    colors: [
      { name: "Matte Black", hex: "#1a1a1a", isActive: true },
      { name: "Gunmetal", hex: "#374151" },
      { name: "Navy", hex: "#1e3a5f" },
    ],
    lensTypes: [
      { id: "clear", name: "Clear", icon: "blur_on" },
      { id: "blue-light", name: "Blue Light", icon: "contrast" },
    ],
    rating: 4.8,
    reviewCount: 42,
    description: "Ultra-lightweight titanium frame with premium anti-corrosion coating. Built for endurance, designed for sophistication.",
    specs: [
      { label: "Material", value: "Grade 5 Titanium" },
      { label: "Weight", value: "14g" },
      { label: "Frame Width", value: "144mm" },
      { label: "Bridge", value: "17mm" },
      { label: "Temple Length", value: "143mm" },
      { label: "UV Protection", value: "100% UVA/UVB" },
    ],
    inStock: true,
  },
  {
    id: "lumen-acetate",
    name: "Lumen Acetate",
    subtitle: "Crystal Clear",
    series: "Crystal Collection",
    price: 245,
    category: "eyeglasses",
    badge: "new",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDPZvsVpoxfZCHCHfVXJgv2N1U-HjP9nC1Z6qiW6XaINIaMSVts05Z3nXcUkojSliB-_7Wqo5ygZryjyS1MlogxFtWiKjrjoA2c28Nhx9W9KYowkKG7i3qH6pg0U6eSRV_Cler-vGx15Ev2dsKeBJu2QVZhJRVaK5qauR8CyfZMdjnCYuJ22dKZ7-OaxfRR-RNQZNBQzb0X2LQlyhMJ4tWD0cFBoFvxBGE4u1SiCcr0Xr9DVo4LfGGk",
    ],
    hoverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuDmzjT8IOL2iDBOdzPv5Fcdd8zzL6nPttZZ0ni7g53GKPjttV-FEertdKlWKhTIuRI20HruHKrGo3f99XuhQTCsPC-ew31KP2ppOOjZrxFbMTNoTF5rM5AHz0r7bZZ1C6V1Cgxxfy6nuI0W3HgHdSBL-gy5DJRR-XSkoaOrmM9E7zDbhDulsT9VmBHwYtbiLM8pWxm5yBN06qVhaDAG2of1T9ohyZFXZrX6RxCGux_Ri5wkisfG6V8R",
    colors: [
      { name: "Crystal Clear", hex: "#f8fafc", isActive: true },
      { name: "Soft Grey", hex: "#9ca3af" },
    ],
    lensTypes: [
      { id: "blue-light", name: "Blue Light", icon: "contrast" },
      { id: "clear", name: "Clear", icon: "blur_on" },
    ],
    rating: 5.0,
    reviewCount: 18,
    description: "Transparent acetate with silver wire core reveals the beauty of raw material. Minimal, architectural, and unmistakably modern.",
    specs: [
      { label: "Material", value: "Crystal Acetate" },
      { label: "Weight", value: "22g" },
      { label: "Frame Width", value: "139mm" },
      { label: "Bridge", value: "17mm" },
      { label: "Temple Length", value: "142mm" },
      { label: "UV Protection", value: "100% UVA/UVB" },
    ],
    inStock: true,
  },
  {
    id: "scholar-round",
    name: "Scholar Round",
    subtitle: "Dark Tortoise",
    series: "Heritage Line",
    price: 195,
    category: "eyeglasses",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuChyFDkPW4cC-bs0rD2J6eEv4F3vutlcjNsPXVzxLUsNIyqlebYB9Omvq3b1XZM1ho-TlZP6fK_eL9zn3tsTT_lhny9qVl4J0AgzwSl_OPhWKukUY_VFaYok9SN-6zZ7jg96f0Z-XLmgH2jDlmPTyWT-FWbHr1UXZeUCZgX2d7hOZ_h1jpbwHI6V1xJvuyZoO0QBzNdyi9E8KlEx8Lf7Fjp9ftTmdEHK2Z2zJvZuuOYZCWffmhhyVtm",
    ],
    hoverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuDcieYPD5QTq0GcAaFxFKTUfOZhEO--WfPRo8ewm5g3_zrCkiGdz80Bm7OGWIkk157zAQ8B0Tin-flRvfO95D6gd8u5Th9BqRaZPhyeyJiSa8x1UcQs6cqtI-nHxCnwvL9ImrHhLMpX5CkUUlv0-pJIpltzApn-W8960lfWleJbPuUl2mVomhISWjvvo1Ye6dGmTy-iiF461bKf09Yw4hhXSQx6uNBQEIz2dElZ-oePvR8OXC1ZGf-j",
    colors: [
      { name: "Dark Tortoise", hex: "#78350f", isActive: true },
      { name: "Classic Black", hex: "#1a1a1a" },
    ],
    lensTypes: [
      { id: "clear", name: "Clear", icon: "blur_on" },
      { id: "blue-light", name: "Blue Light", icon: "contrast" },
    ],
    rating: 4.4,
    reviewCount: 124,
    description: "The classic round frame gets a heritage upgrade with rich tortoiseshell acetate and precision spring hinges.",
    specs: [
      { label: "Material", value: "Premium Acetate" },
      { label: "Weight", value: "25g" },
      { label: "Frame Width", value: "136mm" },
      { label: "Bridge", value: "18mm" },
      { label: "Temple Length", value: "143mm" },
      { label: "UV Protection", value: "100% UVA/UVB" },
    ],
    inStock: true,
  },
  {
    id: "horizon-pilot",
    name: "Horizon Pilot",
    subtitle: "Gold Gunmetal",
    series: "Aviator Collection",
    price: 320,
    category: "sunglasses",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAfWHAnkVZsZkAfIm_X_at1jwREDWbMw55rTZc4CBvEB_0FCNhexQcH6RYVbo9nQIvenVD6caXloajW0alDp_4OpcvNaYOag951UzHC0gkyIK5LAOKYc8WuCnluJAGy1UJIt8SVW73nrCHp5mbC-z09qI71iLSzqNtuYtRTAGpdJ2F6VjOKQNIwyUIc8IURkYdb-WpKZPs1x5hnKgoeZSyM4WfTZ1D7ejA1ze0Fm1fjFk0xL2TrrvTP",
    ],
    hoverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuAb3ubZraX0Wa8NRzuHbUwtdkcmzbBNVXm9jMzVZrLACpZkfsBSDhojcylDI_8W68P5fCp9hzhL26fVhx7i6M_6hJ5VL5Ny4d3VnujrtBLvSgSAZuRyvH9gHPmBgjdeKax8iRpfUxWym3BIbo8ILmA3nETN4WbYxkmEFwu8558a87YTs0eL17r9ezMlE66WDEpxZZYphw6ebk6A6gFElxNtTc3L5-Z4-Y3cUoL92HnY4agN0AXCHzw-",
    colors: [
      { name: "Gold Gunmetal", hex: "#b45309", isActive: true },
      { name: "Silver Mirror", hex: "#e2e8f0" },
    ],
    lensTypes: [
      { id: "polarized", name: "Polarized", icon: "wb_twilight" },
      { id: "sun", name: "Sun", icon: "light_mode" },
    ],
    rating: 4.6,
    reviewCount: 89,
    description: "Classic aviator profile with thin titanium frames and gradient polarized lenses. Timeless by design, technical by construction.",
    specs: [
      { label: "Material", value: "Titanium & Acetate" },
      { label: "Weight", value: "18g" },
      { label: "Frame Width", value: "145mm" },
      { label: "Bridge", value: "14mm" },
      { label: "Temple Length", value: "140mm" },
      { label: "UV Protection", value: "100% UVA/UVB Polarized" },
    ],
    inStock: true,
  },
];

export const CATEGORIES: Category[] = [
  {
    id: "aviators",
    name: "Aviators",
    subtitle: "The Modern Classic",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAb3ubZraX0Wa8NRzuHbUwtdkcmzbBNVXm9jMzVZrLACpZkfsBSDhojcylDI_8W68P5fCp9hzhL26fVhx7i6M_6hJ5VL5Ny4d3VnujrtBLvSgSAZuRyvH9gHPmBgjdeKax8iRpfUxWym3BIbo8ILmA3nETN4WbYxkmEFwu8558a87YTs0eL17r9ezMlE66WDEpxZZYphw6ebk6A6gFElxNtTc3L5-Z4-Y3cUoL92HnY4agN0AXCHzw-",
    slug: "aviators",
  },
  {
    id: "blue-light",
    name: "Blue Light",
    subtitle: "Digital Protection",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD_bfm1FFF9MT6oGeOndKD2lPIQP_Ei41x8Jd_EpRJHpsbPX9uvNzuZKi4rM1HUoWtwAQ-r38vMWQSZnfuVAIsUuV5vOP-UggWi3Jjw2HZGDW10YyDfEqJm2KUE8OYIg5T4RgliVyvP_WWqf21AjS9hbMXMHWbdEmP7zI8kBStBNcTco8k372ghhcVbGctOfHU8ngxmkYXRY16MGFcSkZrEqsnScgcVYbK80QFmTSysxXq3OjP5NaAo",
    slug: "blue-light",
  },
  {
    id: "sunglasses",
    name: "Sunglasses",
    subtitle: "Sun-Drenched Style",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCW5oP_uTrzp_VYk3wzRNUtu-_RuWZuY4IjSgII8RZu6d2Tsa2XNQXoUqe7bdrP22ZNuw7uhdVNJk6NxBY_neSqK-8dfmo8Ir8SgfHeWxJHH_Oo9y0W71Lx8QwLT2Lasv2JPH_4SVeNL9Dha_yGMhhcnAjmuucOpCWIe6nEYKmnP7xeG2CRuoXOiOXJVdj6TEAS3wIgOInhxAC4I5vWSTJ44-zHCzU5bf3d_8A_5gynBc1T33iWG0vK",
    slug: "sunglasses",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    quote: "The virtual try-on technology was eerily accurate. When the glasses arrived, the fit and clarity exceeded my expectations for blue-light lenses.",
    author: "Elena Vance",
    role: "Creative Director",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDaGOs2zjq-uFaFkkcsMmekAi2Q3ycMAQ6hlkqtnE_z9TxHh3etJJZoLoVQd8wIvswxfOGWTfOhFxIK74k6kDX7iZniDKgbRBUS61P8lwE4MvWt5RXC3gKqj5yYwkfP2sevClmOCENpeQID63XkMmReLEIRHwkz_JixZWC4IqHToRGuB5VjyXvytKREBLCjX0WrW87TMGJgXuSj7QyYpSi0jQnbA-DcBo7eCSglx9Cw1bi1dKV-DB6X",
  },
  {
    id: "2",
    quote: "As an architect, precision is my life. Visionary frames feel like a natural extension of my design philosophy. Clean, robust, and beautiful.",
    author: "Marcus Thorne",
    role: "Principal Architect",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuABTWstO9tLD4HeluSBN3DARIPMNWZo-m6o78-l0UwYuKeKL5mWzo3HYm9yGn5Um2MsbwNBKOy08R3u6uFW61jxth52QXoIqYeOOCR44F79GkbEhk4Qc53s69ZUMJDjlwIMQTcwVK_4ujRqjoNHMwSu5FVv9PFU1aJUcLiYRJSE_Zo5ToFWP9H1wG-5bf8oLoLmkW4sUXy9up0sURi9sC72rPqeMLivyWxghZ3IbnEgfygn1_vAXvFA",
    featured: true,
  },
  {
    id: "3",
    quote: "I've worn every luxury brand out there, but the weight balance on these Titanium Series frames is revolutionary. I forget I'm wearing them.",
    author: "Julian Chen",
    role: "Tech Entrepreneur",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDsACqn9oG-WDtSMUn6Tjzc3JXrFsW_vS0FwOwiPG4LmSxwsj0SXy0CAlOKKJ39tzKtNBAl4fEq8002L5rqFQ9CXhja0jvDjyw4wmNgssxwOT1bn_AMvGQTtpRblY5JVpvP6aOvEGgncCzqkeX_3WxBrUJHGd5JzT9v5yeOLhGRMZpQI0kQPHmVWqbXtHvsCeoYVC3l9Y3O_nTMfA4yn2UDk79SiasSOVmHhKVIIz4ITX1M5G",
  },
];

export const INITIAL_CART: CartItem[] = [
  {
    id: "cart-1",
    product: PRODUCTS[0],
    quantity: 1,
    selectedColor: PRODUCTS[0].colors[0],
    selectedLens: PRODUCTS[0].lensTypes[0],
    hasPrescription: false,
  },
  {
    id: "cart-2",
    product: PRODUCTS[1],
    quantity: 1,
    selectedColor: PRODUCTS[1].colors[0],
    selectedLens: PRODUCTS[1].lensTypes[1],
    hasPrescription: true,
  },
];

export const MOCK_ORDERS: Order[] = [
  {
    id: "ORD-2024-1087",
    date: "2024-10-15",
    status: "delivered",
    items: [
      {
        id: "o1-item1",
        product: PRODUCTS[0],
        quantity: 1,
        selectedColor: PRODUCTS[0].colors[0],
        selectedLens: PRODUCTS[0].lensTypes[0],
        hasPrescription: false,
      },
    ],
    total: 345,
    trackingNumber: "VIS-TRK-00234987",
  },
  {
    id: "ORD-2024-0943",
    date: "2024-09-28",
    status: "delivered",
    items: [
      {
        id: "o2-item1",
        product: PRODUCTS[1],
        quantity: 1,
        selectedColor: PRODUCTS[1].colors[0],
        selectedLens: PRODUCTS[1].lensTypes[0],
        hasPrescription: false,
      },
      {
        id: "o2-item2",
        product: PRODUCTS[2],
        quantity: 1,
        selectedColor: PRODUCTS[2].colors[0],
        selectedLens: PRODUCTS[2].lensTypes[0],
        hasPrescription: false,
      },
    ],
    total: 700,
    trackingNumber: "VIS-TRK-00198432",
  },
  {
    id: "ORD-2024-1102",
    date: "2024-10-22",
    status: "shipped",
    items: [
      {
        id: "o3-item1",
        product: PRODUCTS[3],
        quantity: 1,
        selectedColor: PRODUCTS[3].colors[0],
        selectedLens: PRODUCTS[3].lensTypes[0],
        hasPrescription: true,
      },
    ],
    total: 380,
    trackingNumber: "VIS-TRK-00245112",
  },
];

export const MOCK_WISHLIST: WishlistItem[] = [
  { id: "w1", product: PRODUCTS[0], addedAt: "2024-10-10" },
  { id: "w2", product: PRODUCTS[2], addedAt: "2024-10-12" },
  { id: "w3", product: PRODUCTS[4], addedAt: "2024-10-18" },
];
