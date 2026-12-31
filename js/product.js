const productCatalog = {
  "kaafi-house-blend": { name: "House Blend Beans", price: 2800, image: "images/houseBlend.jpg", description: "A balanced, comforting roast with notes of cocoa and toasted nuts. Made for slow mornings and shared coffee rituals.", roast: "Medium", format: "Whole beans", notes: "Cocoa, toasted nuts", bestFor: "Espresso, pour-over, and French press", size: "250 g" },
  "cardamom-coffee": { name: "Cardamom Coffee", price: 2550, image: "images/cardamom.jpg", description: "Warm spice meets a deep, smooth roast in this fragrant, heritage-inspired coffee.", roast: "Medium", format: "Ground coffee", notes: "Cardamom, warm spice", bestFor: "Traditional brewing", size: "250 g" },
  "arabic-coffee": { name: "Arabic Coffee Blend", price: 3350, image: "images/arabic.jpg", description: "A fragrant blend for slow, shared moments and the familiar warmth of a traditional coffee ritual.", roast: "Light", format: "Ground coffee", notes: "Spice, dried fruit", bestFor: "Arabic coffee pot", size: "250 g" },
  "dark-roast": { name: "Dark Roast Beans", price: 3400, image: "images/darkRoast.jpg", description: "Bold, full-bodied beans with a deep finish, made especially for espresso.", roast: "Dark", format: "Whole beans", notes: "Dark cocoa, molasses", bestFor: "Espresso", size: "250 g" },
  "fine-ground": { name: "Fine Ground Coffee", price: 2750, image: "images/findGround.jpg", description: "Finely milled coffee for a rich and traditional cup.", roast: "Medium-dark", format: "Fine ground", notes: "Chocolate, toasted nuts", bestFor: "Turkish-style brewing", size: "250 g" },
  "single-origin": { name: "Single-Origin Beans", price: 4200, image: "images/singleOrigin.jpg", description: "A bright, fragrant cup with a gentle finish and distinct origin character.", roast: "Medium", format: "Whole beans", notes: "Floral, citrus", bestFor: "Pour-over", size: "250 g" },
  "classic-moka-pot": { name: "Classic Moka Pot", price: 10900, image: "images/mokaPot.jpg", description: "A stovetop favorite for making rich coffee at home.", roast: "—", format: "Brewing tool", notes: "Aluminum moka pot", bestFor: "Stovetop brewing", size: "3 cups" },
  "home-brewing-set": { name: "Home Brewing Set", price: 9800, image: "images/homeBrewingSet.jpg", description: "Simple essentials for a slower, more enjoyable home coffee ritual.", roast: "—", format: "Brewing set", notes: "Home brewing essentials", bestFor: "Everyday brewing", size: "Complete set" }
};

const selectedId = new URLSearchParams(window.location.search).get("id") || "kaafi-house-blend";
const selectedProduct = productCatalog[selectedId] || productCatalog["kaafi-house-blend"];
const detail = document.querySelector("#product-detail");

if (detail) {
  detail.querySelector("h1").textContent = selectedProduct.name;
  detail.querySelector(".product-detail__media img").src = selectedProduct.image;
  detail.querySelector(".product-detail__media img").alt = selectedProduct.name;
  detail.querySelector(".product-detail__price").textContent = `$${(selectedProduct.price / 100).toFixed(2)}`;
  detail.querySelector(".product-detail__description").textContent = selectedProduct.description;
  detail.querySelector(".product-detail__note").textContent = "Freshly packed with care for a fragrant cup.";
  const specs = [selectedProduct.roast, selectedProduct.format, selectedProduct.notes, selectedProduct.bestFor, selectedProduct.size];
  document.querySelectorAll(".specification-table td").forEach((cell, index) => {
    cell.textContent = specs[index];
  });
}
