const API_URL = "";
let activeCategory = "all";

function setCategory(category) {
    activeCategory = category;

    document.querySelectorAll(".tab").forEach(tab => {
        tab.classList.remove("active");
    });

    const activeTab = document.querySelector(`[data-category="${category}"]`);
    if (activeTab) activeTab.classList.add("active");

    loadMemes();
}

function formatDate(dateText) {
    if (!dateText) return "";
    const date = new Date(dateText);
    return date.toLocaleString("uk-UA", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });
}

async function loadMemes() {
    const sort = document.getElementById("sort").value;
    const response = await fetch(`${API_URL}/api/memes?category=${activeCategory}&sort=${sort}`);
    const memes = await response.json();

    const gallery = document.getElementById("gallery");
    const emptyState = document.getElementById("emptyState");
    gallery.innerHTML = "";

    if (memes.length === 0) {
        emptyState.style.display = "block";
        return;
    }

    emptyState.style.display = "none";

    memes.forEach(meme => {
        gallery.innerHTML += `
            <article class="card">
                <button class="delete-btn" onclick="deleteMeme(${meme.id})">×</button>
                <img src="${meme.image_url}" alt="${meme.title}" onerror="this.src='https://placehold.co/600x400?text=Image+not+found'">
                <div class="card-body">
                    <h3>${meme.title}</h3>
                    <span class="badge">🏷️ ${meme.category}</span>
                    <div class="date">🕒 ${formatDate(meme.created_at)}</div>
                </div>
            </article>
        `;
    });
}

async function addMeme() {
    const title = document.getElementById("title").value.trim();
    const imageUrl = document.getElementById("imageUrl").value.trim();
    const category = document.getElementById("category").value;

    if (!title || !imageUrl) {
        alert("Заповни назву і посилання на картинку!");
        return;
    }

    await fetch(`${API_URL}/api/memes`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title: title,
            image_url: imageUrl,
            category: category
        })
    });

    document.getElementById("title").value = "";
    document.getElementById("imageUrl").value = "";
    setCategory("all");
}

async function deleteMeme(id) {
    const confirmDelete = confirm("Видалити цей мем?");
    if (!confirmDelete) return;

    await fetch(`${API_URL}/api/memes/${id}`, {
        method: "DELETE"
    });

    loadMemes();
}

loadMemes();
