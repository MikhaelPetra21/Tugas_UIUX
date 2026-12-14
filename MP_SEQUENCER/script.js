const products = [
    {
        id: 1,
        title: "Satu Nusa Satu Bangsa",
        artist: "Ibu Sud",
        type: "Sekuler",
        bpm: "92 BPM",
        price: 75000,
        cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        title: "Rayuan Pulau Kelapa",
        artist: "Ismail Marzuki",
        type: "Sekuler",
        bpm: "86 BPM",
        price: 85000,
        cover: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        title: "Garuda Pancasila",
        artist: "Prohar Sudharnoto",
        type: "Sekuler",
        bpm: "118 BPM",
        price: 65000,
        cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        title: "Halo Halo Bandung",
        artist: "Ismail Marzuki",
        type: "Sekuler",
        bpm: "124 BPM",
        price: 90000,
        cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5,
        title: "Bagimu Negeri",
        artist: "R. Kusbini",
        type: "Sekuler",
        bpm: "76 BPM",
        price: 70000,
        cover: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 6,
        title: "Kupercaya Janji-Mu",
        artist: "True Worshippers",
        type: "Rohani",
        bpm: "72 BPM",
        price: 95000,
        cover: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 7,
        title: "Bapa Engkau Sungguh Baik",
        artist: "JPCC Worship",
        type: "Rohani",
        bpm: "78 BPM",
        price: 85000,
        cover: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 8,
        title: "Kumasuki Gerbang-Nya",
        artist: "Sari Simorangkir",
        type: "Rohani",
        bpm: "128 BPM",
        price: 80000,
        cover: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 9,
        title: "Dia Sangat Baik",
        artist: "True Worshippers",
        type: "Rohani",
        bpm: "132 BPM",
        price: 100000,
        cover: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 10,
        title: "Kasih Setia-Mu",
        artist: "NDC Worship",
        type: "Rohani",
        bpm: "74 BPM",
        price: 90000,
        cover: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=600&q=80"
    }
];

let cart = [];
let currentSort = 'lowest';
let selectedCategory = null;
let currentProductId = null;
let isPlaying = false;
let audioCtx = null;
let synthInterval = null;

function init() {
    lucide.createIcons();
    renderHomeGrids();
    renderProducts();
}

function showToast(message) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast-enter bg-neutral-900 text-white px-4 py-3 rounded-xl shadow-xl text-xs font-bold flex items-center gap-2.5 border border-neutral-700';
    toast.innerHTML = `<span class="w-2 h-2 rounded-full bg-rose-500"></span><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.25s ease';
        setTimeout(() => toast.remove(), 250);
    }, 2400);
}

function switchView(viewName) {
    stopAudioIfPlaying();

    document.getElementById('view-home').classList.add('hidden');
    document.getElementById('view-products').classList.add('hidden');
    document.getElementById('view-detail').classList.add('hidden');

    ['home', 'products', 'about'].forEach(nav => {
        const el = document.getElementById(`nav-${nav}`);
        if (el) {
            el.className = nav === viewName
                ? 'px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold bg-neutral-900 text-white transition'
                : 'px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-neutral-700 hover:text-neutral-900 transition';
        }
    });

    if (viewName === 'home') {
        document.getElementById('view-home').classList.remove('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (viewName === 'products') {
        document.getElementById('view-products').classList.remove('hidden');
        renderProducts();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (viewName === 'about') {
        document.getElementById('view-home').classList.remove('hidden');
        const aboutEl = document.getElementById('about-section');
        if (aboutEl) {
            aboutEl.scrollIntoView({ behavior: 'smooth' });
        }
    }
    lucide.createIcons();
}

function renderHomeGrids() {
    const sekulerEl = document.getElementById('grid-sekuler');
    const rohaniEl = document.getElementById('grid-rohani');

    sekulerEl.innerHTML = products
        .filter(p => p.type === 'Sekuler')
        .slice(0, 4)
        .map(p => productCardHtml(p))
        .join('');

    rohaniEl.innerHTML = products
        .filter(p => p.type === 'Rohani')
        .slice(0, 4)
        .map(p => productCardHtml(p))
        .join('');

    lucide.createIcons();
}

function productCardHtml(p) {
    return `
        <div onclick="openDetail(${p.id})" class="sequence-card group cursor-pointer flex flex-col justify-between">
            <div class="img-frame h-52">
                <img src="${p.cover}" alt="${p.title}" loading="lazy" onerror="this.src='https://placehold.co/600x600/cbb5b3/181414?text=Cover'">
                <span class="absolute top-3 right-3 z-10 bg-neutral-900/75 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                    ${p.bpm}
                </span>
            </div>
            <div class="p-4 space-y-2 bg-[#ead5d4]">
                <h4 class="font-extrabold text-sm text-neutral-900 truncate group-hover:text-rose-600 transition">${p.title}</h4>
                <div class="flex justify-between items-center text-xs">
                    <span class="text-neutral-600 font-semibold">${p.type}</span>
                    <span class="font-extrabold text-neutral-900">Rp ${p.price.toLocaleString('id-ID')}</span>
                </div>
            </div>
        </div>
    `;
}

function renderProducts() {
    const search = document.getElementById('search-input').value.toLowerCase();
    let filtered = products.filter(p =>
        p.title.toLowerCase().includes(search) ||
        p.artist.toLowerCase().includes(search)
    );

    if (selectedCategory) {
        filtered = filtered.filter(p => p.type === selectedCategory);
    }

    filtered.sort((a, b) => currentSort === 'lowest' ? a.price - b.price : b.price - a.price);

    document.getElementById('item-count').innerText = `Showing : ${filtered.length} Items`;

    const listEl = document.getElementById('product-list');
    listEl.innerHTML = filtered.map(p => `
        <div onclick="openDetail(${p.id})" class="bg-[#ead5d4] hover:bg-[#e1c8c7] p-3.5 rounded-2xl border border-[#c8aeac] flex items-center justify-between gap-4 cursor-pointer transition shadow-sm">
            <div class="flex items-center gap-4 min-w-0">
                <div class="img-frame w-14 h-14 rounded-xl shrink-0">
                    <img src="${p.cover}" alt="${p.title}" loading="lazy" onerror="this.src='https://placehold.co/200x200/cbb5b3/181414?text=MP'">
                </div>
                <div class="min-w-0">
                    <h4 class="font-extrabold text-sm md:text-base text-neutral-900 truncate">${p.title}</h4>
                    <p class="text-xs text-neutral-600 font-semibold truncate">${p.type} &bull; ${p.artist} &bull; ${p.bpm}</p>
                </div>
            </div>

            <div class="flex flex-col items-end gap-1.5 shrink-0" onclick="event.stopPropagation()">
                <span class="font-extrabold text-xs md:text-sm text-neutral-900">Rp ${p.price.toLocaleString('id-ID')}</span>
                <div class="flex items-center gap-1.5">
                    <button onclick="buyDirect(${p.id})" class="bg-neutral-900 hover:bg-rose-600 text-white px-5 py-1.5 rounded-lg text-xs font-extrabold transition">
                        Beli
                    </button>
                    <button onclick="addToCart(${p.id})" class="bg-[#a68d8b] hover:bg-[#8f7674] text-neutral-950 p-1.5 rounded-lg transition" aria-label="Tambah ke keranjang">
                        <i data-lucide="shopping-cart" class="w-4 h-4"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    lucide.createIcons();
}

function setSort(sort) {
    currentSort = sort;
    document.getElementById('sort-lowest').classList.toggle('active', sort === 'lowest');
    document.getElementById('sort-highest').classList.toggle('active', sort === 'highest');
    renderProducts();
}

function toggleFilterCategory(cat) {
    selectedCategory = selectedCategory === cat ? null : cat;
    document.getElementById('filter-sekuler').classList.toggle('active', selectedCategory === 'Sekuler');
    document.getElementById('filter-rohani').classList.toggle('active', selectedCategory === 'Rohani');
    renderProducts();
}

function openDetail(id) {
    stopAudioIfPlaying();
    currentProductId = id;
    const p = products.find(item => item.id === id);
    if (!p) return;

    document.getElementById('detail-cover').src = p.cover;
    document.getElementById('detail-badge').innerText = `${p.type} • ${p.bpm}`;
    document.getElementById('detail-title').innerText = p.title;
    document.getElementById('detail-artist-type').innerText = `${p.artist} • ${p.type}`;
    document.getElementById('detail-price').innerText = `Rp ${p.price.toLocaleString('id-ID')}`;

    document.getElementById('view-home').classList.add('hidden');
    document.getElementById('view-products').classList.add('hidden');
    document.getElementById('view-detail').classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    lucide.createIcons();
}

function addToCart(id) {
    const p = products.find(item => item.id === id);
    if (!p) return;
    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...p, qty: 1 });
    }
    updateCartBadge();
    renderCartItems();
    showToast(`"${p.title}" ditambahkan ke keranjang`);
}

function buyDirect(id) {
    addToCart(id);
    toggleCart(true);
}

function addToCartCurrentProduct() {
    if (currentProductId) addToCart(currentProductId);
}

function buyCurrentProduct() {
    if (currentProductId) {
        addToCart(currentProductId);
        toggleCart(true);
    }
}

function toggleCart(forceOpen = null) {
    const drawer = document.getElementById('cart-drawer');
    if (forceOpen === true) {
        drawer.classList.remove('hidden');
    } else if (forceOpen === false) {
        drawer.classList.add('hidden');
    } else {
        drawer.classList.toggle('hidden');
    }
    renderCartItems();
}

function renderCartItems() {
    const itemsEl = document.getElementById('cart-items');
    if (cart.length === 0) {
        itemsEl.innerHTML = '<p class="text-xs text-neutral-500 text-center py-12 font-semibold">Keranjang belanja masih kosong.</p>';
    } else {
        itemsEl.innerHTML = cart.map(item => `
            <div class="flex justify-between items-center gap-3 bg-[#f4e3e2] p-3 rounded-2xl border border-[#dec8c7]">
                <div class="flex items-center gap-3 min-w-0">
                    <img src="${item.cover}" alt="${item.title}" class="w-12 h-12 rounded-xl object-cover shrink-0">
                    <div class="min-w-0">
                        <h4 class="font-extrabold text-xs text-neutral-900 truncate">${item.title}</h4>
                        <p class="text-[11px] text-neutral-600 font-medium">Rp ${item.price.toLocaleString('id-ID')} &times; ${item.qty}</p>
                    </div>
                </div>
                <button onclick="removeFromCart(${item.id})" class="text-rose-600 text-xs font-extrabold hover:underline shrink-0">Hapus</button>
            </div>
        `).join('');
    }
    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    document.getElementById('cart-total').innerText = `Rp ${total.toLocaleString('id-ID')}`;
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartBadge();
    renderCartItems();
}

function updateCartBadge() {
    const badge = document.getElementById('cart-badge');
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    if (totalQty > 0) {
        badge.innerText = totalQty;
        badge.classList.remove('hidden');
    } else {
        badge.classList.add('hidden');
    }
}

function checkout() {
    if (cart.length === 0) {
        showToast('Keranjang Anda masih kosong!');
        return;
    }
    showToast('Pesanan sequencer berhasil diproses!');
    cart = [];
    updateCartBadge();
    toggleCart(false);
    switchView('home');
}

function togglePlayPreview() {
    isPlaying = !isPlaying;
    const btn = document.getElementById('play-btn');
    const box = document.getElementById('audio-player-box');
    const status = document.getElementById('audio-status');

    if (isPlaying) {
        btn.innerHTML = '<i data-lucide="square" class="w-4 h-4"></i>';
        box.classList.add('playing');
        status.innerText = 'Memutar preview sequence...';
        startSynth();
    } else {
        stopAudioIfPlaying();
    }
    lucide.createIcons();
}

function stopAudioIfPlaying() {
    isPlaying = false;
    const btn = document.getElementById('play-btn');
    const box = document.getElementById('audio-player-box');
    const status = document.getElementById('audio-status');
    if (btn) btn.innerHTML = '<i data-lucide="play" class="w-5 h-5"></i>';
    if (box) box.classList.remove('playing');
    if (status) status.innerText = 'Klik play untuk mendengarkan demo synth';
    if (synthInterval) clearInterval(synthInterval);
}

function startSynth() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    const chordScale = [261.63, 329.63, 392.00, 493.88, 523.25, 392.00];
    let step = 0;

    synthInterval = setInterval(() => {
        if (!isPlaying) return;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = step % 4 === 0 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(chordScale[step % chordScale.length], audioCtx.currentTime);
        gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.42);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.42);
        step++;
    }, 260);
}

window.onload = init;
