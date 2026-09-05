# Lunova LLC - E-commerce Website

A complete e-commerce website for selling wall clocks, built with HTML, CSS, Bootstrap, and JavaScript.

## Features

- **Responsive Design**: Modern layout that works on all devices
- **Product Catalog**: Dynamic product listing with images from provided folders
- **Product Details**: Individual product pages with image galleries and variants
- **Shopping Cart**: Full cart functionality with add, edit, and delete capabilities
- **Information Pages**: About Us, Contact Us, Privacy Policy, Shipping Policy, Terms and Conditions, Returns and Refunds Policy
- **Persistent Cart**: Cart data saved in localStorage
- **Image Fallbacks**: Placeholder images if product images fail to load

## Website Information

- **Company Name**: Lunova LLC
- **Website**: lunovaboutique.com
- **Email**: support@lunovaboutique.com
- **Phone**: +1 (719) 581-2843
- **Address**: 1500 N Grant St Suite N, Denver, CO 80203, United States
- **Business Hours**: 9 AM - 5 PM
- **Language**: English
- **Currency**: USD

## File Structure

```
website/
├── index.html          # Home page
├── products.html       # Products listing page
├── product-detail.html # Product detail page
├── about.html          # About Us page
├── contact.html        # Contact Us page
├── cart.html           # Shopping cart page
├── privacy.html        # Privacy Policy page
├── shipping.html       # Shipping Policy page
├── terms.html          # Terms and Conditions page
├── returns.html        # Returns and Refunds Policy page
├── test.html           # Test page for verification
├── styles.css          # Custom CSS styles
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## Product Images

The website uses product images from the following folders (moved inside `website/` so they are included in deployment):
- `1/` - Product 1 images
- `2/` - Product 2 images
- `3/` - Product 3 images
- `4/` - Product 4 images (Note: Contains .avif files)
- `5/` - Product 5 images
- `6/` - Product 6 images

## How to Use

1. **Open the Website**: Open `index.html` in a web browser to view the home page
2. **Navigate**: Use the navigation menu to browse different pages
3. **View Products**: Go to the Products page to see all available wall clocks
4. **Product Details**: Click "View Details" on any product to see more information
5. **Add to Cart**: Select variants and quantity, then click "Add to Cart"
6. **Manage Cart**: View and manage items in the cart page
7. **Contact**: Use the contact form to send messages

## Product Configuration

Products are configured in the `script.js` file under the `products` array. Each product includes:
- `id`: Unique identifier
- `name`: Product name
- `description`: Product description
- `originalPrice`: Original price before discount
- `salePrice`: Current sale price
- `images`: Array of image paths
- `variants`: Array of available variants

## Customization

### Adding New Products

To add a new product, add a new object to the `products` array in `script.js`:

```javascript
{
    id: 7,
    name: "New Product Name",
    description: "Product description",
    originalPrice: 199.99,
    salePrice: 149.99,
    images: [
        "../path/to/image1.jpg",
        "../path/to/image2.jpg"
    ],
    variants: ["Variant 1", "Variant 2"]
}
```

### Changing Company Information

To update company information, edit the following in each HTML file:
- Navigation brand name
- Footer contact information
- Contact page details
- Policy page references

### Styling

Custom styles can be modified in `styles.css`. The file includes:
- Hero section styling
- Product card styling
- Cart page styling
- Contact form styling
- Responsive design breakpoints

## Features Implemented

### Navigation
- Synchronized navigation menu across all pages
- Cart icon with item count badge
- Responsive mobile menu

### Footer
- Three-column layout
- Company information
- Quick links to all pages
- Newsletter subscription form

### Cart Functionality
- Add products to cart
- Edit item quantities
- Remove items from cart
- Persistent storage using localStorage
- Automatic price calculation
- Shipping and tax calculation

### Product Display
- Dynamic product loading
- Image gallery with thumbnails
- Variant selection
- Sale price display with discount percentage
- Responsive product cards

### Forms
- Contact form with validation
- Newsletter subscription form
- Form submission notifications

## Browser Compatibility

The website works on all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## Technical Stack

- **HTML5**: Semantic markup
- **CSS3**: Custom styling with Bootstrap 5.3
- **JavaScript**: Vanilla JS for functionality
- **Bootstrap 5.3**: Responsive framework
- **Font Awesome 6.4**: Icon library

## Testing

A test page (`test.html`) is included to verify:
- Image loading
- Link functionality
- JavaScript execution
- CSS styling

## Notes

- The website uses relative paths for images (../folder/filename)
- If images fail to load, placeholder images are displayed
- Cart data persists across browser sessions using localStorage
- All pages have consistent navigation and footer
- The design is mobile-responsive

## Future Enhancements

Potential improvements for the website:
- Backend integration for real payment processing
- User authentication and account management
- Product search and filtering
- Product reviews and ratings
- Wishlist functionality
- Order tracking system
- Admin panel for product management

## Support

For questions or issues, contact:
- Email: support@lunovaboutique.com
- Phone: +1 (719) 581-2843

---

**Lunova LLC** - Elegant Wall Clocks for Every Home