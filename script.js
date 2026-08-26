//Task - 1

let apicard1 = document.querySelector(".apicard1");

fetch("https://fakestoreapi.com/products")

.then((response) => {
   return response.json();
})
.then((jsData) => {
    jsData.forEach((product) => {

        let card = document.createElement("div");
        let image = document.createElement("img");
        image.src = product.image;
        let title = document.createElement("h3");
        title.innerText = product.title;
        let category = document.createElement("p");
        category.innerText = "Category: " + product.category;
        let price = document.createElement("p");
        price.innerText = "Price: $" + product.price;
        let description = document.createElement("p");
        description.innerText = product.description;
        let button = document.createElement("button");
        button.innerText = "View Product";

        card.append(
            image,
            title,
            category,
            price,
            description,
            button
        );

        apicard1.append(card);

    });

});

//Task 2

let apicard2 = document.querySelector(".apicard2");

fetch("https://fakestoreapi.com/products")

.then((response) => {
    return response.json();
})
.then((jsData) => {
    let firstFive = jsData.slice(0, 5);

    firstFive.forEach((product) => {

        let card = document.createElement("div");
        let title = document.createElement("h3");
        title.innerText = product.title;
        let price = document.createElement("p");
        price.innerText = "$" + product.price;

        card.append(title, price);

        apicard2.append(card);

    });

});

//Task 3

let apicard3 = document.querySelector(".apicard3");

fetch("https://fakestoreapi.com/products")

.then((response) => {
    return response.json();
})

.then((jsData) => {
    let result = jsData.filter((product) => {
        return product.price > 50;
    });
    result.forEach((product) => {

        let card = document.createElement("div");
        let title = document.createElement("h3");
        title.innerText = product.title;
        let price = document.createElement("p");
        price.innerText = "$" + product.price;

        card.append(title, price);

        apicard3.append(card);

    });

});

//Task - 4

let apicard4 = document.querySelector(".apicard4");

fetch("https://fakestoreapi.com/products")

.then((response) => {
    return response.json();
})

.then((jsData) => {

    let result = jsData.filter((product) => {
        return product.category === "men's clothing";
    });

    result.forEach((product) => {

        let card = document.createElement("div");
        let title = document.createElement("h3");
        title.innerText = product.title;
        let category = document.createElement("p");
        category.innerText = product.category;
        let price = document.createElement("p");
        price.innerText = "$" + product.price;

        card.append(title, category, price);

        apicard4.append(card);

    });

});

//Task - 5

let productCount = document.querySelector("#productCount");

fetch("https://fakestoreapi.com/products")

.then((response) => {
    return response.json();
})

.then((jsData) => {
    productCount.innerText = "Total Products: " + jsData.length;
});

//Task - 6

let apicard6 = document.querySelector(".apicard6");
let searchInput = document.querySelector("#searchInput");
let searchButton = document.querySelector("#searchButton");

fetch("https://fakestoreapi.com/products")

.then((response) => {
    return response.json();
})

.then((jsData) => {

    searchButton.addEventListener("click", () => {
        let searchValue =
            searchInput.value.toLowerCase();

        let result = jsData.filter((product) => {
            return product.title
                .toLowerCase()
                .includes(searchValue);
        });
        apicard6.innerText = "";

        result.forEach((product) => {
            let title = document.createElement("h3");
            title.innerText = product.title;
            let image = document.createElement("img");
            image.src = product.image;
            let category = document.createElement("h3");
            category.innerText = product.category;
            let price = document.createElement("h3");
            price.innerText = product.price;
            let description = document.createElement("h3");
            description.innerText = product.description;
            apicard6.append(
                title,
                image,
                category,
                price,
                description
            );
        });

    });

});

//Task - 7

let apicard7 = document.querySelector(".apicard7");
let lowHigh = document.querySelector("#lowHigh");
let highLow = document.querySelector("#highLow");

fetch("https://fakestoreapi.com/products")

.then((response) => {
    return response.json();
})

.then((jsData) => {
    lowHigh.addEventListener("click", () => {
        let result = [...jsData];
        result.sort((a, b) => {
            return a.price - b.price;
        });
        displayProducts(result);
    });

    highLow.addEventListener("click", () => {
        let result = [...jsData];
        result.sort((a, b) => {
            return b.price - a.price;
        });
        displayProducts(result);
    });

    function displayProducts(products) {

        apicard7.innerText = "";
        products.forEach((product) => {
            let title = document.createElement("h3");
            title.innerText = product.title;
            let price = document.createElement("p");
            price.innerText = "$" + product.price;
            apicard7.append(title, price);
        });
    }
});

//Task - 8

let categoryButtons = document.querySelector("#categoryButtons");
let apicard8 = document.querySelector(".apicard8");

fetch("https://fakestoreapi.com/products")

.then((response) => {
    return response.json();
})

.then((jsData) => {

    let categories = [];

        // Get unique categories
    jsData.forEach((product) => {
        if (!categories.includes(product.category)) {
            categories.push(product.category);
        }
    });

        // All button
    let allButton = document.createElement("button");

    allButton.innerText = "All";

    categoryButtons.append(allButton);

    allButton.addEventListener("click", () => {
        displayProducts(jsData);
    });

        // Category buttons
    categories.forEach((category) => {
        let button = document.createElement("button");
        button.innerText = category;
        categoryButtons.append(button);

        button.addEventListener("click", () => {

            let result = jsData.filter((product) => {
                return product.category === category;
            });
            displayProducts(result);
        });
    });

        function displayProducts(products) {
        apicard8.innerText = "";

        products.forEach((product) => {
            let title = document.createElement("h3");
            title.innerText = product.title;
            let image = document.createElement("img");
            image.src = product.image;
            let category = document.createElement("h3");
            category.innerText = product.category;
            let price = document.createElement("h3");
            price.innerText = product.price;
            let description = document.createElement("h3");
            description.innerText = product.description;

            apicard8.append(
                title,
                image,
                category,
                price,
                description
            );
        });
    }
});

//Final Task - Mini Project

let apicard = document.querySelector(".apicard");
let searchInput = document.querySelector("#searchInput");
let searchButton = document.querySelector("#searchButton");
let categoryButtons = document.querySelector("#categoryButtons");
let productCount = document.querySelector("#productCount");
let lowHigh = document.querySelector("#lowHigh");
let highLow = document.querySelector("#highLow");
let products = [];

// Fetch api

fetch("https://fakestoreapi.com/products")

    .then((response) => {
        return response.json();
    })
    .then((data) => {
        products = data;
        productCount.innerText = "Total Products: " + products.length;
        displayProducts(products);
        createCategoryButtons(products);
    });

// Display product

function displayProducts(data) {
    apicard.innerText = "";

    data.forEach((product) => {

        let card = document.createElement("div");
        card.classList.add("card");
        let image = document.createElement("img");
        image.src = product.image;
        let title = document.createElement("h3");
        title.innerText = product.title;
        let category = document.createElement("p");
        category.innerText = "Category: " + product.category;
        let description = document.createElement("p");
        description.innerText = product.description;
        let price = document.createElement("h3");
        price.innerText = "$" + product.price;
        let button = document.createElement("button");
        button.innerText = "Add to Cart";

        card.append(
            image,
            title,
            category,
            description,
            price,
            button
        );
        apicard.append(card);
    });
}

// Search

searchButton.addEventListener("click", () => {
    let searchValue = searchInput.value.toLowerCase();

    let result = products.filter((product) => {
        return product.title.toLowerCase().includes(searchValue);
    });
    displayProducts(result);
});

// Category button

function createCategoryButtons(data) {
    let categories = [];

    data.forEach((product) => {
        if (!categories.includes(product.category)) {
            categories.push(product.category);
        }
    });

// All Button

    let allButton = document.createElement("button");
    allButton.innerText = "All";
    categoryButtons.append(allButton);

    allButton.addEventListener("click", () => {
        displayProducts(products);
    });

// Category Buttons

    categories.forEach((category) => {
        let button = document.createElement("button");
        button.innerText = category;

        categoryButtons.append(button);

        button.addEventListener("click", () => {
            let result = products.filter((product) => {
                return product.category === category;
            });
            displayProducts(result);
        });
    });
}

// LOW -> HIGH

lowHigh.addEventListener("click", () => {
    let result = [...products];

    result.sort((a, b) => {
        return a.price - b.price;
    });
    displayProducts(result);
});

// HIGH -> LOW

highLow.addEventListener("click", () => {
    let result = [...products];

    result.sort((a, b) => {
        return b.price - a.price;
    });
    displayProducts(result);
});