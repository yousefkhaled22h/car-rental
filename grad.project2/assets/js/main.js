document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Car Data
    const carData = [
        {
            id: 0,
            name: '2023 Porsche 911 Turbo S', // Changed from GT3 RS
            price: '$600/day',
            buyPrice: '$280,000',
            // Specific Porsche 911 Turbo S ID found
            image: 'assets/images/porsche-911.jpg',
            gallery: [
                'assets/images/porsche-911.jpg',
                'https://images.unsplash.com/photo-1611651338412-8403fa6e3599?auto=format&fit=crop&q=80',
                'https://images.unsplash.com/photo-1503376763036-066120622c74?auto=format&fit=crop&q=80'
            ],
            specs: '640 HP, 0-60 2.6s, AWD, Ceramic Brakes',
            details: 'The 911 Turbo S is the benchmark for performance. Blistering acceleration meets everyday usability.'
        },
        {
            id: 1,
            name: '2022 BMW M4 Competition',
            price: '$350/day',
            buyPrice: '$95,000',
            // Specific Green BMW M4 ID found
            image: 'assets/images/bmw-m4.jpg',
            gallery: [
                'assets/images/bmw-m4.jpg'
            ],
            specs: '503 HP, 0-60 3.8s, RWD, carbon bucket seats',
            details: 'The M4 Competition features a controversial grille but undeniable performance chops on the track.'
        },
        {
            id: 2,
            name: '2021 Mercedes-AMG G63',
            price: '$450/day',
            buyPrice: '$180,000',
            image: 'https://images.unsplash.com/photo-1520031441872-265e4ff70366?auto=format&fit=crop&q=80',
            gallery: ['https://images.unsplash.com/photo-1520031441872-265e4ff70366?auto=format&fit=crop&q=80'],
            specs: '577 HP, V8 Biturbo, AWD, 3 Locks',
            details: 'The G-Wagon is an icon. Boxy style, roaring V8, and luxury interior.'
        },
        {
            id: 3,
            name: '2020 McLaren 720S',
            price: '$800/day',
            buyPrice: '$300,000',
            image: 'https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&q=80',
            gallery: ['https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&q=80'],
            specs: '710 HP, 0-60 2.8s, RWD, Dihedral Doors',
            details: 'Alien styling and hypercar performance. The 720S destroys everything in its path.'
        },
        {
            id: 4,
            name: '2022 Lamborghini Huracan EVO',
            price: '$750/day',
            buyPrice: '$260,000',
            image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&q=80',
            gallery: ['https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&q=80'],
            specs: '630 HP, V10 NA, AWD, ALA Aerodynamics',
            details: 'The V10 scream is unmatched. The Huracan EVO brings new tech to the baby Lambo.'
        },
        {
            id: 5,
            name: '2019 Audi R8 V10 Performance',
            price: '$300/day',
            buyPrice: '$160,000',
            image: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80',
            gallery: ['https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80'],
            specs: '602 HP, V10 NA, AWD, Everyday Supercar',
            details: 'Sharing the chassis with the Huracan, the R8 is the civilized supercar choice.'
        }
    ];

    // Car Grid Population
    const carGrid = document.querySelector('.featured-cars-grid');
    if (carGrid) {
        // Determine if we are on the Home page or Cars page
        const isHomePage = window.location.pathname.endsWith('index.html') || window.location.pathname === '/' || window.location.pathname.endsWith('/');

        // On Home page show only 3, on Cars page show all
        const carsDisplay = isHomePage ? carData.slice(0, 3) : carData;

        carsDisplay.forEach(car => {
            const card = document.createElement('div');
            card.className = 'car-card';
            card.setAttribute('data-aos', 'fade-up'); // Ensure animation
            card.innerHTML = `
                <div class="car-image">
                    <img src="${car.image}" alt="${car.name}">
                </div>
                <div class="car-details">
                    <h3 class="car-title">${car.name}</h3>
                    <div class="car-price">${car.price}</div>
                    <p style="margin-bottom: 15px; color: #666;">${car.specs.split(',').slice(0, 2).join(',')}</p>
                    <div style="display: flex; gap: 10px;">
                         <a href="car-details.html?id=${car.id}" class="btn" style="flex: 1; text-align: center;">View Details</a>
                    </div>
                </div>
            `;
            carGrid.appendChild(card);
        });
    }

    // Contact Form Handling
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for contacting VELOCCO! Our concierge will get back to you shortly.');
            window.location.href = 'index.html';
        });
    }

    // Car Details Page Logic
    const carHero = document.getElementById('carHero');
    if (carHero) {
        const urlParams = new URLSearchParams(window.location.search);
        const carId = parseInt(urlParams.get('id'));
        const car = carData.find(c => c.id === carId) || carData[0];

        // Hero BG
        carHero.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.7)), url('${car.image}')`;

        // Text
        document.getElementById('carName').innerText = car.name;
        document.getElementById('carPrice').innerText = car.price;
        const carDesc = document.getElementById('carDesc');
        if (carDesc) carDesc.innerText = car.details || '';

        // Gallery - Grid System
        const galleryContainer = document.getElementById('galleryGrid');
        if (galleryContainer && car.gallery) {
            galleryContainer.innerHTML = '';
            galleryContainer.style.display = 'grid';
            galleryContainer.style.gridTemplateColumns = 'repeat(auto-fit, minmax(250px, 1fr))';
            galleryContainer.style.gap = '20px';

            car.gallery.forEach(imgUrl => {
                const imgWrapper = document.createElement('div');
                Object.assign(imgWrapper.style, {
                    overflow: 'hidden',
                    borderRadius: '10px',
                    height: '200px',
                    cursor: 'pointer'
                });

                const img = document.createElement('img');
                img.src = imgUrl;
                Object.assign(img.style, {
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.5s ease'
                });

                img.onmouseover = () => { img.style.transform = 'scale(1.1)'; };
                img.onmouseout = () => { img.style.transform = 'scale(1)'; };
                img.onclick = () => { carHero.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.7)), url('${imgUrl}')`; };

                imgWrapper.appendChild(img);
                galleryContainer.appendChild(imgWrapper);
            });
        }

        // Video removed as requested

        // Specs
        const specsList = document.getElementById('carSpecs');
        if (specsList) {
            specsList.innerHTML = '';
            const specsArray = car.specs.split(', ');
            specsArray.forEach(spec => {
                const li = document.createElement('li');
                li.innerHTML = `<span><i class="fas fa-check" style="color: var(--primary-color); margin-right: 10px;"></i> ${spec}</span>`;
                specsList.appendChild(li);
            });
            ['GPS Navigation', 'Bluetooth', 'Heated Seats'].forEach(spec => {
                const li = document.createElement('li');
                li.innerHTML = `<span><i class="fas fa-check" style="color: var(--primary-color); margin-right: 10px;"></i> ${spec}</span>`;
                specsList.appendChild(li);
            });
        }

        // Rent/Buy Buttons
        const rentBtn = document.getElementById('rentBtn');
        const buyBtn = document.getElementById('buyBtn');

        if (rentBtn) {
            rentBtn.textContent = `Rent Now (${car.price})`;
            rentBtn.onclick = () => addToCart({ ...car, type: 'Rent', finalPrice: car.price });
        }

        if (buyBtn) {
            buyBtn.textContent = `Buy Now (${car.buyPrice})`;
            buyBtn.onclick = () => addToCart({ ...car, type: 'Buy', finalPrice: car.buyPrice });
        }
    }

    // Cart Page Logic
    const cartItemsContainer = document.getElementById('cartItems');
    if (cartItemsContainer) {
        const cart = JSON.parse(localStorage.getItem('rotorsCart')) || [];

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p style="color: #666;">Your cart is empty.</p>';
        } else {
            cartItemsContainer.innerHTML = '';
            cart.forEach((item, index) => {
                const itemDiv = document.createElement('div');
                itemDiv.className = 'cart-item';
                itemDiv.setAttribute('data-aos', 'fade-up');
                itemDiv.innerHTML = `
                    <div style="display: flex; gap: 20px; align-items: center; background: #fff; padding: 20px; margin-bottom: 20px; border-radius: 5px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
                        <img src="${item.image}" alt="${item.name}" style="width: 100px; height: 70px; object-fit: cover; border-radius: 5px;">
                        <div style="flex: 1;">
                            <h3 style="color: #333;">${item.name}</h3>
                            <p style="color: #666;">Type: <strong>${item.type}</strong></p>
                        </div>
                        <div style="font-weight: bold; color: var(--primary-color); font-size: 1.2rem;">${item.finalPrice}</div>
                        <button onclick="removeFromCart(${index})" style="background: none; border: none; color: #dc3545; cursor: pointer; font-size: 1.2rem;"><i class="fas fa-trash"></i></button>
                    </div>
                `;
                cartItemsContainer.appendChild(itemDiv);
            });

            const clearBtn = document.createElement('button');
            clearBtn.className = 'btn';
            clearBtn.textContent = 'Clear Cart';
            clearBtn.style.marginTop = '20px';
            clearBtn.onclick = () => {
                localStorage.removeItem('rotorsCart');
                window.location.reload();
            };
            cartItemsContainer.appendChild(clearBtn);
        }
    }
});

// Helper Functions (Global)
function addToCart(item) {
    const cart = JSON.parse(localStorage.getItem('rotorsCart')) || [];
    cart.push(item);
    localStorage.setItem('rotorsCart', JSON.stringify(cart));
    window.location.href = 'cart.html';
}

function removeFromCart(index) {
    const cart = JSON.parse(localStorage.getItem('rotorsCart')) || [];
    cart.splice(index, 1);
    localStorage.setItem('rotorsCart', JSON.stringify(cart));
    window.location.reload();
}
