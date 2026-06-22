import { PluginsCard } from "../ui/PluginsCard.js";

export function Plugins() {

    const plugins = [
        {
            image: "./image/plugin4.jpg",
            title: "RubIcon",
            price: 100
        },
        {
            image: "./image/plugin3.jpg",
            title: "Camera",
            price: 200
        },
        {
            image: "./image/plugin1.jpg",
            title: "G Generator",
            price: 1000
        },
        {
            image: "./image/plugin2.jpg",
            title: "Invoice Creator",
            price: 100
        }
    ];

    return `
        <section class="plugins-section">

            <h1>Popular wordpress plugins</h1>

            <div class="plugins-grid">

                ${plugins
                    .map(plugin =>
                        PluginsCard(
                            plugin.image,
                            plugin.title,
                            plugin.price
                        )
                    )
                    .join("")}

            </div>

            <footer>

                <p>© DUGIMAIL. All rights reserved.</p>

                <p>
                    If you have any questions please contact us
                    <a>sabrihakuli@outlook.com</a>
                </p>

                <div class="socials">
                    <span>Facebook</span>
                    <span>Dribbble</span>
                    <span>LinkedIn</span>
                    <span>Instagram</span>
                    <span>Twitter</span>
                </div>

            </footer>

        </section>
    `;
}