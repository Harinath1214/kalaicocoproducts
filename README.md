# Coconut Products E-commerce Website

A modern, professional e-commerce website for coconut-based products business. Built with Next.js, React, and styled with CSS Modules.

## Features

- 🏠 **Home Page** - Hero section with tagline and call-to-action buttons
- 📦 **Products Page** - Grid layout showcasing all coconut products with filtering
- 📊 **Stock & Price Page** - Comprehensive table view of product inventory and pricing
- 🛒 **Shopping Cart** - Full cart functionality with quantity management and localStorage persistence
- 📞 **Contact Page** - Contact information, Google Maps integration, and contact form
- ℹ️ **About Us Page** - Company information, values, and quality assurance

## Technology Stack

- **Framework**: Next.js 14
- **UI Library**: React 18
- **Styling**: CSS Modules
- **Icons**: React Icons
- **State Management**: React Context API + localStorage

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn installed

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── components/          # Reusable React components
│   ├── Header.jsx
│   ├── Footer.jsx
│   ├── ProductCard.jsx
│   ├── CartItem.jsx
│   └── ContactForm.jsx
├── context/            # React Context providers
│   └── CartContext.jsx
├── data/               # Data files
│   └── products.js
├── pages/              # Next.js pages (routing)
│   ├── index.js        # Home page
│   ├── about.js
│   ├── products.js
│   ├── stock-price.js
│   ├── cart.js
│   ├── contact.js
│   └── _app.js
├── public/
│   └── images/         # Image assets (add product images here)
└── styles/             # CSS Modules styles
    ├── globals.css
    └── *.module.css
```

## Adding Product Images

Place product images in the `public/images/` directory with the following naming:
- `coconut-oil.jpg`
- `copra.jpg`
- `coconut-shell.jpg`
- `coconut-husk.jpg`
- `coconut-fiber.jpg`
- `virgin-coconut-oil.jpg`
- `desiccated-coconut.jpg`
- `coconut-milk-powder.jpg`
- `hero-coconut.jpg` (for home page)
- `about-coconut-farm.jpg` (for about page)
- `placeholder.jpg` (fallback image)

## Customization

### Products Data

Edit `data/products.js` to update product information, prices, and stock levels.

### Business Information

Update contact information in:
- `components/Footer.jsx`
- `pages/contact.js`

### Colors and Styling

Modify CSS variables in `styles/globals.css`:
- `--primary-green-dark`: #2d5016
- `--primary-green`: #4a7c2a
- `--brown-dark`: #8b4513
- `--brown`: #a0522d

## Features Details

### Shopping Cart
- Add products to cart
- Update quantities
- Remove items
- Persistent storage using localStorage
- Cart item count in header

### Responsive Design
- Mobile-first approach
- Fully responsive on all devices
- Hamburger menu for mobile navigation
- Touch-friendly interactions

### Performance
- Optimized images with Next.js Image component (when images are added)
- Code splitting
- Fast page loads

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created for commercial use. All rights reserved.

## Contact

For inquiries and support, please contact through the website's contact page.

