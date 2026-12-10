
document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("ethMenuToggle");
    const navigation = document.getElementById("ethNavigation");

    const darkToggle = document.getElementById("ethDarkToggle");
    const rtlToggle = document.getElementById("ethRtlToggle");

    const dropdowns = document.querySelectorAll(".eth-dropdown");

    /* ==========================================
       MOBILE MENU
    ========================================== */

    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navigation.classList.toggle("active");

            menuToggle.classList.toggle("active", isOpen);
            menuToggle.setAttribute("aria-expanded", isOpen);
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );

        });

    }


    /* ==========================================
       DROPDOWN MENU
    ========================================== */

    dropdowns.forEach(function (dropdown) {

        const dropdownToggle = dropdown.querySelector(
            ".eth-dropdown-toggle"
        );

        if (!dropdownToggle) return;

        dropdownToggle.addEventListener("click", function () {

            if (window.innerWidth <= 1024) {

                const isOpen = dropdown.classList.toggle("open");

                dropdownToggle.setAttribute("aria-expanded", isOpen);

            }

        });

    });


    /* ==========================================
       DARK MODE
    ========================================== */

    const savedTheme = localStorage.getItem("ethniqura-theme");

    if (savedTheme === "dark") {
        document.documentElement.classList.add("dark-mode");
    }

    function updateDarkIcon() {

        if (!darkToggle) return;

        const icon = darkToggle.querySelector("i");

        if (!icon) return;

        const isDark = document.documentElement.classList.contains(
            "dark-mode"
        );

        icon.className = isDark
            ? "fa-solid fa-sun"
            : "fa-solid fa-moon";

    }

    updateDarkIcon();

    if (darkToggle) {

        darkToggle.addEventListener("click", function () {

            document.documentElement.classList.toggle("dark-mode");

            const isDark = document.documentElement.classList.contains(
                "dark-mode"
            );

            localStorage.setItem(
                "ethniqura-theme",
                isDark ? "dark" : "light"
            );

            updateDarkIcon();

        });

    }


    /* ==========================================
       RTL TOGGLE
    ========================================== */

    const savedDirection = localStorage.getItem("ethniqura-direction");

    if (savedDirection === "rtl") {
        document.documentElement.setAttribute("dir", "rtl");
    }

    if (rtlToggle) {

        rtlToggle.addEventListener("click", function () {

            const currentDirection =
                document.documentElement.getAttribute("dir");

            const newDirection =
                currentDirection === "rtl" ? "ltr" : "rtl";

            document.documentElement.setAttribute("dir", newDirection);

            localStorage.setItem(
                "ethniqura-direction",
                newDirection
            );

        });

    }


    /* ==========================================
       CLOSE MOBILE MENU AFTER NAVIGATION
    ========================================== */

    document.querySelectorAll(
        ".eth-nav-menu a"
    ).forEach(function (link) {

        link.addEventListener("click", function () {

            if (window.innerWidth <= 1024 && navigation) {

                navigation.classList.remove("active");

                if (menuToggle) {
                    menuToggle.classList.remove("active");
                    menuToggle.setAttribute("aria-expanded", "false");
                    menuToggle.setAttribute("aria-label", "Open navigation");
                }

            }

        });

    });


    /* ==========================================
       RESET MOBILE MENU ON DESKTOP
    ========================================== */

    window.addEventListener("resize", function () {

        if (window.innerWidth > 1024) {

            navigation?.classList.remove("active");
            menuToggle?.classList.remove("active");

            menuToggle?.setAttribute("aria-expanded", "false");

            dropdowns.forEach(function (dropdown) {
                dropdown.classList.remove("open");

                dropdown.querySelector(
                    ".eth-dropdown-toggle"
                )?.setAttribute("aria-expanded", "false");
            });

        }

    });

});











/*******************HOME-1**************/


/* ==========================================
   ETHNIQURA HOME 1 - HERO SLIDER
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const hero = document.querySelector(".eth-home1-hero");

    if (!hero) return;

    const slides = hero.querySelectorAll(".eth-home1-hero-slide");
    const dots = hero.querySelectorAll(".eth-home1-hero-dot");

    if (!slides.length || !dots.length) return;

    let currentSlide = 0;
    let slideInterval;

    const slideDuration = 5000;

    // SHOW SELECTED SLIDE
    function showSlide(index) {

        slides.forEach((slide, i) => {
            slide.classList.toggle("active", i === index);
        });

        dots.forEach((dot, i) => {
            dot.classList.toggle("active", i === index);
        });

        currentSlide = index;
    }

    // NEXT SLIDE
    function nextSlide() {

        let nextIndex = (currentSlide + 1) % slides.length;

        showSlide(nextIndex);
    }

    // START AUTOPLAY
    function startSlider() {

        stopSlider();

        slideInterval = setInterval(function () {
            nextSlide();
        }, slideDuration);

    }

    // STOP AUTOPLAY
    function stopSlider() {

        clearInterval(slideInterval);

    }

    // DOT CLICK NAVIGATION
    dots.forEach((dot, index) => {

        dot.addEventListener("click", function () {

            showSlide(index);

            startSlider();

        });

    });

    // PAUSE WHEN MOUSE ENTERS HERO
    hero.addEventListener("mouseenter", stopSlider);

    // RESUME WHEN MOUSE LEAVES HERO
    hero.addEventListener("mouseleave", startSlider);

    // INITIAL SLIDE
    showSlide(0);

    // START AUTOMATIC SLIDER
    startSlider();

});









document.addEventListener("DOMContentLoaded", function () {

    const shop = document.querySelector(".eth-kurtis-shop");

    if (!shop) return;

    /* =====================================
       ELEMENTS
    ===================================== */

    const productGrid = shop.querySelector(".eth-kurtis-product-grid");
    const products = Array.from(
        shop.querySelectorAll(".eth-kurtis-product-card")
    );

    const filterGroups = shop.querySelectorAll(".eth-kurtis-filter-group");
    const clearFilterBtn = shop.querySelector(".eth-kurtis-filter-clear");
    const applyFilterBtn = shop.querySelector(".eth-kurtis-apply-filter");

    const sortSelect = shop.querySelector(".eth-kurtis-shop-sort select");

    const countText = shop.querySelector(".eth-kurtis-shop-count span");
    const pagination = shop.querySelector(".eth-kurtis-pagination");

    const noProducts = shop.querySelector(".eth-kurtis-no-products");
    const emptyClearBtn = shop.querySelector(".eth-kurtis-empty-clear");

    const priceRange = shop.querySelector(".eth-kurtis-price-range");
    const priceValues = shop.querySelector(".eth-kurtis-price-values");

    /* =====================================
       SETTINGS
    ===================================== */

    const pageSize = 6;

    let currentPage = 1;

    const originalOrder = products.map((product, index) => ({
        element: product,
        index: index
    }));

    let filteredProducts = [...originalOrder];


    /* =====================================
       GET FILTER VALUES
    ===================================== */

    function getCheckedValues(groupName) {

        const checked = shop.querySelectorAll(
            `input[name="${groupName}"]:checked`
        );

        return Array.from(checked).map(input =>
            input.value.toLowerCase()
        );
    }


    /* =====================================
       FILTER MATCHING
    ===================================== */

    function matchesFilters(product) {

        const typeValues = getCheckedValues("kurti-type");
        const fabricValues = getCheckedValues("fabric");
        const sizeValues = getCheckedValues("size");
        const colourValues = getCheckedValues("colour");
        const occasionValues = getCheckedValues("occasion");

        const type = (product.dataset.type || "").toLowerCase();
        const fabric = (product.dataset.fabric || "").toLowerCase();
        const colour = (product.dataset.colour || "").toLowerCase();

        const sizes = (product.dataset.sizes || "")
            .toLowerCase()
            .split(",");

        const occasions = (product.dataset.occasion || "")
            .toLowerCase()
            .split(",");

        const price = Number(product.dataset.price || 0);

        const maxPrice = priceRange
            ? Number(priceRange.value)
            : Infinity;

        const typeMatch =
            !typeValues.length || typeValues.includes(type);

        const fabricMatch =
            !fabricValues.length || fabricValues.includes(fabric);

        const sizeMatch =
            !sizeValues.length ||
            sizeValues.some(size => sizes.includes(size));

        const colourMatch =
            !colourValues.length || colourValues.includes(colour);

        const occasionMatch =
            !occasionValues.length ||
            occasionValues.some(occasion => occasions.includes(occasion));

        const priceMatch = price <= maxPrice;

        return (
            typeMatch &&
            fabricMatch &&
            sizeMatch &&
            colourMatch &&
            occasionMatch &&
            priceMatch
        );
    }


    /* =====================================
       SORT PRODUCTS
    ===================================== */

    function sortProducts(list) {

        const sorted = [...list];

        if (!sortSelect) return sorted;

        const sortValue = sortSelect.value;

        switch (sortValue) {

            case "price-low":
                sorted.sort((a, b) =>
                    Number(a.element.dataset.price) -
                    Number(b.element.dataset.price)
                );
                break;

            case "price-high":
                sorted.sort((a, b) =>
                    Number(b.element.dataset.price) -
                    Number(a.element.dataset.price)
                );
                break;

            case "newest":
                sorted.sort((a, b) =>
                    Number(b.element.dataset.date || b.index) -
                    Number(a.element.dataset.date || a.index)
                );
                break;

            case "popular":
                sorted.sort((a, b) =>
                    Number(b.element.dataset.popularity || 0) -
                    Number(a.element.dataset.popularity || 0)
                );
                break;

            default:
                sorted.sort((a, b) => a.index - b.index);
        }

        return sorted;
    }


    /* =====================================
       UPDATE PRODUCT COUNT
    ===================================== */

    function updateCount(total, start, end) {

        if (!countText) return;

        if (total === 0) {
            countText.textContent = "Showing 0 products";
            return;
        }

        countText.textContent =
            `Showing ${String(start).padStart(2, "0")}–${String(end).padStart(2, "0")} of ${total} products`;
    }


    /* =====================================
       PAGINATION
    ===================================== */

    function renderPagination(totalPages) {

        if (!pagination) return;

        pagination.innerHTML = "";

        if (totalPages <= 1) {
            pagination.style.display = "none";
            return;
        }

        pagination.style.display = "flex";

        function createButton(label, className, page, disabled = false) {

            const button = document.createElement("button");

            button.type = "button";
            button.className = className;
            button.textContent = label;
            button.disabled = disabled;

            if (className.includes("page-number")) {
                button.classList.toggle(
                    "active",
                    page === currentPage
                );

                button.setAttribute(
                    "aria-label",
                    `Page ${page}`
                );
            }

            button.addEventListener("click", function () {
                currentPage = page;
                renderProducts();
            });

            pagination.appendChild(button);
        }

        createButton(
            "‹",
            "eth-kurtis-page-arrow",
            Math.max(1, currentPage - 1),
            currentPage === 1
        );

        for (let page = 1; page <= totalPages; page++) {

            createButton(
                page,
                "eth-kurtis-page-number",
                page
            );
        }

        createButton(
            "›",
            "eth-kurtis-page-arrow",
            Math.min(totalPages, currentPage + 1),
            currentPage === totalPages
        );
    }


    /* =====================================
       RENDER PRODUCTS
    ===================================== */

    function renderProducts() {

        filteredProducts = sortProducts(
            originalOrder.filter(item =>
                matchesFilters(item.element)
            )
        );

        const total = filteredProducts.length;
        const totalPages = Math.ceil(total / pageSize);

        if (currentPage > totalPages) {
            currentPage = Math.max(1, totalPages);
        }

        const startIndex = (currentPage - 1) * pageSize;
        const endIndex = Math.min(startIndex + pageSize, total);

        products.forEach(product => {
            product.hidden = true;
        });

        if (productGrid) {

            const visibleItems = filteredProducts.slice(
                startIndex,
                endIndex
            );

            visibleItems.forEach(item => {

                item.element.hidden = false;

                productGrid.appendChild(item.element);
            });
        }

        updateCount(total, total === 0 ? 0 : startIndex + 1, endIndex);

        renderPagination(totalPages);

        if (noProducts) {
            noProducts.hidden = total !== 0;
        }

        if (productGrid) {
            productGrid.style.display = total === 0 ? "none" : "grid";
        }
    }


    /* =====================================
       APPLY FILTERS
    ===================================== */

    function applyFilters() {

        currentPage = 1;
        renderProducts();
    }

    shop.querySelectorAll(
        '.eth-kurtis-filter-group input[type="checkbox"]'
    ).forEach(input => {

        input.addEventListener("change", applyFilters);
    });

    if (applyFilterBtn) {
        applyFilterBtn.addEventListener("click", applyFilters);
    }


    /* =====================================
       CLEAR ALL FILTERS
    ===================================== */

    function clearAllFilters() {

        shop.querySelectorAll(
            '.eth-kurtis-filter-group input[type="checkbox"]'
        ).forEach(input => {
            input.checked = false;
        });

        if (priceRange) {
            priceRange.value = priceRange.max || 5000;
            updatePriceLabel();
        }

        currentPage = 1;
        renderProducts();
    }

    if (clearFilterBtn) {
        clearFilterBtn.addEventListener("click", clearAllFilters);
    }

    if (emptyClearBtn) {
        emptyClearBtn.addEventListener("click", clearAllFilters);
    }


    /* =====================================
       PRICE RANGE
    ===================================== */

    function updatePriceLabel() {

        if (!priceRange || !priceValues) return;

        const maxPrice = Number(priceRange.value);

        const labels = priceValues.querySelectorAll("span");

        if (labels.length >= 2) {
            labels[1].textContent =
                `₹${maxPrice.toLocaleString("en-IN")}`;
        }
    }

    if (priceRange) {

        priceRange.addEventListener("input", function () {
            updatePriceLabel();
            applyFilters();
        });

        updatePriceLabel();
    }


    /* =====================================
       SORTING
    ===================================== */

    if (sortSelect) {
        sortSelect.addEventListener("change", function () {
            currentPage = 1;
            renderProducts();
        });
    }


    /* =====================================
       WISHLIST
    ===================================== */

    shop.addEventListener("click", function (event) {

        const wishlistBtn = event.target.closest(
            ".eth-kurtis-wishlist"
        );

        if (!wishlistBtn || !shop.contains(wishlistBtn)) return;

        wishlistBtn.classList.toggle("active");

        const icon = wishlistBtn.querySelector("i");

        if (icon) {
            icon.classList.toggle("fa-regular");
            icon.classList.toggle("fa-solid");
        }

        const isAdded = wishlistBtn.classList.contains("active");

        wishlistBtn.setAttribute(
            "aria-pressed",
            String(isAdded)
        );

        wishlistBtn.setAttribute(
            "aria-label",
            isAdded ? "Remove from wishlist" : "Add to wishlist"
        );

        wishlistBtn.dispatchEvent(
            new CustomEvent("ethniqura:wishlist-change", {
                bubbles: true,
                detail: {
                    added: isAdded,
                    product: wishlistBtn.closest(
                        ".eth-kurtis-product-card"
                    )
                }
            })
        );
    });


    /* =====================================
       ADD TO CART
    ===================================== */

    shop.addEventListener("click", function (event) {

        const cartBtn = event.target.closest(
            ".eth-kurtis-add-cart"
        );

        if (!cartBtn || !shop.contains(cartBtn)) return;

        const productCard = cartBtn.closest(
            ".eth-kurtis-product-card"
        );

        if (!productCard) return;

        const productName =
            productCard.querySelector(".eth-kurtis-product-info h4")
                ?.textContent.trim() || "Kurti";

        const productPrice =
            productCard.dataset.price || "0";

        const productImage =
            productCard.querySelector(".eth-kurtis-product-image img")
                ?.getAttribute("src") || "";

        const productData = {
            name: productName,
            price: Number(productPrice),
            image: productImage,
            quantity: 1,
            element: productCard
        };

        cartBtn.dispatchEvent(
            new CustomEvent("ethniqura:add-to-cart", {
                bubbles: true,
                detail: productData
            })
        );

        const originalText = cartBtn.innerHTML;

        cartBtn.innerHTML =
            '<i class="fa-solid fa-check"></i> Added to Cart';

        cartBtn.classList.add("added");

        setTimeout(() => {
            cartBtn.innerHTML = originalText;
            cartBtn.classList.remove("added");
        }, 1500);
    });


    /* =====================================
       QUICK VIEW
       Event hook for a quick-view modal
    ===================================== */

    shop.addEventListener("click", function (event) {

        const quickViewBtn = event.target.closest(
            ".eth-kurtis-quick-view"
        );

        if (!quickViewBtn || !shop.contains(quickViewBtn)) return;

        event.preventDefault();

        const productCard = quickViewBtn.closest(
            ".eth-kurtis-product-card"
        );

        if (!productCard) return;

        shop.dispatchEvent(
            new CustomEvent("ethniqura:quick-view", {
                bubbles: true,
                detail: {
                    product: productCard
                }
            })
        );
    });


    /* =====================================
       INITIAL LOAD
    ===================================== */

    products.forEach(product => {
        product.hidden = true;
    });

    renderProducts();

});












// =========================================
// SECTION 05 - ALL LEHENGAS COLLECTION
// JAVASCRIPT
// =========================================

document.addEventListener("DOMContentLoaded", function () {

    const shop = document.querySelector(".eth-lehenga-shop");

    if (!shop) return;

    const productsGrid = shop.querySelector(".eth-lehenga-products-grid");
    const productCards = Array.from(
        shop.querySelectorAll(".eth-lehenga-product-card")
    );

    const filterSidebar = shop.querySelector(".eth-lehenga-filter");
    const filterToggle = shop.querySelector("#lehengaFilterToggle");
    const clearFilters = shop.querySelector("#lehengaClearFilters");
    const resetEmpty = shop.querySelector("#lehengaResetEmpty");

    const sortSelect = shop.querySelector("#lehengaSort");
    const priceRange = shop.querySelector("#lehengaPriceRange");
    const priceValue = shop.querySelector("#lehengaPriceValue");

    const resultCount = shop.querySelector(".eth-lehenga-result-count");
    const emptyMessage = shop.querySelector(".eth-lehenga-no-results");
    const pagination = shop.querySelector(".eth-lehenga-pagination");

    const pageSize = 4;
    let currentPage = 1;
    let filteredProducts = [...productCards];


    // =====================================
    // TOAST MESSAGE
    // =====================================

    function showToast(message) {

        let toast = document.querySelector(".eth-lehenga-toast");

        if (!toast) {
            toast = document.createElement("div");
            toast.className = "eth-lehenga-toast";
            document.body.appendChild(toast);
        }

        toast.textContent = message;
        toast.classList.add("show");

        clearTimeout(toast.hideTimer);

        toast.hideTimer = setTimeout(function () {
            toast.classList.remove("show");
        }, 2200);
    }


    // =====================================
    // MOBILE FILTER TOGGLE
    // =====================================

    if (filterToggle && filterSidebar) {

        filterToggle.addEventListener("click", function () {

            filterSidebar.classList.toggle("is-open");

            const isOpen = filterSidebar.classList.contains("is-open");

            filterToggle.innerHTML = isOpen
                ? '<i class="fa-solid fa-xmark"></i> Close Filters'
                : '<i class="fa-solid fa-sliders"></i> Filters';

        });

    }


    // =====================================
    // FILTER ACCORDION
    // =====================================

    shop.querySelectorAll(".eth-lehenga-filter-heading").forEach(function (heading) {

        const options = heading.nextElementSibling;
        const icon = heading.querySelector("i");

        if (!options || !icon) return;

        // Initially open the first filter only.
        const initiallyOpen = heading ===
            shop.querySelector(".eth-lehenga-filter-heading");

        options.style.display = initiallyOpen ? "flex" : "none";
        icon.className = initiallyOpen
            ? "fa-solid fa-minus"
            : "fa-solid fa-plus";

        heading.addEventListener("click", function () {

            const isOpen = options.style.display !== "none";

            options.style.display = isOpen ? "none" : "flex";

            icon.className = isOpen
                ? "fa-solid fa-plus"
                : "fa-solid fa-minus";

        });

    });


    // =====================================
    // GET SELECTED FILTERS
    // =====================================

    function getSelectedValues(name) {

        return Array.from(
            shop.querySelectorAll(
                'input[name="' + name + '"]:checked'
            )
        ).map(function (input) {
            return input.value.toLowerCase();
        });

    }


    // =====================================
    // APPLY FILTERS
    // =====================================

    function applyFilters() {

        const styles = getSelectedValues("style");
        const fabrics = getSelectedValues("fabric");
        const occasions = getSelectedValues("occasion");
        const colours = getSelectedValues("colour");
        const sizes = getSelectedValues("size");

        const maxPrice = Number(priceRange.value);

        filteredProducts = productCards.filter(function (card) {

            const style = card.dataset.style;
            const fabric = card.dataset.fabric;
            const occasion = card.dataset.occasion;
            const colour = card.dataset.colour;
            const availableSizes = card.dataset.sizes
                .toLowerCase()
                .split(" ");

            const price = Number(card.dataset.price);

            const matchesStyle =
                styles.length === 0 || styles.includes(style);

            const matchesFabric =
                fabrics.length === 0 || fabrics.includes(fabric);

            const matchesOccasion =
                occasions.length === 0 || occasions.includes(occasion);

            const matchesColour =
                colours.length === 0 || colours.includes(colour);

            const matchesSize =
                sizes.length === 0 ||
                sizes.some(function (size) {
                    return availableSizes.includes(size);
                });

            const matchesPrice = price <= maxPrice;

            return (
                matchesStyle &&
                matchesFabric &&
                matchesOccasion &&
                matchesColour &&
                matchesSize &&
                matchesPrice
            );

        });

        currentPage = 1;

        sortProducts();
        renderProducts();

    }


    // =====================================
    // SORT PRODUCTS
    // =====================================

    function sortProducts() {

        const sortType = sortSelect.value;

        if (sortType === "low-high") {

            filteredProducts.sort(function (a, b) {
                return Number(a.dataset.price) - Number(b.dataset.price);
            });

        } else if (sortType === "high-low") {

            filteredProducts.sort(function (a, b) {
                return Number(b.dataset.price) - Number(a.dataset.price);
            });

        } else if (sortType === "newest") {

            filteredProducts.sort(function (a, b) {
                return Number(b.dataset.popular) - Number(a.dataset.popular);
            });

        } else {

            filteredProducts.sort(function (a, b) {
                return Number(a.dataset.popular) - Number(b.dataset.popular);
            });

        }

    }


    // =====================================
    // RENDER PRODUCTS
    // =====================================

    function renderProducts() {

        const totalProducts = filteredProducts.length;
        const totalPages = Math.ceil(totalProducts / pageSize);

        currentPage = Math.min(
            Math.max(currentPage, 1),
            Math.max(totalPages, 1)
        );

        productCards.forEach(function (card) {
            card.style.display = "none";
            card.classList.remove("is-last-in-page");
        });

        const startIndex = (currentPage - 1) * pageSize;
        const endIndex = Math.min(startIndex + pageSize, totalProducts);

        const pageProducts = filteredProducts.slice(startIndex, endIndex);

        pageProducts.forEach(function (card) {
            card.style.display = "";
            productsGrid.appendChild(card);
        });

        if (pageProducts.length % 3 === 1 && pageProducts.length > 1) {
            pageProducts[pageProducts.length - 1].classList.add("is-last-in-page");
        }

        resultCount.textContent = totalProducts;

        emptyMessage.hidden = totalProducts !== 0;
        productsGrid.style.display = totalProducts === 0 ? "none" : "grid";

        renderPagination(totalPages);

    }


    // =====================================
    // PAGINATION
    // =====================================

    function renderPagination(totalPages) {

        pagination.innerHTML = "";

        if (totalPages <= 1) {
            pagination.style.display = "none";
            return;
        }

        pagination.style.display = "flex";

        function createPageButton(label, page, isActive, isArrow) {

            const button = document.createElement("button");

            button.type = "button";
            button.className = isArrow
                ? "eth-lehenga-page-arrow"
                : "eth-lehenga-page";

            if (isActive) {
                button.classList.add("active");
            }

            button.innerHTML = label;

            button.addEventListener("click", function () {

                if (page < 1 || page > totalPages) return;

                currentPage = page;
                renderProducts();

                shop.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            });

            pagination.appendChild(button);

        }

        createPageButton(
            '<i class="fa-solid fa-chevron-left"></i>',
            currentPage - 1,
            false,
            true
        );

        for (let page = 1; page <= totalPages; page++) {

            createPageButton(
                page,
                page,
                page === currentPage,
                false
            );

        }

        createPageButton(
            '<i class="fa-solid fa-chevron-right"></i>',
            currentPage + 1,
            false,
            true
        );

    }


    // =====================================
    // PRICE RANGE
    // =====================================

    if (priceRange && priceValue) {

        priceRange.addEventListener("input", function () {

            const formattedPrice = Number(priceRange.value)
                .toLocaleString("en-IN");

            priceValue.textContent = "₹" + formattedPrice;

            applyFilters();

        });

    }


    // =====================================
    // FILTER INPUT EVENTS
    // =====================================

    shop.querySelectorAll(
        '.eth-lehenga-filter input[type="checkbox"]'
    ).forEach(function (input) {

        input.addEventListener("change", applyFilters);

    });


    // =====================================
    // SORT EVENT
    // =====================================

    if (sortSelect) {

        sortSelect.addEventListener("change", function () {

            sortProducts();
            currentPage = 1;
            renderProducts();

        });

    }


    // =====================================
    // CLEAR ALL FILTERS
    // =====================================

    function resetAllFilters() {

        shop.querySelectorAll(
            '.eth-lehenga-filter input[type="checkbox"]'
        ).forEach(function (input) {
            input.checked = false;
        });

        if (priceRange) {
            priceRange.value = 50000;
            priceValue.textContent = "₹50,000";
        }

        if (sortSelect) {
            sortSelect.value = "popular";
        }

        currentPage = 1;

        applyFilters();

    }

    if (clearFilters) {
        clearFilters.addEventListener("click", resetAllFilters);
    }

    if (resetEmpty) {
        resetEmpty.addEventListener("click", resetAllFilters);
    }


    // =====================================
    // WISHLIST
    // =====================================

    shop.querySelectorAll(".eth-lehenga-wishlist").forEach(function (button) {

        button.addEventListener("click", function () {

            const icon = button.querySelector("i");

            const isWishlisted = button.classList.toggle("is-wishlisted");

            if (isWishlisted) {

                icon.classList.remove("fa-regular");
                icon.classList.add("fa-solid");

                showToast("Added to your wishlist");

            } else {

                icon.classList.remove("fa-solid");
                icon.classList.add("fa-regular");

                showToast("Removed from your wishlist");

            }

        });

    });


    // =====================================
    // QUICK VIEW POPUP
    // =====================================

    function closeQuickView() {

        const modal = document.querySelector(".eth-lehenga-quick-modal");

        if (modal) {
            modal.remove();
            document.body.style.overflow = "";
        }

    }


    function openQuickView(card) {

        closeQuickView();

        const image = card.querySelector(".eth-lehenga-product-image-wrap img");
        const title = card.querySelector(".eth-lehenga-product-info h3");
        const category = card.querySelector(".eth-lehenga-product-category");
        const price = card.querySelector(".eth-lehenga-product-price strong");
        const oldPrice = card.querySelector(".eth-lehenga-product-price del");

        const modal = document.createElement("div");

        modal.className = "eth-lehenga-quick-modal";

        modal.innerHTML = `
            <div class="eth-lehenga-quick-modal-overlay"></div>

            <div class="eth-lehenga-quick-modal-content">

                <button type="button"
                        class="eth-lehenga-quick-modal-close"
                        aria-label="Close">
                    <i class="fa-solid fa-xmark"></i>
                </button>

                <div class="eth-lehenga-quick-modal-image">
                    <img src="${image.src}" alt="${image.alt}">
                </div>

                <div class="eth-lehenga-quick-modal-info">

                    <span>${category.textContent}</span>

                    <h2>${title.textContent}</h2>

                    <div class="eth-lehenga-quick-modal-price">
                        <strong>${price.textContent}</strong>
                        <del>${oldPrice ? oldPrice.textContent : ""}</del>
                    </div>

                    <p>
                        Discover elegant craftsmanship and beautiful detailing
                        with this exclusive lehenga design.
                    </p>

                    <div class="eth-lehenga-quick-modal-sizes">
                        <strong>Available Sizes</strong>
                        <div>${card.dataset.sizes.toUpperCase().split(" ").join(" · ")}</div>
                    </div>

                    <button type="button" class="eth-lehenga-quick-modal-cart">
                        <i class="fa-solid fa-bag-shopping"></i>
                        Add to Cart
                    </button>

                </div>

            </div>
        `;

        document.body.appendChild(modal);
        document.body.style.overflow = "hidden";

        modal.querySelector(".eth-lehenga-quick-modal-close")
            .addEventListener("click", closeQuickView);

        modal.querySelector(".eth-lehenga-quick-modal-overlay")
            .addEventListener("click", closeQuickView);

        modal.querySelector(".eth-lehenga-quick-modal-cart")
            .addEventListener("click", function () {

                addProductToCart(card);
                closeQuickView();

            });

    }


    shop.querySelectorAll(".eth-lehenga-quick-view").forEach(function (button) {

        button.addEventListener("click", function () {

            const card = button.closest(".eth-lehenga-product-card");

            openQuickView(card);

        });

    });


    // =====================================
    // ADD TO CART
    // =====================================

    function addProductToCart(card) {

        const product = {
            name: card.querySelector("h3").textContent.trim(),
            price: card.dataset.price,
            image: card.querySelector("img").getAttribute("src"),
            size: null,
            quantity: 1
        };

        // Notify any connected cart component on the website.
        document.dispatchEvent(
            new CustomEvent("ethniqura:add-to-cart", {
                detail: product
            })
        );

        showToast(product.name + " added to cart");

    }


    shop.querySelectorAll(".eth-lehenga-add-cart").forEach(function (button) {

        button.addEventListener("click", function () {

            const card = button.closest(".eth-lehenga-product-card");

            addProductToCart(card);

        });

    });


    // =====================================
    // ESCAPE KEY - CLOSE QUICK VIEW
    // =====================================

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeQuickView();
        }

    });


    // =====================================
    // INITIAL LOAD
    // =====================================

    applyFilters();

});







/* ==========================================
   SECTION 05 : ALL SALWAR SUITS COLLECTION
   PART 4 - JAVASCRIPT
=========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const section = document.querySelector(".eth-salwar-shop-section");

    if (!section) return;

    const productGrid = section.querySelector("#salwarProductGrid");
    const products = Array.from(
        section.querySelectorAll(".eth-salwar-product-card")
    );

    const countText = section.querySelector("#salwarProductCount");
    const noProducts = section.querySelector("#salwarNoProducts");

    const applyBtn = section.querySelector("#salwarApplyFilters");
    const clearBtn = section.querySelector("#salwarClearFilters");

    const sortSelect = section.querySelector("#salwarSort");

    const priceRange = section.querySelector("#salwarPriceRange");
    const priceValue = section.querySelector("#salwarPriceValue");

    const filterSidebar = section.querySelector("#salwarFilterSidebar");
    const mobileFilterBtn = section.querySelector("#salwarMobileFilter");

    let activePage = 1;


    /* ======================================
       MOBILE FILTER DRAWER
    ====================================== */

    const filterOverlay = document.createElement("div");

    filterOverlay.className = "eth-salwar-filter-overlay";

    document.body.appendChild(filterOverlay);


    function openFilters() {

        filterSidebar.classList.add("active");
        filterOverlay.classList.add("active");

        document.body.style.overflow = "hidden";

    }


    function closeFilters() {

        filterSidebar.classList.remove("active");
        filterOverlay.classList.remove("active");

        document.body.style.overflow = "";

    }


    if (mobileFilterBtn) {
        mobileFilterBtn.addEventListener("click", openFilters);
    }

    filterOverlay.addEventListener("click", closeFilters);


    /* ======================================
       FILTER GROUP COLLAPSE
    ====================================== */

    section.querySelectorAll(".eth-salwar-filter-title").forEach(function (button) {

        button.addEventListener("click", function () {

            const group = button.closest(".eth-salwar-filter-group");

            if (group) {
                group.classList.toggle("collapsed");
            }

        });

    });


    /* ======================================
       PRICE RANGE DISPLAY
    ====================================== */

    if (priceRange && priceValue) {

        priceRange.addEventListener("input", function () {

            const amount = Number(priceRange.value);

            priceValue.textContent = "₹" + amount.toLocaleString("en-IN");

        });

    }


    /* ======================================
       GET SELECTED FILTERS
    ====================================== */

    function getSelectedValues(name) {

        return Array.from(
            section.querySelectorAll(
                'input[name="' + name + '"]:checked'
            )
        ).map(function (input) {

            return input.value;

        });

    }


    /* ======================================
       FILTER PRODUCTS
    ====================================== */

    function applyFilters() {

        const selectedStyles = getSelectedValues("salwar-style");
        const selectedFabrics = getSelectedValues("salwar-fabric");
        const selectedOccasions = getSelectedValues("salwar-occasion");
        const selectedColours = getSelectedValues("salwar-colour");
        const selectedSizes = getSelectedValues("salwar-size");

        const maxPrice = Number(priceRange.value);

        let visibleProducts = [];

        products.forEach(function (product) {

            const style = product.dataset.style;
            const fabric = product.dataset.fabric;
            const occasion = product.dataset.occasion;
            const colour = product.dataset.colour;

            const sizes = (product.dataset.sizes || "").split(",");

            const price = Number(product.dataset.price);

            const styleMatch =
                selectedStyles.length === 0 ||
                selectedStyles.includes(style);

            const fabricMatch =
                selectedFabrics.length === 0 ||
                selectedFabrics.includes(fabric);

            const occasionMatch =
                selectedOccasions.length === 0 ||
                selectedOccasions.includes(occasion);

            const colourMatch =
                selectedColours.length === 0 ||
                selectedColours.includes(colour);

            const sizeMatch =
                selectedSizes.length === 0 ||
                selectedSizes.some(function (size) {
                    return sizes.includes(size);
                });

            const priceMatch = price <= maxPrice;

            const isVisible =
                styleMatch &&
                fabricMatch &&
                occasionMatch &&
                colourMatch &&
                sizeMatch &&
                priceMatch;

            product.style.display = isVisible ? "" : "none";

            if (isVisible) {
                visibleProducts.push(product);
            }

        });


        /* UPDATE PRODUCT COUNT */

        if (countText) {

            if (visibleProducts.length === products.length) {

                countText.textContent =
                    "Showing 1–" + visibleProducts.length + " Products";

            } else {

                countText.textContent =
                    "Showing " + visibleProducts.length + " Products";

            }

        }


        /* EMPTY RESULT */

        if (noProducts) {

            noProducts.classList.toggle(
                "show",
                visibleProducts.length === 0
            );

        }

        sortProducts(visibleProducts);

        activePage = 1;
        updatePaginationState();

    }


    if (applyBtn) {

        applyBtn.addEventListener("click", function () {

            applyFilters();
            closeFilters();

        });

    }


    /* ======================================
       CLEAR ALL FILTERS
    ====================================== */

    if (clearBtn) {

        clearBtn.addEventListener("click", function () {

            section.querySelectorAll(
                'input[type="checkbox"]'
            ).forEach(function (checkbox) {

                checkbox.checked = false;

            });

            if (priceRange) {

                priceRange.value = priceRange.max;

                if (priceValue) {
                    priceValue.textContent =
                        "₹" + Number(priceRange.max).toLocaleString("en-IN");
                }

            }

            applyFilters();

        });

    }


    /* ======================================
       SORT PRODUCTS
    ====================================== */

    function sortProducts(visibleProducts) {

        if (!sortSelect || !productGrid) return;

        const sortType = sortSelect.value;

        let sortedProducts = [...visibleProducts];

        if (sortType === "low-high") {

            sortedProducts.sort(function (a, b) {
                return Number(a.dataset.price) - Number(b.dataset.price);
            });

        } else if (sortType === "high-low") {

            sortedProducts.sort(function (a, b) {
                return Number(b.dataset.price) - Number(a.dataset.price);
            });

        } else if (sortType === "rating") {

            sortedProducts.sort(function (a, b) {
                return Number(b.dataset.rating) - Number(a.dataset.rating);
            });

        } else if (sortType === "newest") {

            sortedProducts.sort(function (a, b) {
                return Number(a.dataset.popular) - Number(b.dataset.popular);
            });

        } else {

            sortedProducts.sort(function (a, b) {
                return Number(a.dataset.popular) - Number(b.dataset.popular);
            });

        }

        sortedProducts.forEach(function (product) {
            productGrid.appendChild(product);
        });

    }


    if (sortSelect) {

        sortSelect.addEventListener("change", function () {
            applyFilters();
        });

    }


    /* ======================================
       WISHLIST TOGGLE
    ====================================== */

    section.querySelectorAll(".eth-salwar-wishlist-btn").forEach(function (button) {

        button.addEventListener("click", function () {

            button.classList.toggle("active");

            const icon = button.querySelector("i");

            if (icon) {

                if (button.classList.contains("active")) {

                    icon.classList.remove("fa-regular");
                    icon.classList.add("fa-solid");

                } else {

                    icon.classList.remove("fa-solid");
                    icon.classList.add("fa-regular");

                }

            }

            const isAdded = button.classList.contains("active");

            button.setAttribute(
                "aria-label",
                isAdded ? "Remove from wishlist" : "Add to wishlist"
            );

            section.dispatchEvent(new CustomEvent("salwar:wishlist", {
                bubbles: true,
                detail: {
                    added: isAdded,
                    product: button.closest(".eth-salwar-product-card")
                }
            }));

        });

    });


    /* ======================================
       QUICK VIEW MODAL
    ====================================== */

    const quickViewModal = document.createElement("div");

    quickViewModal.className = "eth-salwar-quick-modal";

    quickViewModal.innerHTML = `
        <div class="eth-salwar-quick-modal-content">

            <button type="button" class="eth-salwar-modal-close"
                aria-label="Close popup">
                <i class="fa-solid fa-xmark"></i>
            </button>

            <div class="eth-salwar-modal-image">
                <img src="" alt="Salwar Suit">
            </div>

            <div class="eth-salwar-modal-info">

                <span>ETHNIQURA COLLECTION</span>

                <h3></h3>

                <p class="eth-salwar-modal-price"></p>

                <button type="button" class="eth-salwar-modal-cart">
                    Add to Cart
                    <i class="fa-solid fa-arrow-right"></i>
                </button>

            </div>

        </div>
    `;

    document.body.appendChild(quickViewModal);


    function closeQuickView() {

        quickViewModal.classList.remove("active");
        document.body.style.overflow = "";

    }


    section.querySelectorAll(".eth-salwar-quick-view").forEach(function (button) {

        button.addEventListener("click", function () {

            const name = button.dataset.productName;
            const price = Number(button.dataset.productPrice);
            const image = button.dataset.productImage;

            quickViewModal.querySelector("h3").textContent = name;

            quickViewModal.querySelector(".eth-salwar-modal-price").textContent =
                "₹" + price.toLocaleString("en-IN");

            quickViewModal.querySelector(".eth-salwar-modal-image img").src = image;

            quickViewModal.querySelector(".eth-salwar-modal-image img").alt = name;

            const modalCart = quickViewModal.querySelector(".eth-salwar-modal-cart");

            modalCart.dataset.productName = name;
            modalCart.dataset.productPrice = price;

            quickViewModal.classList.add("active");

            document.body.style.overflow = "hidden";

        });

    });


    quickViewModal.querySelector(".eth-salwar-modal-close")
        .addEventListener("click", closeQuickView);

    quickViewModal.addEventListener("click", function (event) {

        if (event.target === quickViewModal) {
            closeQuickView();
        }

    });


    /* ======================================
       ADD TO CART EVENT
    ====================================== */

    function addToCart(name, price, button) {

        const productData = {
            name: name,
            price: Number(price),
            quantity: 1
        };

        /*
          Connect this custom event to your existing
          website cart system.
        */

        document.dispatchEvent(new CustomEvent("ethniqura:add-to-cart", {
            detail: productData
        }));

        if (button) {

            const originalText = button.innerHTML;

            button.innerHTML = `
                <span>Added to Cart</span>
                <i class="fa-solid fa-check"></i>
            `;

            button.classList.add("added");

            setTimeout(function () {

                button.innerHTML = originalText;
                button.classList.remove("added");

            }, 1800);

        }

    }


    section.querySelectorAll(".eth-salwar-add-cart").forEach(function (button) {

        button.addEventListener("click", function () {

            addToCart(
                button.dataset.productName,
                button.dataset.productPrice,
                button
            );

        });

    });


    quickViewModal.querySelector(".eth-salwar-modal-cart")
        .addEventListener("click", function () {

            const button = this;

            addToCart(
                button.dataset.productName,
                button.dataset.productPrice,
                button
            );

            closeQuickView();

        });


    /* ======================================
       PAGINATION UI
    ====================================== */

    function updatePaginationState() {

        const pageButtons = section.querySelectorAll(
            ".eth-salwar-page-number"
        );

        pageButtons.forEach(function (button) {

            button.classList.toggle(
                "active",
                Number(button.textContent) === activePage
            );

        });

    }


    section.querySelectorAll(".eth-salwar-page-number").forEach(function (button) {

        button.addEventListener("click", function () {

            activePage = Number(button.textContent);

            updatePaginationState();

            /*
              Pagination UI only.
              Actual page changes require the remaining
              product data or backend product API.
            */

            section.dispatchEvent(new CustomEvent("salwar:page-change", {
                bubbles: true,
                detail: {
                    page: activePage
                }
            }));

        });

    });


    const previousButton = section.querySelector(
        ".eth-salwar-page-arrow[aria-label='Previous page']"
    );

    const nextButton = section.querySelector(
        ".eth-salwar-page-arrow[aria-label='Next page']"
    );


    if (previousButton) {

        previousButton.addEventListener("click", function () {

            activePage = Math.max(1, activePage - 1);

            updatePaginationState();

        });

    }


    if (nextButton) {

        nextButton.addEventListener("click", function () {

            activePage = Math.min(5, activePage + 1);

            updatePaginationState();

        });

    }


    /* INITIAL PRODUCT DISPLAY */

    applyFilters();

});


















/* ==========================================
   ETHNIQURA
   GLOBAL DARK MODE + RTL SETTINGS
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const html = document.documentElement;

    // Shared storage keys for ALL EthniQura pages
    const THEME_KEY = "ethniqura_theme";
    const RTL_KEY = "ethniqura_rtl";

    // Main page + Login page button IDs
    const darkButtons = document.querySelectorAll(
        "#ethDarkToggle, #ethLoginDarkToggle"
    );

    const rtlButtons = document.querySelectorAll(
        "#ethRtlToggle, #ethLoginRtlToggle"
    );

    /* ==================================
       APPLY DARK MODE
    ================================== */

    function applyDarkMode(enabled) {

        html.classList.toggle("dark-mode", enabled);

        // Update dark mode icons
        darkButtons.forEach(function (button) {

            const icon = button.querySelector("i, svg");

            if (icon && icon.tagName.toLowerCase() === "i") {
                icon.classList.remove("fa-moon", "fa-sun");
                icon.classList.add(enabled ? "fa-sun" : "fa-moon");
            }

            button.setAttribute(
                "aria-label",
                enabled ? "Switch to light mode" : "Switch to dark mode"
            );

            button.setAttribute(
                "title",
                enabled ? "Switch to light mode" : "Switch to dark mode"
            );

            button.setAttribute(
                "aria-pressed",
                enabled ? "true" : "false"
            );
        });
    }

    /* ==================================
       APPLY RTL
    ================================== */

    function applyRTL(enabled) {

        html.setAttribute("dir", enabled ? "rtl" : "ltr");

        rtlButtons.forEach(function (button) {

            button.setAttribute(
                "aria-label",
                enabled ? "Switch to LTR" : "Switch to RTL"
            );

            button.setAttribute(
                "title",
                enabled ? "Switch to LTR" : "Switch to RTL"
            );

            button.setAttribute(
                "aria-pressed",
                enabled ? "true" : "false"
            );
        });
    }

    /* ==================================
       LOAD SAVED SETTINGS
    ================================== */

    const savedTheme = localStorage.getItem(THEME_KEY);
    const savedRTL = localStorage.getItem(RTL_KEY);

    applyDarkMode(savedTheme === "dark");
    applyRTL(savedRTL === "true");

    /* ==================================
       DARK MODE BUTTON CLICK
    ================================== */

    darkButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const enableDark = !html.classList.contains("dark-mode");

            localStorage.setItem(
                THEME_KEY,
                enableDark ? "dark" : "light"
            );

            applyDarkMode(enableDark);
        });
    });

    /* ==================================
       RTL BUTTON CLICK
    ================================== */

    rtlButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const enableRTL = html.getAttribute("dir") !== "rtl";

            localStorage.setItem(
                RTL_KEY,
                enableRTL ? "true" : "false"
            );

            applyRTL(enableRTL);
        });
    });

    /* ==================================
       SYNC SETTINGS ACROSS TABS
    ================================== */

    window.addEventListener("storage", function (event) {

        if (event.key === THEME_KEY) {
            applyDarkMode(event.newValue === "dark");
        }

        if (event.key === RTL_KEY) {
            applyRTL(event.newValue === "true");
        }
    });

});


















/* =========================================
   ETHNIQURA - COMMON SETTINGS
   DARK MODE + RTL MODE
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const THEME_KEY = "ethniqura_theme";
    const RTL_KEY = "ethniqura_rtl";

    // All page toggle buttons
    const darkButtons = document.querySelectorAll(
        "#ethDarkToggle, #ethLoginDarkToggle, #ethRegisterDarkToggle"
    );

    const rtlButtons = document.querySelectorAll(
        "#ethRtlToggle, #ethLoginRtlToggle, #ethRegisterRtlToggle"
    );


    /* =====================================
       APPLY DARK MODE
    ===================================== */

    function applyDarkMode(enabled) {

        document.documentElement.classList.toggle(
            "dark-mode",
            enabled
        );

        localStorage.setItem(
            THEME_KEY,
            enabled ? "dark" : "light"
        );

        darkButtons.forEach(function (button) {

            const icon = button.querySelector("i");

            if (icon) {
                icon.classList.toggle("fa-moon", !enabled);
                icon.classList.toggle("fa-sun", enabled);
            }

            button.setAttribute(
                "aria-label",
                enabled ? "Switch to light mode" : "Switch to dark mode"
            );

            button.setAttribute(
                "title",
                enabled ? "Light Mode" : "Dark Mode"
            );

        });

    }


    /* =====================================
       APPLY RTL MODE
    ===================================== */

    function applyRTL(enabled) {

        document.documentElement.setAttribute(
            "dir",
            enabled ? "rtl" : "ltr"
        );

        localStorage.setItem(
            RTL_KEY,
            enabled ? "true" : "false"
        );

        rtlButtons.forEach(function (button) {

            const icon = button.querySelector("i");

            if (icon) {
                icon.classList.toggle("fa-language", !enabled);
                icon.classList.toggle("fa-globe", enabled);
            }

            button.setAttribute(
                "aria-label",
                enabled ? "Switch to left-to-right layout" : "Switch to right-to-left layout"
            );

            button.setAttribute(
                "title",
                enabled ? "LTR Mode" : "RTL Mode"
            );

        });

    }


    /* =====================================
       LOAD SAVED SETTINGS
    ===================================== */

    const savedTheme = localStorage.getItem(THEME_KEY);
    const savedRTL = localStorage.getItem(RTL_KEY);

    applyDarkMode(savedTheme === "dark");
    applyRTL(savedRTL === "true");


    /* =====================================
       DARK MODE BUTTON CLICK
    ===================================== */

    darkButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const isDark = document.documentElement.classList.contains(
                "dark-mode"
            );

            applyDarkMode(!isDark);

        });

    });


    /* =====================================
       RTL BUTTON CLICK
    ===================================== */

    rtlButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const isRTL =
                document.documentElement.getAttribute("dir") === "rtl";

            applyRTL(!isRTL);

        });

    });


    /* =====================================
       SYNC SETTINGS BETWEEN TABS
    ===================================== */

    window.addEventListener("storage", function (event) {

        if (event.key === THEME_KEY) {
            applyDarkMode(event.newValue === "dark");
        }

        if (event.key === RTL_KEY) {
            applyRTL(event.newValue === "true");
        }

    });

});

document.addEventListener("DOMContentLoaded", function () {

    const scrollTopBtn = document.getElementById("ethScrollTop");

    if (!scrollTopBtn) return;

    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {
            scrollTopBtn.classList.add("show");
        } else {
            scrollTopBtn.classList.remove("show");
        }

    });

    scrollTopBtn.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

});
