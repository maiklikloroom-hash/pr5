const buttonAuth = document.querySelector('.button-auth');
const buttonOut = document.querySelector('.button-out');
const buttonCart = document.querySelector('.button-cart');
const userName = document.querySelector('.user-name');
const modalAuth = document.querySelector('.modal-auth');
const closeAuth = document.querySelector('.close-auth');
const logInForm = document.getElementById('logInForm');
const loginInput = document.getElementById('login');
const passwordInput = document.getElementById('password');
const modalCart = document.querySelector('.modal-cart');
const closeCart = document.querySelector('.close');
const cartBody = document.querySelector('.modal-cart .modal-body');
const cartPrice = document.querySelector('.modal-pricetag');
const clearCartButton = document.querySelector('.clear-cart');
const cardsMenu = document.querySelector('.cards-menu');

let cart = JSON.parse(localStorage.getItem('cart')) || [];

const openModal = () => {
	modalAuth.classList.add('is-open');
};

const closeModal = () => {
	modalAuth.classList.remove('is-open');
	loginInput.style.border = '';
};

const authorized = (login) => {
	userName.textContent = login;
	userName.style.display = 'inline';
	buttonAuth.style.display = 'none';          
	buttonOut.style.display = 'flex';
	buttonCart.style.display = 'flex';
};

const notAuthorized = () => {
	userName.textContent = '';
	userName.style.display = '';
	buttonAuth.style.display = '';             
	buttonOut.style.display = '';
	buttonCart.style.display = '';
	loginInput.value = '';
	passwordInput.value = '';
	localStorage.removeItem('login');
};

buttonAuth.addEventListener('click', openModal);

closeAuth.addEventListener('click', closeModal);

loginInput.addEventListener('input', () => {
	loginInput.style.border = '';
});

logInForm.addEventListener('submit', (event) => {
	event.preventDefault();
	const login = loginInput.value.trim();
	if (!login) {
		loginInput.style.border = '2px solid red';
		return;
	}
	localStorage.setItem('login', login);
	authorized(login);
	closeModal();
});

buttonOut.addEventListener('click', notAuthorized);

const savedLogin = localStorage.getItem('login');
if (savedLogin) {
	authorized(savedLogin);
}

const saveCart = () => {
	localStorage.setItem('cart', JSON.stringify(cart));
};

const renderCart = () => {
	cartBody.innerHTML = cart.map(({ title, price, count }) => `
		<div class="food-row">
			<span class="food-name">${title}</span>
			<strong class="food-price">${price * count} ₴</strong>
			<div class="food-counter">
				<button class="counter-button" data-action="minus" data-title="${title}">-</button>
				<span class="counter">${count}</span>
				<button class="counter-button" data-action="plus" data-title="${title}">+</button>
			</div>
		</div>
	`).join('') || '<p>Кошик порожній</p>';

	const total = cart.reduce((sum, { price, count }) => sum + price * count, 0);
	cartPrice.textContent = `${total} ₴`;
};

const addToCart = (event) => {
	const button = event.target.closest('.button-add-cart');
	if (!button) {
		return;
	}
	if (!localStorage.getItem('login')) {
		openModal();
		return;
	}
	const card = button.closest('.card');
	const title = card.querySelector('.card-title').textContent.trim();
	const price = parseInt(card.querySelector('.card-price-bold').textContent, 10);
	const item = cart.find((food) => food.title === title);

	if (item) {
		item.count++;
	} else {
		cart.push({ title, price, count: 1 });
	}
	saveCart();
};

const changeCount = (event) => {
	const { action, title } = event.target.dataset;
	if (!action) {
		return;
	}
	const item = cart.find((food) => food.title === title);

	if (action === 'plus') {
		item.count++;
	} else {
		item.count--;
	}
	cart = cart.filter((food) => food.count > 0);
	saveCart();
	renderCart();
};

buttonCart.addEventListener('click', () => {
	renderCart();
	modalCart.classList.add('is-open');
});

closeCart.addEventListener('click', () => {
	modalCart.classList.remove('is-open');
});

clearCartButton.addEventListener('click', () => {
	cart = [];
	saveCart();
	renderCart();
});

cartBody.addEventListener('click', changeCount);

if (cardsMenu) {
	cardsMenu.addEventListener('click', addToCart);
}

const inputSearch = document.querySelector('.input-search');

const showAllCards = () => {
	document.querySelectorAll('.main .card').forEach((card) => {
		card.classList.remove('hide');
	});
};

const searchCards = (event) => {
	if (event.key !== 'Enter') {
		return;
	}
	const text = inputSearch.value.trim().toLowerCase();
	if (!text) {
		inputSearch.style.border = '2px solid red';
		inputSearch.value = '';
		setTimeout(() => {
			inputSearch.style.border = '';
		}, 1500);
		showAllCards();
		return;
	}
	console.log(text);
	document.querySelectorAll('.main .card').forEach((card) => {
		const title = card.querySelector('.card-title').textContent.trim().toLowerCase();
		card.classList.toggle('hide', !title.includes(text));
	});
};

if (inputSearch) {
	inputSearch.addEventListener('keydown', searchCards);
}


const buttonOrder = document.querySelector('.button-order');
const phoneInput = document.getElementById('phone');

let db;
const dbRequest = indexedDB.open('deliveryFood', 1);

dbRequest.onupgradeneeded = (event) => {
	event.target.result.createObjectStore('orders', { keyPath: 'id', autoIncrement: true });
};

dbRequest.onsuccess = (event) => {
	db = event.target.result;
};

const saveOrder = (order) => new Promise((resolve, reject) => {
	const transaction = db.transaction('orders', 'readwrite');
	transaction.objectStore('orders').add(order);
	transaction.oncomplete = resolve;
	transaction.onerror = () => reject(transaction.error);
});

const markInvalid = (input) => {
	input.style.border = '2px solid red';
	setTimeout(() => {
		input.style.border = '';
	}, 1500);
};

const makeOrder = async () => {
	const phone = phoneInput.value.replace(/[\s\-()]/g, '');
	if (!cart.length) {
		cartBody.innerHTML = '<p>Кошик порожній</p>';
		return;
	}
	if (!/^\+?\d{10,13}$/.test(phone)) {
		markInvalid(phoneInput);
		return;
	}
	const order = {
		login: localStorage.getItem('login'),
		phone,
		items: cart,
		total: cart.reduce((sum, { price, count }) => sum + price * count, 0),
		date: new Date().toISOString()
	};
	try {
		await saveOrder(order);
	} catch (error) {
		alert('Не вдалося зберегти замовлення');
		return;
	}
	cart = [];
	saveCart();
	renderCart();
	phoneInput.value = '';
	modalCart.classList.remove('is-open');
	alert('Замовлення оформлено. Ми зателефонуємо вам за номером ' + phone);
};

if (buttonOrder) {
	buttonOrder.addEventListener('click', makeOrder);
}
