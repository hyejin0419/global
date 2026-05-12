const appData = [
    {
        id: "coupang",
        name: "Coupang",
        category: "Goods",
        shortDesc: "Korea's Amazon. Fast delivery for groceries and goods.",
        logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Coupang_logo.svg/1024px-Coupang_logo.svg.png",
        features: [
            "Rocket Delivery (next-day or same-day delivery)",
            "Wide variety of goods, groceries, electronics, and daily necessities",
            "Coupang Play (streaming service included with Rocket WOW membership)"
        ],
        payment: [
            "Credit/Debit Card (Korean cards)",
            "Coupang Pay (register bank account or card)",
            "Bank Transfer",
            "Mobile Phone Payment"
        ],
        refund: [
            "Free returns within 30 days for Rocket WOW members",
            "Click 'My Coupang' > 'Order/Delivery' > 'Request Return'",
            "Leave the item outside your door for pickup"
        ],
        koreanGuidelines: [
            { phrase: "로켓배송", meaning: "Rocket Delivery (Fast delivery)" },
            { phrase: "장바구니 담기", meaning: "Add to Cart" },
            { phrase: "결제하기", meaning: "Proceed to Checkout" },
            { phrase: "반품/교환", meaning: "Return/Exchange" },
            { phrase: "품절", meaning: "Sold Out" }
        ]
    },
    {
        id: "karrot",
        name: "Karrot (Danggeun Market)",
        category: "Used Goods",
        shortDesc: "Hyper-local community and used goods marketplace.",
        logo: "https://play-lh.googleusercontent.com/xO4b2nJkR2G0o7d3j97Htt4f62Q8sRerD0H86P8t0FfQxL8B228p3N-aN2qU1z1L7qI",
        features: [
            "Buy and sell used items within your neighborhood",
            "GPS location verification required to trade",
            "Community forums to ask local questions or find part-time jobs"
        ],
        payment: [
            "Cash (in-person direct trade)",
            "Karrot Pay (Danggeun Pay - digital wallet)",
            "Bank Transfer via account number"
        ],
        refund: [
            "Refunds are generally not supported for used goods unless agreed upon by both parties",
            "Always inspect the item carefully before paying in person"
        ],
        koreanGuidelines: [
            { phrase: "당근마켓", meaning: "Karrot Market" },
            { phrase: "직거래", meaning: "Direct Trade (in-person meeting)" },
            { phrase: "네고 가능", meaning: "Price negotiable" },
            { phrase: "끌올", meaning: "Bump up (refresh the post to the top)" },
            { phrase: "채팅하기", meaning: "Start a chat" }
        ]
    },
    {
        id: "bunjang",
        name: "Bunjang",
        category: "Used Goods",
        shortDesc: "Nationwide used goods trading platform, famous for K-pop merch and fashion.",
        logo: "https://play-lh.googleusercontent.com/9C89u2X0h7Z9H5rS5Y2Y-fT_6W6p4D6n5R9s1fK0z5A1L_5k_E7q_x_V_w_Q_X_B_A",
        features: [
            "Nationwide shipping options",
            "Great for trading K-pop photocards, sneakers, and branded clothing",
            "Bunjang Pay for safe transactions"
        ],
        payment: [
            "Bunjang Pay (Escrow service holding money until item is received)",
            "Bank Transfer",
            "Credit Card via Bunjang Pay"
        ],
        refund: [
            "If using Bunjang Pay, you can request a refund if the item doesn't arrive or is significantly different from the description",
            "Direct transfers have a higher risk of scam, and refunds are difficult"
        ],
        koreanGuidelines: [
            { phrase: "번개페이", meaning: "Bunjang Safe Pay" },
            { phrase: "택포 (택배비 포함)", meaning: "Shipping fee included" },
            { phrase: "착불", meaning: "Pay for shipping upon delivery" },
            { phrase: "쿨거래", meaning: "Fast and easy transaction without much bargaining" },
            { phrase: "사기 조회", meaning: "Check for scam history" }
        ]
    },
    {
        id: "ably",
        name: "Ably",
        category: "Clothing",
        shortDesc: "Popular fashion & beauty app featuring trendy clothes.",
        logo: "https://play-lh.googleusercontent.com/w1-5x9H_0q7o_E8G_X7G_F6R_O_Z_M_I_C_X_X_X_X_X_X_X_X_X_X_X_X_X_X_X_X", 
        features: [
            "AI-based style recommendations",
            "Free shipping 365 days a year for all products",
            "Reviews with photos from real customers"
        ],
        payment: [
            "Credit/Debit Card",
            "KakaoPay / Toss / Naver Pay",
            "Mobile Phone Payment"
        ],
        refund: [
            "Refund requests must be made within 7 days of receiving the item",
            "Go to 'My Page' > 'Order Details' > 'Return'",
            "Return shipping fee usually applies unless the item is defective"
        ],
        koreanGuidelines: [
            { phrase: "무료배송", meaning: "Free Shipping" },
            { phrase: "찜하기", meaning: "Wishlist / Save" },
            { phrase: "리뷰 작성", meaning: "Write a review" },
            { phrase: "사이즈 추천", meaning: "Size recommendation" },
            { phrase: "장바구니", meaning: "Shopping cart" }
        ]
    },
    {
        id: "zigzag",
        name: "Zigzag",
        category: "Clothing",
        shortDesc: "Aggregates thousands of women's fashion shopping malls.",
        logo: "https://play-lh.googleusercontent.com/a-/AOh14GgX_X_X_X_X_X_X_X_X_X_X_X_X_X_X_X_X_X_X",
        features: [
            "Z-Payment: Buy from multiple different stores but pay all at once",
            "Fast delivery option called 'Zikjin Delivery'",
            "Categorized by age, style, and popular trends"
        ],
        payment: [
            "Credit Card",
            "KakaoPay, Toss, Naver Pay",
            "Z-Payment integrated checkout"
        ],
        refund: [
            "Return policies depend slightly on individual shopping malls but are usually 7 days",
            "Managed easily through the Z-Payment order history"
        ],
        koreanGuidelines: [
            { phrase: "지그재그", meaning: "Zigzag" },
            { phrase: "직진배송", meaning: "Straight Delivery (Fast Delivery)" },
            { phrase: "스토어 찜", meaning: "Favorite Store" },
            { phrase: "베스트", meaning: "Best / Top Sellers" }
        ]
    },
    {
        id: "baemin",
        name: "Baedal Minjok (Baemin)",
        category: "Food",
        shortDesc: "The #1 food delivery app in Korea.",
        logo: "https://play-lh.googleusercontent.com/V_y_X_X_X_X_X_X_X_X_X_X_X_X_X_X_X_X_X_X_X_X_X_X_X_X_X",
        features: [
            "Baemin1 (Fast delivery by single rider)",
            "B-Mart for instant grocery delivery",
            "Huge variety of restaurants with photo reviews"
        ],
        payment: [
            "Baemin Pay (Register card/bank account)",
            "KakaoPay / Toss / Naver Pay",
            "Credit/Debit Card",
            "Pay in person (cash/card to rider - rarely used now)"
        ],
        refund: [
            "Once an order is accepted by the restaurant, cancellation is difficult",
            "For wrong/missing items or extreme delays, contact customer center via chat for a refund or partial coupon"
        ],
        koreanGuidelines: [
            { phrase: "배달", meaning: "Delivery" },
            { phrase: "포장", meaning: "Takeout / Pick-up" },
            { phrase: "최소주문금액", meaning: "Minimum order amount" },
            { phrase: "배달팁", meaning: "Delivery fee" },
            { phrase: "문 앞에 두고 벨 눌러주세요", meaning: "Please leave it at the door and ring the bell" }
        ]
    }
];

// Reusable categories
const categories = ["All", "Goods", "Used Goods", "Clothing", "Food"];
