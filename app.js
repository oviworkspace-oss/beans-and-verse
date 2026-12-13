/* ==========================================================================
   Beans & Verse CAFÉ — Interactive App Logic
   Bilingual (EN / বাংলা), Draggable Story Deck, Dynamic Menu, Custom Map,
   Adaptive Header, Live Cox's Bazar Clock, & 2-Step Booking Modal
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Bilingual Translations (EN & বাংলা)
     ------------------------------------------------------------------------ */
  const i18n = {
    en: {
      'header.book': 'BOOK A TABLE',
      'drawer.caption': "ROASTED FRESH EVERY MORNING · COX'S BAZAR",
      'drawer.contactLabel': 'CONTACT',
      'drawer.findLabel': 'FIND US',
      'drawer.address': "Kolatoli Marine Drive Road<br />Near Sugandha Point<br />Cox's Bazar 4700, Bangladesh",
      'nav.story': 'OUR STORY',
      'nav.menu': 'THE MENU',
      'nav.events': 'EVENTS & CATERING',
      'nav.visit': 'VISIT US',
      'hero.line1': 'ROASTED BEANS.',
      'hero.line2': 'COASTAL VERSES.',
      'hero.line3': "COX'S BAZAR MORNINGS.",
      'hero.desc': 'Something warm is always brewing on <strong>Marine Drive</strong>. Small-batch single-origin espresso, warm artisan bakes, and shelves of poetry &amp; stories by the sea.',
      'hero.ctaPrimary': 'EXPLORE THE MENU',
      'hero.ctaSecondary': 'ABOUT THE CAFÉ',
      'story.eyebrow': 'OUR STORY',
      'story.headingTop': 'A RITUAL',
      'story.headingBottom': 'reimagined',
      'story.p1': "Born along the golden shoreline of Cox's Bazar, Beans & Verse began with a simple wish: to craft a sanctuary where specialty coffee meets unhurried conversation and the quiet magic of a good book.",
      'story.p2': 'Every morning we dial in ethically sourced Arabica beans roasted in small batches, pair them with cardamom-scented bakes fresh from our oven, and leave open notebooks on every walnut table for travelers and locals alike.',
      'story.p3': 'Whether you arrive straight from a sunrise walk on Kolatoli Beach or linger for an evening poetry reading, your corner seat is always waiting.',
      'deck.hint': 'DRAG OR CLICK CARD',
      'deck.c0': 'The Reading Nook · Marine Drive',
      'deck.c1': 'Single-Origin Microfoam Craft',
      'deck.c2': 'Golden Hour Verses & Pour-Over',
      'deck.c3': 'Baked Warm Every Morning',
      'menu.eyebrow': 'BEANS & VERSE CHAPTERS',
      'menu.tabCaffeine': 'The Caffeine Edit',
      'menu.tabNonCoffee': 'Tales without Espresso',
      'menu.tabJuice': 'The Juice Studio',
      'menu.tabBites': 'Bites & Verse',
      'menu.tabPearl': 'The Pearl Chapters',
      'menu.surprise': '✦ Surprise Me',
      'events.eyebrow': 'EVENTS & CATERING',
      'events.line1': 'SLOW EVENINGS,',
      'events.line2': 'SWEETER WITH BEANS & VERSE',
      'events.desc': "Host intimate poetry nights, acoustic sessions, coastal book launches, or order curated coffee & pastry boxes for your Cox's Bazar retreats and celebrations.",
      'events.cta': 'INQUIRE OR BOOK NOW',
      'social.eyebrow': 'BEANS & VERSE ON INSTAGRAM',
      'social.line1': "SEE WHAT'S BREWING",
      'social.line2': 'BY THE SHORE.',
      'social.desc': "Join 3,400+ coffee lovers, travelers, and poetry readers sharing golden-hour pours and weekly open-mic nights in Cox's Bazar.",
      'visit.eyebrow': 'DROP BY FOR A CUP',
      'visit.headingTop': 'FIND US IN',
      'visit.headingBottom': "Cox's Bazar.",
      'visit.pinLabel': "MARINE DRIVE · COX'S BAZAR",
      'visit.address': "Plot 14, Kolatoli Marine Drive Road, Near Sugandha Point, Cox's Bazar 4700",
      'visit.openMaps': 'OPEN IN GOOGLE MAPS →',
      'visit.hoursLabel': 'OPENING HOURS',
      'visit.satThu': 'Saturday – Thursday',
      'visit.fri': 'Friday',
      'visit.poetryNight': 'Open-Mic Poetry Night',
      'visit.phoneLabel': 'PHONE',
      'visit.emailLabel': 'EMAIL',
      'visit.followLabel': 'FOLLOW & ORDERS',
      'visit.bookBtn': 'RESERVE A READING TABLE',
      'modal.typeLabel': 'WHAT ARE WE HOSTING?',
      'modal.guests': 'GUESTS',
      'modal.date': 'PREFERRED DATE',
      'modal.notes': 'NOTES OR FAVORITE BREWS',
      'modal.continue': 'CONTINUE',
      'modal.name': 'YOUR NAME',
      'modal.phone': 'PHONE / WHATSAPP',
      'modal.email': 'EMAIL',
      'modal.back': 'BACK',
      'modal.submit': 'CONFIRM REQUEST',
      'modal.doneTitle': "WE'VE SAVED YOUR SPOT!",
      'modal.doneBtn': 'BACK TO BEANS & VERSE',
      'verse.eyebrow': 'THE VERSE OF THE CUP',
      'verse.mSunrise': 'Sunrise Walk',
      'verse.mRain': 'Monsoon Rain',
      'verse.mGolden': 'Golden Hour',
      'verse.mNight': 'Late Chapter',
      'verse.pairLabel': 'PAIRED BREW',
      'verse.another': 'ANOTHER VERSE ↻',
      'verse.copy': 'COPY VERSE',
      'menu.fAll': 'All',
      'menu.fBest': '★ Signature',
      'menu.fWarm': 'Warm',
      'menu.fIced': 'Cold / Iced',
      'item.intensity': 'Intensity',
      'item.sweetness': 'Sweetness',
      'item.tempLabel': 'SERVING',
      'item.milkLabel': 'MILK / UPGRADE',
      'tray.eyebrow': "BEANS & VERSE · COX'S BAZAR",
      'tray.title': 'YOUR CAFÉ ORDER',
      'tray.checkoutCta': 'CHECKOUT →',
      'tray.dineIn': 'Dine-In',
      'tray.pickup': 'Pickup',
      'tray.delivery': 'Delivery',
      'tray.pairTitle': 'PAIRS WELL WITH YOUR BREW',
      'tray.nameLabel': 'YOUR NAME',
      'tray.phoneLabel': 'PHONE',
      'tray.tableLabel': 'TABLE NUMBER / SEAT',
      'tray.noteLabel': 'BARISTA NOTE (OPTIONAL)',
      'tray.total': 'TOTAL PAYABLE',
      'tray.directOrder': 'PLACE DIRECT ORDER ✦',
      'tray.whatsapp': 'SEND ON WHATSAPP',
      'tray.receiptTitle': 'SENT TO OUR BARISTA!',
      'tray.whatsappCopy': 'ALSO SEND TO WHATSAPP',
      'tray.newOrder': 'START NEW ORDER'
    },
    bn: {
      'header.book': 'টেবিল বুক করুন',
      'drawer.caption': 'প্রতিদিন সকালে তাজা রোস্ট · কক্সবাজার',
      'drawer.contactLabel': 'যোগাযোগ',
      'drawer.findLabel': 'ঠিকানা',
      'drawer.address': 'কলাতলী মেরিন ড্রাইভ রোড<br />সুগন্ধা পয়েন্টের কাছে<br />কক্সবাজার ৪৭০০, বাংলাদেশ',
      'nav.story': 'আমাদের গল্প',
      'nav.menu': 'মেনু দেখুন',
      'nav.events': 'ইভেন্ট ও ক্যাটারিং',
      'nav.visit': 'চলে আসুন',
      'hero.line1': 'তাজা কফি বিন।',
      'hero.line2': 'সাগরপাড়ের কবিতা।',
      'hero.line3': 'কক্সবাজারের সকাল।',
      'hero.desc': '<strong>মেরিন ড্রাইভে</strong> সবসময়ই উষ্ণ কিছু তৈরি হচ্ছে। স্পেশালটি সিঙ্গেল-অরিজিন এস্প্রেসো, গরম আর্টিসান পেস্ট্রি আর সমুদ্রের হাওয়ায় বই ও কবিতার শান্ত আড্ডা।',
      'hero.ctaPrimary': 'মেনু ঘুরে দেখুন',
      'hero.ctaSecondary': 'ক্যাফে সম্পর্কে',
      'story.eyebrow': 'আমাদের গল্প',
      'story.headingTop': 'কফির আড্ডা',
      'story.headingBottom': 'নতুন রূপে',
      'story.p1': 'কক্সবাজারের সোনালি তীর ঘেঁষে Beans & Verse-এর জন্ম হয়েছিল একটি সহজ স্বপ্ন থেকে—এমন একটি শান্ত জায়গা তৈরি করা যেখানে স্পেশালটি কফি, নিরিবিলি আড্ডা আর প্রিয় বইয়ের পাতা একসাথে মিলে যায়।',
      'story.p2': 'প্রতিদিন সকালে আমরা ছোট ব্যাচে রোস্ট করা অ্যারাবিকা বিন থেকে কফি তৈরি করি, সাথে থাকে ওভেন থেকে নামানো গরম এলাচ-দারুচিনি রোল আর প্রতিটি টেবিলে খোলা নোটবুক।',
      'story.p3': 'কলাতলী বিচে সূর্যোদয় দেখে আসুন বা সন্ধ্যার কবিতা আসরে—আপনার পছন্দের কোণার সিটটি সবসময় প্রস্তুত।',
      'deck.hint': 'কার্ড টানুন বা ক্লিক করুন',
      'deck.c0': 'রিডিং কর্নার · মেরিন ড্রাইভ',
      'deck.c1': 'সিঙ্গেল-অরিজিন ল্যাটে আর্ট',
      'deck.c2': 'গোধূলির কবিতা ও পোর-ওভার',
      'deck.c3': 'প্রতিদিন সকালে তাজা বেক',
      'menu.eyebrow': 'BEANS & VERSE অধ্যায়সমূহ',
      'menu.tabCaffeine': 'দ্য ক্যাফেইন এডিট',
      'menu.tabNonCoffee': 'নন-এস্প্রেসো',
      'menu.tabJuice': 'জুস স্টুডিও',
      'menu.tabBites': 'বাইটস অ্যান্ড ভার্স',
      'menu.tabPearl': 'পার্ল চ্যাপ্টার্স (বোবা)',
      'menu.surprise': '✦ সারপ্রাইজ মি',
      'events.eyebrow': 'ইভেন্ট ও ক্যাটারিং',
      'events.line1': 'ধীর সন্ধ্যাগুলো,',
      'events.line2': 'আরও মধুর BEANS & VERSE-এর সাথে',
      'events.desc': 'কবিতা সন্ধ্যা, অ্যাকোস্টিক গানের আসর, বুক লঞ্চ বা কক্সবাজারের যেকোনো আয়োজনের জন্য কাস্টম কফি ও পেস্ট্রি বক্স অর্ডার করুন।',
      'events.cta': 'এখনই বুক করুন',
      'social.eyebrow': 'ইনস্টাগ্রামে BEANS & VERSE',
      'social.line1': 'সাগরপাড়ে আজ কী',
      'social.line2': 'তৈরি হচ্ছে দেখুন।',
      'social.desc': 'কক্সবাজারের ৩,৪০০+ কফিপ্রেমী ও পাঠকদের সাথে যুক্ত হোন—গোল্ডেন আওয়ারের কফি আর সাপ্তাহিক ওপেন-মাইক সন্ধ্যার ঝলক দেখুন।',
      'visit.eyebrow': 'এক কাপ কফির আমন্ত্রণ',
      'visit.headingTop': 'আমাদের ঠিকানা',
      'visit.headingBottom': 'কক্সবাজার।',
      'visit.pinLabel': 'মেরিন ড্রাইভ · কক্সবাজার',
      'visit.address': 'প্লট ১৪, কলাতলী মেরিন ড্রাইভ রোড, সুগন্ধা পয়েন্টের কাছে, কক্সবাজার ৪৭০০',
      'visit.openMaps': 'গুগল ম্যাপে দেখুন →',
      'visit.hoursLabel': 'খোলা থাকার সময়',
      'visit.satThu': 'শনিবার – বৃহস্পতিবার',
      'visit.fri': 'শুক্রবার',
      'visit.poetryNight': 'ওপেন-মাইক কবিতা সন্ধ্যা',
      'visit.phoneLabel': 'ফোন',
      'visit.emailLabel': 'ইমেইল',
      'visit.followLabel': 'ফলো ও অর্ডার',
      'visit.bookBtn': 'রিডিং টেবিল রিজার্ভ করুন',
      'modal.typeLabel': 'কী আয়োজন করতে চান?',
      'modal.guests': 'অতিথি সংখ্যা',
      'modal.date': 'পছন্দের তারিখ',
      'modal.notes': 'বিশেষ অনুরোধ বা পছন্দের কফি',
      'modal.continue': 'পরবর্তী ধাপ',
      'modal.name': 'আপনার নাম',
      'modal.phone': 'ফোন / হোয়াটসঅ্যাপ',
      'modal.email': 'ইমেইল',
      'modal.back': 'পিছনে',
      'modal.submit': 'বুকিং নিশ্চিত করুন',
      'modal.doneTitle': 'আপনার আসন সংরক্ষিত হয়েছে!',
      'modal.doneBtn': 'BEANS & VERSE-এ ফিরে যান',
      'verse.eyebrow': 'কাপের সাথে এক পঙক্তি',
      'verse.mSunrise': 'সূর্যোদয়ের হাঁটা',
      'verse.mRain': 'বৃষ্টির দুপুর',
      'verse.mGolden': 'গোধূলি বেলা',
      'verse.mNight': 'রাতের অধ্যায়',
      'verse.pairLabel': 'মানানসই কফি',
      'verse.another': 'নতুন পঙক্তি ↻',
      'verse.copy': 'কপি করুন',
      'menu.fAll': 'সবগুলো',
      'menu.fBest': '★ সিগনেচার',
      'menu.fWarm': 'গরম',
      'menu.fIced': 'ঠান্ডা / আইসড',
      'item.intensity': 'কফির গাঢ়ত্ব',
      'item.sweetness': 'মিষ্টতা',
      'item.tempLabel': 'সার্ভিং ধরন',
      'item.milkLabel': 'মিল্ক / এক্সট্রা',
      'tray.eyebrow': 'BEANS & VERSE · কক্সবাজার',
      'tray.title': 'আপনার অর্ডার',
      'tray.checkoutCta': 'অর্ডার করুন →',
      'tray.dineIn': 'ক্যাফেতে',
      'tray.pickup': 'পিকআপ',
      'tray.delivery': 'ডেলিভারি',
      'tray.pairTitle': 'এর সাথে দারুণ মানাবে',
      'tray.nameLabel': 'আপনার নাম',
      'tray.phoneLabel': 'ফোন নম্বর',
      'tray.tableLabel': 'টেবিল নম্বর / সিট',
      'tray.noteLabel': 'বারিস্তা নোট (ঐচ্ছিক)',
      'tray.total': 'মোট বিল',
      'tray.directOrder': 'সরাসরি অর্ডার করুন ✦',
      'tray.whatsapp': 'হোয়াটসঅ্যাপে পাঠান',
      'tray.receiptTitle': 'বারিস্তার কাছে পাঠানো হয়েছে!',
      'tray.whatsappCopy': 'হোয়াটসঅ্যাপেও পাঠান',
      'tray.newOrder': 'নতুন অর্ডার শুরু করুন'
    }
  };

  let currentLang = 'en';

  /* ------------------------------------------------------------------------
     2. Story Card Stack Data (4 Cards)
     ------------------------------------------------------------------------ */
  const storySlides = {
    en: [
      {
        quote: "“Because Beans & Verse is more than a coffee shop—it's a coastal living room for slow mornings and unhurried chapters.”",
        sub: 'Warm walnut shelves, ocean-breeze light, and curated Bengali & world poetry waiting beside your cup.'
      },
      {
        quote: '“Every espresso shot is pulled with precision—velvety microfoam, nutty caramel sweetness, and zero rush.”',
        sub: 'We roast our specialty Arabica in small batches so every pour-over and cortado tastes bright and balanced.'
      },
      {
        quote: '“Borrow a book from our wall, leave a verse in our table journal, and watch golden hour drift over Kolatoli.”',
        sub: 'Every Friday evening, travelers and local writers gather for acoustic strings and open-mic readings.'
      },
      {
        quote: '“From cardamom cinnamon rolls to burnt Basque cheesecake, every bake is crafted to pair with dark roast.”',
        sub: 'Baked fresh in-house each morning using cultured butter, single-origin cocoa, and coastal sea salt.'
      }
    ],
    bn: [
      {
        quote: '“Beans & Verse শুধু একটি কফি শপ নয়—এটি সমুদ্রপাড়ের এক শান্ত বসার ঘর, যেখানে সকালগুলো ধীরে বয়ে যায়।”',
        sub: 'কাঠের বুকশেলফ, সমুদ্রের আলো আর আপনার কফির পাশে অপেক্ষা করা বাংলা ও বিশ্বসাহিত্যের কবিতা।'
      },
      {
        quote: '“প্রতিটি এস্প্রেসো শট তৈরি হয় পরম যত্নে—মসৃণ মাইক্রোফোম আর ক্যারামেল-বাদামি স্বাদের নিখুঁত ভারসাম্যে।”',
        sub: 'ছোট ব্যাচে রোস্ট করা সিঙ্গেল-অরিজিন অ্যারাবিকা বিন আমাদের প্রতিটি কাপে এনে দেয় অনন্য সুবাস।'
      },
      {
        quote: '“শেলফ থেকে একটি বই নিন, টেবিলের ডায়েরিতে দুটি লাইন লিখুন, আর জানালার পাশে গোধূলি উপভোগ করুন।”',
        sub: 'প্রতি শুক্রবার সন্ধ্যায় এখানে জমে ওঠে অ্যাকোস্টিক সুর আর ওপেন-মাইক কবিতার আসর।'
      },
      {
        quote: '“এলাচ-দারুচিনি রোল থেকে বার্ন্ট বাস্ক চিজকেক—প্রতিটি বেক তৈরি হয় ডার্ক রোস্ট কফির সঙ্গী হিসেবে।”',
        sub: 'প্রতিদিন সকালে আমাদের নিজস্ব ওভেনে খাঁটি মাখন ও ডার্ক কোকো দিয়ে তাজা বেক করা হয়।'
      }
    ]
  };

  /* ------------------------------------------------------------------------
     3. REAL Menu Data — BEANS & VERSE CHAPTERS (All 5 Chapters, 50 Items)
     ------------------------------------------------------------------------ */
  const menuData = {
    caffeine: {
      heading: {
        en: '<span class="serif-italic">Rich Flavors. Real Moments.</span> THE CAFFEINE EDIT',
        bn: '<span class="serif-italic">সমৃদ্ধ স্বাদ। আসল মুহূর্ত।</span> দ্য ক্যাফেইন এডিট'
      },
      desc: {
        en: 'From bold single-shot espressos to velvety iced lattes, Spanish affairs, and golden honey long blacks—every cup is a chapter worth savoring.',
        bn: 'বোল্ড এস্প্রেসো থেকে শুরু করে ভেলভেটি আইসড ল্যাটে, স্প্যানিশ অ্যাফেয়ার আর গোল্ডেন হানি লং ব্ল্যাক—প্রতিটি কাপই এক একটি গল্প।'
      },
      categories: [
        {
          title: { en: 'THE WARM CHAPTERS', bn: 'দ্য ওয়ার্ম চ্যাপ্টার্স (গরম কফি)' },
          items: [
            { name: 'One Shot Story', price: '৳ 100', img: 'assets/story-pour.jpg', desc: { en: 'Classic Espresso — bold, aromatic, and freshly pulled.', bn: 'ক্লাসিক এস্প্রেসো — গাঢ়, সুগন্ধি ও তাজা।' }, tags: [{ label: 'Warm', type: 'note' }] },
            { name: 'The Dark Chapter', price: '৳ 130', img: 'assets/story-books.jpg', desc: { en: 'Smooth Americano — rich espresso lengthened with hot water.', bn: 'আমেরিকানো — মসৃণ ও সমৃদ্ধ ব্ল্যাক কফি।' }, tags: [{ label: 'Warm', type: 'note' }] },
            { name: 'Cloud Culture', price: '৳ 170', img: 'assets/story-pour.jpg', desc: { en: 'Velvety Cappuccino topped with pillowy microfoam.', bn: 'ক্যাপাচিনো — ঘন ক্রিমি মাইক্রোফোমে তৈরি।' }, tags: [{ label: 'Signature', type: 'best' }, { label: 'Warm', type: 'note' }] },
            { name: 'Mellow Chapter', price: '৳ 180', img: 'assets/story-pour.jpg', desc: { en: 'Silky Latte balancing espresso depth with steamed milk.', bn: 'ল্যাটে — এস্প্রেসো ও স্টিমড মিল্কের কোমল ভারসাম্য।' }, tags: [{ label: 'Warm', type: 'note' }] },
            { name: 'Hazelicious', price: '৳ 210', img: 'assets/story-pour.jpg', desc: { en: 'Warm Hazelnut Latte with nutty roasted sweetness.', bn: 'হ্যাজেলনাট ল্যাটে — রোস্টেড বাদামি মিষ্টি স্বাদ।' }, tags: [{ label: 'Signature', type: 'best' }, { label: 'Warm', type: 'note' }] },
            { name: 'Cocoa Fiction', price: '৳ 220', img: 'assets/events-banner.jpg', desc: { en: 'Rich Mocha uniting dark cocoa and freshly pulled espresso.', bn: 'মোকা — ডার্ক কোকো ও এস্প্রেসোর দারুণ মেলবন্ধন।' }, tags: [{ label: 'Warm', type: 'note' }] }
          ]
        },
        {
          title: { en: 'THE COLD CHAPTERS', bn: 'দ্য কোল্ড চ্যাপ্টার্স (ঠান্ডা কফি)' },
          items: [
            { name: 'The Black Edit', price: '৳ 140', img: 'assets/hero-cafe.jpg', desc: { en: 'Iced Americano — crisp, bold, and refreshing over ice.', bn: 'আইসড আমেরিকানো — সতেজ ও গাঢ় ঠান্ডা ব্ল্যাক কফি।' }, tags: [{ label: 'Cold / Iced', type: 'note' }] },
            { name: 'Iced Poetry', price: '৳ 190', img: 'assets/hero-cafe.jpg', desc: { en: 'Iced Latte — chilled espresso swirled with creamy milk.', bn: 'আইসড ল্যাটে — ঠান্ডা দুধ ও এস্প্রেসোর মসৃণ ফিউশন।' }, tags: [{ label: 'Signature', type: 'best' }, { label: 'Cold / Iced', type: 'note' }] },
            { name: 'Mocha Mood', price: '৳ 240', img: 'assets/hero-cafe.jpg', desc: { en: 'Iced Mocha — chilled chocolate indulgence meets espresso.', bn: 'আইসড মোকা — চকলেট ও এস্প্রেসোর ঠান্ডা স্বাদ।' }, tags: [{ label: 'Cold / Iced', type: 'note' }] },
            { name: 'Oreo Cloud Latte', price: '৳ 230', img: 'assets/hero-cafe.jpg', desc: { en: 'Iced Oreo Coffee Latte topped with crunchy cookie cream.', bn: 'আইসড ওরিও কফি ল্যাটে — ক্রাঞ্চি ওরিও ও কফির দারুণ স্বাদ।' }, tags: [{ label: 'Signature', type: 'best' }, { label: 'Cold / Iced', type: 'note' }] },
            { name: 'The Crafted Milo Mocha', price: '৳ 230', img: 'assets/hero-cafe.jpg', desc: { en: 'Iced Milo Mocha — nostalgic malted cocoa over espresso.', bn: 'আইসড মাইলো মোকা — মাইলো ও এস্প্রেসোর স্পেশাল কম্বিনেশন।' }, tags: [{ label: 'Cold / Iced', type: 'note' }] },
            { name: 'The Infinite Affogato', price: '৳ 200', img: 'assets/story-pour.jpg', desc: { en: 'Classic Affogato — hot espresso poured over creamy vanilla ice cream.', bn: 'অ্যাফোগাটো — ভ্যানিলা আইসক্রিমের ওপর গরম এস্প্রেসো।' }, tags: [{ label: 'Signature', type: 'best' }, { label: 'Cold / Iced', type: 'note' }] },
            { name: 'The Golden Long Black', price: '৳ 160', img: 'assets/story-books.jpg', desc: { en: 'Long Black Honey — bright espresso sweetened with golden honey.', bn: 'লং ব্ল্যাক হানি — মধুর মিষ্টতায় সতেজ ব্ল্যাক কফি।' }, tags: [{ label: 'Cold / Iced', type: 'note' }] },
            { name: 'The Caramel Prism', price: '৳ 230', img: 'assets/hero-cafe.jpg', desc: { en: 'Iced Coffee Caramel Latte with rich caramel drizzle.', bn: 'আইসড কফি ক্যারামেল ল্যাটে — সমৃদ্ধ ক্যারামেল ড্রিজেলে।' }, tags: [{ label: 'Signature', type: 'best' }, { label: 'Cold / Iced', type: 'note' }] },
            { name: 'Spanish Affair', price: '৳ 210', img: 'assets/hero-cafe.jpg', desc: { en: 'Spanish Latte — silky sweetened milk with bold espresso.', bn: 'স্প্যানিশ ল্যাটে — কনডেন্সড মিল্ক ও এস্প্রেসোর ক্রিমি স্বাদ।' }, tags: [{ label: 'Signature', type: 'best' }, { label: 'Cold / Iced', type: 'note' }] },
            { name: 'Caramel Macchiato Theory', price: '৳ 230', img: 'assets/hero-cafe.jpg', desc: { en: 'Iced Caramel Macchiato layered with espresso and caramel.', bn: 'আইসড ক্যারামেল মাকিয়াটো — লেয়ার্ড ক্যারামেল ও এস্প্রেসো।' }, tags: [{ label: 'Cold / Iced', type: 'note' }] },
            { name: 'Hazelnut Architecture', price: '৳ 230', img: 'assets/hero-cafe.jpg', desc: { en: 'Iced Hazelnut Latte — smooth, nutty, and chilled to perfection.', bn: 'আইসড হ্যাজেলনাট ল্যাটে — ঠান্ডা ও রোস্টেড বাদামি ফ্লেভার।' }, tags: [{ label: 'Cold / Iced', type: 'note' }] }
          ]
        }
      ]
    },
    noncoffee: {
      heading: {
        en: '<span class="serif-italic">Great Taste. No Caffeine.</span> TALES WITHOUT ESPRESSO',
        bn: '<span class="serif-italic">দারুণ স্বাদ। ক্যাফেইন ছাড়া।</span> নন-এস্প্রেসো অধ্যায়'
      },
      desc: {
        en: 'Sparkling coastal fizzes, ceremonial matcha infusions, and indulgent craft milkshakes—made for sunny Cox’s Bazar afternoons.',
        bn: 'সতেজ ফিজি ড্রিংকস, ম্যাচা অ্যান্থোলজি আর ক্রিমি ক্রাফট মিল্কশেক—কক্সবাজারের রোদেলা দুপুরের জন্য দারুণ।'
      },
      categories: [
        {
          title: { en: 'CHILLED CRAFT', bn: 'চিল্ড ক্রাফট (ফিজ)' },
          items: [
            { name: 'Ocean View Citrus Fizz', price: '৳ 120', img: 'assets/story-pastries.jpg', desc: { en: 'Blue Lemon Soda Water — vibrant coastal citrus sparkle.', bn: 'ব্লু লেমন সোডা ওয়াটার — সমুদ্রপাড়ের সতেজ সাইট্রাস ফিজ।' }, tags: [{ label: 'Signature', type: 'best' }, { label: 'Cold / Iced', type: 'note' }] },
            { name: 'Strawberry Blossom', price: '৳ 130', img: 'assets/story-pastries.jpg', desc: { en: 'Strawberry Soda Water — fruity, crisp, and bubbly.', bn: 'স্ট্রবেরি সোডা ওয়াটার — মিষ্টি ও সতেজ স্ট্রবেরি ফিজ।' }, tags: [{ label: 'Cold / Iced', type: 'note' }] },
            { name: 'Pink Lime Horizon', price: '৳ 120', img: 'assets/story-pastries.jpg', desc: { en: 'Pink Lime Soda Water — zesty sunset refresher.', bn: 'পিঙ্ক লাইম সোডা ওয়াটার — চটপটে ও সতেজ লেমন ফিজ।' }, tags: [{ label: 'Cold / Iced', type: 'note' }] },
            { name: 'Green Lime Luminary', price: '৳ 120', img: 'assets/story-pastries.jpg', desc: { en: 'Green Lime Soda Water — bright lime coolness over ice.', bn: 'গ্রিন লাইম সোডা ওয়াটার — সতেজ সবুজ লেবুর ফিজ।' }, tags: [{ label: 'Cold / Iced', type: 'note' }] }
          ]
        },
        {
          title: { en: 'THE MATCHA ANTHOLOGY', bn: 'দ্য ম্যাচা অ্যান্থোলজি' },
          items: [
            { name: 'Matcha Eclipse', price: '৳ 250', img: 'assets/story-pastries.jpg', desc: { en: 'Iced Matcha Latte — smooth Japanese green tea over creamy milk.', bn: 'আইসড ম্যাচা ল্যাটে — ক্রিমি দুধের সাথে আসল ম্যাচা।' }, tags: [{ label: 'Signature', type: 'best' }, { label: 'Cold / Iced', type: 'note' }] },
            { name: 'Matcha Honey Lime Bloom', price: '৳ 190', img: 'assets/story-pastries.jpg', desc: { en: 'Matcha Honey Lime — earthy matcha brightened with honey and lime.', bn: 'ম্যাচা হানি লাইম — মধু ও লেবুর সাথে সতেজ ম্যাচা।' }, tags: [{ label: 'Cold / Iced', type: 'note' }] },
            { name: "Matcha de l'Orangerie", price: '৳ 230', img: 'assets/story-pastries.jpg', desc: { en: 'Orange Juice Matcha — vibrant citrus layered under whipped matcha.', bn: 'অরেঞ্জ জুস ম্যাচা — তাজা কমলার জুস ও ম্যাচা লেয়ার।' }, tags: [{ label: 'Signature', type: 'best' }, { label: 'Cold / Iced', type: 'note' }] },
            { name: 'Pineapple Matcha Aura', price: '৳ 220', img: 'assets/story-pastries.jpg', desc: { en: 'Pineapple Matcha Soda Water — tropical sparkle meets matcha.', bn: 'পাইনঅ্যাপল ম্যাচা সোডা — আনারস ও ম্যাচা ফিজ।' }, tags: [{ label: 'Cold / Iced', type: 'note' }] }
          ]
        },
        {
          title: { en: 'VERSE CRAFT MILKSHAKES', bn: 'ভার্স ক্রাফট মিল্কশেকস' },
          items: [
            { name: 'Chocolate Milkshake Story', price: '৳ 220', img: 'assets/events-banner.jpg', desc: { en: 'Rich, thick Chocolate Milkshake blended to creamy perfection.', bn: 'চকলেট মিল্কশেক — ঘন ও ক্রিমি চকলেট স্বাদ।' }, tags: [{ label: 'Cold / Iced', type: 'note' }] },
            { name: 'Star-Dusted Vanilla Milkshake', price: '৳ 200', img: 'assets/events-banner.jpg', desc: { en: 'Classic silky Vanilla Milkshake with smooth bean aroma.', bn: 'ভ্যানিলা মিল্কশেক — কোমল ও ক্লাসিক ভ্যানিলা ফ্লেভার।' }, tags: [{ label: 'Cold / Iced', type: 'note' }] },
            { name: 'Strawberry Moon Milkshake', price: '৳ 220', img: 'assets/events-banner.jpg', desc: { en: 'Creamy Strawberry Milkshake bursting with berry sweetness.', bn: 'স্ট্রবেরি মিল্কশেক — মিষ্টি স্ট্রবেরির ক্রিমি শেক।' }, tags: [{ label: 'Cold / Iced', type: 'note' }] },
            { name: 'Midnight Star Oreo Milkshake', price: '৳ 230', img: 'assets/events-banner.jpg', desc: { en: 'Indulgent Oreo Milkshake loaded with crushed chocolate cookies.', bn: 'ওরিও মিল্কশেক — ক্রাঞ্চি ওরিও কুকিজসহ ঘন শেক।' }, tags: [{ label: 'Signature', type: 'best' }, { label: 'Cold / Iced', type: 'note' }] }
          ]
        }
      ]
    },
    juice: {
      heading: {
        en: '<span class="serif-italic">Real Fruits. Pure Refreshment.</span> THE JUICE STUDIO',
        bn: '<span class="serif-italic">আসল ফল। খাঁটি সতেজতা।</span> দ্য জুস স্টুডিও'
      },
      desc: {
        en: 'Chilled, freshly pressed fruit juices served straight over ice—pure coastal refreshment.',
        bn: 'তাজা ফল থেকে তৈরি ঠান্ডা জুস—সাগরপাড়ে গরমের সেরা প্রশান্তি।'
      },
      categories: [
        {
          title: { en: 'FRESH PRESSED JUICES', bn: 'তাজা ফলের জুস' },
          items: [
            { name: 'Lime & Shine Theory', price: '৳ 100', img: 'assets/story-pastries.jpg', desc: { en: 'Iced Lime Juice — crisp, zesty, and instantly refreshing.', bn: 'আইসড লাইম জুস — সতেজ ও চটপটে লেবুর শরবত।' }, tags: [{ label: 'Cold / Iced', type: 'note' }] },
            { name: 'Orange Citrus Sunshine', price: '৳ 220', img: 'assets/story-pastries.jpg', desc: { en: 'Iced Orange Juice — bright, sweet, and freshly squeezed.', bn: 'আইসড অরেঞ্জ জুস — খাঁটি তাজা কমলার জুস।' }, tags: [{ label: 'Signature', type: 'best' }, { label: 'Cold / Iced', type: 'note' }] },
            { name: 'Pineapple Tropic Tales', price: '৳ 160', img: 'assets/story-pastries.jpg', desc: { en: 'Iced Pineapple Juice — golden tropical sweetness over ice.', bn: 'আইসড পাইনঅ্যাপল জুস — মিষ্টি আনারসের ঠান্ডা জুস।' }, tags: [{ label: 'Cold / Iced', type: 'note' }] },
            { name: 'Melon Poetry', price: '৳ 120', img: 'assets/story-pastries.jpg', desc: { en: 'Iced Watermelon Juice — light, cool, and naturally hydrating.', bn: 'আইসড ওয়াটারমেলন জুস — তাজা তরমুজের শীতল জুস।' }, tags: [{ label: 'Cold / Iced', type: 'note' }] }
          ]
        }
      ]
    },
    bites: {
      heading: {
        en: '<span class="serif-italic">Small Bites. Big Satisfaction.</span> BITES &amp; VERSE',
        bn: '<span class="serif-italic">ছোট খাবার। বড় তৃপ্তি।</span> বাইটস অ্যান্ড ভার্স'
      },
      desc: {
        en: 'Crispy loaded fries, toasted sandwiches, Korean bulgogi hot dogs, creamy pasta, and juicy cheese stacks—served hot beside your brew.',
        bn: 'ক্রিস্পি লোডেড ফ্রাইজ, স্যান্ডউইচ, কোরিয়ান বুলগোগি হট ডগ, ক্রিমি পাস্তা আর জুসি চিজ বার্গার—কফির সাথে গরম গরম।'
      },
      categories: [
        {
          title: { en: 'SAVORY BITES & PLATES', bn: 'গরম স্ন্যাকস ও প্লেটস' },
          items: [
            { name: 'Craft Loading Fries', price: '৳ 220', img: 'assets/events-banner.jpg', desc: { en: 'Loaded Fries — golden crispy fries topped with rich sauces.', bn: 'লোডেড ফ্রাইজ — মচমচে ফ্রেঞ্চ ফ্রাই ও স্পেশাল সস।' }, tags: [{ label: 'Signature', type: 'best' }, { label: 'Warm', type: 'note' }] },
            { name: 'The Crunch Club', price: '৳ 220', img: 'assets/events-banner.jpg', desc: { en: 'Fried Chicken — juicy inside, seasoned and golden-crisp outside.', bn: 'ফ্রাইড চিকেন — ভেতরে জুসি, বাইরে দারুণ মচমচে।' }, tags: [{ label: 'Warm', type: 'note' }] },
            { name: "Chick 'n' Chips Crunch Box", price: '৳ 270', img: 'assets/events-banner.jpg', desc: { en: 'French Fry with Crispy Fried Chicken — the ultimate hangout box.', bn: 'ফ্রেঞ্চ ফ্রাই ও ক্রিস্পি ফ্রাইড চিকেন কম্বো বক্স।' }, tags: [{ label: 'Signature', type: 'best' }, { label: 'Warm', type: 'note' }] },
            { name: 'Sunny Eggwich', price: '৳ 130', img: 'assets/events-banner.jpg', desc: { en: 'Egg Sandwich — fluffy seasoned egg layered in toasted bread.', bn: 'এগ স্যান্ডউইচ — টোস্টেড ব্রেডে নরম এগ ফিলিং।' }, tags: [{ label: 'Warm', type: 'note' }] },
            { name: 'Double Trouble Chicken', price: '৳ 180', img: 'assets/events-banner.jpg', desc: { en: 'Chicken & Egg Sandwich — hearty, savory, and freshly toasted.', bn: 'চিকেন অ্যান্ড এগ স্যান্ডউইচ — সমৃদ্ধ ও সুস্বাদু।' }, tags: [{ label: 'Warm', type: 'note' }] },
            { name: 'Sausage Sizzle Stack', price: '৳ 160', img: 'assets/events-banner.jpg', desc: { en: 'Sausage & Egg Sandwich — smoky sausage paired with egg.', bn: 'সসেজ অ্যান্ড এগ স্যান্ডউইচ — স্মোকি সসেজ ও এগ।' }, tags: [{ label: 'Warm', type: 'note' }] },
            { name: 'Creamy Sausage Twirls', price: '৳ 240', img: 'assets/events-banner.jpg', desc: { en: 'Creamy Sausage Pasta — comforting pasta tossed in rich cream sauce.', bn: 'ক্রিমি সসেজ পাস্তা — ঘন ক্রিম সসে রান্না করা পাস্তা।' }, tags: [{ label: 'Signature', type: 'best' }, { label: 'Warm', type: 'note' }] },
            { name: 'The Sausage Rice Melt', price: '৳ 230', img: 'assets/events-banner.jpg', desc: { en: 'Cheesy Sausage Fried Rice — savory wok-tossed rice with melted cheese.', bn: 'চিজি সসেজ ফ্রাইড রাইস — মেল্টেড চিজসহ গরম ফ্রাইড রাইস।' }, tags: [{ label: 'Warm', type: 'note' }] },
            { name: 'Bulgogi Street Bite', price: '৳ 230', img: 'assets/events-banner.jpg', desc: { en: 'Korean Bulgogi Hot Dog — sweet-savory glazed street-style delight.', bn: 'কোরিয়ান বুলগোগি হট ডগ — স্পেশাল কোরিয়ান ফ্লেভার।' }, tags: [{ label: 'Signature', type: 'best' }, { label: 'Warm', type: 'note' }] },
            { name: 'The Cheese Stack', price: '৳ 270', img: 'assets/events-banner.jpg', desc: { en: 'Cheese Burger — juicy patty layered with melted cheddar and house sauce.', bn: 'চিজ বার্গার — জুসি প্যাটি ও মেল্টেড চিজ।' }, tags: [{ label: 'Warm', type: 'note' }] },
            { name: 'The Double Cheese Stack', price: '৳ 350', img: 'assets/events-banner.jpg', desc: { en: 'Double Cheese Burger — double patties, double cheese, maximum satisfaction.', bn: 'ডাবল চিজ বার্গার — ডাবল প্যাটি ও ডাবল চিজের দারুণ স্বাদ।' }, tags: [{ label: 'Signature', type: 'best' }, { label: 'Warm', type: 'note' }] }
          ]
        }
      ]
    },
    pearl: {
      heading: {
        en: '<span class="serif-italic">Chewy Pearls. Creamy Swirls.</span> THE PEARL CHAPTERS',
        bn: '<span class="serif-italic">বোবা পার্লস ও ক্রিমি স্বাদ।</span> দ্য পার্ল চ্যাপ্টার্স'
      },
      desc: {
        en: 'Our signature Cox’s Bazar boba collection—layered with brown sugar pearls, matcha clouds, strawberry milk, and house espresso.',
        bn: 'আমাদের সিগনেচার বোবা কালেকশন—ব্রাউন সুগার পার্লস, ম্যাচা ক্লাউড, স্ট্রবেরি মিল্ক আর কফি বোবা।'
      },
      categories: [
        {
          title: { en: 'SIGNATURE BOBA & PEARLS', bn: 'সিগনেচার বোবা ড্রিংকস' },
          items: [
            { name: 'Pink Matcha Cloud', price: '৳ 270', img: 'assets/story-pastries.jpg', desc: { en: 'Dreamy strawberry-cream cloud layered with ceremonial matcha and chewy pearls.', bn: 'স্ট্রবেরি ক্রিম, ম্যাচা আর চুই বোবা পার্লসের চমৎকার লেয়ার।' }, tags: [{ label: 'Signature', type: 'best' }, { label: 'Cold / Iced', type: 'note' }] },
            { name: 'Verse Dirty Boba', price: '৳ 250', img: 'assets/hero-cafe.jpg', desc: { en: 'House specialty dirty boba swirled with brown sugar syrup and creamy milk.', bn: 'ব্রাউন সুগার ও ক্রিমি দুধে তৈরি আমাদের স্পেশাল ডার্টি বোবা।' }, tags: [{ label: 'Signature', type: 'best' }, { label: 'Cold / Iced', type: 'note' }] },
            { name: 'Brown Sugar Swirl', price: '৳ 240', img: 'assets/hero-cafe.jpg', desc: { en: 'Caramelized brown sugar pearls cascaded through chilled fresh milk.', bn: 'ক্যারামেলাইজড ব্রাউন সুগার পার্লস ও ঠান্ডা দুধের ক্লাসিক বোবা।' }, tags: [{ label: 'Cold / Iced', type: 'note' }] },
            { name: 'Strawberry Milk Pop', price: '৳ 220', img: 'assets/story-pastries.jpg', desc: { en: 'Sweet strawberry milk bursting with playful boba pearls.', bn: 'মিষ্টি স্ট্রবেরি মিল্ক ও মজাদার বোবা পার্লস।' }, tags: [{ label: 'Cold / Iced', type: 'note' }] },
            { name: 'Choco Boba Bliss', price: '৳ 230', img: 'assets/events-banner.jpg', desc: { en: 'Velvety chilled chocolate milk paired with chewy brown sugar pearls.', bn: 'ক্রিমি চকলেট মিল্ক ও ব্রাউন সুগার বোবা পার্লস।' }, tags: [{ label: 'Cold / Iced', type: 'note' }] },
            { name: 'Verse Coffee Boba', price: '৳ 250', img: 'assets/hero-cafe.jpg', desc: { en: 'Signature Beans & Verse iced coffee elevated with chewy tapioca pearls.', bn: 'Beans & Verse-এর আইসড কফি ও ট্যাপিওকা বোবা পার্লস।' }, tags: [{ label: 'Signature', type: 'best' }, { label: 'Cold / Iced', type: 'note' }] }
          ]
        }
      ]
    }
  };

  /* ------------------------------------------------------------------------
     4. Language Switching Engine
     ------------------------------------------------------------------------ */
  const langButtons = document.querySelectorAll('.lang-btn');

  function applyLanguage(lang) {
    currentLang = lang;
    document.body.classList.toggle('lang-bn', lang === 'bn');
    document.documentElement.lang = lang;

    langButtons.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.lang === lang);
    });

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (i18n[lang][key]) el.textContent = i18n[lang][key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (i18n[lang][key]) el.innerHTML = i18n[lang][key];
    });

    renderStoryText();
    renderMenu(activeMenuTab);
    if (typeof renderTray === 'function') renderTray();
    if (typeof renderVerse === 'function') renderVerse(false);
    if (ratingTicker) {
      ratingTicker.textContent = ratingStates[ratingIdx][currentLang];
    }
  }

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  /* ------------------------------------------------------------------------
     5. Adaptive Header Theme on Scroll (Fixes Madie's Contrast Overlap!)
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById('siteHeader');
  const themedSections = document.querySelectorAll('[data-header-theme]');

  function updateHeaderTheme() {
    const probeY = 48;
    let theme = 'dark';
    themedSections.forEach((sec) => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= probeY && rect.bottom > probeY) {
        theme = sec.getAttribute('data-header-theme');
      }
    });
    siteHeader.classList.toggle('is-light', theme === 'light');
  }

  window.addEventListener('scroll', updateHeaderTheme, { passive: true });
  updateHeaderTheme();

  /* ------------------------------------------------------------------------
     6. Hero Rating Ticker
     ------------------------------------------------------------------------ */
  const ratingTicker = document.getElementById('ratingTicker');
  const ratingStates = [
    { en: '4.9 · 248 reviews', bn: '৪.৯ · ২৪৮+ রিভিউ' },
    { en: "4.9 · Top Café in Cox's Bazar", bn: '৪.৯ · কক্সবাজারের সেরা ক্যাফে' }
  ];
  let ratingIdx = 0;
  setInterval(() => {
    ratingIdx = (ratingIdx + 1) % ratingStates.length;
    if (ratingTicker) {
      ratingTicker.textContent = ratingStates[ratingIdx][currentLang];
    }
  }, 4200);

  /* ------------------------------------------------------------------------
     7. Full-Screen Navigation Drawer + Live Cox's Bazar Clock
     ------------------------------------------------------------------------ */
  const navDrawer = document.getElementById('navDrawer');
  const openDrawerBtn = document.getElementById('openDrawerBtn');
  const closeDrawerBtn = document.getElementById('closeDrawerBtn');

  function toggleDrawer(open) {
    navDrawer.classList.toggle('is-open', open);
    navDrawer.setAttribute('aria-hidden', String(!open));
    openDrawerBtn.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('no-scroll', open);
    document.body.classList.toggle('drawer-open', open);
  }

  openDrawerBtn.addEventListener('click', () => toggleDrawer(true));
  closeDrawerBtn.addEventListener('click', () => toggleDrawer(false));
  document.querySelectorAll('.drawer-nav-link').forEach((link) => {
    link.addEventListener('click', () => toggleDrawer(false));
  });

  function updateLiveClock() {
    const el = document.getElementById('liveClockWeather');
    if (!el) return;
    try {
      const now = new Date();
      const timeStr = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Dhaka',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      }).format(now);
      el.textContent = `IT IS ${timeStr} · 26°C SEA BREEZE IN COX'S BAZAR`;
    } catch {
      el.textContent = "OPEN DAILY · SEA BREEZE IN COX'S BAZAR";
    }
  }
  updateLiveClock();
  setInterval(updateLiveClock, 30000);

  /* ------------------------------------------------------------------------
     8. Draggable & Clickable Story Card-Stack Carousel
     ------------------------------------------------------------------------ */
  const deckEl = document.getElementById('cardDeck');
  const cards = Array.from(deckEl.querySelectorAll('.deck-card'));
  const storyQuote = document.getElementById('storyQuote');
  const storySub = document.getElementById('storySub');
  const storyCounter = document.getElementById('storyCounter');
  let activeCardIndex = 0;

  function renderStoryText() {
    const slide = storySlides[currentLang][activeCardIndex];
    storyQuote.textContent = slide.quote;
    storySub.textContent = slide.sub;
    storyCounter.textContent = `0${activeCardIndex + 1} / 0${cards.length}`;
  }

  function updateDeckPositions() {
    const total = cards.length;
    cards.forEach((card, idx) => {
      const pos = (idx - activeCardIndex + total) % total;
      card.setAttribute('data-pos', String(pos));
      card.style.transform = '';
    });
    renderStoryText();
  }

  function nextCard() {
    activeCardIndex = (activeCardIndex + 1) % cards.length;
    updateDeckPositions();
  }

  function prevCard() {
    activeCardIndex = (activeCardIndex - 1 + cards.length) % cards.length;
    updateDeckPositions();
  }

  document.getElementById('nextCardBtn').addEventListener('click', nextCard);
  document.getElementById('prevCardBtn').addEventListener('click', prevCard);

  // Pointer drag interaction for the top card
  let dragStartX = 0;
  let dragging = false;
  let dragDeltaX = 0;

  deckEl.addEventListener('pointerdown', (e) => {
    dragging = true;
    dragStartX = e.clientX;
    dragDeltaX = 0;
    deckEl.setPointerCapture(e.pointerId);
  });

  deckEl.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    dragDeltaX = e.clientX - dragStartX;
    const topCard = cards[activeCardIndex];
    topCard.style.transition = 'none';
    topCard.style.transform = `translate(${dragDeltaX}px, ${Math.abs(dragDeltaX) * 0.08}px) rotate(${dragDeltaX * 0.05}deg)`;
  });

  function finishDrag() {
    if (!dragging) return;
    dragging = false;
    const topCard = cards[activeCardIndex];
    topCard.style.transition = '';
    if (Math.abs(dragDeltaX) > 70) {
      if (dragDeltaX < 0) nextCard();
      else prevCard();
    } else if (Math.abs(dragDeltaX) < 8) {
      nextCard();
    } else {
      topCard.style.transform = '';
    }
  }

  deckEl.addEventListener('pointerup', finishDrag);
  deckEl.addEventListener('pointercancel', finishDrag);

  /* ------------------------------------------------------------------------
     9. Interactive Menu Tabs, Filter Chips, Live Search, Tasting Modal & Tray
     ------------------------------------------------------------------------ */
  const menuContainer = document.getElementById('menuContainer');
  const menuDynamicHeading = document.getElementById('menuDynamicHeading');
  const menuDynamicDesc = document.getElementById('menuDynamicDesc');
  const menuTabs = document.querySelectorAll('.menu-tab');
  const filterChips = document.querySelectorAll('.filter-chip');
  const menuSearchInput = document.getElementById('menuSearchInput');

  let activeMenuTab = 'caffeine';
  let activeMenuFilter = 'all';
  let menuSearchQuery = '';
  let trayItems = [];
  let trayMode = 'Dine-In';
  let lastOrderPayload = '';

  function getItemQtyInTray(itemName) {
    return trayItems.filter((t) => t.name === itemName).reduce((sum, t) => sum + t.qty, 0);
  }

  function parsePrice(priceStr) {
    return parseInt(String(priceStr).replace(/[^\d]/g, ''), 10) || 0;
  }

  function itemMatchesFilter(item) {
    const tagsStr = item.tags.map((t) => t.label.toLowerCase()).join(' ');
    const textStr = `${item.name} ${item.desc.en} ${item.desc.bn} ${tagsStr}`.toLowerCase();

    if (menuSearchQuery && !textStr.includes(menuSearchQuery)) return false;
    if (activeMenuFilter === 'best') {
      return item.tags.some((t) => t.type === 'best');
    }
    if (activeMenuFilter === 'warm') {
      return tagsStr.includes('warm');
    }
    if (activeMenuFilter === 'iced') {
      return /iced|cold/i.test(tagsStr) || /iced|cold|boba|milkshake|soda|juice/i.test(textStr);
    }
    return true;
  }

  function getFlavorProfile(name) {
    const n = name.toLowerCase();
    if (n.includes('cortado') || n.includes('cold brew') || n.includes('espresso')) return { intensity: 88, sweetness: 35 };
    if (n.includes('caramel') || n.includes('mocha') || n.includes('cinnamon')) return { intensity: 68, sweetness: 80 };
    if (n.includes('matcha') || n.includes('v60') || n.includes('chai')) return { intensity: 72, sweetness: 56 };
    if (n.includes('cheesecake') || n.includes('croissant') || n.includes('chocolat')) return { intensity: 52, sweetness: 78 };
    return { intensity: 65, sweetness: 50 };
  }

  function renderMenu(tabKey) {
    activeMenuTab = tabKey;
    const data = menuData[tabKey];
    menuDynamicHeading.innerHTML = data.heading[currentLang];
    menuDynamicDesc.textContent = data.desc[currentLang];

    menuTabs.forEach((btn) => {
      const isActive = btn.dataset.tab === tabKey;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });

    // When searching, search across ALL 5 chapters; otherwise show the active chapter
    const chaptersToRender = menuSearchQuery ? Object.keys(menuData) : [tabKey];

    const renderedCats = chaptersToRender
      .flatMap((cKey) =>
        menuData[cKey].categories.map((cat, catIdx) => {
          const filtered = cat.items.filter(itemMatchesFilter);
          if (!filtered.length) return '';
          const count = String(filtered.length).padStart(2, '0');
          const itemsHtml = filtered
            .map((item) => {
              const origIdx = cat.items.indexOf(item);
              const qtyInTray = getItemQtyInTray(item.name);
              const actionHtml =
                qtyInTray > 0
                  ? `<div class="card-stepper" data-card-stepper="1">
                       <button type="button" data-card-dec="1" aria-label="Remove one ${item.name}">&minus;</button>
                       <span>${qtyInTray}</span>
                       <button type="button" data-card-inc="1" aria-label="Add one more ${item.name}">+</button>
                     </div>`
                  : `<button type="button" class="menu-add-pill" data-quick-add="1" aria-label="Add ${item.name} to order">+ ${
                      currentLang === 'bn' ? 'যোগ' : 'ADD'
                    }</button>`;
              return `
          <article class="menu-item${qtyInTray > 0 ? ' in-tray' : ''}" data-tab="${cKey}" data-cat="${catIdx}" data-idx="${origIdx}">
            <div class="menu-item__thumb">
              <img src="${item.img}" alt="${item.name}" loading="lazy" />
            </div>
            <div>
              <div class="menu-item__top">
                <h4 class="menu-item__name">${item.name}</h4>
                <span class="menu-item__price">${item.price}</span>
              </div>
              <p class="menu-item__desc">${item.desc[currentLang]}</p>
              <div class="menu-item__bottom">
                <div class="menu-item__tags">
                  ${item.tags
                    .map(
                      (t) =>
                        `<span class="tag ${t.type === 'best' ? 'tag--best' : 'tag--note'}">${t.label}</span>`
                    )
                    .join('')}
                </div>
                ${actionHtml}
              </div>
            </div>
          </article>
        `;
            })
            .join('');

          return `
        <div class="menu-category">
          <div class="menu-category__bar">
            <h3 class="menu-category__title">${cat.title[currentLang]}</h3>
            <span class="menu-category__rule" aria-hidden="true"></span>
            <span class="menu-category__count">${count}</span>
          </div>
          <div class="menu-grid">${itemsHtml}</div>
        </div>
      `;
        })
      )
      .filter(Boolean)
      .join('');

    menuContainer.innerHTML =
      renderedCats ||
      `<div class="menu-empty">${
        currentLang === 'bn'
          ? 'এই ফিল্টারে কোনো আইটেম পাওয়া যায়নি—অন্য অধ্যায় বা "সবগুলো" বেছে নিন।'
          : 'No items match this filter—try "All" or another chapter.'
      }</div>`;
  }

  menuTabs.forEach((btn) => {
    btn.addEventListener('click', () => renderMenu(btn.dataset.tab));
  });

  filterChips.forEach((chip) => {
    if (chip.id === 'surpriseMeBtn') return;
    chip.addEventListener('click', () => {
      filterChips.forEach((c) => {
        if (c.id !== 'surpriseMeBtn') c.classList.remove('is-active');
      });
      chip.classList.add('is-active');
      activeMenuFilter = chip.dataset.filter;
      renderMenu(activeMenuTab);
    });
  });

  // Surprise Me / Barista's Pick Roulette
  const surpriseMeBtn = document.getElementById('surpriseMeBtn');
  if (surpriseMeBtn) {
    surpriseMeBtn.addEventListener('click', () => {
      const picks = [];
      Object.keys(menuData).forEach((tKey) => {
        menuData[tKey].categories.forEach((cat, cIdx) => {
          cat.items.forEach((item, iIdx) => {
            if (item.tags.some((t) => t.type === 'best')) {
              picks.push({ tKey, cIdx, iIdx, name: item.name });
            }
          });
        });
      });
      const pick = picks[Math.floor(Math.random() * picks.length)];
      if (!pick) return;
      renderMenu(pick.tKey);
      if (typeof showToast === 'function') {
        showToast(currentLang === 'bn' ? `বারিস্তার পছন্দ ✦ ${pick.name}` : `Barista's Pick ✦ ${pick.name}`);
      }
      openItemModal(pick.tKey, pick.cIdx, pick.iIdx);
    });
  }

  if (menuSearchInput) {
    menuSearchInput.addEventListener('input', (e) => {
      menuSearchQuery = e.target.value.trim().toLowerCase();
      renderMenu(activeMenuTab);
    });
  }

  /* Item Tasting & Customize Modal */
  const itemModal = document.getElementById('itemModal');
  const itemModalImg = document.getElementById('itemModalImg');
  const itemModalTags = document.getElementById('itemModalTags');
  const itemModalTitle = document.getElementById('itemModalTitle');
  const itemModalPrice = document.getElementById('itemModalPrice');
  const itemModalDesc = document.getElementById('itemModalDesc');
  const itemCustomGroup = document.getElementById('itemCustomGroup');
  const itemModalAddText = document.getElementById('itemModalAddText');
  const meterIntensity = document.getElementById('meterIntensity');
  const meterSweetness = document.getElementById('meterSweetness');

  let modalItem = null;
  let modalTemp = 'Hot';
  let modalMilk = 'House Milk';
  let modalExtra = 0;

  function updateItemModalPrice() {
    if (!modalItem) return;
    const total = parsePrice(modalItem.price) + modalExtra;
    itemModalPrice.textContent = `৳ ${total}`;
    itemModalAddText.textContent =
      currentLang === 'bn' ? `ট্রেতে যোগ করুন · ৳ ${total}` : `ADD TO MY TRAY · ৳ ${total}`;
  }

  function openItemModal(tabKey, catIdx, itemIdx) {
    const item = menuData[tabKey].categories[catIdx].items[itemIdx];
    modalItem = item;
    modalTemp = 'Hot';
    modalMilk = 'House Milk';
    modalExtra = 0;

    itemModalImg.src = item.img;
    itemModalImg.alt = item.name;
    itemModalTitle.textContent = item.name;
    itemModalDesc.textContent = item.desc[currentLang];
    itemModalTags.innerHTML = item.tags
      .map((t) => `<span class="tag ${t.type === 'best' ? 'tag--best' : 'tag--note'}">${t.label}</span>`)
      .join('');

    const profile = getFlavorProfile(item.name);
    meterIntensity.style.width = `${profile.intensity}%`;
    meterSweetness.style.width = `${profile.sweetness}%`;

    // Show drink customization chips on caffeine & pearl tabs
    itemCustomGroup.hidden = tabKey !== 'caffeine' && tabKey !== 'pearl';
    document.querySelectorAll('#customTempChips .chip-btn').forEach((c, i) => c.classList.toggle('is-selected', i === 0));
    document.querySelectorAll('#customMilkChips .chip-btn').forEach((c, i) => c.classList.toggle('is-selected', i === 0));

    updateItemModalPrice();
    itemModal.classList.add('is-open');
    itemModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }

  function closeItemModal() {
    itemModal.classList.remove('is-open');
    itemModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  }

  document.getElementById('closeItemModalBtn').addEventListener('click', closeItemModal);
  itemModal.addEventListener('click', (e) => {
    if (e.target === itemModal) closeItemModal();
  });

  document.querySelectorAll('#customTempChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#customTempChips .chip-btn').forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      modalTemp = btn.dataset.temp;
    });
  });

  document.querySelectorAll('#customMilkChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#customMilkChips .chip-btn').forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      modalMilk = btn.dataset.milk;
      modalExtra = parseInt(btn.dataset.extra, 10) || 0;
      updateItemModalPrice();
    });
  });

  /* Live Café Tray, Smart Pairings & Direct Order Checkout Drawer */
  const trayFab = document.getElementById('trayFab');
  const trayFabCount = document.getElementById('trayFabCount');
  const trayFabLabel = document.getElementById('trayFabLabel');
  const trayBackdrop = document.getElementById('trayBackdrop');
  const trayItemsList = document.getElementById('trayItemsList');
  const trayTotalAmount = document.getElementById('trayTotalAmount');
  const trayPairingsEl = document.getElementById('trayPairings');
  const trayPairingsList = document.getElementById('trayPairingsList');
  const trayOrderView = document.getElementById('trayOrderView');
  const trayReceiptView = document.getElementById('trayReceiptView');
  const orderLocationLabel = document.getElementById('orderLocationLabel');
  const orderLocationInput = document.getElementById('orderLocationInput');

  const pairingPool = [
    { name: 'Craft Loading Fries', price: '৳ 220', img: 'assets/events-banner.jpg', kind: 'bite' },
    { name: 'Bulgogi Street Bite', price: '৳ 230', img: 'assets/events-banner.jpg', kind: 'bite' },
    { name: 'The Caramel Prism', price: '৳ 230', img: 'assets/hero-cafe.jpg', kind: 'drink' },
    { name: 'Verse Dirty Boba', price: '৳ 250', img: 'assets/hero-cafe.jpg', kind: 'drink' }
  ];

  function bumpFab() {
    trayFab.classList.remove('is-bump');
    void trayFab.offsetWidth;
    trayFab.classList.add('is-bump');
  }

  function addToTray(item, note = '', extraPrice = 0) {
    const unitPrice = parsePrice(item.price) + extraPrice;
    const key = `${item.name}|${note}`;
    const existing = trayItems.find((t) => t.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      trayItems.push({ key, name: item.name, img: item.img, note, unitPrice, qty: 1 });
    }
    renderTray();
    renderMenu(activeMenuTab);
    bumpFab();
    if (typeof showToast === 'function') {
      showToast(currentLang === 'bn' ? `অর্ডারে যোগ হয়েছে: ${item.name}` : `Added to order: ${item.name}`);
    }
  }

  function decrementByName(itemName) {
    const idx = trayItems.findIndex((t) => t.name === itemName);
    if (idx === -1) return;
    trayItems[idx].qty -= 1;
    if (trayItems[idx].qty <= 0) trayItems.splice(idx, 1);
    renderTray();
    renderMenu(activeMenuTab);
  }

  function renderPairings() {
    if (!trayPairingsEl || !trayPairingsList) return;
    const namesInTray = new Set(trayItems.map((t) => t.name));
    const suggestions = pairingPool.filter((p) => !namesInTray.has(p.name)).slice(0, 2);
    trayPairingsEl.hidden = !suggestions.length || !trayItems.length;
    trayPairingsList.innerHTML = suggestions
      .map(
        (p) => `
      <div class="pairing-mini">
        <div>
          <div class="pairing-mini__name">${p.name}</div>
          <div class="pairing-mini__price">${p.price}</div>
        </div>
        <button type="button" class="pairing-mini__btn" data-pair-add="${p.name}">+ ${
          currentLang === 'bn' ? 'যোগ' : 'ADD'
        }</button>
      </div>
    `
      )
      .join('');
  }

  function renderTray() {
    const totalCount = trayItems.reduce((sum, i) => sum + i.qty, 0);
    const totalPrice = trayItems.reduce((sum, i) => sum + i.unitPrice * i.qty, 0);

    trayFab.hidden = totalCount === 0;
    trayFabCount.textContent = String(totalCount);
    trayFabLabel.textContent =
      currentLang === 'bn' ? `${totalCount}টি আইটেম · ৳ ${totalPrice}` : `${totalCount} ${totalCount === 1 ? 'ITEM' : 'ITEMS'} · ৳ ${totalPrice}`;
    trayTotalAmount.textContent = `৳ ${totalPrice}`;
    renderPairings();

    if (!trayItems.length) {
      trayItemsList.innerHTML = `<p style="color: var(--ink-500); text-align: center; margin: 28px 0;">${
        currentLang === 'bn' ? 'আপনার অর্ডার ট্রে এখন খালি।' : 'Your café tray is empty.'
      }</p>`;
      return;
    }

    trayItemsList.innerHTML = trayItems
      .map(
        (t, idx) => `
      <div class="tray-row">
        <img src="${t.img}" alt="${t.name}" />
        <div>
          <div class="tray-row__name">${t.name}</div>
          <div class="tray-row__meta">${t.note ? `${t.note} · ` : ''}৳ ${t.unitPrice}</div>
        </div>
        <div class="tray-qty">
          <button type="button" data-tray-dec="${idx}" aria-label="Decrease quantity">&minus;</button>
          <span>${t.qty}</span>
          <button type="button" data-tray-inc="${idx}" aria-label="Increase quantity">+</button>
        </div>
      </div>
    `
      )
      .join('');
  }

  function toggleTray(open) {
    if (open) {
      trayOrderView.hidden = false;
      trayReceiptView.hidden = true;
    }
    trayBackdrop.classList.toggle('is-open', open);
    trayBackdrop.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('no-scroll', open);
  }

  function buildOrderMessage(orderId = '') {
    const totalPrice = trayItems.reduce((sum, i) => sum + i.unitPrice * i.qty, 0);
    const name = (document.getElementById('orderCustomerName')?.value || '').trim() || 'Guest';
    const phone = (document.getElementById('orderCustomerPhone')?.value || '').trim();
    const loc = (orderLocationInput?.value || '').trim();
    const note = (document.getElementById('orderBaristaNote')?.value || '').trim();
    const lines = trayItems.map((i) => `• ${i.qty}x ${i.name}${i.note ? ` (${i.note})` : ''} — ৳${i.unitPrice * i.qty}`);
    return [
      `Hello Beans & Verse Cox's Bazar!${orderId ? ` (${orderId})` : ''}`,
      `Mode: ${trayMode}${loc ? ` (${loc})` : ''}`,
      `Name: ${name}${phone ? ` · ${phone}` : ''}`,
      '',
      ...lines,
      '',
      note ? `Barista Note: ${note}` : '',
      `Total Payable: ৳${totalPrice}`
    ]
      .filter(Boolean)
      .join('\n');
  }

  trayFab.addEventListener('click', () => toggleTray(true));
  document.getElementById('closeTrayBtn').addEventListener('click', () => toggleTray(false));
  trayBackdrop.addEventListener('click', (e) => {
    if (e.target === trayBackdrop) toggleTray(false);
  });

  trayItemsList.addEventListener('click', (e) => {
    const dec = e.target.closest('[data-tray-dec]');
    const inc = e.target.closest('[data-tray-inc]');
    if (dec) {
      const i = Number(dec.dataset.trayDec);
      trayItems[i].qty -= 1;
      if (trayItems[i].qty <= 0) trayItems.splice(i, 1);
      renderTray();
      renderMenu(activeMenuTab);
    } else if (inc) {
      const i = Number(inc.dataset.trayInc);
      trayItems[i].qty += 1;
      renderTray();
      renderMenu(activeMenuTab);
    }
  });

  if (trayPairingsList) {
    trayPairingsList.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-pair-add]');
      if (!btn) return;
      const item = pairingPool.find((p) => p.name === btn.dataset.pairAdd);
      if (item) addToTray(item);
    });
  }

  document.querySelectorAll('.tray-mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tray-mode-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      trayMode = btn.dataset.mode;
      if (trayMode === 'Dine-In') {
        orderLocationLabel.textContent = currentLang === 'bn' ? 'টেবিল নম্বর / সিট' : 'TABLE NUMBER / SEAT';
        orderLocationInput.placeholder = 'e.g. Table 04 / Window Nook';
      } else if (trayMode === 'Pickup') {
        orderLocationLabel.textContent = currentLang === 'bn' ? 'পিকআপের সময়' : 'PICKUP TIME';
        orderLocationInput.placeholder = 'e.g. In 15 mins / 6:30 PM';
      } else {
        orderLocationLabel.textContent = currentLang === 'bn' ? 'কক্সবাজারের ঠিকানা / হোটেল' : "HOTEL / ADDRESS IN COX'S BAZAR";
        orderLocationInput.placeholder = 'e.g. Sayeman Beach Resort, Room 302';
      }
    });
  });

  document.getElementById('trayDirectOrderBtn').addEventListener('click', () => {
    if (!trayItems.length) return;
    const orderId = `#BV-${Math.floor(1000 + Math.random() * 9000)}`;
    const totalPrice = trayItems.reduce((sum, i) => sum + i.unitPrice * i.qty, 0);
    const name = (document.getElementById('orderCustomerName')?.value || '').trim() || (currentLang === 'bn' ? 'অতিথি' : 'Guest');
    const loc = (orderLocationInput?.value || '').trim();
    lastOrderPayload = buildOrderMessage(orderId);

    document.getElementById('receiptOrderId').textContent = `ORDER ${orderId} · ${trayMode.toUpperCase()}`;
    document.getElementById('receiptMeta').textContent =
      currentLang === 'bn'
        ? `ধন্যবাদ ${name}! আপনার অর্ডারটি বারিস্তার কাছে পৌঁছে গেছে (${loc || trayMode})। আনুমানিক সময়: ১০–১৫ মিনিট।`
        : `Thank you, ${name}! Your order is queued with our barista (${loc || trayMode}). Estimated prep: 10–15 mins.`;

    document.getElementById('receiptItems').innerHTML = `
      ${trayItems
        .map(
          (i) =>
            `<div class="receipt-line"><span>${i.qty}x ${i.name}${i.note ? ` (${i.note})` : ''}</span><strong>৳ ${
              i.unitPrice * i.qty
            }</strong></div>`
        )
        .join('')}
      <div class="receipt-line receipt-line--total"><span>${currentLang === 'bn' ? 'মোট বিল' : 'TOTAL'}</span><span>৳ ${totalPrice}</span></div>
    `;

    trayOrderView.hidden = true;
    trayReceiptView.hidden = false;
  });

  document.getElementById('trayWhatsappBtn').addEventListener('click', () => {
    if (!trayItems.length) return;
    window.open(`https://wa.me/8801711004829?text=${encodeURIComponent(buildOrderMessage())}`, '_blank', 'noopener');
  });

  document.getElementById('receiptWhatsappBtn').addEventListener('click', () => {
    if (!lastOrderPayload) return;
    window.open(`https://wa.me/8801711004829?text=${encodeURIComponent(lastOrderPayload)}`, '_blank', 'noopener');
  });

  document.getElementById('receiptNewOrderBtn').addEventListener('click', () => {
    trayItems = [];
    renderTray();
    renderMenu(activeMenuTab);
    toggleTray(false);
  });

  // Event delegation on menu cards (Click card -> Tasting Modal, + ADD / Stepper -> Instant Order Update)
  menuContainer.addEventListener('click', (e) => {
    const card = e.target.closest('.menu-item');
    if (!card) return;
    const tabKey = card.dataset.tab;
    const catIdx = Number(card.dataset.cat);
    const itemIdx = Number(card.dataset.idx);
    const item = menuData[tabKey].categories[catIdx].items[itemIdx];

    if (e.target.closest('[data-quick-add]') || e.target.closest('[data-card-inc]')) {
      e.stopPropagation();
      addToTray(item);
    } else if (e.target.closest('[data-card-dec]')) {
      e.stopPropagation();
      decrementByName(item.name);
    } else if (e.target.closest('[data-card-stepper]')) {
      e.stopPropagation();
    } else {
      openItemModal(tabKey, catIdx, itemIdx);
    }
  });

  document.getElementById('itemModalAddBtn').addEventListener('click', () => {
    if (!modalItem) return;
    const note = itemCustomGroup.hidden ? '' : `${modalTemp}, ${modalMilk}`;
    addToTray(modalItem, note, modalExtra);
    closeItemModal();
  });

  renderMenu('caffeine');
  renderTray();

  /* ------------------------------------------------------------------------
     10. Interactive Cox's Bazar Map Zoom & Pan
     ------------------------------------------------------------------------ */
  const mapCanvas = document.getElementById('mapCanvas');
  const mapViewport = document.getElementById('mapViewport');
  let mapScale = 1;
  let mapX = 0;
  let mapY = 0;

  function applyMapTransform() {
    mapCanvas.style.transform = `translate(${mapX}px, ${mapY}px) scale(${mapScale})`;
  }

  document.getElementById('mapZoomIn').addEventListener('click', () => {
    mapScale = Math.min(2.2, +(mapScale + 0.25).toFixed(2));
    applyMapTransform();
  });

  document.getElementById('mapZoomOut').addEventListener('click', () => {
    mapScale = Math.max(0.9, +(mapScale - 0.25).toFixed(2));
    if (mapScale <= 1) {
      mapX = 0;
      mapY = 0;
    }
    applyMapTransform();
  });

  document.getElementById('mapReset').addEventListener('click', () => {
    mapScale = 1;
    mapX = 0;
    mapY = 0;
    applyMapTransform();
  });

  let mapDragging = false;
  let mapStartX = 0;
  let mapStartY = 0;

  mapViewport.addEventListener('pointerdown', (e) => {
    mapDragging = true;
    mapStartX = e.clientX - mapX;
    mapStartY = e.clientY - mapY;
    mapCanvas.style.transition = 'none';
  });

  window.addEventListener('pointermove', (e) => {
    if (!mapDragging) return;
    mapX = Math.max(-140, Math.min(140, e.clientX - mapStartX));
    mapY = Math.max(-100, Math.min(100, e.clientY - mapStartY));
    applyMapTransform();
  });

  window.addEventListener('pointerup', () => {
    if (!mapDragging) return;
    mapDragging = false;
    mapCanvas.style.transition = '';
  });

  /* ------------------------------------------------------------------------
     11. 2-Step Events & Table Booking Modal
     ------------------------------------------------------------------------ */
  const eventModal = document.getElementById('eventModal');
  const step1 = document.getElementById('modalStep1');
  const step2 = document.getElementById('modalStep2');
  const successView = document.getElementById('modalSuccess');
  const progressFill = document.getElementById('modalProgressFill');
  const stepLabel = document.getElementById('modalStepLabel');
  const bookingForm = document.getElementById('bookingForm');
  let selectedEventType = 'Table Reservation';

  // Default preferred date to tomorrow
  const dateInput = document.getElementById('eventDate');
  const tomorrow = new Date(Date.now() + 86400000);
  dateInput.value = tomorrow.toISOString().split('T')[0];

  function openModal() {
    step1.hidden = false;
    step2.hidden = true;
    successView.hidden = true;
    progressFill.style.width = '50%';
    stepLabel.textContent = currentLang === 'bn' ? 'ধাপ ১ / ২ · আপনার আয়োজন' : 'STEP 1 OF 2 · YOUR GATHERING';
    eventModal.classList.add('is-open');
    eventModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }

  function closeModal() {
    eventModal.classList.remove('is-open');
    eventModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  }

  document.getElementById('openEventModalBtn').addEventListener('click', openModal);
  document.getElementById('headerBookBtn').addEventListener('click', openModal);
  document.getElementById('visitBookBtn').addEventListener('click', openModal);
  document.getElementById('closeModalBtn').addEventListener('click', closeModal);
  document.getElementById('modalDoneClose').addEventListener('click', closeModal);

  eventModal.addEventListener('click', (e) => {
    if (e.target === eventModal) closeModal();
  });

  document.querySelectorAll('#eventTypeChips .chip-btn').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('#eventTypeChips .chip-btn').forEach((c) => c.classList.remove('is-selected'));
      chip.classList.add('is-selected');
      selectedEventType = chip.dataset.value;
    });
  });

  document.getElementById('modalNextBtn').addEventListener('click', () => {
    step1.hidden = true;
    step2.hidden = false;
    progressFill.style.width = '100%';
    stepLabel.textContent = currentLang === 'bn' ? 'ধাপ ২ / ২ · যোগাযোগের তথ্য' : 'STEP 2 OF 2 · CONTACT DETAILS';
  });

  document.getElementById('modalBackBtn').addEventListener('click', () => {
    step2.hidden = true;
    step1.hidden = false;
    progressFill.style.width = '50%';
    stepLabel.textContent = currentLang === 'bn' ? 'ধাপ ১ / ২ · আপনার আয়োজন' : 'STEP 1 OF 2 · YOUR GATHERING';
  });

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('guestName').value.trim();
    const guests = document.getElementById('guestCount').value;
    const date = document.getElementById('eventDate').value;
    step2.hidden = true;
    successView.hidden = false;
    stepLabel.textContent = currentLang === 'bn' ? 'নিশ্চিত হয়েছে' : 'CONFIRMED';
    document.getElementById('modalSummary').textContent =
      currentLang === 'bn'
        ? `ধন্যবাদ ${name}! ${date} তারিখে ${guests} জন অতিথির জন্য আপনার "${selectedEventType}" অনুরোধ আমরা পেয়েছি। শীঘ্রই হোয়াটসঅ্যাপে যোগাযোগ করব।`
        : `Thank you, ${name}! We've received your "${selectedEventType}" request for ${guests} guests on ${date}. Our Cox's Bazar team will confirm on WhatsApp shortly.`;
  });

  // Escape key closes drawer, modals, or tray
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      toggleDrawer(false);
      closeModal();
      closeItemModal();
      toggleTray(false);
    }
  });

  /* ------------------------------------------------------------------------
     12. Scroll Reveal Observer (also handles direct hash jumps cleanly)
     ------------------------------------------------------------------------ */
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: '0px 0px -20px 0px' }
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  function revealVisibleNow() {
    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 60 && rect.bottom > -60) {
        el.classList.add('is-visible');
      }
    });
  }
  window.addEventListener('hashchange', () => setTimeout(revealVisibleNow, 120));
  window.addEventListener('scroll', revealVisibleNow, { passive: true });
  revealVisibleNow();

  /* ------------------------------------------------------------------------
     13. AWWWARDS WOW: Velvet Curtain Preloader
     ------------------------------------------------------------------------ */
  const preloader = document.getElementById('preloader');
  const preloaderBar = document.getElementById('preloaderBar');
  if (preloader && preloaderBar) {
    requestAnimationFrame(() => {
      preloaderBar.style.width = '100%';
    });
    setTimeout(() => {
      preloader.classList.add('is-done');
    }, 680);
  }

  /* ------------------------------------------------------------------------
     14. AWWWARDS WOW: Reading Progress Bar & Hero Parallax
     ------------------------------------------------------------------------ */
  const scrollProgress = document.getElementById('scrollProgress');
  const heroParallaxBg = document.getElementById('heroParallaxBg');

  function updateScrollEffects() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgress && docHeight > 0) {
      scrollProgress.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
    }
    if (heroParallaxBg && scrollTop < window.innerHeight * 1.2) {
      heroParallaxBg.style.transform = `translate3d(0, ${scrollTop * 0.16}px, 0) scale(1.04)`;
    }
  }
  window.addEventListener('scroll', updateScrollEffects, { passive: true });
  updateScrollEffects();

  /* ------------------------------------------------------------------------
     15. AWWWARDS WOW: Ambient Golden-Hour Floating Motes Canvas in Hero
     ------------------------------------------------------------------------ */
  const motesCanvas = document.getElementById('heroMotes');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (motesCanvas && !reducedMotion) {
    const ctx = motesCanvas.getContext('2d');
    let mw = 0;
    let mh = 0;
    const motes = Array.from({ length: 28 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.9 + Math.random() * 2.1,
      vy: 0.00018 + Math.random() * 0.00035,
      vx: (Math.random() - 0.5) * 0.00015,
      a: 0.14 + Math.random() * 0.32
    }));

    function resizeMotes() {
      mw = motesCanvas.width = motesCanvas.offsetWidth;
      mh = motesCanvas.height = motesCanvas.offsetHeight;
    }
    resizeMotes();
    window.addEventListener('resize', resizeMotes);

    function drawMotes() {
      if (window.scrollY < mh + 120) {
        ctx.clearRect(0, 0, mw, mh);
        motes.forEach((m) => {
          m.y -= m.vy;
          m.x += m.vx;
          if (m.y < -0.02) {
            m.y = 1.02;
            m.x = Math.random();
          }
          if (m.x < 0) m.x = 1;
          if (m.x > 1) m.x = 0;
          ctx.beginPath();
          ctx.arc(m.x * mw, m.y * mh, m.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(242, 190, 146, ${m.a})`;
          ctx.fill();
        });
      }
      requestAnimationFrame(drawMotes);
    }
    requestAnimationFrame(drawMotes);
  }

  /* ------------------------------------------------------------------------
     16. AWWWARDS WOW: Interactive "Verse of the Cup" Mood & Poetry Pairing
     ------------------------------------------------------------------------ */
  const verseLibrary = {
    sunrise: [
      {
        en: '“Salt on the wind, steam on the glass—every quiet morning writes the first line before the tide arrives.”',
        bn: '“হাওয়ায় নোনা গন্ধ, কাঁচের কাপে ধোঁয়া—ঢেউ আসার আগেই শান্ত সকাল লিখে দেয় প্রথম পঙক্তি।”',
        brew: { en: 'The Caramel Prism · ৳ 230', bn: 'দ্য ক্যারামেল প্রিজম · ৳ ২৩০' }
      },
      {
        en: '“Begin before the shoreline wakes: bold espresso, one open page, and golden light on walnut wood.”',
        bn: '“সৈকত জেগে ওঠার আগেই শুরু হোক—বোল্ড এস্প্রেসো, খোলা বই আর কাঠের টেবিলে সোনালি রোদ।”',
        brew: { en: 'Spanish Affair · ৳ 210', bn: 'স্প্যানিশ অ্যাফেয়ার · ৳ ২১০' }
      }
    ],
    rain: [
      {
        en: '“Let the monsoon tap its rhythm on the windowpane while warm hazelnut and cocoa keep the afternoon cozy.”',
        bn: '“জানালার কাঁচে বৃষ্টির ছন্দ বাজুক, আর হ্যাজেলনাট ও কোকোর উষ্ণতায় জমে থাকুক অলস দুপুর।”',
        brew: { en: 'Hazelicious · ৳ 210', bn: 'হ্যাজেলিশাস · ৳ ২১০' }
      },
      {
        en: '“Rain turns strangers into readers—a warm mocha in one hand, a dog-eared chapter in the other.”',
        bn: '“বৃষ্টি অচেনাদের পাঠক বানায়—এক হাতে গরম মোকা, অন্য হাতে প্রিয় বইয়ের পাতা।”',
        brew: { en: 'Cocoa Fiction · ৳ 220', bn: 'কোকো ফিকশন · ৳ ২২০' }
      }
    ],
    golden: [
      {
        en: '“When the Bay of Bengal turns to amber, stay for one more sip and let the horizon finish your sentence.”',
        bn: '“বঙ্গোপসাগর যখন অ্যাম্বার রঙে রাঙে, আরেক চুমুক কফির জন্য থামুন—দিগন্তই শেষ করুক আপনার বাক্য।”',
        brew: { en: 'Matcha Eclipse · ৳ 250', bn: 'ম্যাচা ইক্লিপস · ৳ ২৫০' }
      },
      {
        en: '“Between the last wave and the first lamp, stories taste sweeter beside chewy pearls and sea breeze.”',
        bn: '“শেষ ঢেউ আর প্রথম আলোর মাঝে, বোবা পার্লস আর সমুদ্রের হাওয়ায় গল্পগুলো আরও মধুর লাগে।”',
        brew: { en: 'Pink Matcha Cloud · ৳ 270', bn: 'পিঙ্ক ম্যাচা ক্লাউড · ৳ ২৭০' }
      }
    ],
    night: [
      {
        en: '“Some chapters only speak after dusk—when the espresso bar hums softly and notebooks stay open past ten.”',
        bn: '“কিছু অধ্যায় শুধু সন্ধ্যার পরই কথা বলে—যখন ক্যাফের আলো নরম হয় আর নোটবুক খোলা থাকে রাত পর্যন্ত।”',
        brew: { en: 'Iced Poetry · ৳ 190', bn: 'আইসড পোয়েট্রি · ৳ ১৯০' }
      },
      {
        en: '“Leave a verse on the table before you go; tomorrow a traveler will read it over their morning cup.”',
        bn: '“যাওয়ার আগে টেবিলের ডায়েরিতে দুটি লাইন রেখে যান; কাল সকালে কোনো ভ্রমণকারী কফির সাথে তা পড়বে।”',
        brew: { en: 'Verse Dirty Boba · ৳ 250', bn: 'ভার্স ডার্টি বোবা · ৳ ২৫০' }
      }
    ]
  };

  let activeMood = 'sunrise';
  let activeVerseIdx = 0;
  const versePoemEl = document.getElementById('versePoem');
  const verseBrewEl = document.getElementById('verseBrew');
  const toastEl = document.getElementById('toast');

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-shown');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.remove('is-shown'), 2400);
  }

  function renderVerse(animate = true) {
    if (!versePoemEl || !verseBrewEl) return;
    const list = verseLibrary[activeMood];
    const entry = list[activeVerseIdx % list.length];
    if (animate) {
      versePoemEl.classList.add('is-fading');
      setTimeout(() => {
        versePoemEl.textContent = entry[currentLang];
        verseBrewEl.textContent = entry.brew[currentLang];
        versePoemEl.classList.remove('is-fading');
      }, 210);
    } else {
      versePoemEl.textContent = entry[currentLang];
      verseBrewEl.textContent = entry.brew[currentLang];
    }
  }

  document.querySelectorAll('.mood-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.mood-pill').forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');
      activeMood = pill.dataset.mood;
      activeVerseIdx = 0;
      renderVerse(true);
    });
  });

  const nextVerseBtn = document.getElementById('nextVerseBtn');
  if (nextVerseBtn) {
    nextVerseBtn.addEventListener('click', () => {
      activeVerseIdx = (activeVerseIdx + 1) % verseLibrary[activeMood].length;
      renderVerse(true);
    });
  }

  const copyVerseBtn = document.getElementById('copyVerseBtn');
  if (copyVerseBtn) {
    copyVerseBtn.addEventListener('click', () => {
      const text = `${versePoemEl.textContent} — Beans & Verse CAFÉ, Cox's Bazar`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(() => {});
      }
      showToast(currentLang === 'bn' ? 'পঙক্তি কপি করা হয়েছে ✦' : 'Verse copied to clipboard ✦');
    });
  }
  renderVerse(false);

  /* ------------------------------------------------------------------------
     17. AWWWARDS WOW: Custom Magnetic Cursor & Magnetic Pill Pull
     ------------------------------------------------------------------------ */
  const customCursor = document.getElementById('customCursor');
  const cursorLabel = document.getElementById('cursorLabel');
  if (customCursor && window.matchMedia('(hover: hover) and (pointer: fine)').matches && !reducedMotion) {
    let cx = -100;
    let cy = -100;
    let tx = -100;
    let ty = -100;

    window.addEventListener('mousemove', (e) => {
      tx = e.clientX;
      ty = e.clientY;
      customCursor.classList.add('is-visible');
    });

    document.addEventListener('mouseleave', () => {
      customCursor.classList.remove('is-visible');
    });

    function animateCursor() {
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      customCursor.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(animateCursor);
    }
    requestAnimationFrame(animateCursor);

    function bindCursorLabel(selector, label) {
      document.querySelectorAll(selector).forEach((el) => {
        el.addEventListener('mouseenter', () => {
          cursorLabel.textContent = label;
          customCursor.classList.add('is-expanded');
        });
        el.addEventListener('mouseleave', () => {
          customCursor.classList.remove('is-expanded');
        });
      });
    }
    bindCursorLabel('#cardDeck', 'DRAG');
    bindCursorLabel('.social-tile', 'VIEW');
    bindCursorLabel('.verse-card', 'VERSE');

    // Subtle magnetic pull on primary pill buttons
    document.querySelectorAll('.btn-pill, .header-cta').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
        btn.style.transform = `translate(${dx}px, ${dy}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }
})();
