const initSlider = () => {
	return new Swiper('.container-promo', {
		loop: true,
		speed: 700,
		grabCursor: true,
		autoplay: {
			delay: 4000,
			disableOnInteraction: false
		},
		pagination: {
			el: '.swiper-pagination',
			clickable: true
		},
		navigation: {
			nextEl: '.swiper-button-next',
			prevEl: '.swiper-button-prev'
		}
	});
};

export default initSlider();
