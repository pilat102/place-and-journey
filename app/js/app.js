// ===== Place & Journey 2.0 - Main Application =====

// ===== State =====
const state = {
    currentStep: 1,
    selectedCity: null,
    selectedArrival: null,
    arrivalType: 'airport',
    selectedHotel: null,
    routeType: null,
    optimizedPlaces: [],
    map: null,
    markers: [],
    routeLine: null,
    startMarker: null,
    endMarker: null
};

// ===== DOM References =====
const $ = (id) => document.getElementById(id);
const $$ = (sel) => document.querySelectorAll(sel);

// ===== Splash Screen =====
window.addEventListener('load', () => {
    setTimeout(() => {
        const splash = $('splash-screen');
        splash.classList.add('fade-out');
        $('main-app').style.display = 'block';
        setTimeout(() => splash.remove(), 500);
    }, 1500);
});

// ===== Navigation =====
function goToStep(step) {
    state.currentStep = step;
    $$('.step').forEach(el => el.classList.remove('active'));
    $(`step-${step}`).classList.add('active');
    $$('.nav-btn').forEach(el => {
        el.classList.toggle('active', parseInt(el.dataset.step) === step);
    });
    window.scrollTo(0, 0);
    
    if (step === 5 && state.selectedCity) {
        initMap();
        renderRoute();
    }
}

// ===== Distance Calculation (Haversine) =====
function haversineDistance(coord1, coord2) {
    const R = 6371; // Earth radius in km
    const dLat = (coord2[0] - coord1[0]) * Math.PI / 180;
    const dLon = (coord2[1] - coord1[1]) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(coord1[0] * Math.PI / 180) * Math.cos(coord2[0] * Math.PI / 180) *
              Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
}

// ===== Route Optimization (Nearest Neighbor + 2-opt) =====
function optimizeRoute(places, startCoords, endCoords) {
    if (!places.length) return [];
    
    // Build distance matrix
    const points = [startCoords, ...places.map(p => p.coords), endCoords];
    const n = points.length;
    const dist = Array(n).fill().map(() => Array(n).fill(0));
    
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            dist[i][j] = haversineDistance(points[i], points[j]);
        }
    }
    
    // Nearest Neighbor heuristic (start from index 0 = startCoords)
    const unvisited = new Set(Array.from({length: n - 2}, (_, i) => i + 1)); // indices 1..n-2
    let current = 0;
    const order = [0];
    
    while (unvisited.size > 0) {
        let nearest = null;
        let minDist = Infinity;
        for (const idx of unvisited) {
            if (dist[current][idx] < minDist) {
                minDist = dist[current][idx];
                nearest = idx;
            }
        }
        order.push(nearest);
        unvisited.delete(nearest);
        current = nearest;
    }
    order.push(n - 1); // endCoords
    
    // 2-opt improvement
    let improved = true;
    while (improved) {
        improved = false;
        for (let i = 1; i < order.length - 2; i++) {
            for (let j = i + 1; j < order.length - 1; j++) {
                const delta = -dist[order[i-1]][order[i]] - dist[order[j]][order[j+1]]
                              + dist[order[i-1]][order[j]] + dist[order[i]][order[j+1]];
                if (delta < -0.0001) {
                    // Reverse segment i..j
                    order.splice(i, j - i + 1, ...order.slice(i, j + 1).reverse());
                    improved = true;
                }
            }
        }
    }
    
    // Map back to places (exclude start=0 and end=n-1)
    const placeIndices = order.slice(1, -1).map(idx => idx - 1);
    return placeIndices.map(idx => places[idx]);
}

// ===== Calculate Route Stats =====
function calcRouteStats(places, startCoords, endCoords, routeType) {
    let totalDist = 0;
    let prev = startCoords;
    
    for (const place of places) {
        totalDist += haversineDistance(prev, place.coords);
        prev = place.coords;
    }
    totalDist += haversineDistance(prev, endCoords);
    
    const speed = routeType === 'walking' ? 5 : 20;
    const totalTime = totalDist / speed;
    
    return {
        distance: totalDist,
        time: totalTime,
        hours: Math.floor(totalTime),
        minutes: Math.round((totalTime % 1) * 60)
    };
}

// ===== Render Functions =====

// Step 1: Cities
function renderCities() {
    const grid = $('city-grid');
    const cityEmojis = { moscow: '🏛️', spb: '🌉', kazan: '🕌', novosibirsk: '🏗️', ekaterinburg: '⛰️' };
    
    grid.innerHTML = Object.entries(CITIES_DATA).map(([key, city]) => `
        <div class="city-card ${state.selectedCity === key ? 'selected' : ''}" data-city="${key}">
            <span class="city-emoji">${cityEmojis[key] || '🏙️'}</span>
            <div class="city-name">${city.name}</div>
            <div class="city-places">${city.places.length} мест</div>
        </div>
    `).join('');
    
    grid.querySelectorAll('.city-card').forEach(el => {
        el.addEventListener('click', () => {
            state.selectedCity = el.dataset.city;
            state.selectedArrival = null;
            state.selectedHotel = null;
            state.optimizedPlaces = [];
            renderCities();
            renderArrivals();
            renderHotels();
            goToStep(2);
        });
    });
}

// Step 2: Arrivals
function renderArrivals() {
    if (!state.selectedCity) return;
    const city = CITIES_DATA[state.selectedCity];
    const list = $('arrival-list');
    const type = state.arrivalType;
    const items = type === 'airport' ? city.airports : city.stations;
    
    list.innerHTML = items.map(item => `
        <div class="arrival-card ${state.selectedArrival === item.id ? 'selected' : ''}" data-id="${item.id}">
            <div class="arrival-name">${type === 'airport' ? '✈️' : '🚂'} ${item.name}</div>
            <div class="arrival-coords">📍 ${item.coords[0].toFixed(4)}, ${item.coords[1].toFixed(4)}</div>
        </div>
    `).join('');
    
    list.querySelectorAll('.arrival-card').forEach(el => {
        el.addEventListener('click', () => {
            state.selectedArrival = el.dataset.id;
            renderArrivals();
            goToStep(3);
        });
    });
    
    // Tab switching
    $$('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            $$('.tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.arrivalType = btn.dataset.type;
            state.selectedArrival = null;
            renderArrivals();
        });
    });
}

// Step 3: Hotels
function renderHotels() {
    if (!state.selectedCity) return;
    const city = CITIES_DATA[state.selectedCity];
    const list = $('hotel-list');
    
    list.innerHTML = city.hotels.map(hotel => `
        <div class="hotel-card ${state.selectedHotel === hotel.id ? 'selected' : ''}" data-id="${hotel.id}">
            <div class="hotel-name">🏨 ${hotel.name}</div>
            <div class="hotel-address">📍 ${hotel.address}</div>
            <div class="hotel-info">
                <span>⭐ ${hotel.rating}</span>
                <span>💰 ${hotel.price.toLocaleString()} ₽/ночь</span>
            </div>
        </div>
    `).join('');
    
    list.querySelectorAll('.hotel-card').forEach(el => {
        el.addEventListener('click', () => {
            state.selectedHotel = el.dataset.id;
            renderHotels();
            goToStep(4);
        });
    });
}

// Step 4: Route Type
function renderRouteType() {
    $$('.route-type-card').forEach(el => {
        el.classList.toggle('selected', state.routeType === el.dataset.type);
        el.addEventListener('click', () => {
            state.routeType = el.dataset.type;
            renderRouteType();
            goToStep(5);
        });
    });
}

// Step 5: Map & Route
function initMap() {
    if (!state.map) {
        state.map = L.map('map', {
            zoomControl: true,
            attributionControl: false
        });
        
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; <a href="https://openstreetmap.org/copyright">OSM</a>'
        }).addTo(state.map);
    }
}

function renderRoute() {
    if (!state.selectedCity || !state.selectedArrival || !state.selectedHotel || !state.routeType) return;
    
    const city = CITIES_DATA[state.selectedCity];
    const arrival = state.arrivalType === 'airport' 
        ? city.airports.find(a => a.id === state.selectedArrival)
        : city.stations.find(s => s.id === state.selectedArrival);
    const hotel = city.hotels.find(h => h.id === state.selectedHotel);
    
    if (!arrival || !hotel) return;
    
    // Optimize route
    state.optimizedPlaces = optimizeRoute(city.places, arrival.coords, hotel.coords);
    const stats = calcRouteStats(state.optimizedPlaces, arrival.coords, hotel.coords, state.routeType);
    
    // Update summary
    $('route-summary').innerHTML = `
        <div class="route-info-item">
            <div class="route-info-value">${stats.distance.toFixed(1)} км</div>
            <div class="route-info-label">Общее расстояние</div>
        </div>
        <div class="route-info-item">
            <div class="route-info-value">${stats.hours}ч ${stats.minutes}м</div>
            <div class="route-info-label">${state.routeType === 'walking' ? 'Пешком' : 'На транспорте'}</div>
        </div>
        <div class="route-info-item">
            <div class="route-info-value">${state.optimizedPlaces.length}</div>
            <div class="route-info-label">Мест</div>
        </div>
    `;
    
    // Render checklist
    const checklist = $('places-checklist');
    checklist.innerHTML = state.optimizedPlaces.map((place, i) => `
        <div class="place-check-item" data-place-id="${place.id}">
            <div class="place-order">${i + 1}</div>
            <div class="place-info">
                <div class="place-name">${place.name}</div>
                <div class="place-type">${place.type}</div>
            </div>
            <span class="place-arrow">${i < state.optimizedPlaces.length - 1 ? '↓' : '🏁'}</span>
        </div>
    `).join('');
    
    checklist.querySelectorAll('.place-check-item').forEach(el => {
        el.addEventListener('click', () => {
            const place = state.optimizedPlaces.find(p => p.id === el.dataset.placeId);
            if (place) showPlaceDetail(place);
        });
    });
    
    // Draw on map
    drawRouteOnMap(arrival.coords, hotel.coords, state.optimizedPlaces);
}

function drawRouteOnMap(startCoords, endCoords, places) {
    // Clear existing
    if (state.startMarker) state.map.removeLayer(state.startMarker);
    if (state.endMarker) state.map.removeLayer(state.endMarker);
    if (state.routeLine) state.map.removeLayer(state.routeLine);
    state.markers.forEach(m => state.map.removeLayer(m));
    state.markers = [];
    
    // Start marker
    state.startMarker = L.marker(startCoords, {
        icon: L.divIcon({
            className: 'custom-marker marker-start',
            html: 'S',
            iconSize: [32, 32],
            iconAnchor: [16, 16]
        })
    }).addTo(state.map).bindPopup('🚉 Старт');
    
    // End marker
    state.endMarker = L.marker(endCoords, {
        icon: L.divIcon({
            className: 'custom-marker marker-end',
            html: 'E',
            iconSize: [32, 32],
            iconAnchor: [16, 16]
        })
    }).addTo(state.map).bindPopup('🏨 Отель');
    
    // Place markers
    places.forEach((place, i) => {
        const marker = L.marker(place.coords, {
            icon: L.divIcon({
                className: 'custom-marker marker-place',
                html: `${i + 1}`,
                iconSize: [32, 32],
                iconAnchor: [16, 16]
            })
        }).addTo(state.map);
        
        marker.bindPopup(`
            <b>${place.name}</b><br>
            ${place.type}<br>
            ⭐ ${place.rating} | 💰 ${place.price > 0 ? place.price + '₽' : 'Бесплатно'}
        `);
        
        marker.on('click', () => showPlaceDetail(place));
        state.markers.push(marker);
    });
    
    // Route line
    const latlngs = [startCoords, ...places.map(p => p.coords), endCoords];
    state.routeLine = L.polyline(latlngs, {
        color: '#6C5CE7',
        weight: 4,
        opacity: 0.8,
        dashArray: '10, 10'
    }).addTo(state.map);
    
    // Fit bounds
    const bounds = L.latLngBounds(latlngs);
    state.map.fitBounds(bounds, { padding: [50, 50] });
}

// ===== Place Detail Modal =====
function showPlaceDetail(place) {
    const modal = $('place-modal');
    const body = $('modal-body');
    
    const priceText = place.price > 0 ? `${place.price} ₽` : 'Бесплатно';
    const checkText = place.avgCheck > 0 ? `${place.avgCheck.toLocaleString()} ₽` : '—';
    
    body.innerHTML = `
        <img class="place-detail-img" src="${place.image}" alt="${place.name}" 
             onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22200%22><rect fill=%22%231a1a2e%22 width=%22400%22 height=%22200%22/><text x=%22200%22 y=%22100%22 text-anchor=%22middle%22 fill=%22%236C5CE7%22 font-size=%2240%22>📍</text></svg>'">
        <div class="place-detail-name">${place.name}</div>
        <div class="place-detail-type">${place.type}</div>
        <div class="place-detail-desc">${place.desc}</div>
        <div class="place-detail-info">
            <div class="info-item">
                <div class="info-value">${place.rating}</div>
                <div class="info-label">⭐ Рейтинг</div>
            </div>
            <div class="info-item">
                <div class="info-value">${priceText}</div>
                <div class="info-label">💰 Вход</div>
            </div>
            <div class="info-item">
                <div class="info-value">${checkText}</div>
                <div class="info-label">🍽 Средний чек</div>
            </div>
            <div class="info-item">
                <div class="info-value">${place.hours}</div>
                <div class="info-label">🕐 Часы работы</div>
            </div>
            <div class="info-item" style="grid-column: 1/-1;">
                <div class="info-value">${place.reviews.toLocaleString()}</div>
                <div class="info-label">📝 Отзывов</div>
            </div>
        </div>
    `;
    
    modal.classList.remove('hidden');
    
    modal.querySelector('.modal-close').addEventListener('click', () => {
        modal.classList.add('hidden');
    });
    modal.querySelector('.modal-overlay').addEventListener('click', () => {
        modal.classList.add('hidden');
    });
}

// ===== Event Listeners =====

// Bottom nav
$$('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const step = parseInt(btn.dataset.step);
        if (step === 2 && !state.selectedCity) return;
        if (step === 3 && !state.selectedArrival) return;
        if (step === 4 && !state.selectedHotel) return;
        if (step === 5 && !state.routeType) return;
        goToStep(step);
    });
});

// Back buttons
$$('.back-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        goToStep(parseInt(btn.dataset.step));
    });
});

// Menu
$('menu-btn').addEventListener('click', () => {
    $('side-menu').classList.add('open');
    $('menu-overlay').classList.add('open');
});

$('close-menu').addEventListener('click', closeMenu);
$('menu-overlay').addEventListener('click', closeMenu);

function closeMenu() {
    $('side-menu').classList.remove('open');
    $('menu-overlay').classList.remove('open');
}

// Menu items
$$('.menu-item[data-step]').forEach(item => {
    item.addEventListener('click', () => {
        closeMenu();
        const step = parseInt(item.dataset.step);
        if (step === 2 && !state.selectedCity) return;
        if (step === 3 && !state.selectedArrival) return;
        if (step === 4 && !state.selectedHotel) return;
        if (step === 5 && !state.routeType) return;
        goToStep(step);
    });
});

// About
$('about-btn').addEventListener('click', () => {
    closeMenu();
    $('about-modal').classList.remove('hidden');
    $('about-modal').querySelector('.modal-close').addEventListener('click', () => {
        $('about-modal').classList.add('hidden');
    });
    $('about-modal').querySelector('.modal-overlay').addEventListener('click', () => {
        $('about-modal').classList.add('hidden');
    });
});

// Reset
$('reset-btn').addEventListener('click', () => {
    if (confirm('Сбросить все настройки?')) {
        state.selectedCity = null;
        state.selectedArrival = null;
        state.selectedHotel = null;
        state.routeType = null;
        state.optimizedPlaces = [];
        
        if (state.map) {
            state.map.remove();
            state.map = null;
        }
        
        renderCities();
        goToStep(1);
    }
});

// Build route button
$('build-route-btn').addEventListener('click', () => {
    renderRoute();
});

// ===== Init =====
renderCities();
renderArrivals();
renderHotels();
renderRouteType();

// Handle resize for map
window.addEventListener('resize', () => {
    if (state.map) {
        state.map.invalidateSize();
    }
});