# Kaafi | الكافي Coffee Store

<p align="center">
  <img src="images/kaafi-logo.svg" alt="Kaafi Arabic logo" width="180">
</p>

An English-language coffee shop storefront inspired by Middle Eastern coffeehouse traditions, with an Arabic logo and a warm, historic visual identity.

## Project information

- **Store name:** Kaafi
- **Store type:** Coffee shop and brewing accessories
- **Creator:** Omid Farrokhi
- **Student number:** 400522112
- **Repository:** [computer-workshop/web-shop-omidfarrokhi](https://github.com/computer-workshop/web-shop-omidfarrokhi)

## Features

- Responsive navigation with a mobile hamburger menu
- Home page with hero section, categories, offers, featured products, and store benefits
- Product catalog with eight sample products
- Product search, category filters, and price/name sorting
- Product detail page that displays the selected product
- Add-to-cart buttons that save products and increase quantities
- Cart page with quantity updates, item removal, totals, and an empty-cart state
- Checkout form with browser validation
- Order confirmation page
- My Orders page showing orders saved in the browser
- Shared footer with sample contact details and FAQ/shipping links

## Pages

| Page | File |
| --- | --- |
| Home | `index.html` |
| Product catalog | `products.html` |
| Product details | `product.html` |
| Shopping cart | `cart.html` |
| Checkout | `payment.html` |
| Order confirmation | `success.html` |
| Order history | `orders.html` |

## Technology

- HTML5
- CSS3
- JavaScript
- Browser `localStorage`

## Local data

Cart and order data are saved in the browser’s `localStorage` using the keys `kaafi-cart` and `kaafi-orders`. Data is local to the browser and device; it is not shared between users or synchronized to a server.

## Run locally

1. Clone the repository:

   ```bash
   git clone https://github.com/computer-workshop/web-shop-omidfarrokhi.git

## Live URL

**Live site:** https://computer-workshop.github.io/web-shop-omidfarrokhi/
