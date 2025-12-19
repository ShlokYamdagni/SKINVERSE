// Filter functionality
const filterBtns = document.querySelectorAll('.filter-btn');
filterBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        filterBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        
        // Get filter value
        const filterValue = this.textContent.trim();
        const productCards = document.querySelectorAll('.product-card');
        
        // Filter products
        productCards.forEach(card => {
            if (filterValue === 'All') {
                card.style.display = 'block';
            } else {
                const franchise = card.querySelector('.product-franchise').textContent;
                if (franchise.includes(filterValue) || filterValue === 'Laptop Skins' || filterValue === 'Phone Skins') {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            }
        });
    });
});

// Add to cart functionality
const addToCartBtns = document.querySelectorAll('.add-to-cart');
let cartCount = 0;
const cartBtn = document.querySelector('.cart-btn');

addToCartBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        cartCount++;
        cartBtn.textContent = `🛒 Cart (${cartCount})`;
        
        // Visual feedback
        this.textContent = 'Added!';
        this.style.background = '#00cc00';
        
        setTimeout(() => {
            this.textContent = 'Add to Cart';
            this.style.background = '#ff0000';
        }, 2000);
    });
});

// Quick view functionality
const quickViewBtns = document.querySelectorAll('.quick-view');
quickViewBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        const productCard = this.closest('.product-card');
        const title = productCard.querySelector('.product-title').textContent;
        const franchise = productCard.querySelector('.product-franchise').textContent;
        const price = productCard.querySelector('.product-price').textContent;
        
        alert(`Product: ${title}\nFranchise: ${franchise}\nPrice: ${price}\n\nClick "Add to Cart" to purchase!`);
    });
});

// Category view buttons
const viewBtns = document.querySelectorAll('.view-btn');
viewBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        const category = this.closest('.category-card').querySelector('h3').textContent;
        
        // Scroll to products section
        document.querySelector('#products').scrollIntoView({ behavior: 'smooth' });
        
        // Filter by category
        setTimeout(() => {
            const filterButtons = document.querySelectorAll('.filter-btn');
            filterButtons.forEach(filterBtn => {
                if (filterBtn.textContent.includes(category.split(' ')[0])) {
                    filterBtn.click();
                }
            });
        }, 500);
    });
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Cart button alert (for demo purposes)
cartBtn.addEventListener('click', function() {
    if (cartCount === 0) {
        alert('Your cart is empty! Browse our products and add some skins.');
    } else {
        alert(`You have ${cartCount} items in your cart.\n\nCheckout functionality coming soon!`);
    }
});