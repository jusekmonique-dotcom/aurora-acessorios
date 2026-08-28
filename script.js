/* =====================================================
   AURORA ACESSÓRIOS
   Sistema principal da loja
===================================================== */


/* =====================================================
   PRODUTOS
===================================================== */

const products = [

    {
        id: 1,
        name: "Anel Aurora",
        category: "Anéis",
        price: 89.90,
        oldPrice: 119.90,
        discount: 25,
        icon: "💍",
        rating: 4.9,
        sales: 250,
        newest: true,
        description:
            "Anel delicado inspirado no brilho do amanhecer. Perfeito para compor looks românticos e modernos.",
        sizes: ["12", "14", "16", "18", "20"],
        colors: ["Dourado", "Prateado"],
        stock: 15
    },

    {
        id: 2,
        name: "Colar Lua",
        category: "Colares",
        price: 119.90,
        oldPrice: null,
        discount: 0,
        icon: "🌙",
        rating: 4.8,
        sales: 190,
        newest: true,
        description:
            "Colar delicado com pingente de lua para deixar seu visual ainda mais elegante.",
        sizes: ["Único"],
        colors: ["Dourado", "Prateado"],
        stock: 22
    },

    {
        id: 3,
        name: "Pulseira Encanto",
        category: "Pulseiras",
        price: 79.90,
        oldPrice: 99.90,
        discount: 20,
        icon: "✨",
        rating: 4.9,
        sales: 320,
        newest: false,
        description:
            "Pulseira fina e delicada para usar sozinha ou combinada com outras peças.",
        sizes: ["16cm", "18cm", "20cm"],
        colors: ["Dourado", "Prateado"],
        stock: 30
    },

    {
        id: 4,
        name: "Brinco Pérola",
        category: "Brincos",
        price: 69.90,
        oldPrice: null,
        discount: 0,
        icon: "🤍",
        rating: 4.7,
        sales: 280,
        newest: true,
        description:
            "Brincos clássicos com detalhes de pérola para ocasiões especiais.",
        sizes: ["Único"],
        colors: ["Dourado"],
        stock: 18
    },

    {
        id: 5,
        name: "Berloque Coração",
        category: "Berloques",
        price: 59.90,
        oldPrice: 74.90,
        discount: 20,
        icon: "💗",
        rating: 4.9,
        sales: 410,
        newest: false,
        description:
            "Berloque em formato de coração para personalizar sua pulseira.",
        sizes: ["Único"],
        colors: ["Dourado", "Prateado"],
        stock: 40
    },

    {
        id: 6,
        name: "Tornozeleira Butterfly",
        category: "Tornozeleiras",
        price: 74.90,
        oldPrice: null,
        discount: 0,
        icon: "🦋",
        rating: 4.8,
        sales: 160,
        newest: true,
        description:
            "Tornozeleira delicada com pequenos detalhes de borboleta.",
        sizes: ["P", "M", "G"],
        colors: ["Dourado"],
        stock: 13
    },

    {
        id: 7,
        name: "Anel Flor",
        category: "Anéis",
        price: 64.90,
        oldPrice: 79.90,
        discount: 19,
        icon: "🌸",
        rating: 4.6,
        sales: 145,
        newest: false,
        description:
            "Anel delicado com inspiração floral.",
        sizes: ["12", "14", "16", "18"],
        colors: ["Dourado", "Prateado"],
        stock: 17
    },

    {
        id: 8,
        name: "Colar Coração",
        category: "Colares",
        price: 99.90,
        oldPrice: null,
        discount: 0,
        icon: "💖",
        rating: 4.9,
        sales: 360,
        newest: false,
        description:
            "Colar romântico com pingente de coração.",
        sizes: ["Único"],
        colors: ["Dourado", "Prateado"],
        stock: 25
    },

    {
        id: 9,
        name: "Pulseira Pérola",
        category: "Pulseiras",
        price: 109.90,
        oldPrice: 139.90,
        discount: 21,
        icon: "🤍",
        rating: 4.8,
        sales: 210,
        newest: true,
        description:
            "Pulseira com pérolas delicadas e acabamento elegante.",
        sizes: ["16cm", "18cm"],
        colors: ["Branco"],
        stock: 14
    },

    {
        id: 10,
        name: "Brinco Estrela",
        category: "Brincos",
        price: 54.90,
        oldPrice: null,
        discount: 0,
        icon: "⭐",
        rating: 4.7,
        sales: 195,
        newest: false,
        description:
            "Brinco pequeno em formato de estrela.",
        sizes: ["Único"],
        colors: ["Dourado", "Prateado"],
        stock: 35
    },

    {
        id: 11,
        name: "Berloque Estrela",
        category: "Berloques",
        price: 49.90,
        oldPrice: null,
        discount: 0,
        icon: "⭐",
        rating: 4.8,
        sales: 175,
        newest: true,
        description:
            "Berloque em formato de estrela.",
        sizes: ["Único"],
        colors: ["Dourado", "Prateado"],
        stock: 26
    },

    {
        id: 12,
        name: "Tornozeleira Pérola",
        category: "Tornozeleiras",
        price: 84.90,
        oldPrice: null,
        discount: 0,
        icon: "🌸",
        rating: 4.7,
        sales: 120,
        newest: true,
        description:
            "Tornozeleira delicada com detalhes de pérola.",
        sizes: ["P", "M", "G"],
        colors: ["Dourado"],
        stock: 20
    },

    {
        id: 13,
        name: "Anel Minimalista",
        category: "Anéis",
        price: 44.90,
        oldPrice: null,
        discount: 0,
        icon: "💍",
        rating: 4.5,
        sales: 110,
        newest: true,
        description:
            "Modelo minimalista para usar todos os dias.",
        sizes: ["12", "14", "16", "18", "20"],
        colors: ["Dourado", "Prateado"],
        stock: 32
    },

    {
        id: 14,
        name: "Colar Pérola",
        category: "Colares",
        price: 139.90,
        oldPrice: 169.90,
        discount: 18,
        icon: "📿",
        rating: 4.9,
        sales: 260,
        newest: false,
        description:
            "Colar elegante com acabamento inspirado em pérolas.",
        sizes: ["Único"],
        colors: ["Dourado"],
        stock: 11
    },

    {
        id: 15,
        name: "Pulseira Amor",
        category: "Pulseiras",
        price: 89.90,
        oldPrice: null,
        discount: 0,
        icon: "❤️",
        rating: 4.8,
        sales: 225,
        newest: true,
        description:
            "Pulseira delicada para representar momentos especiais.",
        sizes: ["16cm", "18cm", "20cm"],
        colors: ["Dourado"],
        stock: 21
    },

    {
        id: 16,
        name: "Brinco Flor",
        category: "Brincos",
        price: 74.90,
        oldPrice: 94.90,
        discount: 21,
        icon: "🌷",
        rating: 4.8,
        sales: 230,
        newest: false,
        description:
            "Brincos florais delicados.",
        sizes: ["Único"],
        colors: ["Dourado"],
        stock: 15
    },

    {
        id: 17,
        name: "Berloque Lua",
        category: "Berloques",
        price: 54.90,
        oldPrice: null,
        discount: 0,
        icon: "🌙",
        rating: 4.6,
        sales: 135,
        newest: true,
        description:
            "Berloque de lua para deixar sua pulseira única.",
        sizes: ["Único"],
        colors: ["Prateado"],
        stock: 28
    },

    {
        id: 18,
        name: "Tornozeleira Lua",
        category: "Tornozeleiras",
        price: 69.90,
        oldPrice: null,
        discount: 0,
        icon: "🌙",
        rating: 4.7,
        sales: 100,
        newest: false,
        description:
            "Tornozeleira com pequenos pingentes de lua.",
        sizes: ["P", "M", "G"],
        colors: ["Prateado"],
        stock: 18
    },

    {
        id: 19,
        name: "Anel Sol",
        category: "Anéis",
        price: 84.90,
        oldPrice: null,
        discount: 0,
        icon: "☀️",
        rating: 4.8,
        sales: 155,
        newest: true,
        description:
            "Anel inspirado no brilho do sol.",
        sizes: ["12", "14", "16", "18"],
        colors: ["Dourado"],
        stock: 16
    },

    {
        id: 20,
        name: "Colar Estrela",
        category: "Colares",
        price: 109.90,
        oldPrice: null,
        discount: 0,
        icon: "⭐",
        rating: 4.7,
        sales: 145,
        newest: true,
        description:
            "Colar delicado com pingente de estrela.",
        sizes: ["Único"],
        colors: ["Dourado", "Prateado"],
        stock: 19
    },

    {
        id: 21,
        name: "Pulseira Estrela",
        category: "Pulseiras",
        price: 69.90,
        oldPrice: 89.90,
        discount: 22,
        icon: "⭐",
        rating: 4.6,
        sales: 180,
        newest: false,
        description:
            "Pulseira delicada com pequenos detalhes de estrelas.",
        sizes: ["16cm", "18cm"],
        colors: ["Dourado"],
        stock: 24
    },

    {
        id: 22,
        name: "Brinco Coração",
        category: "Brincos",
        price: 59.90,
        oldPrice: null,
        discount: 0,
        icon: "💗",
        rating: 4.9,
        sales: 330,
        newest: true,
        description:
            "Brinco romântico em formato de coração.",
        sizes: ["Único"],
        colors: ["Dourado", "Prateado"],
        stock: 29
    },

    {
        id: 23,
        name: "Berloque Flor",
        category: "Berloques",
        price: 49.90,
        oldPrice: null,
        discount: 0,
        icon: "🌸",
        rating: 4.7,
        sales: 115,
        newest: true,
        description:
            "Berloque floral delicado.",
        sizes: ["Único"],
        colors: ["Dourado"],
        stock: 31
    },

    {
        id: 24,
        name: "Tornozeleira Butterfly Rose",
        category: "Tornozeleiras",
        price: 94.90,
        oldPrice: 119.90,
        discount: 21,
        icon: "🦋",
        rating: 4.8,
        sales: 205,
        newest: false,
        description:
            "Tornozeleira com detalhes delicados de borboletas.",
        sizes: ["P", "M", "G"],
        colors: ["Dourado"],
        stock: 12
    },

    {
        id: 25,
        name: "Anel Rose",
        category: "Anéis",
        price: 79.90,
        oldPrice: null,
        discount: 0,
        icon: "💍",
        rating: 4.8,
        sales: 190,
        newest: true,
        description:
            "Anel delicado com acabamento rosé.",
        sizes: ["12", "14", "16", "18"],
        colors: ["Rosé"],
        stock: 20
    },

    {
        id: 26,
        name: "Colar Butterfly",
        category: "Colares",
        price: 129.90,
        oldPrice: 159.90,
        discount: 19,
        icon: "🦋",
        rating: 4.9,
        sales: 270,
        newest: true,
        description:
            "Colar delicado com pingente de borboleta.",
        sizes: ["Único"],
        colors: ["Dourado", "Rosé"],
        stock: 17
    },

    {
        id: 27,
        name: "Pulseira Butterfly",
        category: "Pulseiras",
        price: 89.90,
        oldPrice: null,
        discount: 0,
        icon: "🦋",
        rating: 4.8,
        sales: 155,
        newest: false,
        description:
            "Pulseira inspirada na leveza das borboletas.",
        sizes: ["16cm", "18cm"],
        colors: ["Dourado"],
        stock: 22
    },

    {
        id: 28,
        name: "Brinco Lua",
        category: "Brincos",
        price: 64.90,
        oldPrice: null,
        discount: 0,
        icon: "🌙",
        rating: 4.7,
        sales: 125,
        newest: true,
        description:
            "Brinco delicado inspirado na lua.",
        sizes: ["Único"],
        colors: ["Prateado"],
        stock: 26
    },

    {
        id: 29,
        name: "Berloque Borboleta",
        category: "Berloques",
        price: 59.90,
        oldPrice: 74.90,
        discount: 20,
        icon: "🦋",
        rating: 4.9,
        sales: 240,
        newest: true,
        description:
            "Berloque em formato de borboleta.",
        sizes: ["Único"],
        colors: ["Dourado"],
        stock: 35
    },

    {
        id: 30,
        name: "Tornozeleira Coração",
        category: "Tornozeleiras",
        price: 79.90,
        oldPrice: null,
        discount: 0,
        icon: "❤️",
        rating: 4.6,
        sales: 140,
        newest: false,
        description:
            "Tornozeleira romântica com pequenos corações.",
        sizes: ["P", "M", "G"],
        colors: ["Dourado"],
        stock: 20
    }

];


/* =====================================================
   ESTADO DA LOJA
===================================================== */

let cart = JSON.parse(
    localStorage.getItem("auroraCart")
) || [];

let favorites = JSON.parse(
    localStorage.getItem("auroraFavorites")
) || [];


/* =====================================================
   ELEMENTOS
===================================================== */

const productsGrid =
    document.getElementById("productsGrid");

const newProducts =
    document.getElementById("newProducts");

const bestProducts =
    document.getElementById("bestProducts");

const cartCount =
    document.getElementById("cartCount");

const favoriteCount =
    document.getElementById("favoriteCount");

const cartModal =
    document.getElementById("cartModal");

const productModal =
    document.getElementById("productModal");

const checkoutModal =
    document.getElementById("checkoutModal");

const toast =
    document.getElementById("toast");


/* =====================================================
   FORMATAÇÃO
===================================================== */

function money(value) {

    return value.toLocaleString(
        "pt-BR",
        {
            style: "currency",
            currency: "BRL"
        }
    );

}


/* =====================================================
   PRODUTO CARD
===================================================== */

function createProductCard(product) {

    const favorite =
        favorites.includes(product.id);

    return `

        <article class="product-card">

            ${
                product.discount
                ?
                `<div class="discount">
                    -${product.discount}%
                </div>`
                :
                ""
            }

            <button
                class="favorite ${favorite ? "active" : ""}"
                onclick="toggleFavorite(${product.id})"
            >
                ${favorite ? "♥" : "♡"}
            </button>

            <div
                class="product-image"
                onclick="openProduct(${product.id})"
            >
                ${product.icon}
            </div>

            <div class="product-info">

                <span class="product-category">
                    ${product.category}
                </span>

                <h3 class="product-name">
                    ${product.name}
                </h3>

                <div class="rating">
                    ★★★★★
                    <span>
                        ${product.rating}
                    </span>
                </div>

                <div class="price">

                    ${
                        product.oldPrice
                        ?
                        `<span class="old-price">
                            ${money(product.oldPrice)}
                        </span>`
                        :
                        ""
                    }

                    <span class="current-price">
                        ${money(product.price)}
                    </span>

                </div>

            </div>

        </article>

    `;

}


/* =====================================================
   RENDER PRODUTOS
===================================================== */

function renderProducts(list = products) {

    productsGrid.innerHTML =
        list.map(createProductCard).join("");

}


function renderHomeProducts() {

    const newest =
        products
            .filter(product => product.newest)
            .slice(0, 4);

    const best =
        [...products]
            .sort((a, b) => b.sales - a.sales)
            .slice(0, 4);

    newProducts.innerHTML =
        newest.map(createProductCard).join("");

    bestProducts.innerHTML =
        best.map(createProductCard).join("");

}


/* =====================================================
   FILTROS
===================================================== */

function applyFilters() {

    const category =
        document.getElementById(
            "categoryFilter"
        ).value;

    const price =
        document.getElementById(
            "priceFilter"
        ).value;

    const sort =
        document.getElementById(
            "sortFilter"
        ).value;


    let result = [...products];


    if (category !== "all") {

        result =
            result.filter(
                product =>
                    product.category === category
            );

    }


    if (price !== "all") {

        result =
            result.filter(
                product =>
                    product.price <= Number(price)
            );

    }


    if (sort === "lowest") {

        result.sort(
            (a, b) => a.price - b.price
        );

    }


    if (sort === "highest") {

        result.sort(
            (a, b) => b.price - a.price
        );

    }


    if (sort === "rating") {

        result.sort(
            (a, b) => b.rating - a.rating
        );

    }


    if (sort === "sales") {

        result.sort(
            (a, b) => b.sales - a.sales
        );

    }


    renderProducts(result);

}


/* =====================================================
   PESQUISA
===================================================== */

function searchProducts() {

    const input =
        document.getElementById(
            "searchInput"
        );

    const term =
        input.value.toLowerCase().trim();


    if (!term) {

        renderProducts();

        return;

    }


    const result =
        products.filter(product =>

            product.name
                .toLowerCase()
                .includes(term)

            ||

            product.category
                .toLowerCase()
                .includes(term)

    );


    renderProducts(result);

    document
        .getElementById("produtos")
        .scrollIntoView();

}


/* =====================================================
   FAVORITOS
===================================================== */

function toggleFavorite(id) {

    if (favorites.includes(id)) {

        favorites =
            favorites.filter(
                favoriteId => favoriteId !== id
            );

        showToast(
            "Produto removido dos favoritos."
        );

    } else {

        favorites.push(id);

        showToast(
            "Produto adicionado aos favoritos! ♥"
        );

    }


    localStorage.setItem(
        "auroraFavorites",
        JSON.stringify(favorites)
    );


    updateCounters();

    renderProducts();

    renderHomeProducts();

}


function showFavorites() {

    const favoriteProducts =
        products.filter(
            product =>
                favorites.includes(product.id)
        );


    if (favoriteProducts.length === 0) {

        showToast(
            "Você ainda não possui favoritos."
        );

        return;

    }


    renderProducts(favoriteProducts);

    document
        .getElementById("produtos")
        .scrollIntoView();

}


/* =====================================================
   CARRINHO
===================================================== */

function addToCart(
    id,
    size,
    color,
    quantity = 1
) {

    const product =
        products.find(
            product => product.id === id
        );


    if (!product) return;


    const existing =
        cart.find(
            item =>
                item.id === id &&
                item.size === size &&
                item.color === color
        );


    if (existing) {

        existing.quantity += quantity;

    } else {

        cart.push({

            id,

            size,

            color,

            quantity

        });

    }


    localStorage.setItem(
        "auroraCart",
        JSON.stringify(cart)
    );


    updateCounters();

    renderCart();

    showToast(
        `${product.name} foi adicionado ao carrinho!`
    );

}


function removeFromCart(index) {

    cart.splice(index, 1);

    saveCart();

    renderCart();

}


function changeQuantity(index, amount) {

    cart[index].quantity += amount;


    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }


    saveCart();

    renderCart();

}


function saveCart() {

    localStorage.setItem(
        "auroraCart",
        JSON.stringify(cart)
    );

    updateCounters();

}


function updateCounters() {

    const totalItems =
        cart.reduce(
            (total, item) =>
                total + item.quantity,
            0
        );


    cartCount.textContent =
        totalItems;


    favoriteCount.textContent =
        favorites.length;

}


/* =====================================================
   RENDER CARRINHO
===================================================== */

function renderCart() {

    const container =
        document.getElementById(
            "cartItems"
        );

    const subtotalElement =
        document.getElementById(
            "cartSubtotal"
        );


    if (cart.length === 0) {

        container.innerHTML = `

            <div style="
                text-align:center;
                padding:50px 10px;
                color:#8b7c86;
            ">

                <div style="
                    font-size:50px;
                    margin-bottom:15px;
                ">
                    🛍️
                </div>

                <p>
                    Seu carrinho está vazio.
                </p>

            </div>

        `;

        subtotalElement.textContent =
            money(0);

        return;

    }


    let subtotal = 0;


    container.innerHTML =
        cart.map((item, index) => {

            const product =
                products.find(
                    product =>
                        product.id === item.id
                );


            if (!product) return "";


            const total =
                product.price *
                item.quantity;


            subtotal += total;


            return `

                <div class="cart-item">

                    <div class="cart-item-image">
                        ${product.icon}
                    </div>

                    <div>

                        <h4>
                            ${product.name}
                        </h4>

                        <p>
                            ${money(product.price)}
                        </p>

                        <small>
                            ${item.size} • ${item.color}
                        </small>

                        <div class="quantity">

                            <button
                                onclick="
                                    changeQuantity(
                                        ${index},
                                        -1
                                    )
                                "
                            >
                                −
                            </button>

                            <strong>
                                ${item.quantity}
                            </strong>

                            <button
                                onclick="
                                    changeQuantity(
                                        ${index},
                                        1
                                    )
                                "
                            >
                                +
                            </button>

                        </div>

                    </div>

                    <div>

                        <strong>
                            ${money(total)}
                        </strong>

                        <br>

                        <button
                            class="cart-remove"
                            onclick="
                                removeFromCart(
                                    ${index}
                                )
                            "
                        >
                            Remover
                        </button>

                    </div>

                </div>

            `;

        }).join("");


    subtotalElement.textContent =
        money(subtotal);

}


/* =====================================================
   PRODUTO INDIVIDUAL
===================================================== */

function openProduct(id) {

    const product =
        products.find(
            product => product.id === id
        );


    if (!product) return;


    const details =
        document.getElementById(
            "productDetails"
        );


    details.innerHTML = `

        <div class="product-detail">

            <div class="product-detail-image">
                ${product.icon}
            </div>

            <div>

                <span class="product-category">
                    ${product.category}
                </span>

                <h2>
                    ${product.name}
                </h2>

                <div class="rating">
                    ★★★★★
                    ${product.rating}
                </div>

                <div class="price">

                    ${
                        product.oldPrice
                        ?
                        `<span class="old-price">
                            ${money(product.oldPrice)}
                        </span>`
                        :
                        ""
                    }

                    <span class="current-price">
                        ${money(product.price)}
                    </span>

                </div>

                <p class="product-description">
                    ${product.description}
                </p>


                <div class="detail-options">

                    <label>
                        Tamanho
                    </label>

                    <select id="detailSize">

                        ${product.sizes.map(
                            size =>
                                `<option>
                                    ${size}
                                </option>`
                        ).join("")}

                    </select>

                </div>


                <div class="detail-options">

                    <label>
                        Cor
                    </label>

                    <select id="detailColor">

                        ${product.colors.map(
                            color =>
                                `<option>
                                    ${color}
                                </option>`
                        ).join("")}

                    </select>

                </div>


                <div class="quantity">

                    <button
                        id="detailMinus"
                    >
                        −
                    </button>

                    <strong id="detailQuantity">
                        1
                    </strong>

                    <button
                        id="detailPlus"
                    >
                        +
                    </button>

                </div>


                <p style="
                    font-size:11px;
                    color:#8b7c86;
                    margin-bottom:20px;
                ">
                    ${product.stock}
                    unidades disponíveis
                </p>


                <button
                    class="btn-primary"
                    id="addDetailButton"
                >
                    Adicionar ao carrinho
                </button>

            </div>

        </div>

    `;


    productModal.classList.add("active");


    let quantity = 1;


    document
        .getElementById("detailPlus")
        .onclick = () => {

            if (quantity < product.stock) {

                quantity++;

                document
                    .getElementById(
                        "detailQuantity"
                    )
                    .textContent = quantity;

            }

        };


    document
        .getElementById("detailMinus")
        .onclick = () => {

            if (quantity > 1) {

                quantity--;

                document
                    .getElementById(
                        "detailQuantity"
                    )
                    .textContent = quantity;

            }

        };


    document
        .getElementById("addDetailButton")
        .onclick = () => {

            const size =
                document.getElementById(
                    "detailSize"
                ).value;

            const color =
                document.getElementById(
                    "detailColor"
                ).value;


            addToCart(
                product.id,
                size,
                color,
                quantity
            );

            productModal.classList.remove(
                "active"
            );

        };

}


/* =====================================================
   CHECKOUT
===================================================== */

function openCheckout() {

    if (cart.length === 0) {

        showToast(
            "Adicione produtos ao carrinho primeiro."
        );

        return;

    }


    cartModal.classList.remove("active");

    checkoutModal.classList.add("active");


    const summary =
        document.getElementById(
            "checkoutSummary"
        );


    let subtotal = 0;


    summary.innerHTML =
        cart.map(item => {

            const product =
                products.find(
                    product =>
                        product.id === item.id
                );


            const total =
                product.price *
                item.quantity;


            subtotal += total;


            return `

                <div class="summary-line">

                    <span>
                        ${product.name}
                        × ${item.quantity}
                    </span>

                    <strong>
                        ${money(total)}
                    </strong>

                </div>

            `;

        }).join("");


    document.getElementById(
        "checkoutTotal"
    ).textContent = money(subtotal);

}


/* =====================================================
   PEDIDO
===================================================== */

function finishOrder(event) {

    event.preventDefault();


    const orderNumber =
        Math.floor(
            100000 +
            Math.random() * 900000
        );


    alert(
        `Pedido #${orderNumber} realizado com sucesso! 💗\n\n` +
        `Obrigada por comprar na Aurora Acessórios!\n\n` +
        `Seu pedido está sendo preparado.`
    );


    cart = [];

    saveCart();

    checkoutModal.classList.remove(
        "active"
    );

    renderCart();

}


/* =====================================================
   TOAST
===================================================== */

function showToast(message) {

    toast.textContent =
        message;

    toast.classList.add("show");


    setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);

}


/* =====================================================
   MENU MOBILE
===================================================== */

document
    .getElementById("menuBtn")
    .addEventListener(
        "click",
        () => {

            document
                .getElementById("nav")
                .classList.toggle("active");

        }
    );


/* =====================================================
   PESQUISA
===================================================== */

document
    .getElementById("searchButton")
    .addEventListener(
        "click",
        () => {

            document
                .getElementById(
                    "searchArea"
                )
                .classList.toggle("active");

        }
    );


document
    .getElementById("searchSubmit")
    .addEventListener(
        "click",
        searchProducts
    );


document
    .getElementById("searchInput")
    .addEventListener(
        "keydown",
        event => {

            if (event.key === "Enter") {

                searchProducts();

            }

        }
    );


/* =====================================================
   FILTROS
===================================================== */

document
    .getElementById("categoryFilter")
    .addEventListener(
        "change",
        applyFilters
    );


document
    .getElementById("priceFilter")
    .addEventListener(
        "change",
        applyFilters
    );


document
    .getElementById("sortFilter")
    .addEventListener(
        "change",
        applyFilters
    );


/* =====================================================
   CATEGORIAS
===================================================== */

document
    .querySelectorAll(
        ".categories button"
    )
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const category =
                    button.dataset.category;


                document
                    .getElementById(
                        "categoryFilter"
                    )
                    .value = category;


                applyFilters();


                document
                    .getElementById(
                        "produtos"
                    )
                    .scrollIntoView();

            }
        );

    });


/* =====================================================
   FAVORITOS
===================================================== */

document
    .getElementById("favoriteButton")
    .addEventListener(
        "click",
        showFavorites
    );


/* =====================================================
   CARRINHO
===================================================== */

document
    .getElementById("cartButton")
    .addEventListener(
        "click",
        () => {

            renderCart();

            cartModal.classList.add(
                "active"
            );

        }
    );


document
    .getElementById("closeCartModal")
    .addEventListener(
        "click",
        () => {

            cartModal.classList.remove(
                "active"
            );

        }
    );


/* =====================================================
   PRODUTO MODAL
===================================================== */

document
    .getElementById("closeProductModal")
    .addEventListener(
        "click",
        () => {

            productModal.classList.remove(
                "active"
            );

        }
    );


/* =====================================================
   CHECKOUT
===================================================== */

document
    .getElementById("checkoutButton")
    .addEventListener(
        "click",
        openCheckout
    );


document
    .getElementById("closeCheckout")
    .addEventListener(
        "click",
        () => {

            checkoutModal.classList.remove(
                "active"
            );

        }
    );


document
    .getElementById("checkoutForm")
    .addEventListener(
        "submit",
        finishOrder
    );


/* =====================================================
   CONTATO
===================================================== */

document
    .getElementById("contactForm")
    .addEventListener(
        "submit",
        event => {

            event.preventDefault();

            showToast(
                "Mensagem enviada com sucesso! 💗"
            );

            event.target.reset();

        }
    );


/* =====================================================
   FECHAR MODAIS CLICANDO FORA
===================================================== */

window.addEventListener(
    "click",
    event => {

        if (event.target === productModal) {

            productModal.classList.remove(
                "active"
            );

        }

        if (event.target === cartModal) {

            cartModal.classList.remove(
                "active"
            );

        }

        if (event.target === checkoutModal) {

            checkoutModal.classList.remove(
                "active"
            );

        }

    }
);


/* =====================================================
   INICIALIZAÇÃO
===================================================== */

renderProducts();

renderHomeProducts();

renderCart();

updateCounters();
