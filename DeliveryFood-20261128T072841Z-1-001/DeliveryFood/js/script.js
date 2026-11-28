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

const authorized = (login) => {
	if (!userName || !buttonOut || !buttonCart) return;
	userName.textContent = login;
	userName.style.display = 'inline';
	buttonAuth.classList.add('hide');
	buttonOut.style.display = 'flex';
	buttonCart.style.display = 'flex';
};

const notAuthorized = () => {
	userName.textContent = '';
	userName.style.display = '';
	buttonAuth.classList.remove('hide');
	buttonOut.style.display = '';
	buttonCart.style.display = '';
	loginInput.value = '';
	passwordInput.value = '';
	localStorage.removeItem('login');
};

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
	const login = loginInput.value.trim();
	const password = passwordInput.value.trim();

	loginInput.style.border = login ? '' : '2px solid red';
	passwordInput.style.border = password ? '' : '2px solid red';

	if (!login || !password) {
		return;
	}

	localStorage.setItem('login', login);
	authorized(login);
	closeModal();
});

if (buttonOut) {
	buttonOut.addEventListener('click', notAuthorized);
}

const savedLogin = localStorage.getItem('login');
if (savedLogin) {
	authorized(savedLogin);
}
