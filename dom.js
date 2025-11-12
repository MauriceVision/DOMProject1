document.addEventListener('DOMContentLoaded', () => {
    // 1. Initial Calculation
    // Ensure the total is correct when the page first loads
    updateCartTotal();

    // 2. Event Delegation
    // Attach a single click listener to the main cart container to handle all button clicks
    const cartContainer = document.getElementById('cart-items-container');
    if (cartContainer) {
        cartContainer.addEventListener('click', handleCartAction);
    }
});

/**
 * Main function to handle all button clicks using event delegation.
 * @param {Event} event - The click event object.
 */
function handleCartAction(event) {
    const target = event.target;

    // Check if the clicked element has a specific action class
    if (target.classList.contains('quantity-button')) {
        adjustQuantity(target);
    } else if (target.classList.contains('delete-button')) {
        deleteItem(target);
    } else if (target.classList.contains('like-button')) {
        toggleLike(target);
    }
}

// --- CORE FUNCTIONALITY ---

/**
 * 1. Adjusts the quantity of a specific item.
 * @param {HTMLElement} button - The clicked '+' or '-' button.
 */
function adjustQuantity(button) {
    // Find the closest parent item container
    const itemContainer = button.closest('.cart-item');
    if (!itemContainer) return;

    const quantityElement = itemContainer.querySelector('.item-quantity');
    let currentQuantity = parseInt(quantityElement.textContent);
    const action = button.dataset.action; // Expects 'increment' or 'decrement'

    if (action === 'increment') {
        currentQuantity++;
    } else if (action === 'decrement' && currentQuantity > 1) {
        currentQuantity--;
    } else {
        // Stop at 1 and do nothing if decrement is attempted on quantity 1
        return;
    }

    // Update the DOM
    quantityElement.textContent = currentQuantity;

    // Update the subtotal (optional, but good UX)
    updateItemSubtotal(itemContainer, currentQuantity);

    // Update the overall cart total
    updateCartTotal();
}

/**
 * 2. Deletes an item from the cart.
 * @param {HTMLElement} button - The clicked 'X' delete button.
 */
function deleteItem(button) {
    const itemContainer = button.closest('.cart-item');
    if (!itemContainer) return;

    // 1. Remove the item element from the DOM
    itemContainer.remove();

    // 2. Recalculate the overall cart total
    updateCartTotal();
}

/**
 * 3. Toggles the 'liked' status of an item.
 * @param {HTMLElement} button - The clicked heart button.
 */
function toggleLike(button) {
    // Toggle a class on the button to change the heart's color
    // CSS handles the actual color change based on this class
    button.classList.toggle('liked');
}

// --- PRICE CALCULATION LOGIC ---

/**
 * Helper function to update a single item's subtotal price display.
 * @param {HTMLElement} itemContainer - The parent element of the item.
 * @param {number} newQuantity - The item's new quantity.
 */
function updateItemSubtotal(itemContainer, newQuantity) {
    const priceText = itemContainer.querySelector('.item-price').textContent;
    const price = parseFloat(priceText.replace('$', '')); // Extract the number
    const subtotalElement = itemContainer.querySelector('.item-subtotal-value');

    const newSubtotal = newQuantity * price;
    subtotalElement.textContent = `$${newSubtotal.toFixed(2)}`;
}


/**
 * 4. Recalculates and updates the entire cart total price.
 */
function updateCartTotal() {
    let grandTotal = 0;
    // Select all item containers currently in the DOM
    const itemElements = document.querySelectorAll('.cart-item');

    itemElements.forEach(itemElement => {
        // Get price and quantity for calculation
        const priceText = itemElement.querySelector('.item-price').textContent;
        const quantity = parseInt(itemElement.querySelector('.item-quantity').textContent);

        // Clean up the price string (remove '$' and convert to number)
        const price = parseFloat(priceText.replace('$', ''));

        grandTotal += price * quantity;
    });

    // Update the total price displayed on the page
    const totalElement = document.getElementById('cart-total-value');
    if (totalElement) {
        totalElement.textContent = `$${grandTotal.toFixed(2)}`;
    }
}