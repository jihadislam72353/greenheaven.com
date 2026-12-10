// Fallback: icon library load na hole jeno baki site kaj kore
if (typeof lucide === 'undefined') { window.lucide = { createIcons() {} }; }

// ==================== BILINGUAL TRANSLATION DICTIONARY (EN / BN) ====================
const I18N = {
    en: {
        top_delivery: 'Safe & Cushioned Plant Delivery Across Dhaka & All Bangladesh',
        top_guarantee: '100% Live Arrival Guarantee',
        nav_shop: 'Shop Plants',
        nav_about: 'Our Story',
        nav_policies: 'Delivery & Care',
        nav_contact: 'Contact',
        nav_cart: 'Cart',
        admin_login_btn: 'Admin Login',
        admin_panel_btn: 'Admin Panel',

        hero_badge: 'Trusted Online Nursery in Bangladesh',
        hero_title: 'Bring Living Serenity Into Your <span class="italic font-normal text-botanical-600">Everyday Space.</span>',
        hero_subtitle: 'From air-purifying indoor foliage to rare collector specimens and handcrafted ceramic pots—hand-nurtured at Green Heaven and delivered safely to your doorstep.',
        hero_cta_primary: 'Explore Plant Collection',
        hero_cta_secondary: 'Why Green Heaven?',
        stat_1_val: '4,500+',
        stat_1_lbl: 'Happy Plant Parents',
        stat_2_val: '64 Districts',
        stat_2_lbl: 'Safe Courier Network',
        stat_3_val: '100%',
        stat_3_lbl: 'Healthy Root Guarantee',
        hero_card_tag: 'Community Favorite',
        hero_card_title: 'Loved by our Facebook Family',
        hero_card_sub: 'Now ordering is faster & easier online!',

        shop_eyebrow: 'Curated Nursery Collection',
        shop_heading: 'Explore Our Plants',
        shop_search_placeholder: 'Search Monstera, Snake Plant...',
        empty_search_title: 'No matching plants found',
        empty_search_sub: 'Try clearing your search or exploring another botanical category.',
        empty_search_btn: 'Show All Plants',

        cat_all: 'All',
        cat_indoor: 'Indoor Plants',
        cat_outdoor: 'Outdoor Plants',
        cat_succulents: 'Succulents & Cacti',
        cat_flowering: 'Flowering Plants',
        cat_rare: 'Rare & Exotic',
        cat_pots: 'Pots & Planters',

        badge_in_stock: 'In Stock',
        badge_sold_out: 'Sold Out',
        lbl_price: 'Price',
        btn_add_cart: 'Add to Cart',
        btn_unavailable: 'Unavailable',
        btn_add_to_cart_full: 'Add to Shopping Cart',
        spec_light: 'Light Needs',
        spec_water: 'Watering',

        about_eyebrow: 'About Green Heaven',
        about_heading: 'Rooted in Passion, Grown with Care for Every Home in Bangladesh.',
        about_p1: 'What started as a humble passion project sharing healthy indoor and balcony plants with plant lovers on Facebook has blossomed into <strong class="text-white">Green Heaven (greenheaven.bd)</strong>—a dedicated botanical studio committed to making urban living greener, calmer, and healthier.',
        about_p2: 'Every single plant in our nursery is acclimated to Bangladesh\'s climate, potted in nutrient-rich organic cocopeat & vermicompost mixes, and inspected for pest-free foliage before it ever leaves our greenhouse.',
        about_card1_title: 'Acclimated & Pest-Free',
        about_card1_desc: 'Grown in natural light and organic soil blends so your plant thrives effortlessly indoors.',
        about_card2_title: 'Damage-Proof Packaging',
        about_card2_desc: 'Custom ventilated boxes and soil-lock wrapping ensure zero leaf bruising in transit.',

        pol_eyebrow: 'Customer Care & Transparency',
        pol_heading: 'Everything You Need to Know',
        pol_sub: 'Clear policies designed to give you complete confidence when ordering live plants online.',
        pol_del_title: 'Delivery Information',
        pol_del_1: '<strong>Inside Dhaka:</strong> 24–48 hours home delivery (৳80 flat rate).',
        pol_del_2: '<strong>Outside Dhaka:</strong> 2–4 days via Steadfast / Pathao / Sundarban Courier (৳150).',
        pol_del_3: 'Orders above <strong>৳3,999+</strong> enjoy free shipping!',
        pol_pay_title: 'Payment Methods',
        pol_pay_1: '<strong>Cash on Delivery (COD):</strong> Available nationwide upon receiving your plants.',
        pol_pay_2: '<strong>Mobile Banking:</strong> bKash, Nagad & Rocket Merchant/Personal payment.',
        pol_pay_3: '<strong>Bank Transfer:</strong> City Bank & Dutch-Bangla Bank supported.',
        pol_ret_title: 'Return & Refund Policy',
        pol_ret_1: '<strong>Live Arrival Guarantee:</strong> If a plant arrives damaged in transit, send an unboxing photo within 24 hours.',
        pol_ret_2: 'We provide a <strong>100% free replacement</strong> or full bKash/Nagad refund immediately.',
        pol_ret_3: 'Instant return accepted at the doorstep if the item doesn\'t match your order.',
        pol_sup_title: 'Customer Support',
        pol_sup_1: '<strong>Free Plant Care Help:</strong> Lifetime watering, sunlight & fertilizer guidance after purchase.',
        pol_sup_2: '<strong>Support Hours:</strong> Sat – Thu, 9:00 AM – 10:00 PM (BST).',
        pol_sup_3: 'Direct WhatsApp & Facebook Messenger consultation anytime.',

        footer_desc: 'Your premier online destination in Bangladesh for curated indoor plants, flowering balcony beauties, succulents, and eco-friendly planters.',
        footer_fb_btn: 'Facebook Page: Green Heaven',
        footer_cat_title: 'Plant Categories',
        footer_contact_title: 'Contact Green Heaven',
        footer_address: 'Khagan, Birulia, Savar, Dhaka',
        footer_phone: '01753539853 (Phone & WhatsApp: 01753539853)',
        footer_rights: '© 2026 Green Heaven (greenheaven.bd). All rights reserved.',
        cod_short: 'Cash on Delivery',

        cart_title: 'Your Plant Cart',
        cart_empty_title: 'Your cart is empty',
        cart_empty_sub: 'Explore our indoor foliage, flowering plants, and planters to start your green sanctuary.',
        cart_empty_btn: 'Browse Plants',
        cart_each: 'each',
        cart_subtotal: 'Subtotal',
        cart_est_del: 'Estimated Delivery',
        cart_total: 'Total',
        cart_btn_checkout: 'Proceed to Order Checkout',

        chk_title: 'Order Checkout',
        chk_back: 'Back to Cart Items',
        chk_info_box: 'Complete your delivery details below. Our team will confirm your order via phone/WhatsApp before dispatch.',
        chk_name_lbl: 'Full Name *',
        chk_name_ph: 'e.g., Nusrat Jahan',
        chk_phone_lbl: 'Phone Number (Bangladesh) *',
        chk_zone_lbl: 'Delivery Zone *',
        chk_zone_dhaka: 'Inside Dhaka City (৳80)',
        chk_zone_outside: 'Outside Dhaka / Nationwide Courier (৳150)',
        chk_addr_lbl: 'Full Delivery Address *',
        chk_addr_ph: 'House, Road, Area / District...',
        chk_pay_lbl: 'Payment Method *',
        chk_pay_cod: 'Cash on Delivery (COD)',
        chk_note_lbl: 'Special Note (Optional)',
        chk_note_ph: 'Gift message or delivery instruction...',
        chk_sub_lbl: 'Plants Subtotal',
        chk_ship_lbl: 'Delivery Fee',
        chk_payable_lbl: 'Payable Amount',
        chk_submit_btn: 'Confirm & Place Order',

        login_title: 'Admin Portal Login',
        login_sub: 'Authorized access only for Green Heaven (greenheaven.bd) store management.',
        login_cred_title: 'Store Owner Access Credentials:',
        login_id_lbl: 'Admin Email / ID',
        login_pass_lbl: 'Password',
        login_submit_btn: 'Authenticate & Enter Dashboard',

        admin_badge: 'Owner Control Panel',
        admin_title: 'Green Heaven Management Studio',
        admin_btn_store: 'View Live Store',
        admin_btn_security: 'Security Settings',
        admin_btn_logout: 'Logout',
        kpi_plants_lbl: 'Total Plants Listed',
        kpi_orders_lbl: 'Customer Orders',
        kpi_rev_lbl: 'Gross Revenue',
        kpi_rev_sub: 'Includes delivery charges',
        kpi_low_lbl: 'Low / Out of Stock',
        kpi_low_sub: 'Items with ≤ 3 units left',
        admin_tab_inventory: 'Plant Inventory',
        admin_tab_orders: 'Customer Orders',
        admin_btn_add_plant: 'Add New Plant',
        admin_inv_title: 'Manage Plants & Pricing',
        admin_inv_sub: 'Edit prices inline, toggle availability, upload new plant photos, or add new arrivals anytime.',
        admin_inv_search: 'Filter inventory...',
        tbl_plant: 'Plant & Image',
        tbl_cat: 'Category',
        tbl_price: 'Price (BDT)',
        tbl_stock: 'Stock Qty',
        tbl_avail: 'Availability',
        tbl_actions: 'Actions',
        admin_ord_title: 'Customer Orders',
        admin_ord_sub: 'Track customer contact details, delivery addresses, payment methods, and update fulfillment status.',
        opt_all_status: 'All Order Statuses',
        opt_pending: 'Pending',
        opt_confirmed: 'Confirmed',
        opt_shipped: 'Shipped',
        opt_delivered: 'Delivered',
        opt_cancelled: 'Cancelled'
    },
    bn: {
        top_delivery: 'ঢাকা ও সমগ্র বাংলাদেশে নিরাপদ ও সুরক্ষিত প্ল্যান্ট ডেলিভারি',
        top_guarantee: '১০০% সতেজ গাছ পৌঁছানোর গ্যারান্টি',
        nav_shop: 'গাছ কিনুন',
        nav_about: 'আমাদের গল্প',
        nav_policies: 'ডেলিভারি ও যত্ন',
        nav_contact: 'যোগাযোগ',
        nav_cart: 'কার্ট',
        admin_login_btn: 'অ্যাডমিন লগইন',
        admin_panel_btn: 'অ্যাডমিন প্যানেল',

        hero_badge: 'বাংলাদেশের বিশ্বস্ত অনলাইন নার্সারি',
        hero_title: 'আপনার প্রিয় ঘরে নিয়ে আসুন <span class="italic font-normal text-botanical-600">প্রকৃতির স্নিগ্ধ ছোঁয়া।</span>',
        hero_subtitle: 'ঘরের বাতাস বিশুদ্ধকারী ইনডোর প্ল্যান্ট থেকে শুরু করে দুর্লভ কালেকশন ও সিরামিক টব—গ্রিন হেভেনের পরম যত্নে বেড়ে ওঠা সুস্থ গাছ পৌঁছে যাবে আপনার দরজায়।',
        hero_cta_primary: 'সব গাছ দেখুন',
        hero_cta_secondary: 'কেন গ্রিন হেভেন?',
        stat_1_val: '৪,৫০০+',
        stat_1_lbl: 'সন্তুষ্ট বৃক্ষপ্রেমী',
        stat_2_val: '৬৪ জেলায়',
        stat_2_lbl: 'নিরাপদ কুরিয়ার সেবা',
        stat_3_val: '১০০%',
        stat_3_lbl: 'সুস্থ ও সতেজ গাছের নিশ্চয়তা',
        hero_card_tag: 'সবার পছন্দের নার্সারি',
        hero_card_title: 'ফেসবুক পরিবারের ভালোবাসায় সিক্ত',
        hero_card_sub: 'এখন ওয়েবসাইটে অর্ডার করা আরও সহজ ও দ্রুত!',

        shop_eyebrow: 'বাছাইকৃত নার্সারি কালেকশন',
        shop_heading: 'আমাদের গাছের সম্ভার',
        shop_search_placeholder: 'মনস্টেরা, স্নেক প্ল্যান্ট খুঁজুন...',
        empty_search_title: 'কোনো গাছ খুঁজে পাওয়া যায়নি',
        empty_search_sub: 'অন্য নাম লিখে খুঁজুন অথবা নিচের ক্যাটাগরিগুলো দেখুন।',
        empty_search_btn: 'সব গাছ দেখুন',

        cat_all: 'সব গাছ',
        cat_indoor: 'ইনডোর প্ল্যান্ট',
        cat_outdoor: 'আউটডোর প্ল্যান্ট',
        cat_succulents: 'সাকুলেন্ট ও ক্যাকটাস',
        cat_flowering: 'ফুলের গাছ',
        cat_rare: 'দুর্লভ ও এক্সোটিক',
        cat_pots: 'টব ও প্ল্যান্টার',

        badge_in_stock: 'স্টকে আছে',
        badge_sold_out: 'স্টক শেষ',
        lbl_price: 'মূল্য',
        btn_add_cart: 'কার্টে যোগ করুন',
        btn_unavailable: 'স্টকে নেই',
        btn_add_to_cart_full: 'শপিং কার্টে যোগ করুন',
        spec_light: 'আলোর চাহিদা',
        spec_water: 'পানি দেওয়ার নিয়ম',

        about_eyebrow: 'গ্রিন হেভেন সম্পর্কে',
        about_heading: 'ভালোবাসায় গড়া, বাংলাদেশের প্রতিটি ঘরের জন্য পরম যত্নে বেড়ে ওঠা।',
        about_p1: 'ফেসবুকে বৃক্ষপ্রেমীদের সাথে সুস্থ ইনডোর ও বারান্দার গাছ শেয়ার করার ছোট্ট উদ্যোগ থেকে আজকের <strong class="text-white">Green Heaven (greenheaven.bd)</strong>—শহুরে জীবনকে আরও সবুজ, শান্ত ও সতেজ করে তোলাই আমাদের লক্ষ্য।',
        about_p2: 'আমাদের নার্সারির প্রতিটি গাছ বাংলাদেশের আবহাওয়ার সাথে মানিয়ে নেওয়া, জৈব কোকোপিট ও ভার্মিকম্পোস্ট মিশ্রণে রোপণ করা এবং ডেলিভারির আগে পোকামাকড়মুক্ত কি না তা ভালোভাবে পরীক্ষা করা হয়।',
        about_card1_title: 'আবহাওয়া উপযোগী ও সুস্থ গাছ',
        about_card1_desc: 'প্রাকৃতিক আলো ও জৈব মাটিতে বেড়ে ওঠায় আপনার ঘরে গাছগুলো সহজেই টিকে থাকে।',
        about_card2_title: 'নিরাপদ ও মজবুত প্যাকেজিং',
        about_card2_desc: 'বিশেষ ভেন্টিলেটেড বক্স ও সয়েল-লক প্যাকেজিংয়ের কারণে পরিবহনে গাছের পাতা নষ্ট হয় না।',

        pol_eyebrow: 'গ্রাহক সেবা ও স্বচ্ছতা',
        pol_heading: 'অর্ডার করার পূর্বে প্রয়োজনীয় তথ্য',
        pol_sub: 'অনলাইনে নিশ্চিন্তে জীবন্ত গাছ অর্ডার করার জন্য আমাদের স্পষ্ট নীতিমালা।',
        pol_del_title: 'ডেলিভারি তথ্য',
        pol_del_1: '<strong>ঢাকার ভেতরে:</strong> ২৪–৪৮ ঘণ্টার মধ্যে হোম ডেলিভারি (চার্জ ৳৮০)।',
        pol_del_2: '<strong>ঢাকার বাইরে:</strong> ২–৪ দিনের মধ্যে স্টেডফাস্ট / পাঠাও / সুন্দরবন কুরিয়ারে ডেলিভারি (৳১৫০)।',
        pol_del_3: '<strong>৳৩,৯৯৯+</strong> টাকার বেশি অর্ডারে ডেলিভারি চার্জ সম্পূর্ণ ফ্রি!',
        pol_pay_title: 'পেমেন্ট পদ্ধতি',
        pol_pay_1: '<strong>ক্যাশ অন ডেলিভারি (COD):</strong> সারাদেশে গাছ হাতে পেয়ে মূল্য পরিশোধের সুবিধা।',
        pol_pay_2: '<strong>মোবাইল ব্যাংকিং:</strong> বিকাশ (bKash), নগদ (Nagad) ও রকেট পেমেন্ট সুবিধা।',
        pol_pay_3: '<strong>ব্যাংক ট্রান্সফার:</strong> সিটি ব্যাংক ও ডাচ-বাংলা ব্যাংক সমর্থিত।',
        pol_ret_title: 'রিটার্ন ও রিফান্ড নীতি',
        pol_ret_1: '<strong>সতেজ ডেলিভারি গ্যারান্টি:</strong> কুরিয়ারে গাছ ক্ষতিগ্রস্ত হলে ২৪ ঘণ্টার মধ্যে আনবক্সিং ছবি পাঠান।',
        pol_ret_2: 'আমরা সাথে সাথে <strong>১০০% ফ্রি রিপ্লেসমেন্ট</strong> অথবা বিকাশ/নগদে সম্পূর্ণ টাকা ফেরত দেব।',
        pol_ret_3: 'অর্ডারের সাথে অমিল থাকলে ডেলিভারি ম্যানের সামনেই রিটার্ন করার সুবিধা।',
        pol_sup_title: 'কাস্টমার সাপোর্ট',
        pol_sup_1: '<strong>ফ্রি গাছের যত্ন পরামর্শ:</strong> গাছ কেনার পর পানি, আলো ও সার দেওয়ার আজীবন ফ্রি পরামর্শ।',
        pol_sup_2: '<strong>সাপোর্ট সময়:</strong> শনিবার – বৃহস্পতিবার, সকাল ৯:০০ – রাত ১০:০০ টা।',
        pol_sup_3: 'যেকোনো প্রয়োজনে সরাসরি হোয়াটসঅ্যাপ ও ফেসবুক মেসেঞ্জারে যোগাযোগ করুন।',

        footer_desc: 'ইনডোর প্ল্যান্ট, বারান্দার ফুলের গাছ, সাকুলেন্ট এবং পরিবেশবান্ধব টবের জন্য বাংলাদেশের অন্যতম বিশ্বস্ত অনলাইন প্ল্যাটফর্ম।',
        footer_fb_btn: 'ফেসবুক পেজ: Green Heaven',
        footer_cat_title: 'গাছের ক্যাটাগরি',
        footer_contact_title: 'যোগাযোগের ঠিকানা',
        footer_address: 'খাগান, বিরুলিয়া, সাভার, ঢাকা',
        footer_phone: '০১৭৫৩৫৩৯৮৫৩ (ফোন ও হোয়াটসঅ্যাপ: ০১৭৫৩৫৩৯৮৫৩)',
        footer_rights: '© ২০২৬ গ্রিন হেভেন (greenheaven.bd)। সর্বস্বত্ব সংরক্ষিত।',
        cod_short: 'ক্যাশ অন ডেলিভারি',

        cart_title: 'আপনার শপিং কার্ট',
        cart_empty_title: 'আপনার কার্ট বর্তমানে খালি',
        cart_empty_sub: 'আপনার ঘর সাজাতে আমাদের ইনডোর প্ল্যান্ট, ফুলের গাছ ও টবগুলো ঘুরে দেখুন।',
        cart_empty_btn: 'গাছ দেখুন',
        cart_each: 'প্রতিটি',
        cart_subtotal: 'সাবটোটাল',
        cart_est_del: 'আনুমানিক ডেলিভারি চার্জ',
        cart_total: 'সর্বমোট',
        cart_btn_checkout: 'অর্ডার সম্পন্ন করুন',

        chk_title: 'অর্ডার চেকআউট',
        chk_back: 'কার্টে ফিরে যান',
        chk_info_box: 'নিচে আপনার ডেলিভারি তথ্য দিন। গাছ পাঠানোর আগে আমাদের প্রতিনিধি ফোন/হোয়াটসঅ্যাপে অর্ডার নিশ্চিত করবেন।',
        chk_name_lbl: 'আপনার পূর্ণ নাম *',
        chk_name_ph: 'যেমন: নুসরাত জাহান',
        chk_phone_lbl: 'মোবাইল নম্বর *',
        chk_zone_lbl: 'ডেলিভারি এলাকা *',
        chk_zone_dhaka: 'ঢাকা সিটির ভেতরে (৳৮০)',
        chk_zone_outside: 'ঢাকার বাইরে / সারাদেশ কুরিয়ার (৳১৫০)',
        chk_addr_lbl: 'সম্পূর্ণ ডেলিভারি ঠিকানা *',
        chk_addr_ph: 'বাসা নং, রোড, এলাকা / জেলা...',
        chk_pay_lbl: 'পেমেন্ট মাধ্যম *',
        chk_pay_cod: 'ক্যাশ অন ডেলিভারি (পণ্য হাতে পেয়ে টাকা)',
        chk_note_lbl: 'বিশেষ নির্দেশনা (ঐচ্ছিক)',
        chk_note_ph: 'গিফট মেসেজ বা ডেলিভারি সংক্রান্ত কোনো তথ্য...',
        chk_sub_lbl: 'গাছের মূল্য',
        chk_ship_lbl: 'ডেলিভারি চার্জ',
        chk_payable_lbl: 'সর্বমোট পরিশোধযোগ্য',
        chk_submit_btn: 'অর্ডার নিশ্চিত করুন',

        login_title: 'অ্যাডমিন পোর্টাল লগইন',
        login_sub: 'শুধুমাত্র গ্রিন হেভেন (greenheaven.bd) কর্তৃপক্ষের জন্য সংরক্ষিত।',
        login_cred_title: 'স্টোর ওনার লগইন তথ্য:',
        login_id_lbl: 'অ্যাডমিন ইমেইল / আইডি',
        login_pass_lbl: 'পাসওয়ার্ড',
        login_submit_btn: 'লগইন করুন ও ড্যাশবোর্ডে প্রবেশ করুন',

        admin_badge: 'ওনার কন্ট্রোল প্যানেল',
        admin_title: 'গ্রিন হেভেন ম্যানেজমেন্ট স্টুডিও',
        admin_btn_store: 'লাইভ স্টোর দেখুন',
        admin_btn_security: 'সিকিউরিটি সেটিংস',
        admin_btn_logout: 'লগআউট',
        kpi_plants_lbl: 'মোট তালিকাভুক্ত গাছ',
        kpi_orders_lbl: 'কাস্টমার অর্ডার',
        kpi_rev_lbl: 'মোট বিক্রয় (রেভিনিউ)',
        kpi_rev_sub: 'ডেলিভারি চার্জসহ',
        kpi_low_lbl: 'স্টক কম / শেষ',
        kpi_low_sub: '৩টি বা তার কম স্টক আছে',
        admin_tab_inventory: 'গাছের ইনভেন্টরি',
        admin_tab_orders: 'কাস্টমার অর্ডারসমূহ',
        admin_btn_add_plant: 'নতুন গাছ যোগ করুন',
        admin_inv_title: 'গাছ ও মূল্য পরিচালনা',
        admin_inv_sub: 'যেকোনো সময় দাম পরিবর্তন করুন, স্টক আপডেট করুন, নতুন ছবি আপলোড করুন বা নতুন গাছ যোগ করুন।',
        admin_inv_search: 'ইনভেন্টরিতে খুঁজুন...',
        tbl_plant: 'গাছ ও ছবি',
        tbl_cat: 'ক্যাটাগরি',
        tbl_price: 'মূল্য (৳)',
        tbl_stock: 'স্টক সংখ্যা',
        tbl_avail: 'অবস্থা',
        tbl_actions: 'অ্যাকশন',
        admin_ord_title: 'কাস্টমার অর্ডার তালিকা',
        admin_ord_sub: 'কাস্টমারের নাম, ফোন নম্বর, ঠিকানা, পেমেন্ট মাধ্যম এবং ডেলিভারি স্ট্যাটাস পরিচালনা করুন।',
        opt_all_status: 'সব অর্ডার স্ট্যাটাস',
        opt_pending: 'পেন্ডিং (Pending)',
        opt_confirmed: 'কনফার্মড (Confirmed)',
        opt_shipped: 'শিপড (Shipped)',
        opt_delivered: 'ডেলিভারড (Delivered)',
        opt_cancelled: 'বাতিল (Cancelled)'
    }
};

const CATEGORY_I18N_MAP = {
    'All': 'cat_all',
    'Indoor Plants': 'cat_indoor',
    'Outdoor Plants': 'cat_outdoor',
    'Succulents & Cacti': 'cat_succulents',
    'Flowering Plants': 'cat_flowering',
    'Rare & Exotic': 'cat_rare',
    'Pots & Planters': 'cat_pots'
};

// ==================== APPLICATION STATE ====================
const APP_STATE = {
    lang: 'en', // 'en' or 'bn'
    isAdminAuthenticated: false,
    adminCredentials: {
        email: 'admin@greenheaven.bd',
        passwordHash: 'GreenHeaven2026' // Stored in memory; updatable via Security Settings
    },
    selectedCategory: 'All',
    cart: [], // Array of { productId, quantity }
    pendingDeleteProductId: null,

    // Curated Initial Botanical Catalog (Bilingual EN + BN)
    products: [
        {
            id: 'gh-101',
            name: 'Monstera Deliciosa (Swiss Cheese Plant)',
            nameBn: 'মনস্টেরা ডেলিসিওসা (সুইস চিজ প্ল্যান্ট)',
            category: 'Indoor Plants',
            price: 1250,
            stock: 14,
            available: true,
            light: 'Bright Indirect Light',
            lightBn: 'উজ্জ্বল পরোক্ষ আলো',
            water: 'Every 5–7 days',
            waterBn: 'প্রতি ৫–৭ দিন পরপর',
            image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=800&q=85',
            description: 'Iconic split-leaf tropical centerpiece grown in a 7-inch nursery pot with rich cocopeat & vermicompost mix. Brings instant resort elegance to living rooms.',
            descriptionBn: '৭-ইঞ্চি নার্সারি টবে জৈব কোকোপিট ও ভার্মিকম্পোস্ট মিশ্রণে বেড়ে ওঠা দৃষ্টিনন্দন ইনডোর প্ল্যান্ট। আপনার ড্রয়িং রুমের সৌন্দর্য বহুগুণ বাড়িয়ে দেবে।'
        },
        {
            id: 'gh-102',
            name: 'Sansevieria Laurentii (Snake Plant)',
            nameBn: 'স্নেক প্ল্যান্ট (সানসেভেরিয়া লরেন্টি)',
            category: 'Indoor Plants',
            price: 650,
            stock: 25,
            available: true,
            light: 'Low to Bright Light',
            lightBn: 'কম থেকে উজ্জ্বল আলো',
            water: 'Every 12–14 days',
            waterBn: 'প্রতি ১২–১৪ দিন পরপর',
            image: 'https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?auto=format&fit=crop&w=800&q=85',
            description: 'Virtually indestructible NASA-approved air purifier that releases oxygen at night. Ideal for bedrooms, office desks, and busy plant beginners.',
            descriptionBn: 'নাসা স্বীকৃত সেরা এয়ার-পিউরিফায়ার গাছ যা রাতেও অক্সিজেন নিঃসরণ করে। বেডরুম, অফিস ডেস্ক ও নতুন বাগানিদের জন্য আদর্শ।'
        },
        {
            id: 'gh-103',
            name: 'Fiddle Leaf Fig (Ficus Lyrata)',
            nameBn: 'ফিডল লিফ ফিগ (ফাইকাস লাইরাটা)',
            category: 'Rare & Exotic',
            price: 1850,
            stock: 6,
            available: true,
            light: 'Bright Filtered Sunlight',
            lightBn: 'উজ্জ্বল ছাঁকা রোদ',
            water: 'Once a week',
            waterBn: 'সপ্তাহে ১ বার',
            image: 'https://images.unsplash.com/photo-1597055181300-e3633a207519?auto=format&fit=crop&w=800&q=85',
            description: 'Sculptural violin-shaped glossy leaves on a sturdy stem. Acclimated to Dhaka indoor humidity for healthy, continuous new leaf growth.',
            descriptionBn: 'বেহালার মতো চকচকে বড় পাতার অভিজাত ইনডোর গাছ। ঢাকার আবহাওয়ার সাথে মানিয়ে নেওয়া সুস্থ ও সতেজ চারা।'
        },
        {
            id: 'gh-104',
            name: 'Peace Lily (Spathiphyllum)',
            nameBn: 'পিস লিলি (সাদা ফুলের ইনডোর গাছ)',
            category: 'Flowering Plants',
            price: 750,
            stock: 18,
            available: true,
            light: 'Medium Indirect Light',
            lightBn: 'মাঝারি পরোক্ষ আলো',
            water: 'Twice a week',
            waterBn: 'সপ্তাহে ২ বার',
            image: 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?auto=format&fit=crop&w=800&q=85',
            description: 'Graceful white sail-like blooms paired with deep emerald foliage. Removes indoor toxins and thrives effortlessly in shaded corners.',
            descriptionBn: 'গাঢ় সবুজ পাতার মাঝে শুভ্র সাদা ফুল। ঘরের বাতাসের ক্ষতিকর উপাদান দূর করে এবং ছায়াযুক্ত কোণে সহজেই বেড়ে ওঠে।'
        },
        {
            id: 'gh-105',
            name: 'Echeveria Elegans Rosette Trio',
            nameBn: 'এচেভেরিয়া এলিগ্যান্স সাকুলেন্ট',
            category: 'Succulents & Cacti',
            price: 550,
            stock: 20,
            available: true,
            light: 'Sunny Windowsill / Balcony',
            lightBn: 'রোদেলা জানালা বা বারান্দা',
            water: 'Every 10–12 days',
            waterBn: 'প্রতি ১০–১২ দিন পরপর',
            image: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&w=800&q=85',
            description: 'Plump pastel-green sculptural succulent rosette potted in fast-draining perlite-pumice substrate. Perfect for study tables and sunny balconies.',
            descriptionBn: 'গোলাপের পাপড়ির মতো সাজানো প্যাস্টেল-সবুজ সাকুলেন্ট। পড়ার টেবিল বা রোদেলা বারান্দার জন্য দারুণ একটি কালেকশন।'
        },
        {
            id: 'gh-106',
            name: 'Golden Pothos (Money Plant Cascade)',
            nameBn: 'গোল্ডেন পথোস (মানি প্ল্যান্ট)',
            category: 'Indoor Plants',
            price: 450,
            stock: 30,
            available: true,
            light: 'Low to Bright Indirect',
            lightBn: 'কম বা মাঝারি আলো',
            water: 'Every 5 days',
            waterBn: 'প্রতি ৫ দিন পরপর',
            image: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333?auto=format&fit=crop&w=800&q=85',
            description: 'Lush trailing vines with heart-shaped marbled golden-green leaves. Looks stunning cascading from bookshelves or hanging balcony baskets.',
            descriptionBn: 'সোনালি-সবুজ পাতার লতানো মানি প্ল্যান্ট। বুকশেলফ বা বারান্দার হ্যাংগিং বাস্কেটে ঝুলিয়ে রাখলে অসাধারণ দেখায়।'
        },
        {
            id: 'gh-107',
            name: 'Pink Anthurium Flamingo Lily',
            nameBn: 'পিঙ্ক অ্যান্থুরিয়াম ফ্ল্যামিঙ্গো লিলি',
            category: 'Flowering Plants',
            price: 1350,
            stock: 3,
            available: true,
            light: 'Bright Indirect Light',
            lightBn: 'উজ্জ্বল পরোক্ষ আলো',
            water: 'Every 4–5 days',
            waterBn: 'প্রতি ৪–৫ দিন পরপর',
            image: 'https://images.unsplash.com/photo-1616690248297-1ec5399dd2b1?auto=format&fit=crop&w=800&q=85',
            description: 'Long-lasting waxy blush-pink blooms that stay vibrant for months. A thoughtful, living gift for anniversaries, housewarmings, and celebrations.',
            descriptionBn: 'দীর্ঘস্থায়ী গোলাপি ফুল যা মাসের পর মাস সতেজ থাকে। প্রিয়জনকে উপহার দেওয়ার জন্য চমৎকার একটি জীবন্ত উপহার।'
        },
        {
            id: 'gh-108',
            name: 'Handcrafted Matte Terracotta Planter Set',
            nameBn: 'হাতে তৈরি ম্যাট টেরাকোটা মাটির টব সেট',
            category: 'Pots & Planters',
            price: 920,
            stock: 12,
            available: true,
            light: 'Indoor / Outdoor Safe',
            lightBn: 'ইনডোর ও আউটডোর উপযোগী',
            water: 'Breathable Clay',
            waterBn: 'বাতাস চলাচল উপযোগী মাটি',
            image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=800&q=85',
            description: 'Breathable artisan clay pot with matching drainage saucer. Prevents root rot and adds warm earthy minimalism to any modern interior.',
            descriptionBn: 'নিচে ট্রে-সহ শৈল্পিক মাটির টব। গাছের শিকড় পচা রোধ করে এবং ঘরের অন্দরসজ্জায় আনে নান্দনিক আভিজাত্য।'
        },
        {
            id: 'gh-109',
            name: 'Bougainvillea (Baganbilash Outdoor Climber)',
            nameBn: 'বাগানবিলাস (বোগেনভিলিয়া আউটডোর গাছ)',
            category: 'Outdoor Plants',
            price: 890,
            stock: 16,
            available: true,
            light: 'Full Direct Sunlight',
            lightBn: 'পূর্ণ সূর্যালোক (রোদ)',
            water: 'Every 3–4 days',
            waterBn: 'প্রতি ৩–৪ দিন পরপর',
            image: 'https://images.unsplash.com/photo-1589994160839-163cd867cfe8?auto=format&fit=crop&w=800&q=85',
            description: 'Vibrant magenta-pink hardy outdoor flowering shrub ideal for rooftops, gates, and sunny verandas across Bangladesh.',
            descriptionBn: 'ছাদবাগান, গেট ও রোদেলা বারান্দার জন্য দারুণ রঙিন ও কষ্টসহিষ্ণু আউটডোর ফুলের গাছ।'
        }
    ],

    // Realistic Initial Customer Orders for Admin Demonstration
    orders: [
        {
            id: 'GH-8492',
            date: '2026-12-09 05:40 PM',
            customerName: 'Farhana Rahman',
            phone: '01712-458921',
            zone: 'Inside Dhaka City',
            address: 'Flat 4B, House 22, Road 9/A, Dhanmondi, Dhaka',
            paymentMethod: 'bKash',
            note: 'Please call before arriving at the gate.',
            items: [
                { name: 'Monstera Deliciosa (Swiss Cheese Plant)', qty: 1, price: 1250 },
                { name: 'Golden Pothos (Money Plant Cascade)', qty: 2, price: 450 }
            ],
            subtotal: 2150,
            deliveryFee: 80,
            total: 2230,
            status: 'Pending'
        },
        {
            id: 'GH-8489',
            date: '2026-12-08 02:15 PM',
            customerName: 'Tanvir Ahmed',
            phone: '01819-332104',
            zone: 'Outside Dhaka / Nationwide Courier',
            address: 'Zindabazar Point, Sylhet Sadar, Sylhet',
            paymentMethod: 'Cash on Delivery',
            note: 'Pack extra carefully for Sylhet courier.',
            items: [
                { name: 'Fiddle Leaf Fig (Ficus Lyrata)', qty: 1, price: 1850 }
            ],
            subtotal: 1850,
            deliveryFee: 150,
            total: 2000,
            status: 'Shipped'
        }
    ]
};

// Helper to get translated string
function t(key) {
    return (I18N[APP_STATE.lang] && I18N[APP_STATE.lang][key]) || I18N.en[key] || key;
}

// Helper for localized product fields
function getProdName(prod) {
    return (APP_STATE.lang === 'bn' && prod.nameBn) ? prod.nameBn : prod.name;
}
function getProdDesc(prod) {
    return (APP_STATE.lang === 'bn' && prod.descriptionBn) ? prod.descriptionBn : prod.description;
}
function getCatLabel(cat) {
    const key = CATEGORY_I18N_MAP[cat];
    return key ? t(key) : cat;
}

// Switch Language Function
function setLanguage(lang) {
    APP_STATE.lang = lang;
    document.documentElement.lang = lang;

    // Update toggle buttons styling
    const btnEn = document.getElementById('lang-btn-en');
    const btnBn = document.getElementById('lang-btn-bn');
    if (lang === 'en') {
        btnEn.className = 'px-2.5 py-1.5 rounded-full bg-botanical-800 text-white transition-all';
        btnBn.className = 'px-2.5 py-1.5 rounded-full text-botanical-800 hover:text-botanical-950 transition-all';
    } else {
        btnBn.className = 'px-2.5 py-1.5 rounded-full bg-botanical-800 text-white transition-all';
        btnEn.className = 'px-2.5 py-1.5 rounded-full text-botanical-800 hover:text-botanical-950 transition-all';
    }

    applyTranslations();
    renderCategoryFilters();
    renderStorefrontCatalog();
    updateCartUI();
    if (APP_STATE.isAdminAuthenticated) {
        renderAdminDashboard();
    }
    showToast(lang === 'bn' ? 'ভাষা বাংলায় পরিবর্তন করা হয়েছে' : 'Language switched to English');
}

function applyTranslations() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (I18N[APP_STATE.lang][key]) {
            el.innerHTML = I18N[APP_STATE.lang][key];
        }
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (I18N[APP_STATE.lang][key]) {
            el.placeholder = I18N[APP_STATE.lang][key];
        }
    });

    const adminLabel = APP_STATE.isAdminAuthenticated ? t('admin_panel_btn') : t('admin_login_btn');
    document.getElementById('admin-nav-label').textContent = adminLabel;
    const mobileAdminLabel = document.getElementById('mobile-admin-label');
    if (mobileAdminLabel) mobileAdminLabel.textContent = adminLabel;
}

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    applyTranslations();
    renderCategoryFilters();
    renderStorefrontCatalog();
    updateCartUI();
    lucide.createIcons();
});

// ==================== TOAST NOTIFICATIONS ====================
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    const bgClass = type === 'error' ? 'bg-rose-900 border-rose-700' : 'bg-botanical-900 border-botanical-700';
    const iconName = type === 'error' ? 'alert-circle' : 'check-circle-2';

    toast.className = `pointer-events-auto flex items-center gap-3 px-4 py-3.5 rounded-2xl text-white text-xs sm:text-sm font-medium shadow-xl border ${bgClass} animate-fade-in`;
    toast.innerHTML = `
        <i data-lucide="${iconName}" class="w-4 h-4 text-botanical-300 shrink-0"></i>
        <span class="flex-1">${message}</span>
    `;
    container.appendChild(toast);
    lucide.createIcons();

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(6px)';
        toast.style.transition = 'all 0.25s ease';
        setTimeout(() => toast.remove(), 260);
    }, 3200);
}

// ==================== VIEW NAVIGATION ====================
function switchView(viewName) {
    const storefront = document.getElementById('storefront-view');
    const adminDash = document.getElementById('admin-dashboard-view');

    if (viewName === 'admin') {
        if (!APP_STATE.isAdminAuthenticated) {
            openAdminLoginModal();
            return;
        }
        storefront.classList.add('hidden');
        adminDash.classList.remove('hidden');
        renderAdminDashboard();
        window.scrollTo(0, 0);
    } else {
        adminDash.classList.add('hidden');
        storefront.classList.remove('hidden');
        renderCategoryFilters();
        renderStorefrontCatalog();
    }
    lucide.createIcons();
}

function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('hidden');
}

// ==================== STOREFRONT CATALOG RENDERING ====================
function renderCategoryFilters() {
    const categories = ['All', 'Indoor Plants', 'Outdoor Plants', 'Succulents & Cacti', 'Flowering Plants', 'Rare & Exotic', 'Pots & Planters'];
    const container = document.getElementById('category-filters');

    container.innerHTML = categories.map(cat => {
        const isActive = APP_STATE.selectedCategory === cat;
        const activeClasses = isActive
            ? 'bg-botanical-800 text-white border-botanical-800 shadow-xs'
            : 'bg-white text-botanical-700 border-botanical-200 hover:border-botanical-400 hover:text-botanical-900';
        return `
            <button onclick="selectCategory('${cat}')" class="px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold border whitespace-nowrap transition-all ${activeClasses}">
                ${getCatLabel(cat)}
            </button>
        `;
    }).join('');
}

function selectCategory(category) {
    APP_STATE.selectedCategory = category;
    renderCategoryFilters();
    renderStorefrontCatalog();
}

function resetCatalogFilters() {
    APP_STATE.selectedCategory = 'All';
    document.getElementById('catalog-search').value = '';
    renderCategoryFilters();
    renderStorefrontCatalog();
}

function renderStorefrontCatalog() {
    const grid = document.getElementById('product-grid');
    const emptyState = document.getElementById('empty-catalog-state');
    const query = document.getElementById('catalog-search').value.trim().toLowerCase();

    const filtered = APP_STATE.products.filter(p => {
        const matchesCategory = APP_STATE.selectedCategory === 'All' || p.category === APP_STATE.selectedCategory;
        const matchesQuery = p.name.toLowerCase().includes(query)
            || (p.nameBn && p.nameBn.toLowerCase().includes(query))
            || p.description.toLowerCase().includes(query)
            || (p.descriptionBn && p.descriptionBn.toLowerCase().includes(query))
            || p.category.toLowerCase().includes(query);
        return matchesCategory && matchesQuery;
    });

    if (filtered.length === 0) {
        grid.innerHTML = '';
        emptyState.classList.remove('hidden');
        lucide.createIcons();
        return;
    }

    emptyState.classList.add('hidden');
    grid.innerHTML = filtered.map(product => {
        const isInStock = product.available && product.stock > 0;
        const displayName = getProdName(product);
        const displayDesc = getProdDesc(product);
        const lowStockLabel = APP_STATE.lang === 'bn' ? `মাত্র ${product.stock}টি বাকি` : `Only ${product.stock} left`;
        const stockBadge = isInStock
            ? (product.stock <= 3
                ? `<span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-100/95 text-amber-900 backdrop-blur-xs">${lowStockLabel}</span>`
                : `<span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/90 text-botanical-800 backdrop-blur-xs">${t('badge_in_stock')}</span>`)
            : `<span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-600 text-white">${t('badge_sold_out')}</span>`;

        return `
            <article class="group bg-white rounded-3xl border border-botanical-200/80 overflow-hidden flex flex-col justify-between card-hover">
                <div>
                    <!-- Product Image -->
                    <div onclick="openProductDetailModal('${product.id}')" class="relative aspect-[4/4] bg-botanical-100 overflow-hidden cursor-pointer">
                        <img 
                            src="${product.image}" 
                            onerror="this.src='https://placehold.co/600x600/E3ECE4/1B3B2B?text=Green+Heaven'"
                            alt="${displayName}" 
                            class="w-full h-full object-cover img-zoom ${!isInStock ? 'opacity-65 grayscale-[30%]' : ''}"
                        >
                        <div class="absolute top-3.5 left-3.5">
                            ${stockBadge}
                        </div>
                        <button type="button" aria-label="Quick view" class="absolute bottom-3.5 right-3.5 w-10 h-10 rounded-full bg-white/95 text-botanical-900 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                            <i data-lucide="eye" class="w-4 h-4"></i>
                        </button>
                    </div>

                    <!-- Product Info -->
                    <div class="p-5 pb-3">
                        <span class="text-[11px] font-bold uppercase tracking-wider text-botanical-500">${getCatLabel(product.category)}</span>
                        <h3 onclick="openProductDetailModal('${product.id}')" class="text-xl font-bold text-botanical-900 mt-1 line-clamp-1 cursor-pointer hover:text-botanical-600 transition-colors">
                            ${displayName}
                        </h3>
                        <p class="text-xs text-botanical-600 mt-1.5 line-clamp-2 leading-relaxed">
                            ${displayDesc}
                        </p>
                    </div>
                </div>

                <!-- Price & Add to Cart -->
                <div class="px-5 pb-5 pt-2 flex items-center justify-between gap-3">
                    <div>
                        <span class="text-xs text-botanical-500 block">${t('lbl_price')}</span>
                        <span class="text-lg font-bold text-botanical-900">৳${product.price.toLocaleString()}</span>
                    </div>
                    <button 
                        onclick="addToCart('${product.id}')" 
                        ${!isInStock ? 'disabled' : ''}
                        class="px-4 py-2.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all ${
                            isInStock
                                ? 'bg-botanical-800 hover:bg-botanical-900 text-white shadow-2xs active:scale-95'
                                : 'bg-botanical-100 text-botanical-400 cursor-not-allowed'
                        }"
                    >
                        <i data-lucide="shopping-bag" class="w-3.5 h-3.5"></i>
                        ${isInStock ? t('btn_add_cart') : t('btn_unavailable')}
                    </button>
                </div>
            </article>
        `;
    }).join('');

    lucide.createIcons();
}

// ==================== PRODUCT DETAIL MODAL ====================
function openProductDetailModal(productId) {
    const product = APP_STATE.products.find(p => p.id === productId);
    if (!product) return;

    const isInStock = product.available && product.stock > 0;
    document.getElementById('modal-prod-category').textContent = getCatLabel(product.category);
    document.getElementById('modal-prod-image').src = product.image;
    document.getElementById('modal-prod-name').textContent = getProdName(product);
    document.getElementById('modal-prod-price').textContent = `৳${product.price.toLocaleString()}`;
    document.getElementById('modal-prod-desc').textContent = getProdDesc(product);
    document.getElementById('modal-prod-light').textContent = (APP_STATE.lang === 'bn' && product.lightBn) ? product.lightBn : (product.light || 'Bright Indirect Light');
    document.getElementById('modal-prod-water').textContent = (APP_STATE.lang === 'bn' && product.waterBn) ? product.waterBn : (product.water || 'Weekly');

    const badge = document.getElementById('modal-prod-badge');
    if (isInStock) {
        badge.textContent = APP_STATE.lang === 'bn' ? `স্টকে আছে (${product.stock}টি পাওয়া যাচ্ছে)` : `In Stock (${product.stock} available)`;
        badge.className = 'inline-block px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800';
    } else {
        badge.textContent = t('badge_sold_out');
        badge.className = 'inline-block px-3 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-800';
    }

    const btn = document.getElementById('modal-add-to-cart-btn');
    btn.disabled = !isInStock;
    btn.className = isInStock
        ? 'w-full py-3.5 px-6 rounded-full bg-botanical-800 hover:bg-botanical-900 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-md transition-all'
        : 'w-full py-3.5 px-6 rounded-full bg-botanical-200 text-botanical-500 font-semibold text-sm flex items-center justify-center gap-2 cursor-not-allowed';
    btn.onclick = () => {
        addToCart(product.id);
        closeProductDetailModal();
    };

    const modal = document.getElementById('product-detail-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    lucide.createIcons();
}

function closeProductDetailModal() {
    const modal = document.getElementById('product-detail-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

// ==================== SHOPPING CART & CHECKOUT LOGIC ====================
function addToCart(productId) {
    const product = APP_STATE.products.find(p => p.id === productId);
    if (!product || !product.available || product.stock <= 0) {
        showToast('Sorry, this plant is currently out of stock.', 'error');
        return;
    }

    const existing = APP_STATE.cart.find(item => item.productId === productId);
    if (existing) {
        if (existing.quantity >= product.stock) {
            showToast(`Only ${product.stock} units available in stock.`, 'error');
            return;
        }
        existing.quantity += 1;
    } else {
        APP_STATE.cart.push({ productId, quantity: 1 });
    }

    updateCartUI();
    showToast(`Added "${product.name}" to your cart!`);
}

function updateCartQuantity(productId, delta) {
    const itemIndex = APP_STATE.cart.findIndex(i => i.productId === productId);
    if (itemIndex === -1) return;

    const product = APP_STATE.products.find(p => p.id === productId);
    const newQty = APP_STATE.cart[itemIndex].quantity + delta;

    if (newQty <= 0) {
        APP_STATE.cart.splice(itemIndex, 1);
    } else if (product && newQty > product.stock) {
        showToast(`Maximum available stock is ${product.stock}.`, 'error');
        return;
    } else {
        APP_STATE.cart[itemIndex].quantity = newQty;
    }
    updateCartUI();
}

function getCartSubtotal() {
    return APP_STATE.cart.reduce((sum, item) => {
        const prod = APP_STATE.products.find(p => p.id === item.productId);
        return sum + (prod ? prod.price * item.quantity : 0);
    }, 0);
}

function updateCartUI() {
    const totalCount = APP_STATE.cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-badge').textContent = totalCount;

    const container = document.getElementById('cart-items-container');
    const footer = document.getElementById('cart-summary-footer');
    document.getElementById('cart-drawer-title').textContent = t('cart_title');

    if (APP_STATE.cart.length === 0) {
        container.innerHTML = `
            <div class="h-full flex flex-col items-center justify-center text-center py-12">
                <div class="w-16 h-16 rounded-full bg-botanical-100 text-botanical-600 flex items-center justify-center mb-4">
                    <i data-lucide="shopping-bag" class="w-7 h-7"></i>
                </div>
                <h4 class="text-2xl font-bold text-botanical-900">${t('cart_empty_title')}</h4>
                <p class="text-xs text-botanical-600 max-w-xs mt-1 mb-5">${t('cart_empty_sub')}</p>
                <button onclick="closeCartDrawer()" class="px-6 py-2.5 rounded-full bg-botanical-800 text-white text-xs font-semibold">${t('cart_empty_btn')}</button>
            </div>
        `;
        footer.classList.add('hidden');
        lucide.createIcons();
        return;
    }

    footer.classList.remove('hidden');
    container.innerHTML = APP_STATE.cart.map(item => {
        const prod = APP_STATE.products.find(p => p.id === item.productId);
        if (!prod) return '';
        const pName = getProdName(prod);
        return `
            <div class="flex gap-3.5 bg-white p-3.5 rounded-2xl border border-botanical-200/80">
                <img src="${prod.image}" alt="${pName}" class="w-16 h-16 rounded-xl object-cover bg-botanical-100 shrink-0">
                <div class="flex-1 min-w-0">
                    <h4 class="font-sans text-sm font-bold text-botanical-900 truncate">${pName}</h4>
                    <p class="text-xs font-semibold text-botanical-600 mt-0.5">৳${prod.price.toLocaleString()} ${t('cart_each')}</p>
                    <div class="flex items-center justify-between mt-2.5">
                        <div class="inline-flex items-center rounded-full border border-botanical-200 bg-botanical-50">
                            <button onclick="updateCartQuantity('${prod.id}', -1)" class="w-7 h-7 flex items-center justify-center text-botanical-800 hover:bg-botanical-200/60 rounded-l-full font-bold">−</button>
                            <span class="px-2.5 text-xs font-bold text-botanical-900">${item.quantity}</span>
                            <button onclick="updateCartQuantity('${prod.id}', 1)" class="w-7 h-7 flex items-center justify-center text-botanical-800 hover:bg-botanical-200/60 rounded-r-full font-bold">+</button>
                        </div>
                        <span class="text-sm font-bold text-botanical-900">৳${(prod.price * item.quantity).toLocaleString()}</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    const subtotal = getCartSubtotal();
    const shipping = subtotal >= 3999 ? 0 : 80;
    document.getElementById('cart-subtotal').textContent = `৳${subtotal.toLocaleString()}`;
    document.getElementById('cart-delivery-preview').textContent = shipping === 0 ? 'FREE' : `৳${shipping}`;
    document.getElementById('cart-total-preview').textContent = `৳${(subtotal + shipping).toLocaleString()}`;
    lucide.createIcons();
}

function openCartDrawer() {
    showCartStep();
    document.getElementById('cart-drawer-backdrop').classList.remove('hidden');
    document.getElementById('cart-drawer').classList.remove('translate-x-full');
}

function closeCartDrawer() {
    document.getElementById('cart-drawer-backdrop').classList.add('hidden');
    document.getElementById('cart-drawer').classList.add('translate-x-full');
}

function showCheckoutStep() {
    document.getElementById('cart-items-step').classList.add('hidden');
    document.getElementById('checkout-form-step').classList.remove('hidden');
    document.getElementById('checkout-form-step').classList.add('flex');
    document.getElementById('cart-drawer-title').textContent = t('chk_title');
    updateCheckoutTotals();
}

function showCartStep() {
    document.getElementById('checkout-form-step').classList.add('hidden');
    document.getElementById('checkout-form-step').classList.remove('flex');
    document.getElementById('cart-items-step').classList.remove('hidden');
    document.getElementById('cart-drawer-title').textContent = t('cart_title');
}

function showCartStep() {
    document.getElementById('checkout-form-step').classList.add('hidden');
    document.getElementById('checkout-form-step').classList.remove('flex');
    document.getElementById('cart-items-step').classList.remove('hidden');
    document.getElementById('cart-drawer-title').textContent = 'Your Plant Cart';
}

function updateCheckoutTotals() {
    const subtotal = getCartSubtotal();
    const zone = document.getElementById('cust-zone').value;
    let shipping = zone === 'dhaka' ? 80 : 150;
    if (subtotal >= 3999) shipping = 0;

    document.getElementById('checkout-subtotal').textContent = `৳${subtotal.toLocaleString()}`;
    document.getElementById('checkout-shipping').textContent = shipping === 0 ? 'FREE (৳0)' : `৳${shipping}`;
    document.getElementById('checkout-grand-total').textContent = `৳${(subtotal + shipping).toLocaleString()}`;
}

function submitCustomerOrder(event) {
    event.preventDefault();
    if (APP_STATE.cart.length === 0) return;

    const name = document.getElementById('cust-name').value.trim();
    const phone = document.getElementById('cust-phone').value.trim();
    const zoneVal = document.getElementById('cust-zone').value;
    const zoneLabel = zoneVal === 'dhaka' ? 'Inside Dhaka City' : 'Outside Dhaka / Nationwide Courier';
    const address = document.getElementById('cust-address').value.trim();
    const paymentMethod = document.getElementById('cust-payment').value;
    const note = document.getElementById('cust-note').value.trim();

    const subtotal = getCartSubtotal();
    let deliveryFee = zoneVal === 'dhaka' ? 80 : 150;
    if (subtotal >= 3999) deliveryFee = 0;

    // Build order items & deduct stock automatically
    const orderItems = [];
    APP_STATE.cart.forEach(cartItem => {
        const prod = APP_STATE.products.find(p => p.id === cartItem.productId);
        if (prod) {
            orderItems.push({
                name: prod.name,
                qty: cartItem.quantity,
                price: prod.price
            });
            prod.stock = Math.max(0, prod.stock - cartItem.quantity);
            if (prod.stock === 0) prod.available = false;
        }
    });

    const newOrder = {
        id: 'GH-' + Math.floor(1000 + Math.random() * 9000),
        date: new Date().toLocaleString('en-BD', { dateStyle: 'medium', timeStyle: 'short' }),
        customerName: name,
        phone,
        zone: zoneLabel,
        address,
        paymentMethod,
        note,
        items: orderItems,
        subtotal,
        deliveryFee,
        total: subtotal + deliveryFee,
        status: 'Pending'
    };

    APP_STATE.orders.unshift(newOrder);
    APP_STATE.cart = [];

    document.getElementById('customer-order-form').reset();
    updateCartUI();
    renderStorefrontCatalog();
    closeCartDrawer();

    showToast(`Order #${newOrder.id} placed! We will call ${phone} shortly to confirm.`);
}

// ==================== ADMIN AUTHENTICATION & SECURITY ====================
function handleAdminNavClick() {
    if (APP_STATE.isAdminAuthenticated) {
        switchView('admin');
    } else {
        openAdminLoginModal();
    }
}

function openAdminLoginModal() {
    document.getElementById('login-error-msg').classList.add('hidden');
    document.getElementById('login-password').value = '';
    const modal = document.getElementById('admin-login-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeAdminLoginModal() {
    const modal = document.getElementById('admin-login-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function handleAdminLogin(event) {
    event.preventDefault();
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;
    const errorEl = document.getElementById('login-error-msg');

    if (email === APP_STATE.adminCredentials.email && password === APP_STATE.adminCredentials.passwordHash) {
        APP_STATE.isAdminAuthenticated = true;
        document.getElementById('admin-nav-label').textContent = t('admin_panel_btn');
        const mobileAdminLabel = document.getElementById('mobile-admin-label');
        if (mobileAdminLabel) mobileAdminLabel.textContent = t('admin_panel_btn');
        closeAdminLoginModal();
        showToast('Authenticated! Welcome to Green Heaven Admin Studio.');
        switchView('admin');
    } else {
        errorEl.textContent = 'Invalid Admin ID or Password. Please verify your credentials.';
        errorEl.classList.remove('hidden');
    }
}

function adminLogout() {
    APP_STATE.isAdminAuthenticated = false;
    document.getElementById('admin-nav-label').textContent = t('admin_login_btn');
    const mobileAdminLabel = document.getElementById('mobile-admin-label');
    if (mobileAdminLabel) mobileAdminLabel.textContent = t('admin_login_btn');
    switchView('storefront');
    showToast('Logged out of Admin Dashboard securely.');
}

function openSecurityModal() {
    if (!APP_STATE.isAdminAuthenticated) return;
    const modal = document.getElementById('security-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeSecurityModal() {
    const modal = document.getElementById('security-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function updateAdminPassword(event) {
    event.preventDefault();
    const newPass = document.getElementById('new-admin-password').value.trim();
    if (newPass.length < 8) return;
    APP_STATE.adminCredentials.passwordHash = newPass;
    document.getElementById('demo-password-hint').textContent = newPass;
    document.getElementById('new-admin-password').value = '';
    closeSecurityModal();
    showToast('Admin password updated successfully!');
}

// ==================== ADMIN DASHBOARD MANAGEMENT ====================
function renderAdminDashboard() {
    if (!APP_STATE.isAdminAuthenticated) return;

    // Update KPIs
    const totalProducts = APP_STATE.products.length;
    const availableCount = APP_STATE.products.filter(p => p.available && p.stock > 0).length;
    const lowStockCount = APP_STATE.products.filter(p => p.stock <= 3).length;
    const totalOrders = APP_STATE.orders.length;
    const pendingOrders = APP_STATE.orders.filter(o => o.status === 'Pending').length;
    const totalRevenue = APP_STATE.orders
        .filter(o => o.status !== 'Cancelled')
        .reduce((sum, o) => sum + o.total, 0);

    document.getElementById('kpi-total-products').textContent = totalProducts;
    document.getElementById('kpi-stock-status').textContent = `${availableCount} active in storefront`;
    document.getElementById('kpi-total-orders').textContent = totalOrders;
    document.getElementById('kpi-pending-orders').textContent = `${pendingOrders} pending confirmation`;
    document.getElementById('kpi-total-revenue').textContent = `৳${totalRevenue.toLocaleString()}`;
    document.getElementById('kpi-low-stock').textContent = lowStockCount;
    document.getElementById('admin-orders-pill').textContent = totalOrders;

    renderAdminProductsTable();
    renderAdminOrdersTable();
    lucide.createIcons();
}

function switchAdminTab(tab) {
    const prodPanel = document.getElementById('admin-products-panel');
    const ordPanel = document.getElementById('admin-orders-panel');
    const prodBtn = document.getElementById('tab-btn-products');
    const ordBtn = document.getElementById('tab-btn-orders');
    const addCta = document.getElementById('add-plant-cta');

    if (tab === 'products') {
        prodPanel.classList.remove('hidden');
        ordPanel.classList.add('hidden');
        addCta.classList.remove('hidden');
        prodBtn.className = 'px-5 py-2.5 rounded-xl text-sm font-semibold bg-botanical-800 text-white transition-all flex items-center gap-2';
        ordBtn.className = 'px-5 py-2.5 rounded-xl text-sm font-semibold text-botanical-700 hover:text-botanical-900 transition-all flex items-center gap-2';
    } else {
        prodPanel.classList.add('hidden');
        ordPanel.classList.remove('hidden');
        addCta.classList.add('hidden');
        ordBtn.className = 'px-5 py-2.5 rounded-xl text-sm font-semibold bg-botanical-800 text-white transition-all flex items-center gap-2';
        prodBtn.className = 'px-5 py-2.5 rounded-xl text-sm font-semibold text-botanical-700 hover:text-botanical-900 transition-all flex items-center gap-2';
    }
}

function renderAdminProductsTable() {
    const tbody = document.getElementById('admin-products-tbody');
    const filter = document.getElementById('admin-product-search').value.trim().toLowerCase();

    const list = APP_STATE.products.filter(p =>
        p.name.toLowerCase().includes(filter) || p.category.toLowerCase().includes(filter)
    );

    tbody.innerHTML = list.map(prod => {
        const isAvailable = prod.available && prod.stock > 0;
        return `
            <tr class="hover:bg-botanical-50/60 transition-colors">
                <td class="py-4 px-5">
                    <div class="flex items-center gap-3.5">
                        <img src="${prod.image}" onerror="this.src='https://placehold.co/100x100/E3ECE4/1B3B2B?text=Plant'" alt="${prod.name}" class="w-12 h-12 rounded-xl object-cover border border-botanical-200 shrink-0">
                        <div class="min-w-0 max-w-xs">
                            <p class="font-bold text-botanical-900 truncate">${prod.name}</p>
                            <p class="text-xs text-botanical-500 truncate">${prod.description}</p>
                        </div>
                    </div>
                </td>
                <td class="py-4 px-4">
                    <span class="px-2.5 py-1 rounded-lg bg-botanical-100 text-botanical-800 text-xs font-semibold whitespace-nowrap">${prod.category}</span>
                </td>
                <td class="py-4 px-4">
                    <div class="flex items-center gap-1">
                        <span class="text-botanical-500 font-semibold">৳</span>
                        <input 
                            type="number" 
                            min="1" 
                            value="${prod.price}" 
                            onchange="quickUpdatePrice('${prod.id}', this.value)"
                            class="w-24 px-2.5 py-1.5 rounded-lg border border-botanical-200 text-sm font-bold text-botanical-900 focus:outline-none focus:border-botanical-700"
                        >
                    </div>
                </td>
                <td class="py-4 px-4">
                    <input 
                        type="number" 
                        min="0" 
                        value="${prod.stock}" 
                        onchange="quickUpdateStock('${prod.id}', this.value)"
                        class="w-20 px-2.5 py-1.5 rounded-lg border border-botanical-200 text-sm font-semibold text-botanical-900 focus:outline-none focus:border-botanical-700"
                    >
                </td>
                <td class="py-4 px-4">
                    <button onclick="toggleProductAvailability('${prod.id}')" class="px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                        isAvailable
                            ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                            : 'bg-rose-100 text-rose-800 hover:bg-rose-200'
                    }">
                        ${isAvailable ? 'Available' : 'Out of Stock'}
                    </button>
                </td>
                <td class="py-4 px-5 text-right whitespace-nowrap">
                    <div class="inline-flex items-center gap-1.5">
                        <button onclick="openProductEditorModal('${prod.id}')" title="Edit Plant Details & Photo" class="p-2 rounded-xl bg-botanical-100 hover:bg-botanical-800 text-botanical-800 hover:text-white transition-colors">
                            <i data-lucide="pencil" class="w-4 h-4"></i>
                        </button>
                        <button onclick="requestDeleteProduct('${prod.id}')" title="Delete Plant" class="p-2 rounded-xl bg-rose-50 hover:bg-rose-600 text-rose-600 hover:text-white transition-colors">
                            <i data-lucide="trash-2" class="w-4 h-4"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');

    lucide.createIcons();
}

function quickUpdatePrice(productId, newPrice) {
    const val = parseInt(newPrice, 10);
    if (isNaN(val) || val < 1) return;
    const prod = APP_STATE.products.find(p => p.id === productId);
    if (prod) {
        prod.price = val;
        showToast(`Updated "${prod.name}" price to ৳${val.toLocaleString()}`);
    }
}

function quickUpdateStock(productId, newStock) {
    const val = parseInt(newStock, 10);
    if (isNaN(val) || val < 0) return;
    const prod = APP_STATE.products.find(p => p.id === productId);
    if (prod) {
        prod.stock = val;
        prod.available = val > 0;
        renderAdminDashboard();
        showToast(`Updated "${prod.name}" stock to ${val} units`);
    }
}

function toggleProductAvailability(productId) {
    const prod = APP_STATE.products.find(p => p.id === productId);
    if (!prod) return;
    prod.available = !prod.available;
    if (prod.available && prod.stock === 0) prod.stock = 5;
    renderAdminDashboard();
    showToast(`"${prod.name}" marked as ${prod.available ? 'Available' : 'Out of Stock'}`);
}

// ==================== ADD / EDIT PLANT MODAL LOGIC ====================
function openProductEditorModal(productId = null) {
    if (!APP_STATE.isAdminAuthenticated) return;

    const modal = document.getElementById('product-editor-modal');
    const titleEl = document.getElementById('editor-modal-title');
    document.getElementById('edit-prod-file').value = '';

    if (productId) {
        const prod = APP_STATE.products.find(p => p.id === productId);
        if (!prod) return;
        titleEl.textContent = 'Edit Plant Details';
        document.getElementById('edit-prod-id').value = prod.id;
        document.getElementById('edit-prod-name').value = prod.name;
        document.getElementById('edit-prod-category').value = prod.category;
        document.getElementById('edit-prod-price').value = prod.price;
        document.getElementById('edit-prod-stock').value = prod.stock;
        document.getElementById('edit-prod-available').value = prod.available ? 'true' : 'false';
        document.getElementById('edit-prod-light').value = prod.light || 'Bright Indirect Light';
        document.getElementById('edit-prod-water').value = prod.water || 'Weekly';
        document.getElementById('edit-prod-desc').value = prod.description;
        document.getElementById('edit-prod-img-url').value = prod.image;
        document.getElementById('edit-prod-preview').src = prod.image;
    } else {
        titleEl.textContent = 'Add New Plant to Store';
        document.getElementById('product-editor-form').reset();
        document.getElementById('edit-prod-id').value = '';
        document.getElementById('edit-prod-preview').src = 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=600&q=80';
        document.getElementById('edit-prod-img-url').value = 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=600&q=80';
    }

    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeProductEditorModal() {
    const modal = document.getElementById('product-editor-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function handlePlantImageUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    document.getElementById('edit-prod-preview').src = objectUrl;
    document.getElementById('edit-prod-img-url').value = objectUrl;
    showToast('Plant photo loaded! Click Save to publish.');
}

function updateEditorImagePreview(url) {
    if (url && url.trim().length > 5) {
        document.getElementById('edit-prod-preview').src = url.trim();
    }
}

function saveProductFromEditor(event) {
    event.preventDefault();
    const id = document.getElementById('edit-prod-id').value;
    const name = document.getElementById('edit-prod-name').value.trim();
    const category = document.getElementById('edit-prod-category').value;
    const price = parseInt(document.getElementById('edit-prod-price').value, 10);
    const stock = parseInt(document.getElementById('edit-prod-stock').value, 10);
    const available = document.getElementById('edit-prod-available').value === 'true' && stock > 0;
    const light = document.getElementById('edit-prod-light').value.trim();
    const water = document.getElementById('edit-prod-water').value.trim();
    const description = document.getElementById('edit-prod-desc').value.trim();
    const image = document.getElementById('edit-prod-img-url').value.trim() || 'https://placehold.co/600x600/E3ECE4/1B3B2B?text=Green+Heaven';

    if (id) {
        const index = APP_STATE.products.findIndex(p => p.id === id);
        if (index !== -1) {
            APP_STATE.products[index] = {
                ...APP_STATE.products[index],
                name, category, price, stock, available, light, water, description, image
            };
            showToast(`Saved changes to "${name}"!`);
        }
    } else {
        const newProduct = {
            id: 'gh-' + Date.now(),
            name, category, price, stock, available, light, water, description, image
        };
        APP_STATE.products.unshift(newProduct);
        showToast(`Added "${name}" to Green Heaven catalog!`);
    }

    closeProductEditorModal();
    renderAdminDashboard();
}

// ==================== DELETE PRODUCT CONFIRMATION ====================
function requestDeleteProduct(productId) {
    const prod = APP_STATE.products.find(p => p.id === productId);
    if (!prod) return;
    APP_STATE.pendingDeleteProductId = productId;
    document.getElementById('delete-modal-text').textContent = `Are you sure you want to delete "${prod.name}" from your store?`;
    const modal = document.getElementById('confirm-delete-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');

    document.getElementById('confirm-delete-btn').onclick = () => {
        APP_STATE.products = APP_STATE.products.filter(p => p.id !== APP_STATE.pendingDeleteProductId);
        APP_STATE.cart = APP_STATE.cart.filter(c => c.productId !== APP_STATE.pendingDeleteProductId);
        updateCartUI();
        closeConfirmDeleteModal();
        renderAdminDashboard();
        showToast('Plant deleted from inventory.');
    };
}

function closeConfirmDeleteModal() {
    const modal = document.getElementById('confirm-delete-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

// ==================== ADMIN ORDERS RENDERING & STATUS UPDATES ====================
function renderAdminOrdersTable() {
    const container = document.getElementById('admin-orders-list');
    const statusFilter = document.getElementById('admin-order-status-filter').value;

    const filteredOrders = APP_STATE.orders.filter(o =>
        statusFilter === 'ALL' || o.status === statusFilter
    );

    if (filteredOrders.length === 0) {
        container.innerHTML = `
            <div class="p-12 text-center">
                <p class="text-lg font-bold text-botanical-900">No orders match this filter</p>
                <p class="text-xs text-botanical-600 mt-1">New orders placed by customers on greenheaven.bd will appear here instantly.</p>
            </div>
        `;
        return;
    }

    const statusColors = {
        'Pending': 'bg-amber-100 text-amber-800 border-amber-200',
        'Confirmed': 'bg-blue-100 text-blue-800 border-blue-200',
        'Shipped': 'bg-purple-100 text-purple-800 border-purple-200',
        'Delivered': 'bg-emerald-100 text-emerald-800 border-emerald-200',
        'Cancelled': 'bg-rose-100 text-rose-800 border-rose-200'
    };

    container.innerHTML = filteredOrders.map(order => `
        <div class="p-5 sm:p-6 hover:bg-botanical-50/40 transition-colors">
            <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-botanical-100">
                <div class="space-y-1">
                    <div class="flex flex-wrap items-center gap-2.5">
                        <span class="font-mono text-sm font-bold text-botanical-900 bg-botanical-100 px-2.5 py-0.5 rounded-lg">#${order.id}</span>
                        <span class="text-xs text-botanical-500">${order.date}</span>
                        <span class="px-2.5 py-0.5 rounded-full text-xs font-bold border ${statusColors[order.status] || ''}">${order.status}</span>
                    </div>
                    <h4 class="text-base font-bold text-botanical-900">${order.customerName} • <span class="text-botanical-700 font-semibold">${order.phone}</span></h4>
                    <p class="text-xs text-botanical-600"><strong>Delivery:</strong> ${order.zone} — ${order.address}</p>
                    ${order.note ? `<p class="text-xs text-terracotta-600 italic">Note: "${order.note}"</p>` : ''}
                </div>

                <div class="flex flex-wrap items-center gap-3">
                    <div class="text-left lg:text-right mr-2">
                        <span class="text-xs text-botanical-500 block">${order.paymentMethod}</span>
                        <span class="text-lg font-bold text-botanical-900">৳${order.total.toLocaleString()}</span>
                    </div>
                    <select onchange="updateOrderStatus('${order.id}', this.value)" class="px-3.5 py-2 rounded-xl border border-botanical-200 text-xs font-semibold bg-white text-botanical-900 focus:outline-none focus:border-botanical-700">
                        ${['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'].map(st =>
                            `<option value="${st}" ${order.status === st ? 'selected' : ''}>Status: ${st}</option>`
                        ).join('')}
                    </select>
                </div>
            </div>

            <div class="pt-3 flex flex-wrap gap-2">
                ${order.items.map(item => `
                    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-botanical-50 border border-botanical-200/80 text-xs text-botanical-800">
                        <strong class="text-botanical-950">${item.qty}×</strong> ${item.name} (৳${(item.price * item.qty).toLocaleString()})
                    </span>
                `).join('')}
            </div>
        </div>
    `).join('');
}

function updateOrderStatus(orderId, newStatus) {
    const order = APP_STATE.orders.find(o => o.id === orderId);
    if (!order) return;
    order.status = newStatus;
    renderAdminDashboard();
    showToast(`Order #${orderId} updated to "${newStatus}"`);
}
