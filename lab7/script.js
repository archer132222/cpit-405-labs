const input = document.getElementById("textInput");
const results = document.getElementById("results");
const apiKey = "tDTe1-4-9w0S2xw-6Df3ro3duixCuPKJ-Zxm3mCDYZY";

function getUrl() {
    const search = input.value.trim();

    if (search === "") {
        results.textContent = "Type something to search for.";
        return null;
    }

    return "https://api.unsplash.com/search/photos?query="
        + encodeURIComponent(search) + "&per_page=12";
}

function showPhotos(photos) {
    results.innerHTML = "";

    if (photos.length === 0) {
        results.textContent = "No photos found.";
        return;
    }

    photos.forEach(function (photo) {
        const card = document.createElement("div");
        const image = document.createElement("img");
        const credit = document.createElement("p");

        image.src = photo.urls.small;
        image.alt = photo.alt_description || "Unsplash photo";
        credit.textContent = "Photo by " + photo.user.name;

        card.append(image, credit);
        results.append(card);
    });
}

//promisd
document.getElementById("fetch").addEventListener("click", function () {
    const url = getUrl();
    if (url === null) return;

    fetch(url, {
        headers: { Authorization: "Client-ID " + apiKey }
    })
        .then(function (response) {
            if (!response.ok) throw new Error("Search failed.");
            return response.json();
        })
        .then(function (data) {
            showPhotos(data.results);
        })
        .catch(function () {
            results.textContent = "Could not load photos. Check your API key and connection.";
        });
});

// Fetch with async and await
document.getElementById("async").addEventListener("click", async function () {
    const url = getUrl();
    if (url === null) return;

    try {
        const response = await fetch(url, {
            headers: { Authorization: "Client-ID " + apiKey }
        });
        if (!response.ok) throw new Error("Search failed.");

        const data = await response.json();
        showPhotos(data.results);
    } catch (error) {
        results.textContent = "Could not load photos. Check your API key and connection.";
    }
});

// XMLHttpRequest
document.getElementById("xhr").addEventListener("click", function () {
    const url = getUrl();
    if (url === null) return;

    const request = new XMLHttpRequest();
    request.open("GET", url);
    request.setRequestHeader("Authorization", "Client-ID " + apiKey);

    request.onload = function () {
        if (request.status === 200) {
            const data = JSON.parse(request.responseText);
            showPhotos(data.results);
        } else {
            results.textContent = "Search failed. Check your API key.";
        }
    };

    request.onerror = function () {
        results.textContent = "Could not connect to Unsplash.";
    };

    request.send();
});
