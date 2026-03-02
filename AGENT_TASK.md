# Task: Build a beautiful Taobao-style e-commerce web app

## Tech Stack
- React + TypeScript + Vite (already installed)
- Tailwind CSS v3 (already installed)
- react-router-dom (already installed)
- lucide-react for icons (already installed)

## Required Pages & Components

### 1. App.tsx - Main router setup with bottom nav

### 2. HomePage - Main home page with:
- Fixed top search bar with Taobao orange (#FF5200) theme
- Category icon grid (8-12 categories with emoji icons): 天猫、聚划算、天猫超市、淘抢购、充值中心、飞猪旅行、本地生活、二手闲鱼、天猫国际
- Horizontal scrolling banner carousel (3 banners with gradient backgrounds)
- Hot Products section: "猜你喜欢" with product grid (2 columns)
- Each product card: image (use placeholder with colored bg), title (2 lines max), price (red), shop name, sales count

### 3. SearchPage - Search page:
- Search input with keyboard
- Category filter tabs
- Product grid results

### 4. CartPage - Shopping cart:
- Cart items list with quantity controls
- Total price calculation
- Checkout button

### 5. ProfilePage - User profile:
- Avatar with user info
- Order status icons (待付款、待发货、待收货、评价)
- Service items list

### 6. ProductDetailPage - Product detail:
- Image gallery (swipe)
- Price, title, shop info
- Buy/Cart buttons
- Product description

## Mock Data
Create a `src/data/products.ts` with 20+ mock products across categories:
- Electronics (手机、耳机、平板)
- Fashion (女装、男装、鞋子)
- Home (家居、厨具)
- Beauty (化妆品、护肤)
- Food (零食、饮料)

Each product: { id, title, price, originalPrice, image (use bg color + emoji), shop, sales, rating, category, description }

## Design Requirements
- Taobao orange: #FF5200 (primary), #FF7733 (lighter)
- Clean white background
- Product cards with rounded corners and subtle shadows
- Bottom navigation bar with 5 tabs: 首页、分类、消息、购物车、我的
- Mobile-first, max-width 480px centered, gray background outside
- Smooth animations on hover/tap

## tailwind.config.js
Set up with the orange color:
```
extend: { colors: { taobao: '#FF5200' } }
```

## vite.config.ts  
Set base: '/taobao-app/' for GitHub Pages deployment

## Important
- All text in Chinese
- Use Tailwind for ALL styling (no custom CSS except globals)
- Make it look like the real Taobao mobile app
- Add to cart functionality with React state/context
- The app should look amazing and professional

When done, run: npm run build
And then: openclaw system event --text "Taobao app build complete" --mode now
