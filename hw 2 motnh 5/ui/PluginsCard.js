export function PluginsCard(image, title, price) {
    return `
        <div class="plugin-card">
            <img src="${image}" alt="${title}" class="plugin-image">

            <h3>${title}</h3>

            <p class="price">$${price}</p>

            <button class="buy-btn">
                Buy
            </button>
        </div>
    `;
}