const API_URL = "https://dummyjson.com/posts?limit=9";
const container = document.getElementById("cards-container");
const loadBtn = document.getElementById("loadBtn");

loadBtn.addEventListener("click", handleLoadData);

async function handleLoadData() {
    try {
        setLoadingState(true);
        const posts = await fetchData(API_URL);
        renderData(posts);
    } catch (error) {
        showError("The bulletin board is currently unavailable. Please try again later.");
        console.error("Fetch Error:", error);
    } finally {
        setLoadingState(false);
    }
}

/**
 * Fetches data from the API using Promises
 * @param {string} url 
 * @returns {Promise<Array>}
 */
function fetchData(url) {
    return fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error(`Cloud connection failed: ${response.status}`);
            }
            return response.json();
        })
        .then(data => data.posts);
}

function setLoadingState(isLoading) {
    if (isLoading) {
        loadBtn.disabled = true;
        loadBtn.textContent = "Loading Bulletin...";
        container.innerHTML = '<p class="placeholder-text">Gathering local messages...</p>';
    } else {
        loadBtn.disabled = false;
        loadBtn.textContent = "Refresh Bulletin";
    }
}

function showError(message) {
    container.innerHTML = `<p class="placeholder-text" style="color: #b91c1c;">${message}</p>`;
}

function renderData(posts) {
    container.innerHTML = "";

    if (!posts || posts.length === 0) {
        container.innerHTML = '<p class="placeholder-text">No community posters found today.</p>';
        return;
    }

    posts.forEach(post => {
        const card = document.createElement("article");
        card.className = "card";

        const title = document.createElement("h3");
        title.textContent = post.title;

        const body = document.createElement("p");
        // Simulated dynamic rendering of board message
        body.textContent = post.body;

        const meta = document.createElement("small");
        meta.textContent = `Posted by Neighbor #${post.userId}`;

        card.append(title, body, meta);
        container.appendChild(card);
    });
}