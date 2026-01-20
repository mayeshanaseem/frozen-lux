// Frozen Lux - E-Commerce Functionality

// Cart Management
let cart = [];

// Load cart on page load
window.addEventListener('DOMContentLoaded', () => {
    updateCartDisplay();
    initializeRatingStars();
});

// Toggle Cart Sidebar
function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    if (cartSidebar) cartSidebar.classList.toggle('active');
}

// Add to Cart
function addToCart(productName, packInfo, price) {
    const existingProduct = cart.find(item => item.name === productName);

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            name: productName,
            pack: packInfo,
            price: price,
            quantity: 1
        });
    }

    updateCartDisplay();
    toggleCart();
    showNotification(`${productName} added to cart! 🛒`);
}

// Update Cart UI
function updateCartDisplay() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const cartTotal = document.getElementById('cartTotal');

    if (!cartItemsContainer || !cartCount || !cartTotal) return;

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Your cart is empty! 🛍️</p>';
        cartTotal.innerHTML = '<strong>Rs. 150</strong>';
        return;
    }

    let subtotal = 0;
    let cartHTML = '';

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        cartHTML += `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>${item.pack}</p>
                    <p>Qty: ${item.quantity}</p>
                </div>
                <div>
                    <div class="cart-item-price">Rs. ${itemTotal}</div>
                    <button class="remove-item" onclick="removeFromCart(${index})">Remove</button>
                </div>
            </div>
        `;
    });

    cartItemsContainer.innerHTML = cartHTML;

    const total = subtotal + 150;
    cartTotal.innerHTML = `
        <strong>Rs. ${total}</strong><br>
        <small>(Subtotal: Rs. ${subtotal} + Delivery: Rs. 150)</small>
    `;
}

// Remove Item
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartDisplay();
    showNotification('Item removed from cart 🗑️');
}

// Checkout (WhatsApp)
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    let orderMessage = 'New Order from Frozen Lux 🧊✨\n\n';
    let subtotal = 0;

    cart.forEach((item, i) => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        orderMessage += `${i + 1}. ${item.name}\n`;
        orderMessage += `   ${item.pack}\n`;
        orderMessage += `   Qty: ${item.quantity} × Rs. ${item.price} = Rs. ${itemTotal}\n\n`;
    });

    const total = subtotal + 150;

    orderMessage += `Subtotal: Rs. ${subtotal}\n`;
    orderMessage += `Delivery: Rs. 150\n`;
    orderMessage += `Total: Rs. ${total}\n\n`;
    orderMessage += 'Please confirm your address 📍';

    const whatsappURL =
        `https://wa.me/923442089665?text=${encodeURIComponent(orderMessage)}`;

    window.open(whatsappURL, '_blank');
    showNotification('Redirecting to WhatsApp 💝');
}

// Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;

    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #ff7eb3;
        color: #fff;
        padding: 12px 20px;
        border-radius: 30px;
        z-index: 3000;
        font-weight: 600;
    `;

    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 3000);
}

// Rating Stars
function initializeRatingStars() {
    const ratingStars = document.getElementById('ratingStars');
    const ratingInput = document.getElementById('rating');
    if (!ratingStars || !ratingInput) return;

    const stars = ratingStars.querySelectorAll('.star');

    stars.forEach(star => {
        star.addEventListener('click', () => {
            const rating = star.dataset.rating;
            ratingInput.value = rating;

            stars.forEach(s =>
                s.classList.toggle('selected', s.dataset.rating <= rating)
            );
        });
    });
}

// Feedback Form
function submitFeedback(e) {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const email = document.getElementById('email').value;
    const rating = document.getElementById('rating').value;
    const message = document.getElementById('message').value;

    if (!rating) {
        alert('Please select rating ⭐');
        return;
    }

    let feedback = `Feedback 💝\n\nName: ${name}\nPhone: ${phone}\n`;
    if (email) feedback += `Email: ${email}\n`;
    feedback += `Rating: ${'⭐'.repeat(rating)}\n\n${message}`;

    const whatsappURL =
        `https://wa.me/923442089665?text=${encodeURIComponent(feedback)}`;

    window.open(whatsappURL, '_blank');
    showNotification('Thank you for feedback 💖');
}
