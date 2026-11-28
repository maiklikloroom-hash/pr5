const buttonAuth = document.querySelector('.button-auth');
const buttonOut = document.querySelector('.button-out');
const buttonCart = document.querySelector('.button-cart');
const cartButton = document.querySelector('#cart-button');
const userName = document.querySelector('.user-name');
const modalAuth = document.querySelector('.modal-auth');
const modalCart = document.querySelector('.modal-cart');
const closeAuth = document.querySelector('.close-auth');
const closeCart = document.querySelector('.close');
const logInForm = document.getElementById('logInForm');
const loginInput = document.getElementById('login');
const passwordInput = document.getElementById('password');
const logo = document.querySelector('.logo');
const containerPromo = document.querySelector('.container-promo');
const restaurants = document.querySelector('.restaurants');
const menu = document.querySelector('.menu');
const cardsRestaurants = document.querySelector('.cards-restaurants');
const cardsMenu = document.querySelector('.cards-menu');
const restaurantTitle = document.querySelector('.restaurant-title');
const restaurantRating = document.querySelector('.menu .rating');
const restaurantPrice = document.querySelector('.menu .price');
const restaurantCategory = document.querySelector('.menu .category');

let login = localStorage.getItem('login');

const restaurantsData = [
	{ image: 'img/pizza-plus/preview.jpg', title: 'Піца плюс', time: '50 хвилин', rating: '4.5', price: 'від 200 ₴', category: 'Піца' },
	{ image: 'img/tanuki/preview.jpg', title: 'Танукі', time: '60 хвилин', rating: '4.5', price: 'От 1 200 ₴', category: 'Суші, роли' },
	{ image: 'img/food-band/preview.jpg', title: 'FoodBand', time: '40 хвилин', rating: '4.5', price: 'От 150 ₴', category: 'Піца' },
	{ image: 'img/palki-skalki/preview.jpg', title: 'Ikigai', time: '55 хвилин', rating: '4.5', price: 'От 250 ₴', category: 'Піца' },
	{ image: 'img/gusi-lebedi/preview.jpg', title: 'Пузата хата', time: '75 хвилин', rating: '4.5', price: 'От 300 ₴', category: 'Українські страви' },
	{ image: 'img/pizza-burger/preview.jpg', title: 'PizzaBurger', time: '45 хвилин', rating: '4.5', price: 'От 700 ₴', category: 'Піца' }
];

const goodsData = [
	{ image: 'img/pizza-plus/pizza-vesuvius.jpg', title: 'Піца Везувій', ingredients: 'Соус томатний, сир «Моцарелла», шинка, пепероні, перець «Халапіння», соус «Тобаско», томати.', price: '545 ₴' },
	{ image: 'img/pizza-plus/pizza-girls.jpg', title: 'Піца BBQ', ingredients: 'Соус томатний, пісне тісто, нежирний сир, кукурудза, цибуля, маслини, гриби, помідори, болгарський перець', price: '150 ₴' },
	{ image: 'img/pizza-plus/pizza-oleole.jpg', title: 'Піца Оле-Оле', ingredients: 'Соус томатний, сир «Моцарелла», черрі, маслини, зелень, майонез', price: '440 ₴' },
	{ image: 'img/pizza-plus/pizza-plus.jpg', title: 'Піца Плюс', ingredients: 'Соус томатний, сир «Моцарелла», сир «Чеддер», томат, пепероні, телятина, гриби, бекон, болгарський перець.', price: '405 ₴' },
	{ image: 'img/pizza-plus/pizza-hawaiian.jpg', title: 'Піца Гавайська', ingredients: 'Соус томатний, сир «Моцарелла», шинка, ананаси', price: '340 ₴' },
	{ image: 'img/pizza-plus/pizza-classic.jpg', title: 'Піца Класика', ingredients: 'Соус томатний, сир «Моцарелла», сир «Пармезан», шинка, салямі, гриби.', price: '310 ₴' }
];

const resetBorders = () => {
	loginInput.style.border = '';
	passwordInput.style.border = '';
};

const openModal = () => {
	resetBorders();
	modalAuth.classList.add('is-open');
	document.body.style.overflow = 'hidden';
};

const closeModal = () => {
	modalAuth.classList.remove('is-open');
	resetBorders();
	document.body.style.overflow = '';
};

const openCart = () => {
	modalCart.classList.add('is-open');
	document.body.style.overflow = 'hidden';
};

const closeCartModal = () => {
	modalCart.classList.remove('is-open');
	document.body.style.overflow = '';
};

const authorized = (name) => {
	login = name;
	userName.textContent = name;
	userName.style.display = 'inline';
	buttonAuth.classList.add('hide');
	buttonOut.style.display = 'flex';
	buttonCart.style.display = 'flex';
};

const notAuthorized = () => {
	login = null;
	userName.textContent = '';
	userName.style.display = '';
	buttonAuth.classList.remove('hide');
	buttonOut.style.display = '';
	buttonCart.style.display = '';
	loginInput.value = '';
	passwordInput.value = '';
	localStorage.removeItem('login');
	showRestaurants();
};

const createCardRestaurant = (data) => {
	const card = document.createElement('a');
	card.className = 'card card-restaurant';
	card.dataset.title = data.title;
	card.dataset.rating = data.rating;
	card.dataset.price = data.price;
	card.dataset.category = data.category;

	card.insertAdjacentHTML('beforeend', `
		<img src="${data.image}" alt="image" class="card-image" />
		<div class="card-text">
			<div class="card-heading">
				<h3 class="card-title">${data.title}</h3>
				<span class="card-tag tag">${data.time}</span>
			</div>
			<div class="card-info">
				<div class="rating">${data.rating}</div>
				<div class="price">${data.price}</div>
				<div class="category">${data.category}</div>
			</div>
		</div>
	`);

	cardsRestaurants.insertAdjacentElement('beforeend', card);
};

const createCardGood = (data) => {
	const card = document.createElement('div');
	card.className = 'card';

	card.insertAdjacentHTML('beforeend', `
		<img src="${data.image}" alt="image" class="card-image" />
		<div class="card-text">
			<div class="card-heading">
				<h3 class="card-title card-title-reg">${data.title}</h3>
			</div>
			<div class="card-info">
				<div class="ingredients">${data.ingredients}</div>
			</div>
			<div class="card-buttons">
				<button class="button button-primary button-add-cart">
					<span class="button-card-text">У кошик</span>
					<span class="button-cart-svg"></span>
				</button>
				<strong class="card-price-bold">${data.price}</strong>
			</div>
		</div>
	`);

	cardsMenu.insertAdjacentElement('beforeend', card);
};

const showRestaurants = () => {
	containerPromo.classList.remove('hide');
	restaurants.classList.remove('hide');
	menu.classList.add('hide');
};

const openGoods = (event) => {
	const restaurant = event.target.closest('.card-restaurant');

	if (!restaurant) return;

	event.preventDefault();

	if (!login) {
		openModal();
		return;
	}

	cardsMenu.textContent = '';
	restaurantTitle.textContent = restaurant.dataset.title;
	restaurantRating.textContent = restaurant.dataset.rating;
	restaurantPrice.textContent = restaurant.dataset.price;
	restaurantCategory.textContent = restaurant.dataset.category;

	containerPromo.classList.add('hide');
	restaurants.classList.add('hide');
	menu.classList.remove('hide');

	goodsData.forEach(createCardGood);
};

restaurantsData.forEach(createCardRestaurant);

cardsRestaurants.addEventListener('click', openGoods);

logo.addEventListener('click', (event) => {
	event.preventDefault();
	showRestaurants();
});

buttonAuth.addEventListener('click', openModal);

closeAuth.addEventListener('click', closeModal);

modalAuth.addEventListener('click', (event) => {
	if (event.target === modalAuth) {
		closeModal();
	}
});

cartButton.addEventListener('click', openCart);

closeCart.addEventListener('click', closeCartModal);

modalCart.addEventListener('click', (event) => {
	if (event.target === modalCart) {
		closeCartModal();
	}
});

loginInput.addEventListener('input', () => {
	loginInput.style.border = '';
});

passwordInput.addEventListener('input', () => {
	passwordInput.style.border = '';
});

logInForm.addEventListener('submit', (event) => {
	event.preventDefault();
	const loginValue = loginInput.value.trim();
	const passwordValue = passwordInput.value.trim();

	loginInput.style.border = loginValue ? '' : '2px solid red';
	passwordInput.style.border = passwordValue ? '' : '2px solid red';

	if (!loginValue || !passwordValue) {
		return;
	}

	localStorage.setItem('login', loginValue);
	authorized(loginValue);
	closeModal();
});

buttonOut.addEventListener('click', notAuthorized);

if (login) {
	authorized(login);
}
