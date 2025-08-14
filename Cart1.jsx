export const getCartItems = () => {
  const cart = localStorage.getItem("cart");
  return cart ? JSON.parse(cart) : [];
};

export const addToCart = (product, quantity = 1) => {
  let cart = getCartItems();
  const existing = cart.find((item) => item.id === product.id);

  const fullImage = `http://localhost:8011${product.image}`; // FULL URL

  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ ...product, quantity, image: fullImage }); // Save full image URL
  }

  localStorage.setItem("cart", JSON.stringify(cart));
};


export const updateCart = (updatedCart) => {
  localStorage.setItem("cart", JSON.stringify(updatedCart));
};

export const clearCart = () => {
  localStorage.removeItem("cart");
};
