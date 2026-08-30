# UI/UX Wireframe & Component Hierarchy

## 📱 Visual Structure & Page Flow

```text
+-------------------------------------------------------------+
| [ Top Bar: Branch Hotline | Working Hours | AR/EN Toggle ]  |
+-------------------------------------------------------------+
| [ Header: Centered Logo "شاورمجي" | Menu Links | Cart Button] |
+-------------------------------------------------------------+
|                                                             |
|                       HERO SECTION                          |
|    "طعم الشاورما الأصيل.. على أصوله وقرمشته!"                |
|    [ 1-Click WhatsApp Order ]   [ View Menu ]               |
|    (Badges: 4.3 ★ | 5,200+ Reviews | Fast Delivery Irbid)    |
|                                                             |
+-------------------------------------------------------------+
|                                                             |
|                    STICKY CATEGORY BAR                      |
| [ All ] [ 📦 وجبات عربي ] [ 🌯 سندويشات ] [ 👨‍👩‍👧‍👦 سدور عائلية ] |
|                                                             |
+-------------------------------------------------------------+
|                                                             |
|                     MENU GRID & CARDS                       |
|  +---------------------+   +---------------------+          |
|  | [Image] 🔥 الأكثر طلباً |   | [Image] ⭐ توفير عالي |          |
|  | وجبة عربي عادي (10) |   | سدر 5 أشخاص عائلي   |          |
|  | 2.35 د.أ            |   | 11.30 د.أ           |          |
|  | [ + أضف للسلة ]     |   | [ + أضف للسلة ]     |          |
|  +---------------------+   +---------------------+          |
|                                                             |
+-------------------------------------------------------------+
|                                                             |
|                 REELS & SIZZLE SHOWCASE                     |
|  [ Reel: غطسة المثومة ] [ Reel: سدر العيلة ] [ ASMR قرمشة ]  |
|                                                             |
+-------------------------------------------------------------+
|                                                             |
|                 CUSTOMER REVIEWS MARQUEE                    |
|  "أفضل شاورما في إربد" - طارق عبيدات ★★★★★                  |
|                                                             |
+-------------------------------------------------------------+
|                                                             |
|                  INTERACTIVE BRANCH LOCATOR                 |
|  [ University St ] [ New Amman Terminal ] [ Al-Hashimi St ] |
|  • Phone • Hours • WhatsApp • Google Maps Directions        |
|                                                             |
+-------------------------------------------------------------+
|                                                             |
|                       FAQ ACCORDION                         |
|  • Working hours? • WhatsApp checkout? • Payment methods?   |
|                                                             |
+-------------------------------------------------------------+
|                                                             |
|                           FOOTER                            |
|  © Shawermaji Jordan | Social Links | Schema JSON-LD        |
+-------------------------------------------------------------+
```

## 🛒 Cart Drawer Component (Slide-over)
- Itemized list with item quantity controls (+/-)
- Selected customizations (meat type, extra toum, cheese)
- Fulfillment Switcher: `Delivery (توصيل)` vs `Takeaway (استلام من الفرع)`
- Branch Selector dropdown
- Customer Name, Phone, and Address inputs
- Instant WhatsApp Order Button -> opens `https://wa.me/...` with prefilled Arabic/English order summary.
