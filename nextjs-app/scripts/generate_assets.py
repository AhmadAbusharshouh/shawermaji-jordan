import os
from pathlib import Path

menu_images = {
    "wajba_arabi_classic.webp": ("وجبة عربي عادي", "#FFC72C", "#D32F2F", "10 قطع صاج مقمر + بطاطا + مثومة"),
    "wajba_arabi_super.webp": ("وجبة عربي سوبر", "#FFB300", "#C62828", "14 قطعة شاورما + بطاطا عائلية + صوصات"),
    "wajba_arabi_double.webp": ("وجبة عربي دبل", "#FFA000", "#B71C1C", "20 قطعة شاورما للأكيلة + مثومة دبل"),
    "wajba_arabi_cheese.webp": ("شاورما عربي بالجبنة", "#FFCA28", "#880E4F", "موزاريلا ذائبة + دبس رمان حامض حلو"),
    "wajba_italiano.webp": ("وجبة شاورما إيطالي", "#FFD54F", "#2E7D32", "خبز إيطالي محمص + بهارات إيطالية وجبن"),
    "sandwich_chicken_reg.webp": ("ساندويش شاورما عادي", "#FFE082", "#E65100", "شاورما دجاج صاج مقرمشة مع المثومة"),
    "sandwich_chicken_super.webp": ("ساندويش شاورما سوبر", "#FFD54F", "#D84315", "حجم سوبر كبير غني بالشاورما والمخلل"),
    "sandwich_beef_reg.webp": ("ساندويش شاورما لحم", "#D7CCC8", "#4E342E", "لحم عجل متبل بالبهارات الشرقية وطحينية"),
    "sandwich_beef_super.webp": ("سوبر شاورما لحم عجل", "#BCAAA4", "#3E2723", "سوبر لحم عجل مع بيواز وطحينية"),
    "sandwich_kaak.webp": ("كعكة شاورمجي بالسمسم", "#FFE082", "#F57C00", "كعك مقرمش بالسمسم + جبنة ومثومة"),
    "sder_family_3.webp": ("سدر عائلي 3 أشخاص", "#FFE57F", "#C2185B", "3 ساندويشات كبيرة مقطعة + بطاطا ومثومة"),
    "sder_family_5.webp": ("سدر شاورمجي 5 أشخاص", "#FFD740", "#AD1457", "5 ساندويشات سوبر + جبل بطاطا + 5 صوصات"),
    "sder_gathering_8.webp": ("سدر اللمة 8 أشخاص", "#FFC400", "#880E4F", "8 ساندويشات سوبر للجمعات والمناسبات"),
    "sder_royal_10.webp": ("سدر ملكي 10 أشخاص", "#FFAB00", "#4A148C", "10 ساندويشات سوبر + صواني بطاطا ومثومة"),
    "zinger_wrap.webp": ("ساندويش زنجر مقرمش", "#FFCC80", "#E64A19", "دجاج زنجر مقرمش مع الجبنة والخس"),
    "zinger_meal.webp": ("وجبة زنجر سوبر", "#FFB74D", "#D84315", "وجبة زنجر كاملة مع بطاطا وكول سلو"),
    "side_fries.webp": ("بطاطا مقلية بالبهارات", "#FFF176", "#F57F17", "أصابع بطاطا مقلية ذهبية مقرمشة"),
    "side_fries_large.webp": ("بطاطا مقلية عائلية", "#FFEE58", "#F57F17", "سيرفيس بطاطا عائلي مقرمش"),
    "sauce_toum.webp": ("مثومة شاورمجي الأصلية", "#FFFFFF", "#F57F17", "كريمة ثوم مخفوقة ناصعة طازجة"),
    "sauce_spicy_toum.webp": ("مثومة حارة بالشطة", "#FFCDD2", "#D32F2F", "مثومة كريمية متبلة بالشطة الحارة"),
    "sauce_pomegranate.webp": ("دبس رمان مركز", "#E1BEE7", "#4A148C", "صلصة دبس رمان حامض حلو"),
    "side_pickles.webp": ("مخلل بلدي مشكل", "#DCEDC8", "#33691E", "مخلل خيار ولفت أحمر مقرمش"),
    "bev_pepsi.webp": ("مشروب غازي كانز", "#BBDEFB", "#0D47A1", "بيبسي / سفن أب / ميرندا بارد"),
    "bev_ayran.webp": ("لبن عيران بلدي", "#F5F5F5", "#1976D2", "شنينة مثلجة مملحة ومنعشة"),
    "bev_liter.webp": ("مشروب عائلي 1.5 لتر", "#90CAF9", "#1565C0", "عبوة عائلية كبيرة للمشاركة"),
    "bev_water.webp": ("مياه معدنية طبيعية", "#E0F7FA", "#00838F", "مياه شرب نقية مثلجة 500 مل")
}

video_images = {
    "hero_rotisserie_spit.webp": ("سيخ شاورماجي الدوار", "#FFC72C", "#D32F2F", "قشرة السيخ الذهبية المقرمشة"),
    "reel_toum_dip.webp": ("غطسة المثومة والشطة", "#FFF8E1", "#D32F2F", "145K مشاهدة • غمس وقرمشة"),
    "reel_family_sder.webp": ("سدر العيلة والجمعات", "#FFF3E0", "#E65100", "210K مشاهدة • سدر 5 أشخاص"),
    "reel_kaak_cheese.webp": ("كعكة شاورمجي بالجبنة", "#FFFDE7", "#F57F17", "98K مشاهدة • جبنة ذائبة"),
    "reel_press_asmr.webp": ("صوت كبسة الصاج ASMR", "#FAFAFA", "#212121", "320K مشاهدة • قرمشة السكين")
}

def generate_svg(filename, title, bg_color, accent_color, subtitle, out_dir):
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="100%" height="100%">
  <defs>
    <linearGradient id="grad_{filename[:6]}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="{bg_color}" stop-opacity="0.95"/>
      <stop offset="100%" stop-color="{accent_color}" stop-opacity="0.2"/>
    </linearGradient>
    <radialGradient id="glow_{filename[:6]}" cx="50%" cy="40%" r="50%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.7"/>
      <stop offset="100%" stop-color="{bg_color}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  
  <rect width="600" height="400" rx="16" fill="#18181B"/>
  <rect x="12" y="12" width="576" height="376" rx="12" fill="url(#grad_{filename[:6]})"/>
  <circle cx="300" cy="170" r="130" fill="url(#glow_{filename[:6]})"/>
  
  <!-- Food Icon Silhouette -->
  <g transform="translate(300, 160)" text-anchor="middle">
    <circle cx="0" cy="0" r="64" fill="#FFFFFF" fill-opacity="0.9" stroke="{accent_color}" stroke-width="3"/>
    <text y="14" font-size="46" text-anchor="middle">🌯</text>
  </g>
  
  <!-- Food Item Title in Arabic -->
  <text x="300" y="275" font-family="'Cairo', 'Segoe UI', sans-serif" font-weight="800" font-size="28" fill="#18181B" text-anchor="middle">
    {title}
  </text>
  
  <!-- Subtitle / Description -->
  <text x="300" y="315" font-family="'Tajawal', 'Segoe UI', sans-serif" font-weight="600" font-size="16" fill="#374151" text-anchor="middle">
    {subtitle}
  </text>
  
  <!-- Top Badge Tag -->
  <rect x="200" y="32" width="200" height="32" rx="16" fill="{accent_color}"/>
  <text x="300" y="53" font-family="'Cairo', sans-serif" font-weight="700" font-size="13" fill="#FFFFFF" text-anchor="middle">
    شاورمجي • Shawermaji
  </text>
</svg>'''
    
    # Save as svg or replace webp reference with inline/svg
    # We can write directly as svg and also create svg copies
    svg_path = out_dir / filename.replace(".webp", ".svg")
    with open(svg_path, "w", encoding="utf-8") as f:
        f.write(svg)
        
    # Also write with .webp filename as SVG content so Next.js Image or img src works out of the box
    webp_path = out_dir / filename
    with open(webp_path, "w", encoding="utf-8") as f:
        f.write(svg)

menu_dir = Path("C:/Users/ahmed/shawarmaje-master/nextjs-app/public/images/menu")
for fn, (t, bg, acc, sub) in menu_images.items():
    generate_svg(fn, t, bg, acc, sub, menu_dir)

video_dir = Path("C:/Users/ahmed/shawarmaje-master/nextjs-app/public/images/videos")
for fn, (t, bg, acc, sub) in video_images.items():
    generate_svg(fn, t, bg, acc, sub, video_dir)

print("Generated all SVG assets successfully!")
