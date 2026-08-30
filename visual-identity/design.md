# Visual Identity & Brand Design Tokens — Shawermaji Jordan (شاورمجي)

## 🎨 Color Palette & Design Tokens

### Primary Colors
- **Toasted Gold (Golden Saj)**: `#FFC72C` / `hsl(43, 100%, 58%)`
- **Sizzling Crimson (Spit & Flame)**: `#D32F2F` / `hsl(0, 65%, 51%)`
- **Charcoal Dark (Grill & Cast Iron)**: `#18181B` / `hsl(240, 5.9%, 10%)`
- **Cream Ivory (Card & Section Tint)**: `#FFFBEB` / `hsl(48, 100%, 96%)`
- **Garlic Toum White**: `#FFFFFF` / `hsl(0, 0%, 100%)`
- **Border Gray**: `#E2E8F0` / `hsl(214.3, 31.8%, 91.4%)`

### Tailwind Extended Config Tokens
```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        shawarma: {
          gold: '#FFC72C',
          goldHover: '#E5B124',
          crimson: '#D32F2F',
          crimsonDark: '#B71C1C',
          charcoal: '#18181B',
          cream: '#FFFBEB',
          surface: '#F8FAFC',
          toum: '#FFFFFF',
        }
      },
      fontFamily: {
        cairo: ['var(--font-cairo)', 'Cairo', 'sans-serif'],
        tajawal: ['var(--font-tajawal)', 'Tajawal', 'sans-serif'],
      }
    }
  }
}
```

## ✒️ Typography
- **Primary Arabic Title Font**: Cairo (weights: 700, 800, 900)
- **Primary Arabic Body Font**: Cairo or Tajawal (weights: 400, 500, 600)
- **English Display**: Montserrat / Inter (Bold 700, Medium 500)

## 📸 Imagery Style
- Directional appetizing key lighting
- Authentic toasted texture, steam, golden French fries, and creamy whipped toum
- High-contrast card presentation on clean light backgrounds.
