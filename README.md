# Green Haven - Premium Houseplant Store

A modern, responsive e-commerce website for selling beautiful houseplants with complete shopping cart functionality and Redux state management.

## 🌱 Features

### Landing Page
- **Beautiful background image** with overlay
- **Company description** highlighting Green Haven's mission
- **Get Started button** that navigates to the product listing page

### Product Listing Page
- **Six unique houseplants** with thumbnails, names, and prices:
  - Monstera Deliciosa ($45.99)
  - Fiddle Leaf Fig ($89.99)
  - Snake Plant ($29.99)
  - ZZ Plant ($39.99)
  - Jade Plant ($19.99)
  - Aloe Vera ($24.99)

- **Three plant categories**:
  - Tropical Plants
  - Low Light Plants
  - Succulents

- **Smart Add to Cart functionality**:
  - Shopping cart icon count increases
  - Button becomes disabled after adding
  - Plant gets added to Redux store

### Shopping Cart Page
- **Complete cart management**:
  - Total number of items display
  - Total cost calculation
  - Individual item details (thumbnail, name, price)
  - Increase/decrease quantity buttons
  - Delete individual items
  - Continue shopping link
  - Checkout button with "Coming Soon" message

### Header Navigation
- **Consistent across all pages**
- **Shopping cart icon** with live item count
- **Navigation links** between Home, Products, and Cart pages

## 🛠 Technical Implementation

### Redux State Management
- **Complete Redux store** implementation (`redux-store.js`)
- **Action creators** for cart operations
- **Reducer** with proper state immutability
- **Local storage persistence**
- **State synchronization** across components

### Responsive Design
- **Mobile-first approach**
- **Grid layouts** that adapt to screen size
- **Touch-friendly** buttons and interactions
- **Optimized images** from Unsplash

### Modern JavaScript
- **ES6+ features**
- **Event-driven architecture**
- **Modular code structure**
- **Error handling**

## 📁 File Structure

```
tejasv-products/
├── landing.html          # Landing page with hero section
├── index.html            # Product listing page
├── cart.html            # Shopping cart page
├── styles.css           # Complete CSS styling
├── script.js            # Main JavaScript functionality
├── redux-store.js       # Redux implementation
└── README.md           # This file
```

## 🚀 Getting Started

1. Clone or download this repository
2. Open `landing.html` in your web browser to start
3. Navigate through the site:
   - **Home** → **Products** → **Cart**
4. Add plants to your cart and test all functionality

## 🎯 Features Checklist

### Landing Page (5 points) ✅
- [x] Background image
- [x] Company paragraph
- [x] Company name
- [x] Get Started button linking to products

### Product Listing Page (9 points) ✅
- [x] Six unique houseplants with details
- [x] Three categories
- [x] Add to Cart functionality (all 6 points)

### Header (7 points) ✅
- [x] Displays on all pages
- [x] Shopping cart icon with count
- [x] Navigation between pages

### Shopping Cart Page (23 points) ✅
- [x] Total items count
- [x] Total cost display
- [x] Item details display
- [x] Increase quantity buttons
- [x] Decrease quantity buttons
- [x] Delete buttons
- [x] Checkout button
- [x] Continue shopping link

### Redux Implementation (4 points) ✅
- [x] Complete Redux store
- [x] Action creators
- [x] Reducer with proper state management
- [x] Integration with cart functionality

## 🌐 Live Demo

Open `landing.html` in any modern web browser to see the full functionality.

## 📱 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## 🎨 Design Features

- **Green nature theme** with professional styling
- **Smooth animations** and hover effects
- **Card-based layouts** for better visual hierarchy
- **Accessible color contrast**
- **Loading states** and user feedback

## 🔧 Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with Flexbox/Grid
- **JavaScript ES6+** - Interactive functionality
- **Redux** - State management
- **Local Storage** - Data persistence
- **Unsplash API** - High-quality plant images

## 📝 License

This project is open source and available under the MIT License.