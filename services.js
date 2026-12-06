/* =========================================
   UniServe - Services Page
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    renderAllServices();
    initializeServiceFilters();

});


/* =========================================
   Render All Services
========================================= */

function renderAllServices(filteredServices = null) {

    const container = document.getElementById("servicesGrid");

    const resultsCount = document.getElementById("resultsCount");

    if (!container) return;

    const displayedServices = filteredServices || getServices();

    if (resultsCount) {
        resultsCount.textContent =
            `تم العثور على ${displayedServices.length} خدمة`;
    }

    if (displayedServices.length === 0) {

        container.innerHTML = `
            <div class="empty-state">

                <div class="empty-icon">🔍</div>

                <h3>لم نعثر على خدمات</h3>

                <p>جرب البحث بكلمات مختلفة أو تغيير التصنيف.</p>

                <button onclick="resetServiceFilters()"
                        class="reset-btn">
                    إعادة ضبط الفلاتر
                </button>

            </div>
        `;

        return;
    }

    container.innerHTML = displayedServices
        .map(service => serviceCard(service))
        .join("");

}


/* =========================================
   Initialize Filters
========================================= */

function initializeServiceFilters() {

    const searchInput = document.getElementById("serviceSearch");

    const categoryFilter = document.getElementById("categoryFilter");

    const sortFilter = document.getElementById("sortFilter");

    const priceFilter = document.getElementById("priceFilter");


    // Read URL parameters

    const params = new URLSearchParams(window.location.search);

    const initialSearch = params.get("search");

    const initialCategory = params.get("category");


    if (searchInput && initialSearch) {
        searchInput.value = initialSearch;
    }

    if (categoryFilter && initialCategory) {
        categoryFilter.value = initialCategory;
    }


    if (searchInput) {
        searchInput.addEventListener("input", applyServiceFilters);
    }

    if (categoryFilter) {
        categoryFilter.addEventListener("change", applyServiceFilters);
    }

    if (sortFilter) {
        sortFilter.addEventListener("change", applyServiceFilters);
    }

    if (priceFilter) {
        priceFilter.addEventListener("change", applyServiceFilters);
    }


    applyServiceFilters();

}


/* =========================================
   Apply Filters
========================================= */

function applyServiceFilters() {

    const searchInput = document.getElementById("serviceSearch");

    const categoryFilter = document.getElementById("categoryFilter");

    const sortFilter = document.getElementById("sortFilter");

    const priceFilter = document.getElementById("priceFilter");


    const search = searchInput
        ? searchInput.value.trim().toLowerCase()
        : "";

    const category = categoryFilter
        ? categoryFilter.value
        : "all";

    const sort = sortFilter
        ? sortFilter.value
        : "default";

    const maxPrice = priceFilter
        ? priceFilter.value
        : "all";


    let filtered = [...getServices()];


    // Search

    if (search) {

        filtered = filtered.filter(service => {

            const categoryName =
                getCategoryById(service.category)?.name || "";

            const searchableText = `

                ${service.title}
                ${service.description}
                ${service.provider}
                ${categoryName}

            `.toLowerCase();

            return searchableText.includes(search);

        });

    }


    // Category Filter

    if (category !== "all") {

        filtered = filtered.filter(service => {

            return service.category === category;

        });

    }


    // Price Filter

    if (maxPrice !== "all") {

        filtered = filtered.filter(service => {

            return service.price <= Number(maxPrice);

        });

    }


    // Sorting

    if (sort === "price-low") {

        filtered.sort((a, b) => a.price - b.price);

    }

    else if (sort === "price-high") {

        filtered.sort((a, b) => b.price - a.price);

    }

    else if (sort === "rating") {

        filtered.sort((a, b) => b.rating - a.rating);

    }

    else if (sort === "popular") {

        filtered.sort((a, b) => b.reviews - a.reviews);

    }


    renderAllServices(filtered);

}


/* =========================================
   Reset Filters
========================================= */

function resetServiceFilters() {

    const searchInput = document.getElementById("serviceSearch");

    const categoryFilter = document.getElementById("categoryFilter");

    const sortFilter = document.getElementById("sortFilter");

    const priceFilter = document.getElementById("priceFilter");


    if (searchInput) searchInput.value = "";

    if (categoryFilter) categoryFilter.value = "all";

    if (sortFilter) sortFilter.value = "default";

    if (priceFilter) priceFilter.value = "all";


    renderAllServices(getServices());

                    }
