/**
 * ServerSmart - Système Intégré de Gestion de Restaurant
 * JavaScript Functions
 */

// ============================================
// Configuration et Variables Globales
// ============================================

const ServerSmart = {
    // Configuration
    config: {
        currency: 'FCFA',
        taxRate: 0.18,
        apiUrl: '/api',
        soundEnabled: true
    },

    // État du panier
    cart: {
        items: [],
        tableId: null
    },

    // Données simulées (à remplacer par API)
    mockData: {
        menu: [
            { id: 1, name: 'Poulet Braisé', category: 'plats', price: 3500, image: 'images/food-1.jpg', description: 'Poulet grillé aux épices africaines', available: true, stock: 15 },
            { id: 2, name: 'Attiéké Poison', category: 'plats', price: 2500, image: 'images/food-2.jpg', description: 'Attiéké frais avec poisson braisé', available: true, stock: 20 },
            { id: 3, name: 'Jus de Gingembre', category: 'boissons', price: 500, image: 'images/gallery4.jpg', description: 'Jus naturel de gingembre frais', available: true, stock: 30 },
            { id: 4, name: 'Alloco', category: 'entrees', price: 1000, image: 'images/food-3.jpg', description: 'Bananes plantains frites croustillantes', available: true, stock: 25 },
            { id: 5, name: 'Coca-Cola', category: 'boissons', price: 700, image: 'images/gallery1.jpg', description: 'Coca-Cola bien frais', available: true, stock: 50 },
            { id: 6, name: 'Tilapia Grillé', category: 'plats', price: 4500, image: 'images/food-4.jpg', description: 'Tilapia grillé avec aromates', available: true, stock: 10 },
            { id: 7, name: 'Salade Composée', category: 'entrees', price: 1500, image: 'images/gallery6.jpg', description: 'Salade fraîche de saison', available: true, stock: 15 },
            { id: 8, name: 'Glace Vanille', category: 'desserts', price: 1200, image: 'images/gallery5.jpg', description: 'Glace artisanale à la vanille', available: true, stock: 8 }
        ],
        orders: [
            { id: 'CMD-001', tableId: 12, items: [{ name: 'Poulet Braisé', qty: 2 }, { name: 'Jus de Gingembre', qty: 2 }], status: 'pending', time: '14:32', total: 8000, paid: true },
            { id: 'CMD-002', tableId: 5, items: [{ name: 'Attiéké Poison', qty: 1 }, { name: 'Coca-Cola', qty: 1 }], status: 'preparing', time: '14:28', total: 3200, paid: false },
            { id: 'CMD-003', tableId: 8, items: [{ name: 'Tilapia Grillé', qty: 1 }, { name: 'Alloco', qty: 1 }], status: 'ready', time: '14:20', total: 5500, paid: true }
        ]
    }
};

// ============================================
// Fonctions Utilitaires
// ============================================

/**
 * Formater un prix en FCFA
 */
function formatPrice(amount) {
    return amount.toLocaleString('fr-FR') + ' ' + ServerSmart.config.currency;
}

/**
 * Obtenir le paramètre de l'URL
 */
function getUrlParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
}

/**
 * Générer un ID unique
 */
function generateId() {
    return 'CMD-' + Math.random().toString(36).substr(2, 6).toUpperCase();
}

/**
 * Jouer un son de notification
 */
function playNotificationSound() {
    if (ServerSmart.config.soundEnabled) {
        const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2teleShIMIK07NOXRBofYIq45dyTVTMmUoS67dy1djgZOGqk5NOwhFMyJltvsJfRvMKWYjkiP2aIoaW2yryKYjIfNV+IprCtrZ+BXjshNVKJqbO4m4ZlQh84U4WfpreSflJHNjozdFiR0d/YpnQ7Hi1Ge5Orx8iTZT1AToOhx9y7oGQ6KD1mh7XO0LaTXT0vR2aKu9DTrYRLLzpQbJS708Wmeks1PGGF');
        audio.play().catch(() => {}); // Ignorer les erreurs de lecture auto
    }
}

/**
 * Afficher une notification toast
 */
function showToast(message, type = 'success') {
    // Créer le toast s'il n'existe pas
    let toastContainer = document.querySelector('.toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.className = 'toast-container';
        toastContainer.style.cssText = 'position: fixed; top: 20px; right: 20px; z-index: 9999;';
        document.body.appendChild(toastContainer);
    }

    const toast = document.createElement('div');
    toast.className = `toast-message ${type}`;
    toast.style.cssText = `
        background: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#e25111'};
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        margin-bottom: 10px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.2);
        animation: slideIn 0.3s ease;
    `;
    toast.innerHTML = message;
    toastContainer.appendChild(toast);

    // Supprimer après 3 secondes
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ============================================
// Fonctions Panier (Module Client)
// ============================================

/**
 * Initialiser le panier depuis localStorage
 */
function initCart() {
    const savedCart = localStorage.getItem('ServerSmart_cart');
    if (savedCart) {
        ServerSmart.cart = JSON.parse(savedCart);
    }
    
    // Récupérer l'ID de table depuis l'URL
    const tableId = getUrlParam('table');
    if (tableId) {
        ServerSmart.cart.tableId = parseInt(tableId);
    }
    
    updateCartUI();
}

/**
 * Sauvegarder le panier dans localStorage
 */
function saveCart() {
    localStorage.setItem('ServerSmart_cart', JSON.stringify(ServerSmart.cart));
    updateCartUI();
}

/**
 * Ajouter un article au panier
 */
function addToCart(productId) {
    const product = ServerSmart.mockData.menu.find(p => p.id === productId);
    if (!product || !product.available) return;

    const existingItem = ServerSmart.cart.items.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        ServerSmart.cart.items.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    saveCart();
    showToast(`${product.name} ajouté au panier`);
    
    // Animation du bouton
    const btn = event.currentTarget;
    btn.classList.add('added');
    setTimeout(() => btn.classList.remove('added'), 300);
}

/**
 * Retirer un article du panier
 */
function removeFromCart(productId) {
    ServerSmart.cart.items = ServerSmart.cart.items.filter(item => item.id !== productId);
    saveCart();
    renderCartItems();
}

/**
 * Modifier la quantité d'un article
 */
function updateQuantity(productId, delta) {
    const item = ServerSmart.cart.items.find(item => item.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            renderCartItems();
        }
    }
}

/**
 * Calculer le total du panier
 */
function getCartTotal() {
    return ServerSmart.cart.items.reduce((total, item) => total + (item.price * item.quantity), 0);
}

/**
 * Mettre à jour l'UI du panier
 */
function updateCartUI() {
    const cartCount = document.querySelector('.cart-count');
    const cartTotal = document.querySelector('.cart-total');
    
    const totalItems = ServerSmart.cart.items.reduce((sum, item) => sum + item.quantity, 0);
    
    if (cartCount) {
        cartCount.textContent = totalItems;
        cartCount.style.display = totalItems > 0 ? 'block' : 'none';
    }
    
    if (cartTotal) {
        cartTotal.textContent = formatPrice(getCartTotal());
    }
}

/**
 * Afficher les articles du panier
 */
function renderCartItems() {
    const container = document.querySelector('.cart-items-container');
    if (!container) return;

    if (ServerSmart.cart.items.length === 0) {
        container.innerHTML = `
            <div class="text-center padding">
                <i class="fa fa-shopping-cart" style="font-size: 80px; color: #ddd;"></i>
                <h3 style="margin-top: 20px; color: #999;">Votre panier est vide</h3>
                <a href="client-menu.html?table=${ServerSmart.cart.tableId}" class="btn-common" style="margin-top: 20px;">Voir le Menu</a>
            </div>
        `;
        return;
    }

    let html = '';
    ServerSmart.cart.items.forEach(item => {
        html += `
            <div class="cart-item" data-id="${item.id}">
                <img src="${item.image}" alt="${item.name}">
                <div class="item-info">
                    <h5>${item.name}</h5>
                    <div class="item-price">${formatPrice(item.price)}</div>
                </div>
                <div class="quantity-selector">
                    <button onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span class="qty">${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.id})">
                    <i class="fa fa-trash"></i>
                </button>
            </div>
        `;
    });

    container.innerHTML = html;
    updateCartSummary();
}

/**
 * Mettre à jour le résumé du panier
 */
function updateCartSummary() {
    const subtotal = getCartTotal();
    const tax = Math.round(subtotal * ServerSmart.config.taxRate);
    const total = subtotal + tax;

    const summaryEl = document.querySelector('.cart-summary');
    if (summaryEl) {
        summaryEl.innerHTML = `
            <div class="summary-line">
                <span>Sous-total</span>
                <span>${formatPrice(subtotal)}</span>
            </div>
            <div class="summary-line">
                <span>TVA (${ServerSmart.config.taxRate * 100}%)</span>
                <span>${formatPrice(tax)}</span>
            </div>
            <div class="summary-line total-line">
                <span>Total</span>
                <span>${formatPrice(total)}</span>
            </div>
        `;
    }
}

/**
 * Vider le panier
 */
function clearCart() {
    ServerSmart.cart.items = [];
    saveCart();
    renderCartItems();
}

// ============================================
// Fonctions Menu (Module Client)
// ============================================

/**
 * Afficher le menu par catégorie
 */
function renderMenu(category = 'all') {
    const container = document.querySelector('.menu-items-container');
    if (!container) return;

    let items = ServerSmart.mockData.menu;
    if (category !== 'all') {
        items = items.filter(item => item.category === category);
    }

    let html = '';
    items.forEach(item => {
        html += `
            <div class="col-md-4 col-sm-6">
                <div class="menu-card ${!item.available ? 'unavailable' : ''}">
                    <div class="image">
                        <img src="${item.image}" alt="${item.name}">
                        ${!item.available ? '<span class="badge-unavailable">Indisponible</span>' : ''}
                    </div>
                    <div class="content">
                        <h4>${item.name}</h4>
                        <p class="description">${item.description}</p>
                        <div class="clearfix">
                            <span class="price">${formatPrice(item.price)}</span>
                            ${item.available ? `<button class="add-to-cart" onclick="addToCart(${item.id})"><i class="fa fa-plus"></i></button>` : ''}
                        </div>
                    </div>
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
}

/**
 * Filtrer le menu par catégorie
 */
function filterMenu(category) {
    // Mettre à jour les tabs actifs
    document.querySelectorAll('.category-tabs .nav-pills li').forEach(li => {
        li.classList.remove('active');
    });
    event.currentTarget.parentElement.classList.add('active');

    renderMenu(category);
}

// ============================================
// Fonctions Paiement (Module Client)
// ============================================

/**
 * Sélectionner une méthode de paiement
 */
function selectPaymentMethod(method) {
    document.querySelectorAll('.payment-option').forEach(opt => {
        opt.classList.remove('selected');
    });
    event.currentTarget.classList.add('selected');

    // Afficher le formulaire correspondant
    document.querySelectorAll('.payment-form').forEach(form => {
        form.style.display = 'none';
    });

    const form = document.getElementById(`form-${method}`);
    if (form) {
        form.style.display = 'block';
    }
}

/**
 * Soumettre le paiement
 */
function submitPayment(method) {
    const orderId = generateId();
    const total = getCartTotal() + Math.round(getCartTotal() * ServerSmart.config.taxRate);

    // Simuler le paiement
    showToast('Traitement du paiement en cours...', 'info');

    setTimeout(() => {
        // Créer la commande
        const order = {
            id: orderId,
            tableId: ServerSmart.cart.tableId,
            items: ServerSmart.cart.items,
            total: total,
            paymentMethod: method,
            paid: method !== 'cash',
            status: 'pending',
            time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
        };

        // Sauvegarder la commande
        localStorage.setItem('ServerSmart_current_order', JSON.stringify(order));

        // Vider le panier
        clearCart();

        // Rediriger vers le suivi
        showToast('Commande envoyée avec succès!', 'success');
        setTimeout(() => {
            window.location.href = `suivi-commande.html?order=${orderId}`;
        }, 1500);
    }, 2000);
}

// ============================================
// Fonctions Cuisine (Module Cuisine)
// ============================================

/**
 * Afficher les commandes en cuisine
 */
function renderKitchenOrders() {
    const pendingContainer = document.querySelector('.column-pending .orders-list');
    const preparingContainer = document.querySelector('.column-preparing .orders-list');
    const readyContainer = document.querySelector('.column-ready .orders-list');

    if (!pendingContainer) return;

    const pending = ServerSmart.mockData.orders.filter(o => o.status === 'pending');
    const preparing = ServerSmart.mockData.orders.filter(o => o.status === 'preparing');
    const ready = ServerSmart.mockData.orders.filter(o => o.status === 'ready');

    pendingContainer.innerHTML = pending.map(o => createOrderCard(o, 'pending')).join('');
    preparingContainer.innerHTML = preparing.map(o => createOrderCard(o, 'preparing')).join('');
    readyContainer.innerHTML = ready.map(o => createOrderCard(o, 'ready')).join('');

    // Mettre à jour les stats
    document.querySelector('.stat-pending').textContent = pending.length;
    document.querySelector('.stat-preparing').textContent = preparing.length;
    document.querySelector('.stat-ready').textContent = ready.length;
}

/**
 * Créer une carte de commande
 */
function createOrderCard(order, status) {
    let buttonHtml = '';
    if (status === 'pending') {
        buttonHtml = `<button class="status-btn btn-start" onclick="updateOrderStatus('${order.id}', 'preparing')">Commencer</button>`;
    } else if (status === 'preparing') {
        buttonHtml = `<button class="status-btn btn-ready" onclick="updateOrderStatus('${order.id}', 'ready')">Terminé</button>`;
    }

    return `
        <div class="order-card" data-order="${order.id}">
            <div class="order-card-header">
                <span class="table-num">Table ${order.tableId}</span>
                <span class="order-time">${order.time}</span>
            </div>
            <div class="order-items">
                ${order.items.map(item => `
                    <div class="order-item">
                        <span>${item.name}</span>
                        <span class="qty">x${item.qty}</span>
                    </div>
                `).join('')}
            </div>
            ${order.paid ? '<span class="badge badge-available" style="margin-top: 10px;">PAYÉ</span>' : '<span class="badge badge-low-stock" style="margin-top: 10px;">À PAYER</span>'}
            ${buttonHtml}
        </div>
    `;
}

/**
 * Mettre à jour le statut d'une commande
 */
function updateOrderStatus(orderId, newStatus) {
    const order = ServerSmart.mockData.orders.find(o => o.id === orderId);
    if (order) {
        order.status = newStatus;
        renderKitchenOrders();

        if (newStatus === 'ready') {
            playNotificationSound();
            showToast(`Table ${order.tableId} - Commande prête!`, 'success');
        }
    }
}

/**
 * Simuler l'arrivée d'une nouvelle commande
 */
function simulateNewOrder() {
    const newOrder = {
        id: generateId(),
        tableId: Math.floor(Math.random() * 20) + 1,
        items: [
            { name: 'Poulet Braisé', qty: Math.floor(Math.random() * 3) + 1 },
            { name: 'Jus de Gingembre', qty: Math.floor(Math.random() * 2) + 1 }
        ],
        status: 'pending',
        time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
        total: 5000 + Math.floor(Math.random() * 5000),
        paid: Math.random() > 0.3
    };

    ServerSmart.mockData.orders.unshift(newOrder);
    renderKitchenOrders();
    playNotificationSound();

    // Afficher l'alerte
    const alert = document.querySelector('.new-order-alert');
    if (alert) {
        alert.classList.add('show');
        setTimeout(() => alert.classList.remove('show'), 3000);
    }
}

// ============================================
// Fonctions Serveur (Module Serveur)
// ============================================

/**
 * Afficher les notifications du serveur
 */
function renderServerNotifications() {
    const container = document.querySelector('.notifications-list');
    if (!container) return;

    const readyOrders = ServerSmart.mockData.orders.filter(o => o.status === 'ready');

    if (readyOrders.length === 0) {
        container.innerHTML = `
            <div class="text-center padding">
                <i class="fa fa-check-circle" style="font-size: 80px; color: #ddd;"></i>
                <h3 style="margin-top: 20px; color: #999;">Aucun plat à servir</h3>
            </div>
        `;
        return;
    }

    container.innerHTML = readyOrders.map(order => `
        <div class="server-notification" data-order="${order.id}">
            <div class="notif-icon">
                <i class="fa fa-bell"></i>
            </div>
            <div class="notif-content">
                <h4>Table ${order.tableId} - Prêt à servir</h4>
                <p>${order.items.map(i => `${i.qty}x ${i.name}`).join(', ')}</p>
            </div>
            <button class="btn-served" onclick="markAsServed('${order.id}')">Servi</button>
        </div>
    `).join('');
}

/**
 * Marquer une commande comme servie
 */
function markAsServed(orderId) {
    const order = ServerSmart.mockData.orders.find(o => o.id === orderId);
    if (order) {
        order.status = 'served';
        renderServerNotifications();
        showToast(`Table ${order.tableId} servie!`, 'success');
    }
}

/**
 * Afficher la grille des tables
 */
function renderTablesGrid() {
    const container = document.querySelector('.tables-grid');
    if (!container) return;

    let html = '';
    for (let i = 1; i <= 20; i++) {
        const hasOrder = ServerSmart.mockData.orders.some(o => o.tableId === i && o.status !== 'served');
        html += `
            <div class="table-tile ${hasOrder ? 'occupied' : 'available'}">
                <div class="table-num">${i}</div>
                <div class="table-status">${hasOrder ? 'Occupée' : 'Disponible'}</div>
            </div>
        `;
    }
    container.innerHTML = html;
}

// ============================================
// Fonctions Caissier (Module Caissier)
// ============================================

/**
 * Afficher les paiements en attente
 */
function renderPendingPayments() {
    const container = document.querySelector('.pending-payments-list');
    if (!container) return;

    const unpaid = ServerSmart.mockData.orders.filter(o => !o.paid);

    if (unpaid.length === 0) {
        container.innerHTML = `
            <div class="text-center padding">
                <i class="fa fa-check-circle" style="font-size: 80px; color: #28a745;"></i>
                <h3 style="margin-top: 20px; color: #999;">Tous les paiements sont validés</h3>
            </div>
        `;
        return;
    }

    container.innerHTML = unpaid.map(order => `
        <div class="pending-payment" data-order="${order.id}">
            <div class="table-badge">Table ${order.tableId}</div>
            <div class="payment-info">
                <h4>${order.id}</h4>
                <p>${order.items.map(i => `${i.qty}x ${i.name}`).join(', ')}</p>
            </div>
            <div class="amount">${formatPrice(order.total)}</div>
            <button class="btn-validate" onclick="validatePayment('${order.id}')">Valider</button>
        </div>
    `).join('');
}

/**
 * Valider un paiement
 */
function validatePayment(orderId) {
    const order = ServerSmart.mockData.orders.find(o => o.id === orderId);
    if (order) {
        order.paid = true;
        order.status = 'closed';
        renderPendingPayments();
        showToast(`Paiement Table ${order.tableId} validé!`, 'success');
    }
}

/**
 * Rechercher une table
 */
function searchTable() {
    const query = document.getElementById('table-search').value;
    const container = document.querySelector('.pending-payments-list');
    if (!container || !query) {
        renderPendingPayments();
        return;
    }

    const filtered = ServerSmart.mockData.orders.filter(o => 
        !o.paid && o.tableId.toString().includes(query)
    );

    if (filtered.length === 0) {
        container.innerHTML = `<p class="text-center padding">Aucune table trouvée</p>`;
        return;
    }

    container.innerHTML = filtered.map(order => `
        <div class="pending-payment" data-order="${order.id}">
            <div class="table-badge">Table ${order.tableId}</div>
            <div class="payment-info">
                <h4>${order.id}</h4>
                <p>${order.items.map(i => `${i.qty}x ${i.name}`).join(', ')}</p>
            </div>
            <div class="amount">${formatPrice(order.total)}</div>
            <button class="btn-validate" onclick="validatePayment('${order.id}')">Valider</button>
        </div>
    `).join('');
}

// ============================================
// Fonctions Admin (Module Administration)
// ============================================

/**
 * Afficher les statistiques du dashboard
 */
function renderAdminStats() {
    // Simuler des données
    const stats = {
        revenue: 1250000,
        orders: 156,
        avgTicket: 8012,
        customers: 89
    };

    const revenueEl = document.getElementById('stat-revenue');
    const ordersEl = document.getElementById('stat-orders');
    const avgTicketEl = document.getElementById('stat-avg');
    const customersEl = document.getElementById('stat-customers');

    if (revenueEl) revenueEl.textContent = formatPrice(stats.revenue);
    if (ordersEl) ordersEl.textContent = stats.orders;
    if (avgTicketEl) avgTicketEl.textContent = formatPrice(stats.avgTicket);
    if (customersEl) customersEl.textContent = stats.customers;
}

/**
 * Afficher la liste des produits (admin)
 */
function renderAdminProducts() {
    const container = document.querySelector('.products-table tbody');
    if (!container) return;

    container.innerHTML = ServerSmart.mockData.menu.map(product => {
        let statusBadge = '';
        if (product.stock === 0) {
            statusBadge = '<span class="badge-status badge-out-of-stock">Rupture</span>';
        } else if (product.stock < 10) {
            statusBadge = '<span class="badge-status badge-low-stock">Stock bas</span>';
        } else {
            statusBadge = '<span class="badge-status badge-available">Disponible</span>';
        }

        return `
            <tr>
                <td>
                    <div class="product-cell">
                        <img src="${product.image}" alt="${product.name}">
                        <span>${product.name}</span>
                    </div>
                </td>
                <td>${product.category}</td>
                <td>${formatPrice(product.price)}</td>
                <td>${product.stock}</td>
                <td>${statusBadge}</td>
                <td>
                    <button class="btn-action edit" onclick="editProduct(${product.id})">
                        <i class="fa fa-pencil"></i>
                    </button>
                    <button class="btn-action delete" onclick="deleteProduct(${product.id})">
                        <i class="fa fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

/**
 * Éditer un produit
 */
function editProduct(productId) {
    const product = ServerSmart.mockData.menu.find(p => p.id === productId);
    if (!product) return;

    // Remplir le formulaire modal
    document.getElementById('edit-product-id').value = product.id;
    document.getElementById('edit-product-name').value = product.name;
    document.getElementById('edit-product-price').value = product.price;
    document.getElementById('edit-product-stock').value = product.stock;
    document.getElementById('edit-product-category').value = product.category;

    // Ouvrir le modal
    $('#editProductModal').modal('show');
}

/**
 * Sauvegarder les modifications du produit
 */
function saveProduct() {
    const id = parseInt(document.getElementById('edit-product-id').value);
    const product = ServerSmart.mockData.menu.find(p => p.id === id);

    if (product) {
        product.name = document.getElementById('edit-product-name').value;
        product.price = parseInt(document.getElementById('edit-product-price').value);
        product.stock = parseInt(document.getElementById('edit-product-stock').value);
        product.category = document.getElementById('edit-product-category').value;

        $('#editProductModal').modal('hide');
        renderAdminProducts();
        showToast('Produit mis à jour!', 'success');
    }
}

/**
 * Supprimer un produit
 */
function deleteProduct(productId) {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce produit?')) {
        ServerSmart.mockData.menu = ServerSmart.mockData.menu.filter(p => p.id !== productId);
        renderAdminProducts();
        showToast('Produit supprimé', 'success');
    }
}

/**
 * Afficher les alertes de stock
 */
function renderStockAlerts() {
    const container = document.querySelector('.stock-alerts');
    if (!container) return;

    const lowStock = ServerSmart.mockData.menu.filter(p => p.stock < 10);

    if (lowStock.length === 0) {
        container.innerHTML = `<p class="text-center" style="color: #999;">Aucune alerte de stock</p>`;
        return;
    }

    container.innerHTML = lowStock.map(product => `
        <div class="stock-alert">
            <i class="fa fa-exclamation-triangle"></i>
            <div>
                <strong>${product.name}</strong> - Stock critique: ${product.stock} unités restantes
            </div>
        </div>
    `).join('');
}

// ============================================
// Initialisation
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialiser le panier
    initCart();

    // Déterminer quelle page on est et initialiser en conséquence
    const path = window.location.pathname;

    if (path.includes('client-menu')) {
        renderMenu();
    } else if (path.includes('panier')) {
        renderCartItems();
    } else if (path.includes('cuisine-dashboard')) {
        renderKitchenOrders();
        // Simuler des nouvelles commandes toutes les 30 secondes
        setInterval(simulateNewOrder, 30000);
    } else if (path.includes('serveur-dashboard')) {
        renderServerNotifications();
        renderTablesGrid();
    } else if (path.includes('caissier-dashboard')) {
        renderPendingPayments();
    } else if (path.includes('admin/menu') || path.includes('admin/stocks')) {
        renderAdminProducts();
        renderStockAlerts();
    } else if (path.includes('admin/index') || path.includes('admin/statistiques')) {
        renderAdminStats();
    }
});

// Ajouter les styles d'animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    .add-to-cart.added {
        transform: scale(1.2) rotate(180deg);
    }
`;
document.head.appendChild(style);
