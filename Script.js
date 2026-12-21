
const whatsappNumber = "918296689142";

const products = [
    {
        name: "Samruddi Nutrition Mix",
        weight: "300 g",
        price: 299,
        description: "A convenient nutrition mix for everyday use.",
        image: "images/samruddi.jpg"
    },
    {
        name: "Calcichoco",
        weight: "300 g",
        price: 299,
        description: "A cocoa-based nutrition product.",
        image: "images/calcichoco.jpg"
    },
    {
        name: "Enriched Raagi flour",
        weight: "300 g",
        price: 159,
        description: "Flour that goes beyond standard whole-grain milling.",
        image: "images/Enriched Raagi flour.jpg"
    }
];

const productList = document.getElementById("product-list");

if (!productList) {
    throw new Error("Product list container was not found.");
}

products.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.name;
    image.loading = "lazy";

    const name = document.createElement("h3");
    name.textContent = product.name;

    const weight = document.createElement("p");
    weight.textContent = product.weight;

    const description = document.createElement("p");
    description.className = "product-description";
    description.textContent = product.description;

    const price = document.createElement("p");
    price.className = "price";
    price.textContent = product.price > 0
        ? `₹${product.price}`
        : "Price to be confirmed";

    const button = document.createElement("button");
    button.className = "order-button";
    button.textContent = "Enquire on WhatsApp";

    button.addEventListener("click", () => {
        if (!/^91\d{10}$/.test(whatsappNumber)) {
            alert("Please configure the LAHAARI WhatsApp number first.");
            return;
        }

        const message = [
            "Hello LAHAARI, I am interested in your product.",
            "",
            `Product: ${product.name}`,
            `Pack size: ${product.weight}`,
            `Quantity: 1`,
            product.price > 0
                ? `Listed price: ₹${product.price}`
                : "Please confirm the current selling price.",
            "",
            "Please confirm availability and delivery charges."
        ].join("\n");

        const url =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

        window.open(url, "_blank", "noopener,noreferrer");
    });

    card.append(image, name, weight, description, price, button);
    productList.appendChild(card);
});
