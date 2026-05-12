document.addEventListener('DOMContentLoaded', () => {
    const categoryContainer = document.getElementById('category-container');
    const appGrid = document.getElementById('app-grid');
    const appModal = document.getElementById('app-modal');
    const closeModalBtn = document.getElementById('close-modal');
    const modalBody = document.getElementById('modal-body');

    let currentCategory = 'All';

    // Initialize the app
    function init() {
        renderCategories();
        renderApps();
        setupEventListeners();
    }

    // Render category buttons
    function renderCategories() {
        categoryContainer.innerHTML = '';
        categories.forEach(cat => {
            const btn = document.createElement('button');
            btn.className = `category-btn ${cat === currentCategory ? 'active' : ''}`;
            btn.textContent = cat;
            btn.dataset.category = cat;
            categoryContainer.appendChild(btn);
        });
    }

    // Render app cards based on selected category
    function renderApps() {
        appGrid.innerHTML = '';
        const filteredApps = currentCategory === 'All' 
            ? appData 
            : appData.filter(app => app.category === currentCategory);

        filteredApps.forEach(app => {
            const card = document.createElement('div');
            card.className = 'app-card';
            card.dataset.id = app.id;
            
            card.innerHTML = `
                <img src="${app.logo}" alt="${app.name} logo" class="app-icon" onerror="this.onerror=null; this.src=''; this.innerHTML='${app.name.charAt(0)}'">
                <span class="app-badge">${app.category}</span>
                <h2>${app.name}</h2>
                <p>${app.shortDesc}</p>
            `;
            appGrid.appendChild(card);
        });
    }

    // Open modal with specific app data
    function openModal(appId) {
        const app = appData.find(a => a.id === appId);
        if (!app) return;

        // Features list HTML
        const featuresHtml = app.features.map(f => `<li>${f}</li>`).join('');
        // Payment list HTML
        const paymentHtml = app.payment.map(p => `<li>${p}</li>`).join('');
        // Refund list HTML
        const refundHtml = app.refund.map(r => `<li>${r}</li>`).join('');
        
        // Dictionary table HTML
        const dictHtml = app.koreanGuidelines.map(item => `
            <tr>
                <td class="korean-text">${item.phrase}</td>
                <td>${item.meaning}</td>
            </tr>
        `).join('');

        modalBody.innerHTML = `
            <div class="modal-header">
                <img src="${app.logo}" alt="${app.name} logo" class="app-icon" style="margin-bottom:0;" onerror="this.style.display='none'">
                <div>
                    <h2 style="font-size: 2rem;">${app.name}</h2>
                    <span class="app-badge" style="margin: 0;">${app.category}</span>
                </div>
            </div>

            <div class="section-title"><i class="fa-solid fa-star"></i> App Features & Usage</div>
            <ul class="feature-list">
                ${featuresHtml}
            </ul>

            <div class="section-title"><i class="fa-solid fa-credit-card"></i> Payment Methods</div>
            <ul class="feature-list">
                ${paymentHtml}
            </ul>

            <div class="section-title"><i class="fa-solid fa-rotate-left"></i> Refund Policy</div>
            <ul class="feature-list">
                ${refundHtml}
            </ul>

            <div class="section-title"><i class="fa-solid fa-language"></i> Basic Korean Guide</div>
            <table class="dict-table">
                <thead>
                    <tr>
                        <th>Korean Phrase</th>
                        <th>English Meaning</th>
                    </tr>
                </thead>
                <tbody>
                    ${dictHtml}
                </tbody>
            </table>
        `;

        appModal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }

    // Close modal function
    function closeModal() {
        appModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Setup event listeners
    function setupEventListeners() {
        // Category clicks
        categoryContainer.addEventListener('click', (e) => {
            if (e.target.classList.contains('category-btn')) {
                currentCategory = e.target.dataset.category;
                renderCategories();
                renderApps();
            }
        });

        // App card clicks
        appGrid.addEventListener('click', (e) => {
            const card = e.target.closest('.app-card');
            if (card) {
                openModal(card.dataset.id);
            }
        });

        // Close modal clicks
        closeModalBtn.addEventListener('click', closeModal);
        
        // Click outside modal to close
        appModal.addEventListener('click', (e) => {
            if (e.target === appModal) {
                closeModal();
            }
        });

        // Escape key to close modal
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && appModal.classList.contains('active')) {
                closeModal();
            }
        });
    }

    // Start
    init();
});
