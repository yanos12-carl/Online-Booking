// AUTH + DATA
const storageKey = 'phexplorer-users';
const currentUserKey = 'phexplorer-current-user';
const themeKey = 'phexplorer-theme';
let users = [];
let currentUser = null;
let currentBookingItemId = '';
let currentBookingItemRegion = '';

function getReloadableImageUrl(url) {
    if (!url) return '';
    return url + (url.includes('?') ? '&' : '?') + 'cb=' + Date.now();
}

// Theme Management
function initTheme() {
    const savedTheme = localStorage.getItem(themeKey) || 'light';
    applyTheme(savedTheme);
}

function applyTheme(theme) {
    if (theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        document.getElementById('themeToggle').textContent = '☀️';
    } else {
        document.documentElement.removeAttribute('data-theme');
        document.getElementById('themeToggle').textContent = '🌙';
    }
    localStorage.setItem(themeKey, theme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(newTheme);
}

const regions = [
    {
        id: "luzon", name: "Luzon", tagline: "Heritage & Mountains",
        description: "Discover the cultural heart of the Philippines — from the historic streets of Intramuros to the breathtaking Banaue Rice Terraces carved into mountains over 2,000 years ago.",
        image: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=1280&q=80",
        attractions: [
            { id: "l1", name: "Banaue Rice Terraces", location: "Ifugao", description: "UNESCO World Heritage Site known as the 'Eighth Wonder of the World'. Ancient terraces carved into the mountains by the Ifugao people.", price: 500, rating: 4.9, image: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=800&q=80" },
            { id: "l2", name: "Intramuros", location: "Manila", description: "The historic walled city built during Spanish colonial period featuring Fort Santiago, Manila Cathedral, and San Agustin Church.", price: 300, rating: 4.5, image: "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=800&q=80" },
            { id: "l3", name: "Mayon Volcano", location: "Albay", description: "The world's most perfectly shaped volcanic cone, offering stunning views and adventure activities like ATV rides.", price: 800, rating: 4.7, image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80" },
            { id: "l4", name: "Hundred Islands", location: "Pangasinan", description: "A national park featuring 124 islands and islets with pristine beaches, coral reefs, and crystal-clear waters.", price: 600, rating: 4.6, image: "https://images.unsplash.com/photo-1573790387438-4da905039392?w=800&q=80" },
        ],
        hotels: [
            {
                id: "lh1", name: "Manila Hotel", location: "Manila", pricePerNight: 5500, rating: 4.7,
                description: "Historic luxury hotel overlooking Manila Bay. World-class dining, spa, and event facilities.",
                image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&q=80",
                rooms: [
                    { id: "r1", type: "Standard Room", beds: "1 King Bed", capacity: 2, price: 5500, description: "Cozy room with city view, air-con, free wifi, work desk" },
                    { id: "r2", type: "Deluxe Room", beds: "1 King + 1 Sofa", capacity: 3, price: 7200, description: "Spacious room with bay view, marble bathroom, premium bedding" },
                    { id: "r3", type: "Suite", beds: "1 King", capacity: 4, price: 12000, description: "Luxury suite with living area, separate bedroom, full amenities" },
                ],
                amenities: ["Free WiFi", "Spa", "Restaurant", "Bar", "Fitness Center", "Business Center", "Room Service", "24/7 Security"],
                reviews: [
                    { user: "Maria Santos", rating: 5, text: "Absolutely stunning hotel! Great location and impeccable service." },
                    { user: "John Reyes", rating: 4, text: "Beautiful rooms with excellent bay views. Staff very helpful." },
                    { user: "Sarah Gomez", rating: 5, text: "Perfect for business or leisure. Top-notch facilities." }
                ]
            },
            {
                id: "lh2", name: "Banaue Hotel & Youth Hostel", location: "Ifugao", pricePerNight: 2500, rating: 4.3,
                description: "Charming hotel overlooking the magnificent Banaue Rice Terraces with traditional Filipino touches.",
                image: "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=400&q=80",
                rooms: [
                    { id: "r1", type: "Dormitory (6-bed)", beds: "Shared", capacity: 6, price: 800, description: "Budget-friendly shared room with shared bathroom" },
                    { id: "r2", type: "Private Room", beds: "2 Single Beds", capacity: 2, price: 2500, description: "Simple but comfortable private room with terraced view" },
                    { id: "r3", type: "Family Room", beds: "1 Queen + 2 Singles", capacity: 4, price: 4200, description: "Spacious family room with shared bathroom, mountain view" },
                ],
                amenities: ["WiFi", "Restaurant", "Common Area", "Terrace", "Information Desk", "Luggage Storage"],
                reviews: [
                    { user: "Alex Turner", rating: 4, text: "Great base for exploring Banaue. Views are breathtaking!" },
                    { user: "Emma Davis", rating: 5, text: "Friendly staff and authentic experience. Worth every peso." },
                    { user: "Kevin Lim", rating: 4, text: "Decent facilities for the price. Rice terrace views are amazing." }
                ]
            },
            {
                id: "lh3", name: "The Oriental Legazpi", location: "Albay", pricePerNight: 3800, rating: 4.5,
                description: "Charming boutique hotel with stunning Mayon Volcano views and excellent service.",
                image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&q=80",
                rooms: [
                    { id: "r1", type: "Standard Room", beds: "1 Queen Bed", capacity: 2, price: 3800, description: "Comfortable room with volcano view, modern amenities" },
                    { id: "r2", type: "Deluxe Mountain View", beds: "1 King Bed", capacity: 3, price: 5500, description: "Premium room with panoramic Mayon view, balcony" },
                    { id: "r3", type: "Honeymoon Suite", beds: "1 King", capacity: 2, price: 8500, description: "Romantic suite with private balcony, jacuzzi, premium service" },
                ],
                amenities: ["WiFi", "Restaurant", "Spa", "Tour Desk", "Lounge", "Volcano View Terrace", "Parking"],
                reviews: [
                    { user: "Diana Santos", rating: 5, text: "The volcano views are absolutely phenomenal! Staff very friendly." },
                    { user: "Roberto Cruz", rating: 4, text: "Great location for Mount Mayon adventures. Comfortable stay." },
                    { user: "Lisa Fernandez", rating: 5, text: "Perfect romantic getaway. Beautiful sunset views from terrace." }
                ]
            },
        ],
        itinerary: [
            { day: 1, title: "Manila City Tour", activities: ["Explore Intramuros & Fort Santiago", "Visit Rizal Park", "Dinner at Manila Bay sunset"] },
            { day: 2, title: "Travel to Banaue", activities: ["Morning bus to Banaue (8-9 hrs)", "Check-in at hotel", "Evening cultural show"] },
            { day: 3, title: "Rice Terraces Adventure", activities: ["Guided trek through Batad Rice Terraces", "Visit Tappiya Falls", "Traditional Ifugao lunch"] },
            { day: 4, title: "Return & Explore", activities: ["Morning at Hundred Islands", "Island hopping & snorkeling", "Return to Manila"] },
        ]
    },
    {
        id: "visayas", name: "Visayas", tagline: "Beaches & Paradise",
        description: "Experience the tropical paradise of the Visayas — pristine white sand beaches, world-class diving, and the stunning Chocolate Hills of Bohol.",
        image: "https://images.unsplash.com/photo-1573790387438-4da905039392?w=1280&q=80",
        attractions: [
            { id: "v1", name: "Boracay White Beach", location: "Aklan", description: "World-famous 4km stretch of powdery white sand beach with crystal-clear turquoise waters and vibrant nightlife.", price: 0, rating: 4.8, image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80" },
            { id: "v2", name: "Chocolate Hills", location: "Bohol", description: "Over 1,200 perfectly cone-shaped hills that turn brown during dry season, creating a surreal chocolate-like landscape.", price: 200, rating: 4.7, image: "https://images.unsplash.com/photo-1528164344705-47542687000d?w=800&q=80" },
            { id: "v3", name: "Kawasan Falls", location: "Cebu", description: "Multi-tiered turquoise waterfall nestled in a lush tropical canyon, perfect for canyoneering adventures.", price: 450, rating: 4.8, image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80" },
            { id: "v4", name: "Oslob Whale Sharks", location: "Cebu", description: "Swim alongside gentle whale sharks in their natural habitat — a once-in-a-lifetime marine encounter.", price: 1500, rating: 4.6, image: "https://images.unsplash.com/photo-1560275619-4662e36fa65c?w=800&q=80" },
        ],
        hotels: [
            {
                id: "vh1", name: "Shangri-La Boracay", location: "Boracay", pricePerNight: 12000, rating: 4.9,
                description: "Premier beachfront resort on world-famous White Beach with luxury accommodations and water sports.",
                image: "https://images.unsplash.com/photo-1582719471537-41efb8b2de2f?w=400&q=80",
                rooms: [
                    { id: "r1", type: "Garden View Room", beds: "1 King Bed", capacity: 2, price: 12000, description: "Beautiful garden view room with private terrace, premium furnishings" },
                    { id: "r2", type: "Beach Front Suite", beds: "1 King", capacity: 3, price: 18000, description: "Exclusive beachfront suite with direct beach access, spa bathtub" },
                    { id: "r3", type: "Presidential Suite", beds: "1 King + 1 Sofa", capacity: 4, price: 28000, description: "Ultimate luxury with private pool, butler service, panoramic beach view" },
                ],
                amenities: ["Private Beach", "Water Sports", "Multiple Pools", "Spa", "Fine Dining", "Fitness Center", "Concierge", "24/7 Room Service"],
                reviews: [
                    { user: "Christine Ho", rating: 5, text: "Paradise on earth! Impeccable service and stunning beach." },
                    { user: "Michael Lee", rating: 5, text: "Best beachfront resort in Boracay. Worth every centavo." },
                    { user: "Jessica Park", rating: 5, text: "Magical honeymoon experience. Highly recommend!" }
                ]
            },
            {
                id: "vh2", name: "Henann Resort Bohol", location: "Bohol", pricePerNight: 5500, rating: 4.6,
                description: "Eco-friendly resort nestled in lush gardens with pool and easy access to Chocolate Hills and attractions.",
                image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
                rooms: [
                    { id: "r1", type: "Deluxe Room", beds: "1 Queen Bed", capacity: 2, price: 5500, description: "Comfortable room with garden view, modern amenities" },
                    { id: "r2", type: "Family Room", beds: "1 King + 2 Singles", capacity: 4, price: 7800, description: "Spacious room perfect for families with sitting area" },
                    { id: "r3", type: "Premium Suite", beds: "1 King", capacity: 3, price: 9500, description: "Upgraded suite with private pool access, premium bedding" },
                ],
                amenities: ["Swimming Pool", "Garden Terrace", "Restaurant", "Bar", "Tour Desk", "WiFi", "Parking"],
                reviews: [
                    { user: "Antonio Torres", rating: 5, text: "Beautiful resort with great Bohol atmosphere. Staff amazing." },
                    { user: "Rosa Villanueva", rating: 4, text: "Great location for exploring Bohol attractions. Very relaxing." },
                    { user: "Enrique Santos", rating: 5, text: "Loved the lush gardens and peaceful ambiance." }
                ]
            },
            {
                id: "vh3", name: "Radisson Blu Cebu", location: "Cebu", pricePerNight: 6000, rating: 4.7,
                description: "Modern business and leisure hotel in downtown Cebu with excellent dining and city views.",
                image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80",
                rooms: [
                    { id: "r1", type: "Superior Room", beds: "1 King Bed", capacity: 2, price: 6000, description: "Modern room with city view, work desk, high-speed internet" },
                    { id: "r2", type: "Deluxe Room", beds: "1 Queen + 1 Sofa", capacity: 3, price: 8000, description: "Spacious room with panoramic city view, premium bathroom" },
                    { id: "r3", type: "Executive Suite", beds: "1 King", capacity: 3, price: 12000, description: "Luxury suite with living area, complimentary lounge access" },
                ],
                amenities: ["Fitness Center", "Restaurant", "Rooftop Bar", "Business Center", "Spa", "Conference Rooms", "WiFi"],
                reviews: [
                    { user: "Patricia Cruz", rating: 5, text: "Excellent modern hotel. Views of Cebu City are fantastic." },
                    { user: "Daniel Reyes", rating: 4, text: "Great service and convenient location for business travelers." },
                    { user: "Sophie Mercado", rating: 5, text: "Stayed for 3 nights and loved every minute. Perfect in every way." }
                ]
            },
        ],
        itinerary: [
            { day: 1, title: "Cebu Heritage & Food", activities: ["Visit Magellan's Cross & Basilica del Santo Niño", "Try Cebu lechon at Zubuchon", "Evening at Tops Lookout"] },
            { day: 2, title: "Oslob & Kawasan", activities: ["Early morning whale shark encounter", "Canyoneering to Kawasan Falls", "Seafood dinner by the beach"] },
            { day: 3, title: "Bohol Day Trip", activities: ["Ferry to Bohol", "Chocolate Hills viewpoint", "Tarsier Sanctuary visit", "Loboc River cruise"] },
            { day: 4, title: "Boracay Beach Day", activities: ["Fly to Boracay", "Relax at White Beach", "Sunset paraw sailing", "D'Mall nightlife"] },
        ]
    },
    {
        id: "mindanao", name: "Mindanao", tagline: "Adventure & Culture",
        description: "Explore the untamed beauty of Mindanao — from the enchanted rivers of Surigao to the vibrant cultural festivals of Davao and the surf paradise of Siargao.",
        image: "https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=1280&q=80",
        attractions: [
            { id: "m1", name: "Enchanted River", location: "Surigao del Sur", description: "A mysteriously deep blue river emerging from underground caves, surrounded by lush forest — truly enchanting.", price: 100, rating: 4.9, image: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=800&q=80" },
            { id: "m2", name: "Siargao Cloud 9", location: "Siargao", description: "World-renowned surf break attracting surfers from around the globe. The island also offers island hopping and lagoons.", price: 0, rating: 4.8, image: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=800&q=80" },
            { id: "m3", name: "Mt. Apo", location: "Davao", description: "The highest peak in the Philippines at 2,954m. A challenging trek rewarded with breathtaking views above the clouds.", price: 3000, rating: 4.7, image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80" },
            { id: "m4", name: "Tinuy-an Falls", location: "Surigao del Sur", description: "Known as the 'Niagara Falls of the Philippines', this majestic 55-meter curtain waterfall spans 95 meters wide.", price: 100, rating: 4.6, image: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=800&q=80" },
        ],
        hotels: [
            {
                id: "mh1", name: "Marco Polo Davao", location: "Davao City", pricePerNight: 5000, rating: 4.6,
                description: "Premier 5-star hotel in heart of Davao with gourmet restaurants and exceptional service.",
                image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80",
                rooms: [
                    { id: "r1", type: "Deluxe Room", beds: "1 King Bed", capacity: 2, price: 5000, description: "Elegant room with city view, Italian marble bathroom" },
                    { id: "r2", type: "Club Room", beds: "1 King Bed", capacity: 3, price: 7000, description: "Premium room with lounge access, exclusive amenities" },
                    { id: "r3", type: "Presidential Suite", beds: "1 King", capacity: 4, price: 15000, description: "Magnificent suite with separate living and dining areas" },
                ],
                amenities: ["Fine Dining", "Spa", "Fitness Center", "Conference Rooms", "Golf Access", "Concierge", "WiFi"],
                reviews: [
                    { user: "Francis Gonzales", rating: 5, text: "Exceptional hotel with world-class service. Highly recommended!" },
                    { user: "Angela Bugas", rating: 5, text: "Fantastic dining options and beautiful rooms. Perfect stay." },
                    { user: "Carlos Nolasco", rating: 4, text: "Great hotel for business or leisure. Everything top-notch." }
                ]
            },
            {
                id: "mh2", name: "Siargao Bleu Resort", location: "Siargao", pricePerNight: 4500, rating: 4.5,
                description: "Beachfront boutique resort perfect for surfers and beach lovers. Laid-back island vibe.",
                image: "https://images.unsplash.com/photo-1503803242519-a21a6478c4da905039392?w=400&q=80",
                rooms: [
                    { id: "r1", type: "Beach Bungalow", beds: "1 King Bed", capacity: 2, price: 4500, description: "Cozy beachfront bungalow with direct beach access" },
                    { id: "r2", type: "Garden Room", beds: "1 King + 1 Sofa", capacity: 3, price: 6000, description: "Spacious room in lush tropical garden, close to beach" },
                    { id: "r3", type: "Premium Beachfront", beds: "1 King", capacity: 3, price: 8500, description: "Ultimate oceanfront suite with private terrace" },
                ],
                amenities: ["Private Beach", "Surf Board Rental", "Outdoor Bar", "Restaurant", "Yoga Classes", "Island Tours", "WiFi"],
                reviews: [
                    { user: "Vince Torres", rating: 5, text: "Amazing surf spot stay! Great waves and awesome vibe." },
                    { user: "Isabella Ramon", rating: 4, text: "Perfect beach resort. Staff very friendly and helpful." },
                    { user: "Marco Dionisio", rating: 5, text: "Best island experience ever. Will definitely come back." }
                ]
            },
            {
                id: "mh3", name: "Surigao Tourist Inn", location: "Surigao", pricePerNight: 1800, rating: 4.2,
                description: "Budget-friendly hotel perfect for exploring Enchanted River and northern Mindanao attractions.",
                image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&q=80",
                rooms: [
                    { id: "r1", type: "Basic Room", beds: "1 Double Bed", capacity: 2, price: 1800, description: "Simple clean room with essential amenities" },
                    { id: "r2", type: "Fan Room", beds: "2 Single Beds", capacity: 2, price: 1500, description: "Budget room with fan instead of air-con" },
                    { id: "r3", type: "Suite", beds: "1 King + 1 Sofa", capacity: 3, price: 3500, description: "Upgraded room with air-con and extra space" },
                ],
                amenities: ["Restaurant", "Tour Desk", "WiFi", "Common Lounge", "Parking", "Luggage Storage"],
                reviews: [
                    { user: "Benjamin Flores", rating: 4, text: "Great budget option for exploring the area. Good value." },
                    { user: "Monica Ramirez", rating: 4, text: "Perfect base for Enchanted River visit. Helpful staff." },
                    { user: "Ricardo Aquino", rating: 4, text: "Simple but clean and comfortable. Great for backpackers." }
                ]
            },
        ],
        itinerary: [
            { day: 1, title: "Davao City Exploration", activities: ["Visit Philippine Eagle Center", "Explore Davao Crocodile Park", "Durian tasting at Magsaysay Park", "Night market food trip"] },
            { day: 2, title: "Siargao Island Life", activities: ["Fly to Siargao", "Surf lesson at Cloud 9", "Island hop: Naked, Daku & Guyam Islands"] },
            { day: 3, title: "Siargao Adventures", activities: ["Sugba Lagoon kayaking", "Magpupungko Rock Pools at low tide", "Sunset at General Luna beach"] },
            { day: 4, title: "Enchanted River & Falls", activities: ["Travel to Surigao del Sur", "Enchanted River morning swim", "Tinuy-an Falls afternoon visit", "Return flight"] },
        ]
    }
];

// Create comprehensive hotels array from all regions
const allHotels = regions.flatMap(r => r.hotels.map(h => ({ ...h, regionId: r.id, regionName: r.name })));
const allAttractions = regions.flatMap(r => r.attractions.map(a => ({ ...a, region: r.name, regionId: r.id })));
let currentBookingType = 'attraction';
let currentBookingPrice = 0;
let currentBookingRoomId = '';
let currentBookingRoomType = '';
let selectedRegionFilters = [];
let selectedHotelRegionFilters = [];
let currentMinRating = 0;
let currentMinHotelRating = 0;
let currentReceipt = null;

function loadUsers() {
    const saved = localStorage.getItem(storageKey);
    users = saved ? JSON.parse(saved) : [];
}

function saveUsers() {
    localStorage.setItem(storageKey, JSON.stringify(users));
}

function loadCurrentUser() {
    const userId = localStorage.getItem(currentUserKey);
    currentUser = userId ? users.find(u => u.id === userId) || null : null;
    if (!currentUser) {
        localStorage.removeItem(currentUserKey);
    }
}

function setCurrentUser(user) {
    currentUser = user;
    if (user) {
        localStorage.setItem(currentUserKey, user.id);
    } else {
        localStorage.removeItem(currentUserKey);
    }
    renderAccountUI();
    renderMobileAccountActions();
    updateNavbar();
}

function getUserByEmail(email) {
    return users.find(u => u.email.toLowerCase() === email.toLowerCase());
}

function openAuthModal(mode) {
    const modal = document.getElementById('authModal');
    const form = document.getElementById('authForm');
    form.dataset.mode = mode;
    document.getElementById('authTitle').textContent = mode === 'register' ? 'Create an account' : 'Login to PH Explorer';
    document.getElementById('authSubtitle').textContent = mode === 'register'
        ? 'Register to save trips, view bookings, and enjoy faster checkout.'
        : 'Access saved trips, booking history, and faster checkout.';
    document.getElementById('authNameGroup').style.display = mode === 'register' ? 'block' : 'none';
    document.getElementById('authConfirmGroup').style.display = mode === 'register' ? 'block' : 'none';
    document.getElementById('authSubmitBtn').textContent = mode === 'register' ? 'Register' : 'Login';
    document.getElementById('authSwitchText').innerHTML = mode === 'register'
        ? 'Already have an account? <button type="button" class="link-button" onclick="openAuthModal(\'login\')">Login</button>'
        : 'Don\'t have an account? <button type="button" class="link-button" onclick="openAuthModal(\'register\')">Register</button>';
    modal.classList.add('open');
    closeProfileDropdown();
}

function closeAuthModal() {
    document.getElementById('authModal').classList.remove('open');
    document.getElementById('authForm').reset();
}

function handleAuthSubmit(e) {
    e.preventDefault();
    const mode = e.target.dataset.mode;
    const name = document.getElementById('authName').value.trim();
    const email = document.getElementById('authEmail').value.trim();
    const password = document.getElementById('authPassword').value;
    const confirmPassword = document.getElementById('authConfirmPassword').value;

    if (!email || !password || (mode === 'register' && !name)) {
        showToast('Please fill in all required fields', '', 'error');
        return;
    }

    if (mode === 'register') {
        if (password !== confirmPassword) {
            showToast('Passwords do not match', '', 'error');
            return;
        }
        if (getUserByEmail(email)) {
            showToast('Account already exists', '', 'error');
            return;
        }
        const user = {
            id: Date.now().toString(),
            name,
            email,
            password,
            savedTrips: [],
            bookingHistory: []
        };
        users.push(user);
        saveUsers();
        setCurrentUser(user);
        showSection('home');
        showToast(`Welcome, ${user.name.split(' ')[0]}!`, 'You can now manage trips and bookings.', 'success');
        closeAuthModal();
        return;
    }

    const user = getUserByEmail(email);
    if (!user || user.password !== password) {
        showToast('Invalid email or password', '', 'error');
        return;
    }
    setCurrentUser(user);
    showSection('home');
    showToast(`Welcome back, ${user.name.split(' ')[0]}!`, 'You are now logged in.', 'success');
    closeAuthModal();
}

function logoutUser() {
    setCurrentUser(null);
    closeAccountPanel();
    showSection('home');
    showToast('Logged out', 'You have been signed out.', 'success');
}

function renderAccountUI() {
    const accountActions = document.getElementById('accountActions');
    const profileMenu = document.getElementById('profileMenu');
    if (!accountActions || !profileMenu) return;

    if (currentUser) {
        accountActions.style.display = 'none';
        profileMenu.style.display = 'inline-flex';
        document.getElementById('profileName').textContent = currentUser.name.split(' ')[0];
    } else {
        accountActions.style.display = 'flex';
        profileMenu.style.display = 'none';
        closeProfileDropdown();
    }
}

function renderMobileAccountActions() {
    const mobileActions = document.getElementById('mobileAccountActions');
    if (!mobileActions) return;
    if (currentUser) {
        mobileActions.innerHTML = `
            <button class="mobile-link" onclick="showProfile();toggleMobile()">Profile</button>
            <button class="mobile-link" onclick="openAccountPanel('saved');toggleMobile()">Saved Trips</button>
            <button class="mobile-link" onclick="openAccountPanel('history');toggleMobile()">Booking History</button>
            <button class="mobile-link" onclick="logoutUser();toggleMobile()">Log Out</button>
        `;
    } else {
        mobileActions.innerHTML = `
            <button class="mobile-link" onclick="openAuthModal('login');toggleMobile()">Login</button>
            <button class="mobile-link" onclick="openAuthModal('register');toggleMobile()">Register</button>
        `;
    }
}

function toggleProfileDropdown() {
    const dropdown = document.getElementById('profileDropdown');
    if (!dropdown) return;
    dropdown.classList.toggle('open');
}

function closeProfileDropdown() {
    const dropdown = document.getElementById('profileDropdown');
    if (dropdown) dropdown.classList.remove('open');
}

function handleOutsideClick(event) {
    const dropdown = document.getElementById('profileDropdown');
    const button = document.getElementById('profileBtn');
    if (!dropdown || !button) return;
    if (!event.target.closest('#profileMenu')) {
        dropdown.classList.remove('open');
    }
}

function openAccountPanel(tab = 'profile') {
    if (!currentUser) {
        openAuthModal('login');
        return;
    }
    const modal = document.getElementById('accountModal');
    if (!modal) return;
    modal.classList.add('open');
    document.querySelectorAll('.account-tab').forEach(button => {
        button.classList.toggle('active', button.dataset.tab === tab);
    });
    renderAccountSection(tab);
    closeProfileDropdown();
}

function closeAccountPanel() {
    const modal = document.getElementById('accountModal');
    if (modal) modal.classList.remove('open');
}

function renderAccountSection(tab) {
    const content = document.getElementById('accountContent');
    if (!content || !currentUser) return;
    document.getElementById('accountUserName').textContent = currentUser.name;
    document.getElementById('accountUserEmail').textContent = currentUser.email;

    const savedTrips = currentUser.savedTrips || [];
    const bookingHistory = currentUser.bookingHistory || [];

    if (tab === 'saved') {
        if (!savedTrips.length) {
            content.innerHTML = '<div class="account-card"><p>No saved trips yet. Save your favorite attractions or hotels to return later.</p></div>';
            return;
        }
        content.innerHTML = savedTrips.map(trip => `
            <div class="account-card">
              <div class="account-item">
                ${trip.image ? `<div class="saved-trip-img" style="background-image:url('${getReloadableImageUrl(trip.image)}')"></div>` : ''}
                <div style="flex:1">
                  <h3>${trip.name}</h3>
                  <p style="margin-top:8px;color:var(--muted-fg)">${trip.type === 'hotel' ? 'Hotel' : 'Attraction'} — ${trip.location}${trip.region ? ' — ' + trip.region : ''}</p>
                </div>
                <span class="save-badge">Saved</span>
              </div>
              <p style="margin-top:12px;color:var(--muted-fg)">Price: ${trip.price === 0 ? 'Free' : '₱' + trip.price.toLocaleString()}</p>
            </div>
        `).join('');
        return;
    }

    if (tab === 'history') {
        if (!bookingHistory.length) {
            content.innerHTML = '<div class="account-card"><p>No bookings found — book an attraction or hotel to start your history.</p></div>';
            return;
        }
        content.innerHTML = bookingHistory.map(booking => `
            <div class="account-card">
              <div class="account-item">
                <div>
                  <h3>${booking.itemName}</h3>
                  <p style="margin-top:8px;color:var(--muted-fg)">${booking.type === 'hotel' ? 'Hotel booking' : 'Attraction booking'} — ${new Date(booking.timestamp).toLocaleString()}</p>
                </div>
                <div style="text-align:right;min-width:110px;font-weight:700;color:var(--primary)">₱${booking.total.toLocaleString()}</div>
              </div>
              <p style="margin-top:12px;color:var(--muted-fg)">${booking.details}</p>
              ${booking.type === 'hotel' ? `<button class="btn-sm" style="margin-top:12px;background:#10b981;color:white;border:none;padding:8px 16px;border-radius:8px;cursor:pointer;font-size:12px" onclick="printReceiptHistory('${JSON.stringify(booking).replace(/'/g, "\\'").replace(/"/g, '"')}')">🖨️ Print Receipt</button>` : ''}
            </div>
        `).join('');
        return;
    }

    content.innerHTML = `
        <div class="account-card">
          <h3>Personal Info</h3>
          <p><strong>Name:</strong> ${currentUser.name}</p>
          <p><strong>Email:</strong> ${currentUser.email}</p>
        </div>
        <div class="account-card">
          <h3>Activity Summary</h3>
          <p><strong>Saved Trips:</strong> ${savedTrips.length}</p>
          <p><strong>Bookings:</strong> ${bookingHistory.length}</p>
          <p style="margin-top:12px;color:var(--muted-fg)">Use the tabs above to review saved itineraries and booking history.</p>
        </div>
    `;
}

function saveTrip(type, id, name, location, price, region, image) {
    if (!currentUser) {
        openAuthModal('login');
        showToast('Log in to save this trip', '', 'error');
        return;
    }
    const savedTrips = currentUser.savedTrips || [];
    const exists = savedTrips.some(item => item.type === type && item.id === id);
    if (exists) {
        showToast('This trip is already saved', '', 'success');
        return;
    }
    const trip = {
        id,
        type,
        name,
        location,
        price,
        region,
        image,
        timestamp: Date.now()
    };
    currentUser.savedTrips = [...savedTrips, trip];
    saveUsers();
    showToast('Trip saved', `${name} was added to your saved trips.`, 'success');
}

function addBookingRecord(booking) {
    if (!currentUser) return;
    currentUser.bookings = [booking, ...(currentUser.bookings || [])];
    saveUsers();
}

// INIT
window.addEventListener('DOMContentLoaded', () => {
    initTheme();
    loadUsers();
    loadCurrentUser();
    renderRegionCards();
    renderRegionFilterChips();
    renderRatingChips();
    filterAttractions();
    setupScrollSpy();
    renderAccountUI();
    renderMobileAccountActions();
    updateNavbar();
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('signupForm').addEventListener('submit', handleSignup);
    window.addEventListener('click', handleOutsideClick);
});

// NAV
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 40) { nav.classList.remove('transparent'); nav.classList.add('scrolled'); }
    else { nav.classList.add('transparent'); nav.classList.remove('scrolled'); }
}, { passive: true });

function scrollToSection(id) {
    // Exit profile view if clicking a nav link
    const profileView = document.getElementById('profileView');
    if (profileView && profileView.style.display !== 'none') {
        showSection('home');
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
}

function toggleMobile() {
    const menu = document.getElementById('mobileMenu');
    const open = menu.classList.toggle('open');
    document.getElementById('menuIcon').style.display = open ? 'none' : 'block';
    document.getElementById('closeIcon').style.display = open ? 'block' : 'none';
}

function setupScrollSpy() {
    const sections = ['hero', 'regions', 'hotels', 'search', 'about', 'contact'];
    const observer = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                document.querySelectorAll('.nav-link').forEach(l => l.classList.toggle('active', l.dataset.section === e.target.id));
            }
        });
    }, { rootMargin: '-40% 0px -40% 0px' });
    sections.forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el); });
}

// REGION CARDS
function renderRegionCards() {
    const grid = document.getElementById('regionGrid');
    if (!grid) return;

    grid.innerHTML = regions.map(r => `
    <div class="region-card" onclick="showRegionDetail('${r.id}')">
      <div class="region-card-img" style="background-image:url('${getReloadableImageUrl(r.image)}')"></div>
      <div class="region-card-body">
        <p class="region-card-tagline">${r.tagline}</p>
        <h3>${r.name}</h3>
        <p>${r.description.substring(0, 120)}...</p>
        <button class="region-card-btn">Explore ${r.name} ›</button>
      </div>
    </div>
  `).join('');
}

// REGION DETAIL
function showRegionDetail(id) {
    const r = regions.find(x => x.id === id);
    if (!r) return;
    document.getElementById('mainView').classList.add('hidden');
    const detail = document.getElementById('regionDetail');
    detail.classList.add('active');
    window.scrollTo(0, 0);

    document.getElementById('detailContent').innerHTML = `
    <div class="detail-header">
      <img src="${getReloadableImageUrl(r.image)}" alt="${r.name}">
      <div class="hero-overlay"></div>
      <div class="detail-header-content">
        <button class="back-btn" onclick="goBack()">← Back to Regions</button>
        <p class="tagline">${r.tagline}</p>
        <h1>${r.name}</h1>
        <p>${r.description}</p>
      </div>
    </div>
    <div class="detail-body">
      <div class="detail-section">
        <h2>Tourist Attractions</h2>
        <div class="detail-grid-2">
          ${r.attractions.map(a => `
            <div class="detail-card" onclick="showAttractionDetail('${a.id}')">
              <div class="detail-card-img" style="background-image:url('${getReloadableImageUrl(a.image || '')}')"></div>
              <div class="detail-card-header">
                <h3>${a.name}</h3>
                <span class="attr-rating">⭐ ${a.rating}</span>
              </div>
              <p class="loc">📍 ${a.location}</p>
              <p class="desc">${a.description}</p>
              <div class="detail-card-footer">
                <span class="attr-price">${a.price > 0 ? '₱' + a.price.toLocaleString() : 'Free'}</span>
                <div style="display:flex;gap:8px;flex-wrap:wrap">
                  <button class="btn-sm btn-secondary" onclick="event.stopPropagation();saveTrip('attraction','${a.id}','${a.name.replace(/'/g, "\\'")}','${a.location.replace(/'/g, "\\'")}',${a.price},'${r.name.replace(/'/g, "\\'")}','${a.image || ''}')">Save Trip</button>
                  <button class="btn-sm" onclick="event.stopPropagation();openBooking('attraction','${a.name.replace(/'/g, "\\'")}',${a.price},'${a.id}','${r.name.replace(/'/g, "\\'")}')">Book Now</button>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
      <div class="detail-section">
        <h2>Hotels & Accommodations</h2>
        <div class="detail-grid-3">
          ${r.hotels.map(h => `
            <div class="detail-card">
              <h3>${h.name}</h3>
              <p class="loc">📍 ${h.location}</p>
              <div class="attr-rating" style="margin-bottom:16px">⭐ ${h.rating}</div>
              <div class="detail-card-footer">
                <span class="hotel-price"><span>₱${h.pricePerNight.toLocaleString()}</span>/night</span>
                <div style="display:flex;gap:8px;flex-wrap:wrap">
                  <button class="btn-sm btn-secondary" onclick="saveTrip('hotel','${h.id}','${h.name.replace(/'/g, "\\'")}', '${h.location.replace(/'/g, "\\'")}',${h.pricePerNight},'${r.name.replace(/'/g, "\\'")}','${h.image || ''}')">Save Trip</button>
                  <button class="btn-sm btn-secondary" onclick="openBooking('hotel','${h.name.replace(/'/g, "\\'")}',${h.pricePerNight},'${h.id}','${r.name.replace(/'/g, "\\'")}')">Check In</button>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
      <div class="detail-section">
        <h2>Suggested Itinerary</h2>
        ${r.itinerary.map((day, i) => `
          <div class="timeline-item">
            <div class="timeline-line">
              <div class="timeline-dot">${day.day}</div>
              ${i < r.itinerary.length - 1 ? '<div class="timeline-connector"></div>' : ''}
            </div>
            <div class="timeline-content">
              <h3>${day.title}</h3>
              <ul>${day.activities.map(a => `<li>${a}</li>`).join('')}</ul>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function goBack() {
    document.getElementById('regionDetail').classList.remove('active');
    document.getElementById('mainView').classList.remove('hidden');
    setTimeout(() => scrollToSection('regions'), 100);
}

// SEARCH & FILTERS
function renderRegionFilterChips() {
    document.getElementById('regionFilters').innerHTML = regions.map(r =>
        `<label class="checkbox-label"><input type="checkbox" value="${r.id}" onchange="toggleRegionFilter('${r.id}')">${r.name}</label>`
    ).join('');
}

function renderRatingChips() {
    const ratings = [0, 4.0, 4.5, 4.7, 4.8];
    document.getElementById('ratingFilters').innerHTML = ratings.map(r =>
        `<button class="filter-chip ${currentMinRating === r ? 'active' : ''}" onclick="setMinRating(${r})">${r === 0 ? 'Any' : r + '+'}</button>`
    ).join('');
}

function toggleFilters() {
    document.getElementById('filterPanel').classList.toggle('open');
}

function toggleRegionFilter(id) {
    const i = selectedRegionFilters.indexOf(id);
    if (i > -1) selectedRegionFilters.splice(i, 1); else selectedRegionFilters.push(id);
    filterAttractions();
}

function setMinRating(r) {
    currentMinRating = r;
    renderRatingChips();
    filterAttractions();
}

function filterAttractions() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const maxPrice = parseInt(document.getElementById('priceSlider').value);
    document.getElementById('priceMax').textContent = '₱' + maxPrice.toLocaleString();
    document.getElementById('priceLabel').textContent = `Price Range: ₱0 — ₱${maxPrice.toLocaleString()}`;

    const filtered = allAttractions.filter(a => {
        const matchQ = !query || a.name.toLowerCase().includes(query) || a.location.toLowerCase().includes(query);
        const matchP = a.price <= maxPrice;
        const matchR = a.rating >= currentMinRating;
        const matchReg = selectedRegionFilters.length === 0 || selectedRegionFilters.includes(a.regionId);
        return matchQ && matchP && matchR && matchReg;
    });

    document.getElementById('resultsCount').textContent = `${filtered.length} attraction${filtered.length !== 1 ? 's' : ''} found`;
    document.getElementById('attractionsGrid').innerHTML = filtered.length ? filtered.map(a => `
    <div class="attr-card" onclick="showAttractionDetail('${a.id}')">
      <div class="attr-card-img" style="background-image:url('${getReloadableImageUrl(a.image || '')}')"></div>
      <div class="attr-card-header">
        <h3>${a.name}</h3>
        <span class="attr-rating">⭐ ${a.rating}</span>
      </div>
      <p class="attr-loc">📍 ${a.location}, ${a.region}</p>
      <p class="attr-desc">${a.description}</p>
      <div class="attr-footer" style="gap:8px;flex-wrap:wrap;display:flex;justify-content:space-between;align-items:center;">
        <span class="attr-price">${a.price === 0 ? 'Free' : '₱' + a.price.toLocaleString()}</span>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn-sm btn-secondary" onclick="event.stopPropagation();saveTrip('attraction','${a.id}','${a.name.replace(/'/g, "\\'")}', '${a.location.replace(/'/g, "\\'")}',${a.price},'${a.region.replace(/'/g, "\\'")}','${a.image || ''}')">Save Trip</button>
          <button class="btn-sm" onclick="event.stopPropagation();openBooking('attraction','${a.name.replace(/'/g, "\\'")}',${a.price},'${a.id}','${a.region.replace(/'/g, "\\'")}')">Book Now</button>
          <button class="btn-sm" style="background:var(--muted);color:var(--fg)" onclick="event.stopPropagation();showAttractionDetail('${a.id}')">View Details →</button>
        </div>
      </div>
    </div>
  `).join('') : '<div style="text-align:center;padding:48px;color:var(--muted-fg);grid-column:1/-1"><p style="font-size:18px;font-weight:500">No attractions match your filters</p><p style="font-size:14px;margin-top:4px">Try adjusting your search or clearing filters</p></div>';
}

// BOOKING MODAL
function openBooking(type, name, price, id, region) {
    if (!currentUser) {
        openLoginModal();
        return;
    }
    currentBookingType = type;
    currentBookingPrice = price;
    currentBookingItemId = id;
    currentBookingItemRegion = region || '';
    document.getElementById('modalTitle').textContent = type === 'hotel' ? 'Hotel Check-in' : 'Book Attraction';
    document.getElementById('modalItemName').textContent = name;
    document.getElementById('bDateLabel').textContent = type === 'hotel' ? 'Check-in Date' : 'Visit Date';
    document.getElementById('bGuestsGroup').style.display = type === 'attraction' ? 'block' : 'none';
    document.getElementById('bNightsGroup').style.display = type === 'hotel' ? 'block' : 'none';
    document.getElementById('bGuests').value = '1';
    document.getElementById('bNights').value = '1';
    document.getElementById('bName').value = currentUser ? currentUser.name : '';
    document.getElementById('bEmail').value = currentUser ? currentUser.email : '';
    document.getElementById('bDate').value = '';
    updateTotal();
    document.getElementById('bookingModal').classList.add('open');
}

function closeModal() {
    document.getElementById('bookingModal').classList.remove('open');
}

function generateReferenceId() {
    return 'PHX-' + Math.random().toString(36).substring(2, 6).toUpperCase();
}

function showReceiptModal(data) {
    currentReceipt = data;
    document.getElementById('receiptRefId').textContent = data.refId;
    document.getElementById('receiptGuestName').textContent = data.guestName;
    document.getElementById('receiptGuestEmail').textContent = data.guestEmail;
    document.getElementById('receiptBookingDate').textContent = data.bookingDate;

    const tbody = document.getElementById('receiptItems');
    tbody.innerHTML = data.items.map(item => `
        <tr>
            <td>${item.name}</td>
            <td style="text-align:center">${item.qty}</td>
            <td style="text-align:right">₱${item.total.toLocaleString()}</td>
        </tr>
    `).join('');

    document.getElementById('receiptSubtotal').textContent = '₱' + Math.round(data.subtotal).toLocaleString();
    document.getElementById('receiptVat').textContent = '₱' + Math.round(data.vat).toLocaleString();
    document.getElementById('receiptGrandTotal').textContent = '₱' + Math.round(data.grandTotal).toLocaleString();

    document.getElementById('receiptModal').classList.add('open');
}

function closeReceiptModal() {
    document.getElementById('receiptModal').classList.remove('open');
}

function printReceipt() {
    if (!currentReceipt) return;
    const data = currentReceipt;
    const printWindow = window.open('', '_blank', 'width=800,height=600');
    const itemsHtml = data.items.map(item => `
        <tr>
            <td style="padding:8px 0;border-bottom:1px solid #ddd">${item.name}</td>
            <td style="padding:8px 0;border-bottom:1px solid #ddd;text-align:center">${item.qty}</td>
            <td style="padding:8px 0;border-bottom:1px solid #ddd;text-align:right">₱${item.total.toLocaleString()}</td>
        </tr>
    `).join('');

    const receiptHtml = `<!DOCTYPE html>
<html>
<head>
  <title>Receipt ${data.refId}</title>
  <style>
    * { margin:0; padding:0; box-sizing:border-box }
    body { font-family:Arial,sans-serif; font-size:14px; color:#333; max-width:600px; margin:0 auto; padding:40px 20px; line-height:1.4 }
    .header { text-align:center; margin-bottom:20px }
    .logo { font-size:24px; font-weight:bold; color:#0ea5e9; margin-bottom:6px }
    .company { font-size:11px; color:#666 }
    .title { text-align:center; font-size:16px; font-weight:bold; letter-spacing:0.15em; text-transform:uppercase; margin-bottom:6px }
    .ref { text-align:center; font-size:12px; color:#666; font-family:monospace; margin-bottom:16px }
    .divider { border-top:1px dashed #ccc; margin:12px 0 }
    .row { display:flex; justify-content:space-between; padding:4px 0; font-size:13px }
    .label { color:#666 }
    .value { font-weight:600 }
    table { width:100%; border-collapse:collapse; font-size:13px }
    th { text-align:left; padding:8px 0; border-bottom:1px solid #ccc; color:#666 }
    td { padding:8px 0; border-bottom:1px solid #eee }
    td:last-child, th:last-child { text-align:right }
    td:nth-child(2), th:nth-child(2) { text-align:center }
    .total-row { display:flex; justify-content:space-between; font-size:13px; padding:4px 0 }
    .grand { font-size:15px; font-weight:bold; color:#0ea5e9; padding-top:8px; border-top:2px solid #0ea5e9; margin-top:4px }
    .footer { text-align:center; margin-top:24px; font-size:11px; color:#666 }
    .badge { font-weight:600; color:#e8930a; margin-bottom:4px }
  </style>
</head>
<body onload="window.print();setTimeout(()=>window.close(),500)">
  <div class="header">
    <div class="logo">🇵🇭 PH Explorer</div>
    <div class="company">123 Rizal Ave, Ermita, Manila 1000<br>VAT TIN: 123-456-789-000</div>
  </div>
  <div class="title">OFFICIAL RECEIPT</div>
  <div class="ref">Ref: ${data.refId}</div>
  <div class="divider"></div>
  <div class="row"><span class="label">Guest Name</span><span class="value">${data.guestName}</span></div>
  <div class="row"><span class="label">Email</span><span class="value">${data.guestEmail}</span></div>
  <div class="row"><span class="label">Booking Date</span><span class="value">${data.bookingDate}</span></div>
  <div class="divider"></div>
  <table>
    <thead><tr><th>Item</th><th style="text-align:center">Qty</th><th style="text-align:right">Total</th></tr></thead>
    <tbody>${itemsHtml}</tbody>
  </table>
  <div class="divider"></div>
  <div class="total-row"><span>Subtotal (VAT-exclusive)</span><span>₱${Math.round(data.subtotal).toLocaleString()}</span></div>
  <div class="total-row"><span>VAT 12%</span><span>₱${Math.round(data.vat).toLocaleString()}</span></div>
  <div class="total-row grand"><span>Grand Total</span><span>₱${Math.round(data.grandTotal).toLocaleString()}</span></div>
  <div class="footer">
    <div class="badge">DOT Accredited · Official Receipt</div>
    <div>Thank you for choosing PH Explorer!</div>
  </div>
</body>
</html>`;

    printWindow.document.write(receiptHtml);
    printWindow.document.close();
}

function downloadReceiptPDF() {
    if (!currentReceipt) return;
    const data = currentReceipt;
    const content = document.getElementById('receiptContent');
    showToast('Generating PDF...', '', 'success');
    html2canvas(content, { scale: 2, useCORS: true }).then(canvas => {
        const imgData = canvas.toDataURL('image/png');
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF('p', 'mm', 'a4');
        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();
        const imgWidth = pageWidth - 20;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        const x = 10;
        const y = imgHeight > pageHeight - 20 ? 10 : (pageHeight - imgHeight) / 2;
        pdf.addImage(imgData, 'PNG', x, y, imgWidth, Math.min(imgHeight, pageHeight - 20));
        pdf.save(`receipt-${data.refId}.pdf`);
        showToast('PDF downloaded!', 'Your receipt has been saved.', 'success');
    }).catch(err => {
        showToast('PDF generation failed', 'Please try again.', 'error');
        console.error(err);
    });
}

function openLoginModal() {
    document.getElementById('loginModal').classList.add('open');
}

function closeLoginModal() {
    document.getElementById('loginModal').classList.remove('open');
}

function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('lEmail').value;
    const password = document.getElementById('lPassword').value;
    if (!email || !password) {
        showToast('Please fill in all fields', '', 'error');
        return;
    }
    // Check if user exists
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
        showToast('Invalid credentials', 'Please check your email and password.', 'error');
        return;
    }
    setCurrentUser(user);
    updateNavbar();
    closeLoginModal();
    showToast('Logged in successfully!', '', 'success');
    // Re-open booking if it was triggered
    if (currentBookingType) {
        openBooking(currentBookingType, document.getElementById('modalItemName').textContent, currentBookingPrice, currentBookingItemId, currentBookingItemRegion);
    }
}

function updateNavbar() {
    const bookNowBtn = document.getElementById('bookNowBtn');
    const profileBtn = document.getElementById('profileBtn');
    const profilePageBtn = document.getElementById('profilePageBtn');
    if (currentUser) {
        if (bookNowBtn) bookNowBtn.style.display = 'none';
        if (profileBtn) profileBtn.style.display = 'inline-flex';
        if (profilePageBtn) profilePageBtn.style.display = 'inline-flex';
    } else {
        if (bookNowBtn) bookNowBtn.style.display = 'inline-flex';
        if (profileBtn) profileBtn.style.display = 'none';
        if (profilePageBtn) profilePageBtn.style.display = 'none';
    }
}

function showProfile() {
    const user = currentUser || { name: 'Guest', email: 'guest@example.com', bookings: [] };
    document.getElementById('profileName').textContent = user.name;
    document.getElementById('profileEmail').textContent = user.email;
    loadProfilePic();
    loadTrips();
    loadFavorites();
    loadBookings(user);
    switchProfileTab('trips');
    showSection('profile');
}

function loadProfilePic() {
    const pic = localStorage.getItem('profilePic');
    const img = document.getElementById('profilePic');
    const defaultAvatar = document.getElementById('defaultAvatar');
    if (pic) {
        img.src = pic;
        img.style.display = 'block';
        defaultAvatar.style.display = 'none';
    } else {
        img.style.display = 'none';
        defaultAvatar.style.display = 'grid';
    }
}

function updateProfilePic() {
    const file = document.getElementById('profilePicInput').files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function (e) {
            localStorage.setItem('profilePic', e.target.result);
            loadProfilePic();
        };
        reader.readAsDataURL(file);
    }
}

function editProfile() {
    document.getElementById('profilePicInput').click();
}

function switchProfileTab(tab) {
    document.querySelectorAll('.profile-tab').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.profile-section').forEach(sec => sec.classList.remove('active'));
    document.querySelector(`[data-tab="${tab}"]`).classList.add('active');
    document.getElementById(`${tab}Tab`).classList.add('active');
}

function loadTrips() {
    const tripsStr = localStorage.getItem('trips');
    const trips = tripsStr ? JSON.parse(tripsStr) : [];
    const tripsList = document.getElementById('tripsList');
    if (trips.length === 0) {
        tripsList.innerHTML = '<p>No saved trips yet.</p>';
        return;
    }
    tripsList.innerHTML = trips.map(trip => `
        <div class="trip-card">
            ${trip.image ? `<div class="saved-trip-img" style="background-image:url('${getReloadableImageUrl(trip.image)}')"></div>` : ''}
            <div style="flex:1">
                <h3>${trip.name}</h3>
                <p>${trip.description}</p>
                <p>Total: ₱${trip.total}</p>
            </div>
            <div class="trip-actions">
                <button class="btn-sm" onclick="viewTrip(${trip.id})">View</button>
                <button class="btn-sm" onclick="deleteTrip(${trip.id})">Delete</button>
            </div>
        </div>
    `).join('');
}

function loadFavorites() {
    const favoritesStr = localStorage.getItem('favorites');
    const favorites = favoritesStr ? JSON.parse(favoritesStr) : [];
    const favoritesList = document.getElementById('favoritesList');
    if (favorites.length === 0) {
        favoritesList.innerHTML = '<p>No favorites yet.</p>';
        return;
    }
    favoritesList.innerHTML = favorites.map(fav => `
        <div class="favorite-card">
            <div>
                <h3>${fav.name}</h3>
                <p>${fav.location}</p>
            </div>
            <div class="favorite-actions">
                <button class="btn-sm" onclick="openBooking('${fav.type}', '${fav.id}', '${fav.name}', '${fav.location}', ${fav.price})">Book</button>
                <button class="btn-sm" onclick="removeFavorite('${fav.id}')">Remove</button>
            </div>
        </div>
    `).join('');
}

function loadBookings(user = currentUser) {
    const bookings = user ? (user.bookings || []) : [];
    document.getElementById('profileBookings').textContent = bookings.length;
    const bookingsList = document.getElementById('bookingsList');
    if (bookings.length === 0) {
        bookingsList.innerHTML = '<p>No bookings yet.</p>';
        return;
    }
    bookingsList.innerHTML = bookings.map(booking => `
        <div class="booking-card">
            <h3>${booking.itemName}</h3>
            <p>📍 ${booking.region}</p>
            <p>${booking.details}</p>
            <p>Total: ₱${booking.total.toLocaleString()}</p>
            <span class="booking-status confirmed">Confirmed</span>
        </div>
    `).join('');
}

function clearAllData() {
    if (confirm('Are you sure you want to clear all data? This cannot be undone.')) {
        localStorage.clear();
        location.reload();
    }
}

function downloadTrip() {
    // Simple download as JSON
    const data = {
        user: currentUser,
        trips: JSON.parse(localStorage.getItem('trips') || '[]'),
        favorites: JSON.parse(localStorage.getItem('favorites') || '[]'),
        bookings: currentUser.bookings || []
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'my-trip.json';
    a.click();
    URL.revokeObjectURL(url);
}

function viewTrip(id) {
    // Placeholder
    alert('View trip ' + id);
}

function deleteTrip(id) {
    const trips = JSON.parse(localStorage.getItem('trips') || '[]');
    const updated = trips.filter(t => t.id !== id);
    localStorage.setItem('trips', JSON.stringify(updated));
    loadTrips();
}

function removeFavorite(id) {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    const updated = favorites.filter(f => f.id !== id);
    localStorage.setItem('favorites', JSON.stringify(updated));
    loadFavorites();
}

function handleLogout() {
    currentUser = null;
    localStorage.removeItem(currentUserKey);
    localStorage.removeItem('currentUser');
    renderAccountUI();
    updateNavbar();
    showSection('home');
    showToast('Logged out successfully!', '', 'success');
}

function openSignupModal() {
    document.getElementById('signupModal').classList.add('open');
}

function closeSignupModal() {
    document.getElementById('signupModal').classList.remove('open');
}

function handleSignup(event) {
    event.preventDefault();
    const name = document.getElementById('sName').value.trim();
    const email = document.getElementById('sEmail').value.trim();
    const password = document.getElementById('sPassword').value;
    if (!name || !email || !password) {
        showToast('Please fill in all fields', '', 'error');
        return;
    }
    // Check if user already exists
    if (users.find(u => u.email === email)) {
        showToast('Account already exists', 'Please login instead.', 'error');
        return;
    }
    const user = { id: Date.now().toString(), name: name, email: email, password: password, bookings: [] };
    users.push(user);
    localStorage.setItem(storageKey, JSON.stringify(users));
    setCurrentUser(user);
    updateNavbar();
    closeSignupModal();
    showToast('Account created successfully!', 'Welcome to PH Explorer.', 'success');
    // Re-open booking if it was triggered
    if (currentBookingType) {
        openBooking(currentBookingType, document.getElementById('modalItemName').textContent, currentBookingPrice, currentBookingItemId, currentBookingItemRegion);
    }
}

function updateTotal() {
    if (currentBookingType === 'hotel') {
        const n = parseInt(document.getElementById('bNights').value) || 1;
        document.getElementById('bNightsCalc').textContent = `₱${currentBookingPrice.toLocaleString()} × ${n} night(s) = ₱${(currentBookingPrice * n).toLocaleString()}`;
    } else {
        const g = parseInt(document.getElementById('bGuests').value) || 1;
        document.getElementById('bGuestsCalc').textContent = currentBookingPrice > 0 ? `₱${currentBookingPrice.toLocaleString()} × ${g} guest(s) = ₱${(currentBookingPrice * g).toLocaleString()}` : '';
    }
}

function handleBooking(e) {
    e.preventDefault();
    if (!currentUser) {
        closeModal();
        openAuthModal('login');
        showToast('Please log in before booking', 'Your booking will be saved after login.', 'error');
        return;
    }

    const name = document.getElementById('bName').value.trim();
    const email = document.getElementById('bEmail').value.trim();
    const date = document.getElementById('bDate').value;
    if (!name || !email || !date) {
        showToast('Please fill in all fields', '', 'error');
        return;
    }

    const qty = currentBookingType === 'hotel'
        ? (parseInt(document.getElementById('bNights').value) || 1)
        : (parseInt(document.getElementById('bGuests').value) || 1);

    const total = currentBookingPrice * qty;
    const subtotal = total / 1.12;
    const vat = total - subtotal;
    const refId = generateReferenceId();

    const bookingDetails = currentBookingType === 'hotel'
        ? `${qty} night(s) — Check-in ${date}`
        : `${qty} guest(s) — Visit ${date}`;

    const booking = {
        id: Date.now().toString(),
        type: currentBookingType,
        itemId: currentBookingItemId,
        itemName: document.getElementById('modalItemName').textContent,
        region: currentBookingItemRegion,
        total,
        details: bookingDetails,
        timestamp: Date.now()
    };

    closeModal();
    addBookingRecord(booking);

    const receiptData = {
        refId,
        guestName: name,
        guestEmail: email,
        bookingDate: date,
        items: [{
            name: booking.itemName,
            qty: qty + (currentBookingType === 'hotel' ? ' night(s)' : ' guest(s)'),
            total: total
        }],
        subtotal,
        vat,
        grandTotal: total
    };
    showReceiptModal(receiptData);
    showToast(`Booking confirmed for ${booking.itemName}!`, `Total: ₱${total.toLocaleString()} — Ref: ${refId}`, 'success');
}

// CONTACT
function handleContact(e) {
    e.preventDefault();
    const name = document.getElementById('cName').value;
    const email = document.getElementById('cEmail').value;
    const msg = document.getElementById('cMessage').value;
    if (!name || !email || !msg) {
        showToast('Please fill in all required fields', '', 'error');
        return;
    }
    showToast('Message sent!', "We'll get back to you within 24 hours.", 'success');
    document.getElementById('cName').value = '';
    document.getElementById('cEmail').value = '';
    document.getElementById('cSubject').value = '';
    document.getElementById('cMessage').value = '';
}

// SECTION VIEW MANAGEMENT
function showSection(section) {
    const mainView = document.getElementById('mainView');
    const profileView = document.getElementById('profileView');
    const regionDetail = document.getElementById('regionDetail');

    if (section === 'profile') {
        if (mainView) mainView.style.display = 'none';
        if (profileView) profileView.style.display = 'block';
        if (regionDetail) regionDetail.classList.remove('active');
        window.scrollTo(0, 0);
    } else if (section === 'home') {
        if (mainView) mainView.style.display = 'block';
        if (profileView) profileView.style.display = 'none';
        if (regionDetail) regionDetail.classList.remove('active');
        window.scrollTo(0, 0);
    }
}

// TOAST
function showToast(title, desc, type) {
    const toast = document.createElement('div');
    toast.className = 'toast ' + type;
    toast.innerHTML = `<strong>${title}</strong>${desc ? '<div class="toast-desc">' + desc + '</div>' : ''}`;
    document.body.appendChild(toast);
    setTimeout(() => { toast.style.opacity = '0'; toast.style.transition = 'opacity .3s'; setTimeout(() => toast.remove(), 300); }, 4000);
}

// HOTELS - LISTING & FILTERING
function renderHotelFilterChips() {
    const regionFilters = document.getElementById('hotelRegionFilters');
    if (!regionFilters) return;
    regionFilters.innerHTML = regions.map(r =>
        `<label class="checkbox-label"><input type="checkbox" value="${r.id}" onchange="toggleHotelRegionFilter('${r.id}')">${r.name}</label>`
    ).join('');
}

function renderHotelRatingChips() {
    const ratings = [0, 4.0, 4.5, 4.7, 4.8];
    const ratingFilters = document.getElementById('hotelRatingFilters');
    if (!ratingFilters) return;
    ratingFilters.innerHTML = ratings.map(r =>
        `<button class="filter-chip ${currentMinHotelRating === r ? 'active' : ''}" onclick="setMinHotelRating(${r})">${r === 0 ? 'Any' : r + '+'}</button>`
    ).join('');
}

function toggleHotelFilters() {
    const panel = document.getElementById('hotelFilterPanel');
    if (panel) panel.classList.toggle('open');
}

function toggleHotelRegionFilter(id) {
    const i = selectedHotelRegionFilters.indexOf(id);
    if (i > -1) selectedHotelRegionFilters.splice(i, 1);
    else selectedHotelRegionFilters.push(id);
    filterHotels();
}

function setMinHotelRating(r) {
    currentMinHotelRating = r;
    renderHotelRatingChips();
    filterHotels();
}

function filterHotels() {
    const query = document.getElementById('hotelSearchInput').value.toLowerCase();
    const maxPrice = parseInt(document.getElementById('hotelPriceSlider').value);
    document.getElementById('hotelPriceMax').textContent = '₱' + maxPrice.toLocaleString();
    document.getElementById('hotelPriceLabel').textContent = `Price per Night: ₱0 — ₱${maxPrice.toLocaleString()}`;

    const filtered = allHotels.filter(h => {
        const matchQ = !query || h.name.toLowerCase().includes(query) || h.location.toLowerCase().includes(query);
        const matchP = h.pricePerNight <= maxPrice;
        const matchR = h.rating >= currentMinHotelRating;
        const matchReg = selectedHotelRegionFilters.length === 0 || selectedHotelRegionFilters.includes(h.regionId);
        return matchQ && matchP && matchR && matchReg;
    });

    const resultsCount = document.getElementById('hotelsResultsCount');
    if (resultsCount) resultsCount.textContent = `${filtered.length} hotel${filtered.length !== 1 ? 's' : ''} found`;

    const grid = document.getElementById('hotelsGrid');
    if (!grid) return;

    grid.innerHTML = filtered.length ? filtered.map(h => `
    <div class="hotel-card" onclick="showHotelDetail('${h.id}')">
      <div class="hotel-card-img" style="background-image:url('${getReloadableImageUrl(h.image)}')">
        <span class="hotel-rating">⭐ ${h.rating}</span>
      </div>
      <div class="hotel-card-body">
        <h3>${h.name}</h3>
        <p class="hotel-location">📍 ${h.location} • ${h.regionName}</p>
        <p class="hotel-desc">${h.description.substring(0, 100)}...</p>
        <div class="hotel-amenities-preview">${h.amenities.slice(0, 3).map(a => `<span class="amenity-badge">${a}</span>`).join('')}</div>
        <div class="hotel-card-footer">
          <span class="hotel-price">₱${h.pricePerNight.toLocaleString()}/night</span>
          <button class="btn-sm">View Details →</button>
        </div>
      </div>
    </div>
  `).join('') : '<div style="text-align:center;padding:48px;color:var(--muted-fg);grid-column:1/-1"><p style="font-size:18px;font-weight:500">No hotels match your filters</p><p style="font-size:14px;margin-top:4px">Try adjusting your search or clearing filters</p></div>';
}

// HOTEL DETAIL VIEW
function showHotelDetail(hotelId) {
    const hotel = allHotels.find(h => h.id === hotelId);
    if (!hotel) return;

    const mainView = document.getElementById('mainView');
    const hotelDetail = document.getElementById('hotelDetail');
    if (mainView) mainView.classList.add('hidden');
    if (hotelDetail) hotelDetail.classList.add('active');
    window.scrollTo(0, 0);

    const detailContent = document.getElementById('hotelDetailContent');
    if (!detailContent) return;

    detailContent.innerHTML = `
    <div class="detail-header">
      <img src="${getReloadableImageUrl(hotel.image)}" alt="${hotel.name}">
      <div class="hero-overlay"></div>
      <div class="detail-header-content">
        <button class="back-btn" onclick="goBackFromHotelDetail()">← Back to Hotels</button>
        <p class="tagline">${hotel.location} • ${hotel.regionName}</p>
        <h1>${hotel.name}</h1>
        <div style="display:flex;gap:12px;align-items:center">
          <span class="attr-rating">⭐ ${hotel.rating}</span>
          <span style="color:rgba(255,255,255,0.8)">(${hotel.reviews.length} guest reviews)</span>
        </div>
      </div>
    </div>
    <div class="detail-body">
      <div class="detail-section">
        <h2>About This Hotel</h2>
        <p>${hotel.description}</p>
      </div>

      <div class="detail-section">
        <h2>Room Types</h2>
        <div class="detail-grid-2">
          ${hotel.rooms.map(room => `
            <div class="room-card">
              <div class="room-card-header">
                <h3>${room.type}</h3>
                <span class="room-capacity">👥 ${room.capacity}</span>
              </div>
              <p class="room-beds">🛏️ ${room.beds}</p>
              <p class="room-desc">${room.description}</p>
              <div class="room-card-footer">
                <span class="room-price">₱${room.price.toLocaleString()}/night</span>
                <button class="btn-sm" onclick="openHotelBooking('${hotel.id}', '${hotel.name}', '${room.id}', '${room.type}', ${room.price})">Book This Room</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="detail-section">
        <h2>Amenities</h2>
        <div class="amenities-list">
          ${hotel.amenities.map(a => `<span class="amenity-item">✓ ${a}</span>`).join('')}
        </div>
      </div>

      <div class="detail-section">
        <h2>Guest Reviews</h2>
        <div class="reviews-list">
          ${hotel.reviews.map(review => `
            <div class="review-card">
              <div class="review-header">
                <strong>${review.user}</strong>
                <span class="review-rating">⭐ ${review.rating}/5</span>
              </div>
              <p>${review.text}</p>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="detail-section" style="text-align:center;padding:40px">
        <h3>Ready to book?</h3>
        <button class="btn-full" style="max-width:300px;margin:0 auto;display:block" onclick="scrollToRoomSelection('${hotel.id}')">View All Rooms & Book</button>
      </div>
    </div>
  `;
}

function goBackFromHotelDetail() {
    const hotelDetail = document.getElementById('hotelDetail');
    const mainView = document.getElementById('mainView');
    if (hotelDetail) hotelDetail.classList.remove('active');
    if (mainView) mainView.classList.remove('hidden');
    setTimeout(() => scrollToSection('hotels'), 100);
}

// ATTRACTION DETAIL VIEW
function showAttractionDetail(id) {
    const attraction = allAttractions.find(a => a.id === id);
    if (!attraction) return;

    const mainView = document.getElementById('mainView');
    const regionDetail = document.getElementById('regionDetail');
    const attractionDetail = document.getElementById('attractionDetail');

    if (mainView) mainView.classList.add('hidden');
    if (regionDetail) regionDetail.classList.remove('active');
    if (attractionDetail) attractionDetail.classList.add('active');
    window.scrollTo(0, 0);

    const detailContent = document.getElementById('attractionDetailContent');
    if (!detailContent) return;

    const priceDisplay = attraction.price === 0 ? 'Free' : '₱' + attraction.price.toLocaleString();

    detailContent.innerHTML = `
    <div class="detail-header">
      <img src="${getReloadableImageUrl(attraction.image || '')}" alt="${attraction.name}">
      <div class="hero-overlay"></div>
      <div class="detail-header-content">
        <button class="back-btn" onclick="goBackFromAttractionDetail()">← Back</button>
        <p class="tagline">${attraction.region} • ${attraction.location}</p>
        <h1>${attraction.name}</h1>
        <div style="display:flex;gap:12px;align-items:center">
          <span class="attr-rating" style="background:rgba(0,0,0,0.5);padding:6px 12px;border-radius:24px;color:#fff">⭐ ${attraction.rating}</span>
          <span style="color:rgba(255,255,255,0.8);font-size:14px">${attraction.price === 0 ? 'Free Entry' : 'Entrance Fee: ' + priceDisplay}</span>
        </div>
      </div>
    </div>
    <div class="detail-body">
      <div class="detail-section">
        <h2>About This Attraction</h2>
        <p style="font-size:16px;line-height:1.7;color:var(--fg)">${attraction.description}</p>
      </div>

      <div class="detail-section">
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:16px">
          <div style="background:var(--bg);border-radius:12px;padding:20px;border:1px solid var(--border)">
            <p style="font-size:12px;color:var(--muted-fg);margin-bottom:4px;text-transform:uppercase;letter-spacing:0.1em">Location</p>
            <p style="font-size:18px;font-weight:600">📍 ${attraction.location}</p>
          </div>
          <div style="background:var(--bg);border-radius:12px;padding:20px;border:1px solid var(--border)">
            <p style="font-size:12px;color:var(--muted-fg);margin-bottom:4px;text-transform:uppercase;letter-spacing:0.1em">Region</p>
            <p style="font-size:18px;font-weight:600">🏝️ ${attraction.region}</p>
          </div>
          <div style="background:var(--bg);border-radius:12px;padding:20px;border:1px solid var(--border)">
            <p style="font-size:12px;color:var(--muted-fg);margin-bottom:4px;text-transform:uppercase;letter-spacing:0.1em">Rating</p>
            <p style="font-size:18px;font-weight:600">⭐ ${attraction.rating} / 5</p>
          </div>
          <div style="background:var(--bg);border-radius:12px;padding:20px;border:1px solid var(--border)">
            <p style="font-size:12px;color:var(--muted-fg);margin-bottom:4px;text-transform:uppercase;letter-spacing:0.1em">Price</p>
            <p style="font-size:18px;font-weight:600;color:var(--primary)">${priceDisplay}</p>
          </div>
        </div>
      </div>

      <div class="detail-section" style="text-align:center;padding:40px">
        <h3 style="margin-bottom:16px">Ready to visit?</h3>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
          <button class="btn-full" style="max-width:200px;display:inline-flex" onclick="openBooking('attraction','${attraction.name.replace(/'/g, "\\'")}',${attraction.price},'${attraction.id}','${attraction.region.replace(/'/g, "\\'")}')">Book Now</button>
          <button class="btn-full btn-secondary" style="max-width:200px;display:inline-flex;background:var(--secondary)" onclick="saveTrip('attraction','${attraction.id}','${attraction.name.replace(/'/g, "\\'")}','${attraction.location.replace(/'/g, "\\'")}',${attraction.price},'${attraction.region.replace(/'/g, "\\'")}','${attraction.image || ''}')">Save Trip</button>
        </div>
      </div>
    </div>
  `;
}

function goBackFromAttractionDetail() {
    const attractionDetail = document.getElementById('attractionDetail');
    const mainView = document.getElementById('mainView');
    const regionDetail = document.getElementById('regionDetail');

    if (attractionDetail) attractionDetail.classList.remove('active');

    // Check if we came from region detail or main view
    if (regionDetail && regionDetail.classList.contains('was-active')) {
        if (mainView) mainView.classList.add('hidden');
        regionDetail.classList.add('active');
        regionDetail.classList.remove('was-active');
    } else {
        if (mainView) mainView.classList.remove('hidden');
        setTimeout(() => scrollToSection('search'), 100);
    }
}

function scrollToRoomSelection(hotelId) {
    goBackFromHotelDetail();
}

// HOTEL BOOKING
function openHotelBooking(hotelId, hotelName, roomId, roomType, roomPrice) {
    if (!currentUser) {
        openAuthModal('login');
        showToast('Login required', 'Please log in to book a hotel room.', 'error');
        return;
    }

    const hotel = allHotels.find(h => h.id === hotelId);
    if (!hotel) return;

    currentBookingRoomId = roomId;
    currentBookingRoomType = roomType;
    currentBookingPrice = roomPrice;
    currentBookingItemId = hotelId;

    const modal = document.getElementById('hotelBookingModal');
    if (!modal) return;

    document.getElementById('hModalHotelName').textContent = hotelName;
    document.getElementById('hCheckIn').value = '';
    document.getElementById('hCheckOut').value = '';
    document.getElementById('hRoomCount').value = '1';
    document.getElementById('hGuestName').value = currentUser.name || '';
    document.getElementById('hGuestEmail').value = currentUser.email || '';
    document.getElementById('hSpecialRequests').value = '';

    const roomSelector = document.getElementById('hotelRoomSelector');
    if (roomSelector) {
        roomSelector.innerHTML = hotel.rooms.map(room => `
          <div class="room-option" style="border:2px solid var(--border);border-radius:12px;padding:12px;cursor:pointer;transition:all .2s" 
               onclick="selectRoom('${room.id}', '${room.type}', ${room.price})" 
               id="roomOption_${room.id}">
            <strong>${room.type}</strong>
            <p style="font-size:12px;color:var(--muted-fg);margin:4px 0">${room.beds}</p>
            <p style="color:var(--primary);font-weight:600">₱${room.price.toLocaleString()}/night</p>
          </div>
        `).join('');
        document.getElementById('roomOption_' + roomId).style.borderColor = 'var(--primary)';
        document.getElementById('roomOption_' + roomId).style.backgroundColor = 'rgba(14, 165, 233, 0.1)';
    }

    updateHotelTotal();
    modal.classList.add('open');
}

function selectRoom(roomId, roomType, price) {
    currentBookingRoomId = roomId;
    currentBookingRoomType = roomType;
    currentBookingPrice = price;

    document.querySelectorAll('.room-option').forEach(el => {
        el.style.borderColor = 'var(--border)';
        el.style.backgroundColor = 'transparent';
    });
    const selected = document.getElementById('roomOption_' + roomId);
    if (selected) {
        selected.style.borderColor = 'var(--primary)';
        selected.style.backgroundColor = 'rgba(14, 165, 233, 0.1)';
    }

    updateHotelTotal();
}

function closeHotelBookingModal() {
    const modal = document.getElementById('hotelBookingModal');
    if (modal) modal.classList.remove('open');
}

function printBookingReceipt(booking) {
    const printWindow = window.open('', '_blank', 'width=800,height=600,scrollbars=yes');

    const receiptHtml = `
<!DOCTYPE html>
<html>
<head>
  <title>PH Explorer - Hotel Booking Receipt #${booking.id}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: Arial, sans-serif; font-size: 14px; color: #333; max-width: 600px; margin: 0 auto; padding: 40px 20px; line-height: 1.4; }
    .header { text-align: center; margin-bottom: 30px; }
    .logo { font-size: 32px; font-weight: bold; color: #0ea5e9; margin-bottom: 10px; }
    .company-details { font-size: 12px; color: #666; margin-bottom: 20px; }
    .receipt-title { font-size: 24px; font-weight: bold; margin-bottom: 20px; border-bottom: 2px solid #0ea5e9; padding-bottom: 10px; }
    .booking-details { margin-bottom: 25px; }
    .detail-row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #eee; }
    .detail-label { font-weight: 600; }
    .detail-value { text-align: right; }
    .pricing-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
    .pricing-table th, .pricing-table td { padding: 12px; text-align: left; border-bottom: 1px solid #ddd; }
    .pricing-table th { background: #f8f9fa; font-weight: 600; }
    .total-row { font-size: 18px; font-weight: bold; color: #0ea5e9; border-top: 2px solid #0ea5e9; }
    .footer { margin-top: 40px; text-align: center; font-size: 12px; color: #666; padding-top: 20px; border-top: 1px solid #eee; }
    .barcode { font-family: 'Courier New', monospace; font-size: 20px; letter-spacing: 2px; margin: 10px 0; }
    @media print { body { padding: 20px; } .no-print { display: none; } }
  </style>
</head>
<body onload="window.print();window.close();">
  <div class="header">
    <div class="logo">🌴 PH Explorer</div>
    <div class="company-details">
      Philippine Tourism Explorer<br>
      Manila, Philippines | +63 912 345 6789 | info@phexplorer.ph
    </div>
  </div>
  
  <div class="receipt-title">HOTEL BOOKING RECEIPT</div>
  
  <div class="booking-details">
    <div class="detail-row">
      <span class="detail-label">Receipt #:</span>
      <span class="detail-value">${booking.id}</span>
    </div>
    <div class="detail-row">
      <span class="detail-label">Date:</span>
      <span class="detail-value">${new Date(booking.timestamp).toLocaleString('en-PH')}</span>
    </div>
    <div class="detail-row">
      <span class="detail-label">Guest:</span>
      <span class="detail-value">${booking.guestName || 'N/A'}</span>
    </div>
    <div class="detail-row">
      <span class="detail-label">Email:</span>
      <span class="detail-value">${booking.email || 'N/A'}</span>
    </div>
  </div>
  
  <table class="pricing-table">
    <tr>
      <th>Hotel</th>
      <th>Room Type</th>
      <th>Details</th>
    </tr>
    <tr>
      <td>${booking.itemName}</td>
      <td>${booking.roomType}</td>
      <td>${booking.nights} nights × ${booking.roomCount} room(s)</td>
    </tr>
    <tr>
      <td colspan="3" style="padding-top: 20px;">
        <div class="detail-row">
          <span class="detail-label">Check-in:</span>
          <span class="detail-value">${booking.checkIn}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Check-out:</span>
          <span class="detail-value">${booking.checkOut}</span>
        </div>
      </td>
    </tr>
  </table>
  
  <table class="pricing-table">
    <tr>
      <th>Description</th>
      <th>Amount</th>
    </tr>
    <tr>
      <td>Room Rate Subtotal</td>
      <td>₱${booking.subtotal.toLocaleString()}</td>
    </tr>
    <tr>
      <td>Taxes & Fees (12%)</td>
      <td>₱${booking.taxes.toLocaleString()}</td>
    </tr>
    <tr class="total-row">
      <td><strong>TOTAL</strong></td>
      <td><strong>₱${booking.total.toLocaleString()}</strong></td>
    </tr>
  </table>
  
  <div class="barcode">${booking.id.replace(/./g, '█')}</div>
  
  <div class="footer">
    <p>Thank you for booking with PH Explorer!</p>
    <p>Please present this receipt at check-in. For questions, contact +63 912 345 6789</p>
    <p>Terms apply. Cancellation policy: 48 hours notice required.</p>
  </div>
</body>
</html>`;

    printWindow.document.write(receiptHtml);
    printWindow.document.close();
}

function printReceiptHistory(bookingData) {
    const booking = JSON.parse(bookingData.replace(/"/g, '"'));
    printBookingReceipt(booking);
}


function calculateNights() {
    const checkIn = document.getElementById('hCheckIn').value;
    const checkOut = document.getElementById('hCheckOut').value;
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const nights = Math.max(0, Math.ceil((end - start) / (1000 * 60 * 60 * 24)));
    return nights || 1;
}

function updateHotelTotal() {
    const nights = calculateNights();
    const roomCount = parseInt(document.getElementById('hRoomCount').value) || 1;
    const subtotal = currentBookingPrice * nights * roomCount;
    const taxes = Math.round(subtotal * 0.12);
    const total = subtotal + taxes;

    document.getElementById('hPricePerNight').textContent = '₱' + currentBookingPrice.toLocaleString();
    document.getElementById('hNightsCount').textContent = nights > 0 ? nights : '—';
    document.getElementById('hRoomsCount').textContent = roomCount;
    document.getElementById('hSubtotal').textContent = '₱' + subtotal.toLocaleString();
    document.getElementById('hTaxes').textContent = '₱' + taxes.toLocaleString();
    document.getElementById('hTotalPrice').textContent = '₱' + total.toLocaleString();
}

function handleHotelBooking(e) {
    e.preventDefault();

    if (!currentUser) {
        closeHotelBookingModal();
        openAuthModal('login');
        return;
    }

    const checkIn = document.getElementById('hCheckIn').value;
    const checkOut = document.getElementById('hCheckOut').value;
    const guestName = document.getElementById('hGuestName').value.trim();
    const email = document.getElementById('hGuestEmail').value.trim();
    const roomCount = parseInt(document.getElementById('hRoomCount').value) || 1;

    if (!checkIn || !checkOut || !guestName || !email) {
        showToast('Please fill in all required fields', '', 'error');
        return;
    }

    if (new Date(checkIn) >= new Date(checkOut)) {
        showToast('Invalid dates', 'Check-out must be after check-in.', 'error');
        return;
    }

    const nights = calculateNights();
    const subtotal = currentBookingPrice * nights * roomCount;
    const taxes = Math.round(subtotal * 0.12);
    const total = subtotal + taxes;
    const refId = generateReferenceId();

    const booking = {
        id: Date.now().toString(),
        type: 'hotel',
        itemId: currentBookingItemId,
        itemName: document.getElementById('hModalHotelName').textContent,
        roomType: currentBookingRoomType,
        checkIn,
        checkOut,
        nights,
        roomCount,
        subtotal,
        taxes,
        total,
        timestamp: Date.now()
    };

    booking.guestName = guestName;
    booking.email = email;

    if (!currentUser.bookingHistory) currentUser.bookingHistory = [];
    currentUser.bookingHistory.push(booking);
    saveUsers();

    const receiptSubtotal = total / 1.12;
    const receiptVat = total - receiptSubtotal;
    const receiptData = {
        refId,
        guestName,
        guestEmail: email,
        bookingDate: checkIn,
        items: [{
            name: `${booking.itemName} — ${currentBookingRoomType}`,
            qty: `${nights} night(s) × ${roomCount} room(s)`,
            total: total
        }],
        subtotal: receiptSubtotal,
        vat: receiptVat,
        grandTotal: total
    };
    showReceiptModal(receiptData);

    closeHotelBookingModal();
    showToast(
        'Hotel booking confirmed!',
        `${currentBookingRoomType} × ${roomCount} for ${nights} night(s). Total: ₱${total.toLocaleString()} — Ref: ${refId}`,
        'success'
    );
}

// INIT
window.addEventListener('DOMContentLoaded', () => {
    initTheme();
    loadUsers();
    loadCurrentUser();
    renderRegionCards();
    renderRegionFilterChips();
    renderRatingChips();
    renderHotelFilterChips();
    renderHotelRatingChips();
    filterAttractions();
    filterHotels();
    setupScrollSpy();
    renderAccountUI();
    renderMobileAccountActions();
    updateNavbar();
    const authForm = document.getElementById('authForm');
    if (authForm) authForm.addEventListener('submit', handleAuthSubmit);
    window.addEventListener('click', handleOutsideClick);
});
