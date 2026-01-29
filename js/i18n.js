/**
 * Server Smart - Internationalization (i18n) System
 * Supports French (FR) and English (EN)
 */

const I18n = {
    currentLang: 'fr',

    translations: {
        fr: {
            // Navigation
            'nav.home': 'Accueil',
            'nav.menu': 'Menu',
            'nav.reservations': 'Réservations',
            'nav.contact': 'Contact',
            'nav.order': 'Commander',
            'nav.admin': 'Admin',

            // Common
            'common.table': 'Table',
            'common.total': 'Total',
            'common.subtotal': 'Sous-total',
            'common.tax': 'TVA',
            'common.validate': 'Valider',
            'common.cancel': 'Annuler',
            'common.confirm': 'Confirmer',
            'common.close': 'Fermer',
            'common.refresh': 'Actualiser',
            'common.search': 'Rechercher',
            'common.add': 'Ajouter',
            'common.delete': 'Supprimer',
            'common.edit': 'Modifier',
            'common.save': 'Enregistrer',
            'common.back': 'Retour',
            'common.next': 'Suivant',
            'common.loading': 'Chargement...',
            'common.currency': 'FCFA',

            // Welcome / Table Scan
            'welcome.title': 'Bienvenue',
            'welcome.subtitle': 'Vous êtes à la',
            'welcome.viewMenu': 'Voir le Menu',
            'welcome.orderFromPhone': 'Commandez directement depuis votre téléphone',
            'welcome.howItWorks': 'Comment ça marche ?',
            'welcome.step1.title': '1. Consultez le Menu',
            'welcome.step1.desc': 'Parcourez notre menu digital avec photos, descriptions et prix.',
            'welcome.step2.title': '2. Ajoutez au Panier',
            'welcome.step2.desc': 'Sélectionnez vos plats et boissons préférés.',
            'welcome.step3.title': '3. Savourez et Payez',
            'welcome.step3.desc': 'Validez votre commande, savourez, puis payez après votre repas.',
            'welcome.reservation': 'Réservation',
            'welcome.reservationDesc': 'Réservez une table pour votre prochaine visite',
            'welcome.assistance': 'Assistance',
            'welcome.assistanceDesc': "Besoin d'aide ? Appelez un serveur",
            'welcome.reserve': 'Réserver',
            'welcome.call': 'Appeler',

            // Menu
            'menu.title': 'Notre Menu',
            'menu.subtitle': 'Découvrez nos délicieux plats préparés avec passion',
            'menu.all': 'Tout',
            'menu.starters': 'Entrées',
            'menu.mains': 'Plats',
            'menu.drinks': 'Boissons',
            'menu.desserts': 'Desserts',
            'menu.unavailable': 'Indisponible',
            'menu.addToCart': 'Ajouter au panier',

            // Cart
            'cart.title': 'Votre Panier',
            'cart.subtitle': 'Vérifiez votre commande avant de valider',
            'cart.items': 'Articles',
            'cart.summary': 'Résumé',
            'cart.empty': 'Votre panier est vide',
            'cart.clearCart': 'Vider le panier',
            'cart.validateOrder': 'Valider ma Commande',
            'cart.payAfter': 'Vous pourrez payer après votre repas',
            'cart.continueShopping': 'Continuer mes achats',
            'cart.youMayLike': 'Vous aimerez aussi',

            // Payment
            'payment.title': 'Paiement',
            'payment.chooseMethod': 'Choisissez votre mode de paiement',
            'payment.mobileMoney': 'Mobile Money',
            'payment.mobileMoneyDesc': 'Orange Money, MTN MoMo',
            'payment.card': 'Carte Bancaire',
            'payment.cardDesc': 'Visa, Mastercard',
            'payment.cash': 'Espèces',
            'payment.cashDesc': 'Payez à la caisse',
            'payment.payNow': 'Payer Maintenant',
            'payment.orPayAtCounter': 'Ou payez directement en caisse',

            // Order Tracking
            'tracking.title': 'Suivi en Temps Réel',
            'tracking.order': 'Commande',
            'tracking.received': 'Commande Reçue',
            'tracking.preparing': 'En Préparation',
            'tracking.ready': 'Prêt à Servir',
            'tracking.served': 'Servi',
            'tracking.pending': 'En attente',
            'tracking.statusPending': 'Votre commande a été reçue et sera bientôt prise en charge',
            'tracking.statusPreparing': 'Notre chef prépare votre commande avec soin',
            'tracking.statusReady': 'Un serveur vous apporte votre commande',
            'tracking.statusServed': 'Bon appétit !',
            'tracking.orderDetails': 'Détails de la Commande',
            'tracking.needHelp': "Besoin d'Assistance ?",
            'tracking.callWaiter': 'Appeler Serveur',
            'tracking.addMoreItems': 'Ajouter des Plats',
            'tracking.readyToPay': 'Prêt à régler votre addition ?',
            'tracking.paid': 'PAYÉ',
            'tracking.toPay': 'À PAYER',

            // Cashier Dashboard
            'cashier.title': 'Dashboard Caissier',
            'cashier.searchTable': 'Rechercher par numéro de table...',
            'cashier.pendingPayments': 'Paiements en Attente',
            'cashier.allPaid': 'Tous les paiements sont validés',
            'cashier.today': "Aujourd'hui",
            'cashier.revenue': "Chiffre d'Affaires",
            'cashier.orders': 'Commandes',
            'cashier.payments': 'Encaissements',
            'cashier.byMethod': 'Par Mode de Paiement',
            'cashier.quickActions': 'Actions Rapides',
            'cashier.printReport': 'Imprimer Rapport',
            'cashier.closeCash': 'Clôturer Caisse',
            'cashier.confirmPayment': 'Confirmer le Paiement',
            'cashier.amountToCollect': 'Montant à encaisser',
            'cashier.collect': 'Encaisser',

            // Kitchen Dashboard
            'kitchen.title': 'Dashboard Cuisine',
            'kitchen.pending': 'En Attente',
            'kitchen.inProgress': 'En Cours',
            'kitchen.done': 'Terminées',
            'kitchen.startPrep': 'Démarrer',
            'kitchen.markReady': 'Prêt',

            // Server Dashboard
            'server.title': 'Dashboard Serveur',
            'server.tables': 'Mes Tables',
            'server.notifications': 'Notifications',
            'server.markServed': 'Servi',

            // Admin
            'admin.dashboard': 'Tableau de Bord',
            'admin.menu': 'Gestion Menu',
            'admin.stocks': 'Stocks',
            'admin.stats': 'Statistiques',
            'admin.qrcodes': 'QR Codes',
            'admin.tables': 'Tables',
            'admin.users': 'Utilisateurs',

            // Restaurant Info
            'restaurant.name': "Saveurs d'Afrique",
            'restaurant.tagline': 'Cuisine Camerounaise Authentique',
            'restaurant.address': 'Quartier Bastos, Yaoundé, Cameroun',
            'restaurant.phone': '+237 6 99 00 00 00',
            'restaurant.email': 'contact@saveursdafrique.cm',
            'restaurant.hours': '11h - 23h (Lun - Dim)',
            'restaurant.about': 'Découvrez les saveurs authentiques du Cameroun dans un cadre moderne et élégant au cœur de Bastos.',

            // Footer
            'footer.copyright': '© 2026 Server Smart',
            'footer.rights': 'Tous droits réservés',
            'footer.whyUs': 'Pourquoi Saveurs d\'Afrique?',
            'footer.whyUsDesc1': 'Saveurs d\'Afrique vous offre une expérience culinaire authentique au cœur de Bastos, avec des plats préparés selon les traditions camerounaises.',
            'footer.whyUsDesc2': 'Notre équipe passionnée utilise des ingrédients frais provenant des meilleurs marchés de Yaoundé pour vous garantir une qualité exceptionnelle.',
            'footer.quickLinks': 'Liens Rapides',
            'footer.newsletter': 'Newsletter',
            'footer.newsletterDesc': 'Inscrivez-vous pour recevoir nos offres spéciales et nouveautés.',
            'footer.contact': 'Contactez-Nous',
            'footer.visitUs': 'Venez nous rendre visite à Bastos, Yaoundé.',
            'footer.admin': 'Administration',

            // Topbar
            'topbar.slogan': 'Saveurs d\'Afrique, le meilleur de la cuisine camerounaise à Bastos',
            'topbar.phone': 'Commandez au +237 6 99 00 00 00',

            // Slider
            'slider.discover': 'Découvrez',
            'slider.desc1': 'Savourez notre poulet braisé aux épices africaines, préparé selon les traditions camerounaises.',
            'slider.specialty': 'Spécialité Camerounaise',
            'slider.desc2': 'Le plat national du Cameroun, préparé avec amour selon les recettes traditionnelles de nos grand-mères.',
            'slider.fresh': 'Produits Frais',
            'slider.desc3': 'Nous utilisons uniquement des ingrédients frais provenant des meilleurs marchés de Yaoundé.',
            'common.learnMore': 'En Savoir Plus',

            // Specialities
            'specialities.title': 'Nos Spécialités',
            'specialities.dinner': 'Dîner & Dessert',
            'specialities.dinnerDesc': 'Terminez votre soirée avec nos délicieux desserts africains et nos cocktails tropicaux rafraîchissants.',
            'specialities.breakfast': 'Petit-Déjeuner',
            'specialities.breakfastDesc': 'Commencez la journée avec notre café camerounais et nos beignets haricots traditionnels.',
            'specialities.drinks': 'Jus Naturels',
            'specialities.drinksDesc': 'Nos jus de gingembre, bissap, baobab et corossol sont préparés chaque jour avec des fruits frais.',
            'specialities.beverages': 'Boissons Locales',
            'specialities.beveragesDesc': 'Découvrez notre sélection de vin de palme, bière locale et autres boissons traditionnelles.',

            // Featured Foods
            'featured.title': 'Plats Vedettes',
            'featured.poulet': 'Notre poulet braisé servi avec des plantains frits et une sauce épicée maison, un délice camerounais incontournable.',
            'featured.ndole': 'Le plat national du Cameroun, préparé avec des feuilles de ndolé, des arachides et des crevettes fraîches.',
            'featured.eru': 'Un plat traditionnel du Sud-Ouest préparé avec des légumes eru et des épinards, accompagné de water fufu.',
            'featured.poisson': 'Poisson frais grillé aux épices africaines, servi avec des bâtons de manioc et une sauce tomate pimentée.',
            'menu.ourMenu': 'Notre Menu',
            'menu.special': 'Menu Spécial du Jour',
            'menu.specialDesc': 'Chaque jour, notre chef prépare un plat spécial avec les meilleurs ingrédients du marché de Bastos.',

            // Promo
            'promo.title': 'Offre du Jour',
            'promo.desc': 'Découvrez notre menu du jour à prix réduit ! Poulet braisé, ndolé ou eru accompagné d\'un jus naturel. Offre valable du lundi au vendredi de 12h à 15h. Réservez votre table dès maintenant !',

            // Gallery
            'gallery.title': 'Nos Délices',
            'gallery.all': 'Tous les Plats',
            'gallery.starters': 'Entrées',
            'gallery.drinks': 'Boissons',
            'gallery.dinner': 'Plats Principaux',
            'gallery.lunch': 'Petit-Déjeuner',

            // Stats
            'stats.happy': 'Clients Satisfaits',
            'stats.dishes': 'Plats Servis',
            'stats.beverages': 'Boissons Servies',
            'stats.coffee': 'Tasses de Café',

            // Team
            'team.title': 'Notre Équipe Cuisine',
            'team.headChef': 'Chef de Cuisine',
            'team.sousChef': 'Sous-Chef',
            'team.pastryChef': 'Chef Pâtissier',
            'team.grillChef': 'Chef Grilladin',
            'team.marieDesc': 'Avec 15 ans d\'expérience, Marie prépare les meilleurs plats traditionnels camerounais avec passion et authenticité.',
            'team.paulDesc': 'Spécialiste des grillades et du poulet braisé, Paul apporte sa touche unique à chaque plat qu\'il prépare.',
            'team.jeanneDesc': 'Jeanne crée des desserts africains innovants qui mélangent tradition et modernité avec talent.',
            'team.emmanuelDesc': 'Expert en grillades, Emmanuel maîtrise l\'art du braséro pour des viandes parfaitement cuites.',

            // Order Section
            'order.title': 'Commander en Ligne',
            'order.scanTitle': 'Commander via QR Code',
            'order.scanDesc': 'Scannez le QR code sur votre table ou cliquez sur le bouton ci-dessous pour accéder à notre menu digital et passer votre commande directement depuis votre téléphone.',
            'order.startOrder': 'Commencer la Commande',
            'order.orCall': 'Ou appelez-nous pour commander par téléphone :',
            'order.hours': 'Heures d\'Ouverture',
            'order.weekdays': 'Lun - Ven:',
            'order.weekend': 'Sam - Dim:',
            'order.delivery': 'Livraison disponible dans tout Yaoundé',

            // Recipes
            'recipes.title': 'Recettes Camerounaises',
            'recipes.ndole': 'Découvrez les secrets de la préparation du ndolé authentique, du lavage des feuilles à la cuisson finale.',
            'recipes.poulet': 'Les techniques de marinade et de cuisson pour obtenir un poulet braisé juteux et parfumé.',
            'recipes.eru': 'Apprenez à préparer ce plat emblématique du Sud-Ouest camerounais avec les bons ingrédients.',
            'recipes.ginger': 'La recette secrète de notre jus de gingembre épicé, parfait pour accompagner vos repas.',

            // Testimonials
            'testimonials.title': 'Nos Clients Satisfaits',
            'testimonials.review1': '"Le meilleur ndolé que j\'ai mangé à Yaoundé ! L\'ambiance est chaleureuse et le service impeccable. Je recommande vivement Saveurs d\'Afrique à tous les amateurs de cuisine camerounaise."',
            'testimonials.review2': '"J\'ai découvert ce restaurant grâce à un ami et depuis, je suis devenu un habitué. Le poulet braisé est exceptionnel et les jus naturels sont rafraîchissants. Un vrai délice !"',
            'testimonials.review3': '"En tant qu\'expatrié, je cherchais un restaurant qui propose une vraie cuisine camerounaise authentique. Saveurs d\'Afrique a dépassé toutes mes attentes. Merci à toute l\'équipe !"',

            // Misc
            'misc.waiterCalled': 'Un serveur a été notifié et viendra vous aider dans quelques instants.',
            'misc.orderSent': 'Commande envoyée! Bon appétit!',
            'misc.sending': 'Envoi de votre commande...',
            'misc.added': 'ajouté au panier',
            'misc.language': 'Langue',
            'nav.food': 'Nos Plats',
            'nav.gallery': 'Galerie',
            'nav.about': 'À Propos',
        },

        en: {
            // Navigation
            'nav.home': 'Home',
            'nav.menu': 'Menu',
            'nav.reservations': 'Reservations',
            'nav.contact': 'Contact',
            'nav.order': 'Order',
            'nav.admin': 'Admin',

            // Common
            'common.table': 'Table',
            'common.total': 'Total',
            'common.subtotal': 'Subtotal',
            'common.tax': 'Tax',
            'common.validate': 'Validate',
            'common.cancel': 'Cancel',
            'common.confirm': 'Confirm',
            'common.close': 'Close',
            'common.refresh': 'Refresh',
            'common.search': 'Search',
            'common.add': 'Add',
            'common.delete': 'Delete',
            'common.edit': 'Edit',
            'common.save': 'Save',
            'common.back': 'Back',
            'common.next': 'Next',
            'common.loading': 'Loading...',
            'common.currency': 'FCFA',

            // Welcome / Table Scan
            'welcome.title': 'Welcome',
            'welcome.subtitle': 'You are at',
            'welcome.viewMenu': 'View Menu',
            'welcome.orderFromPhone': 'Order directly from your phone',
            'welcome.howItWorks': 'How it works?',
            'welcome.step1.title': '1. Browse the Menu',
            'welcome.step1.desc': 'Explore our digital menu with photos, descriptions and prices.',
            'welcome.step2.title': '2. Add to Cart',
            'welcome.step2.desc': 'Select your favorite dishes and drinks.',
            'welcome.step3.title': '3. Enjoy and Pay',
            'welcome.step3.desc': 'Validate your order, enjoy your meal, then pay afterwards.',
            'welcome.reservation': 'Reservation',
            'welcome.reservationDesc': 'Book a table for your next visit',
            'welcome.assistance': 'Assistance',
            'welcome.assistanceDesc': 'Need help? Call a waiter',
            'welcome.reserve': 'Reserve',
            'welcome.call': 'Call',

            // Menu
            'menu.title': 'Our Menu',
            'menu.subtitle': 'Discover our delicious dishes prepared with passion',
            'menu.all': 'All',
            'menu.starters': 'Starters',
            'menu.mains': 'Mains',
            'menu.drinks': 'Drinks',
            'menu.desserts': 'Desserts',
            'menu.unavailable': 'Unavailable',
            'menu.addToCart': 'Add to cart',

            // Cart
            'cart.title': 'Your Cart',
            'cart.subtitle': 'Review your order before validating',
            'cart.items': 'Items',
            'cart.summary': 'Summary',
            'cart.empty': 'Your cart is empty',
            'cart.clearCart': 'Clear cart',
            'cart.validateOrder': 'Validate my Order',
            'cart.payAfter': 'You can pay after your meal',
            'cart.continueShopping': 'Continue shopping',
            'cart.youMayLike': 'You may also like',

            // Payment
            'payment.title': 'Payment',
            'payment.chooseMethod': 'Choose your payment method',
            'payment.mobileMoney': 'Mobile Money',
            'payment.mobileMoneyDesc': 'Orange Money, MTN MoMo',
            'payment.card': 'Credit Card',
            'payment.cardDesc': 'Visa, Mastercard',
            'payment.cash': 'Cash',
            'payment.cashDesc': 'Pay at the counter',
            'payment.payNow': 'Pay Now',
            'payment.orPayAtCounter': 'Or pay directly at the counter',

            // Order Tracking
            'tracking.title': 'Real-Time Tracking',
            'tracking.order': 'Order',
            'tracking.received': 'Order Received',
            'tracking.preparing': 'In Preparation',
            'tracking.ready': 'Ready to Serve',
            'tracking.served': 'Served',
            'tracking.pending': 'Pending',
            'tracking.statusPending': 'Your order has been received and will be processed soon',
            'tracking.statusPreparing': 'Our chef is carefully preparing your order',
            'tracking.statusReady': 'A waiter is bringing your order',
            'tracking.statusServed': 'Enjoy your meal!',
            'tracking.orderDetails': 'Order Details',
            'tracking.needHelp': 'Need Assistance?',
            'tracking.callWaiter': 'Call Waiter',
            'tracking.addMoreItems': 'Add More Items',
            'tracking.readyToPay': 'Ready to settle your bill?',
            'tracking.paid': 'PAID',
            'tracking.toPay': 'TO PAY',

            // Cashier Dashboard
            'cashier.title': 'Cashier Dashboard',
            'cashier.searchTable': 'Search by table number...',
            'cashier.pendingPayments': 'Pending Payments',
            'cashier.allPaid': 'All payments are validated',
            'cashier.today': 'Today',
            'cashier.revenue': 'Revenue',
            'cashier.orders': 'Orders',
            'cashier.payments': 'Payments',
            'cashier.byMethod': 'By Payment Method',
            'cashier.quickActions': 'Quick Actions',
            'cashier.printReport': 'Print Report',
            'cashier.closeCash': 'Close Cash Register',
            'cashier.confirmPayment': 'Confirm Payment',
            'cashier.amountToCollect': 'Amount to collect',
            'cashier.collect': 'Collect',

            // Kitchen Dashboard
            'kitchen.title': 'Kitchen Dashboard',
            'kitchen.pending': 'Pending',
            'kitchen.inProgress': 'In Progress',
            'kitchen.done': 'Done',
            'kitchen.startPrep': 'Start',
            'kitchen.markReady': 'Ready',

            // Server Dashboard
            'server.title': 'Server Dashboard',
            'server.tables': 'My Tables',
            'server.notifications': 'Notifications',
            'server.markServed': 'Served',

            // Admin
            'admin.dashboard': 'Dashboard',
            'admin.menu': 'Menu Management',
            'admin.stocks': 'Inventory',
            'admin.stats': 'Statistics',
            'admin.qrcodes': 'QR Codes',
            'admin.tables': 'Tables',
            'admin.users': 'Users',

            // Restaurant Info
            'restaurant.name': "Saveurs d'Afrique",
            'restaurant.tagline': 'Authentic Cameroonian Cuisine',
            'restaurant.address': 'Bastos District, Yaoundé, Cameroon',
            'restaurant.phone': '+237 6 99 00 00 00',
            'restaurant.email': 'contact@saveursdafrique.cm',
            'restaurant.hours': '11am - 11pm (Mon - Sun)',
            'restaurant.about': 'Discover the authentic flavors of Cameroon in a modern and elegant setting in the heart of Bastos.',

            // Footer
            'footer.copyright': '© 2026 Server Smart',
            'footer.rights': 'All rights reserved',
            'footer.whyUs': 'Why Saveurs d\'Afrique?',
            'footer.whyUsDesc1': 'Saveurs d\'Afrique offers you an authentic culinary experience in the heart of Bastos, with dishes prepared according to Cameroonian traditions.',
            'footer.whyUsDesc2': 'Our passionate team uses fresh ingredients from the best markets in Yaoundé to guarantee you exceptional quality.',
            'footer.quickLinks': 'Quick Links',
            'footer.newsletter': 'Newsletter',
            'footer.newsletterDesc': 'Sign up to receive our special offers and news.',
            'footer.contact': 'Contact Us',
            'footer.visitUs': 'Come visit us in Bastos, Yaoundé.',
            'footer.admin': 'Administration',

            // Topbar
            'topbar.slogan': 'Saveurs d\'Afrique, the best of Cameroonian cuisine in Bastos',
            'topbar.phone': 'Order at +237 6 99 00 00 00',

            // Slider
            'slider.discover': 'Discover',
            'slider.desc1': 'Enjoy our grilled chicken with African spices, prepared according to Cameroonian traditions.',
            'slider.specialty': 'Cameroonian Specialty',
            'slider.desc2': 'The national dish of Cameroon, prepared with love according to our grandmothers\' traditional recipes.',
            'slider.fresh': 'Fresh Products',
            'slider.desc3': 'We only use fresh ingredients from the best markets in Yaoundé.',
            'common.learnMore': 'Learn More',

            // Specialities
            'specialities.title': 'Our Specialties',
            'specialities.dinner': 'Dinner & Dessert',
            'specialities.dinnerDesc': 'End your evening with our delicious African desserts and refreshing tropical cocktails.',
            'specialities.breakfast': 'Breakfast',
            'specialities.breakfastDesc': 'Start your day with our Cameroonian coffee and traditional bean fritters.',
            'specialities.drinks': 'Natural Juices',
            'specialities.drinksDesc': 'Our ginger, hibiscus, baobab and soursop juices are prepared daily with fresh fruits.',
            'specialities.beverages': 'Local Drinks',
            'specialities.beveragesDesc': 'Discover our selection of palm wine, local beer and other traditional beverages.',

            // Featured Foods
            'featured.title': 'Featured Dishes',
            'featured.poulet': 'Our grilled chicken served with fried plantains and homemade spicy sauce, an essential Cameroonian delicacy.',
            'featured.ndole': 'The national dish of Cameroon, prepared with ndolé leaves, peanuts and fresh shrimp.',
            'featured.eru': 'A traditional South-West dish prepared with eru vegetables and spinach, served with water fufu.',
            'featured.poisson': 'Fresh grilled fish with African spices, served with cassava sticks and spicy tomato sauce.',
            'menu.ourMenu': 'Our Menu',
            'menu.special': 'Daily Special Menu',
            'menu.specialDesc': 'Every day, our chef prepares a special dish with the best ingredients from Bastos market.',

            // Promo
            'promo.title': 'Deal of the Day',
            'promo.desc': 'Discover our daily menu at a reduced price! Grilled chicken, ndolé or eru accompanied by a natural juice. Offer valid Monday to Friday from 12pm to 3pm. Book your table now!',

            // Gallery
            'gallery.title': 'Our Delights',
            'gallery.all': 'All Dishes',
            'gallery.starters': 'Starters',
            'gallery.drinks': 'Drinks',
            'gallery.dinner': 'Main Courses',
            'gallery.lunch': 'Breakfast',

            // Stats
            'stats.happy': 'Happy Customers',
            'stats.dishes': 'Dishes Served',
            'stats.beverages': 'Beverages Served',
            'stats.coffee': 'Cups of Coffee',

            // Team
            'team.title': 'Our Kitchen Team',
            'team.headChef': 'Head Chef',
            'team.sousChef': 'Sous Chef',
            'team.pastryChef': 'Pastry Chef',
            'team.grillChef': 'Grill Chef',
            'team.marieDesc': 'With 15 years of experience, Marie prepares the best traditional Cameroonian dishes with passion and authenticity.',
            'team.paulDesc': 'Specialist in grills and grilled chicken, Paul brings his unique touch to every dish he prepares.',
            'team.jeanneDesc': 'Jeanne creates innovative African desserts that blend tradition and modernity with talent.',
            'team.emmanuelDesc': 'A grill expert, Emmanuel masters the art of the brazier for perfectly cooked meats.',

            // Order Section
            'order.title': 'Order Online',
            'order.scanTitle': 'Order via QR Code',
            'order.scanDesc': 'Scan the QR code on your table or click the button below to access our digital menu and place your order directly from your phone.',
            'order.startOrder': 'Start Ordering',
            'order.orCall': 'Or call us to order by phone:',
            'order.hours': 'Opening Hours',
            'order.weekdays': 'Mon - Fri:',
            'order.weekend': 'Sat - Sun:',
            'order.delivery': 'Delivery available throughout Yaoundé',

            // Recipes
            'recipes.title': 'Cameroonian Recipes',
            'recipes.ndole': 'Discover the secrets of preparing authentic ndolé, from washing the leaves to the final cooking.',
            'recipes.poulet': 'The marinating and cooking techniques to get a juicy and fragrant grilled chicken.',
            'recipes.eru': 'Learn how to prepare this iconic South-West Cameroonian dish with the right ingredients.',
            'recipes.ginger': 'The secret recipe for our spicy ginger juice, perfect to accompany your meals.',

            // Testimonials
            'testimonials.title': 'Our Happy Customers',
            'testimonials.review1': '"The best ndolé I\'ve eaten in Yaoundé! The atmosphere is warm and the service impeccable. I highly recommend Saveurs d\'Afrique to all lovers of Cameroonian cuisine."',
            'testimonials.review2': '"I discovered this restaurant thanks to a friend and since then, I have become a regular. The grilled chicken is exceptional and the natural juices are refreshing. A real delight!"',
            'testimonials.review3': '"As an expat, I was looking for a restaurant that offers real authentic Cameroonian cuisine. Saveurs d\'Afrique exceeded all my expectations. Thank you to the whole team!"',

            // Misc
            'misc.waiterCalled': 'A waiter has been notified and will assist you shortly.',
            'misc.orderSent': 'Order sent! Enjoy your meal!',
            'misc.sending': 'Sending your order...',
            'misc.added': 'added to cart',
            'misc.language': 'Language',
            'nav.food': 'Our Food',
            'nav.gallery': 'Gallery',
            'nav.about': 'About Us',
        }
    },

    /**
     * Initialize i18n system
     */
    init: function () {
        // Load saved language preference
        const savedLang = localStorage.getItem('ss_language');
        if (savedLang && this.translations[savedLang]) {
            this.currentLang = savedLang;
        }

        // Update HTML lang attribute
        document.documentElement.lang = this.currentLang;

        // Translate all elements with data-i18n attribute
        this.translatePage();

        // Update language switcher if exists
        this.updateLangSwitcher();
    },

    /**
     * Set current language
     */
    setLanguage: function (lang) {
        if (!this.translations[lang]) return;

        this.currentLang = lang;
        localStorage.setItem('ss_language', lang);
        document.documentElement.lang = lang;

        this.translatePage();
        this.updateLangSwitcher();
    },

    /**
     * Toggle between languages
     */
    toggleLanguage: function () {
        const newLang = this.currentLang === 'fr' ? 'en' : 'fr';
        this.setLanguage(newLang);
    },

    /**
     * Get translation for a key
     */
    t: function (key, fallback) {
        const translation = this.translations[this.currentLang][key];
        return translation || fallback || key;
    },

    /**
     * Get current language
     */
    getLang: function () {
        return this.currentLang;
    },

    /**
     * Translate all elements on the page
     */
    translatePage: function () {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            const translation = this.t(key);

            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                if (el.placeholder) {
                    el.placeholder = translation;
                }
            } else {
                el.textContent = translation;
            }
        });

        // Update data-i18n-placeholder
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            el.placeholder = this.t(key);
        });

        // Update data-i18n-title
        document.querySelectorAll('[data-i18n-title]').forEach(el => {
            const key = el.getAttribute('data-i18n-title');
            el.title = this.t(key);
        });
    },

    /**
     * Update language switcher display
     */
    updateLangSwitcher: function () {
        const switchers = document.querySelectorAll('.lang-switcher');
        switchers.forEach(switcher => {
            const frBtn = switcher.querySelector('[data-lang="fr"]');
            const enBtn = switcher.querySelector('[data-lang="en"]');

            if (frBtn) frBtn.classList.toggle('active', this.currentLang === 'fr');
            if (enBtn) enBtn.classList.toggle('active', this.currentLang === 'en');
        });

        // Update flag buttons
        const currentFlag = document.querySelector('.current-lang-flag');
        if (currentFlag) {
            currentFlag.textContent = this.currentLang === 'fr' ? '🇫🇷' : '🇬🇧';
        }
    }
};

// Helper function for easy access
function t(key, fallback) {
    return I18n.t(key, fallback);
}

// Auto-initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function () {
    I18n.init();
});
