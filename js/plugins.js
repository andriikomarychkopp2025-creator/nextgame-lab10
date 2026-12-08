/* NextGame — ЛР №10: ініціалізація JS-плагінів, підключених через CDN.
   Swiper (слайдер), Fancybox (галерея), Typed.js (ефект друку), AOS (анімація при скролі).
   Увесь код чекає на DOMContentLoaded, щоб розмітка вже була в DOM. */

document.addEventListener("DOMContentLoaded", () => {
	// Користувачам, які вимкнули анімації в системі, не показуємо друк і появу при скролі
	const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

	// ===== Swiper: слайдер «Популярні ігри» =====
	if (typeof Swiper !== "undefined" && document.querySelector(".popular-swiper")) {
		new Swiper(".popular-swiper", {
			loop: true,                     // після останнього слайда — знову перший
			speed: 600,                     // тривалість перегортання, мс
			spaceBetween: 24,               // відступ між картками, px
			grabCursor: true,
			keyboard: { enabled: true },    // гортання стрілками клавіатури
			autoplay: {
				delay: 3000,                // пауза між перегортаннями, мс
				disableOnInteraction: false, // після кліку автоплей продовжується
				pauseOnMouseEnter: true,    // пауза, поки курсор над слайдером
			},
			navigation: {
				prevEl: ".popular-prev",
				nextEl: ".popular-next",
			},
			pagination: {
				el: ".popular-pagination",
				clickable: true,
			},
			// Адаптивність: скільки карток видно на різній ширині екрана
			slidesPerView: 1,
			breakpoints: {
				640: { slidesPerView: 2 },
				1024: { slidesPerView: 3 },
			},
			a11y: {
				prevSlideMessage: "Попередня гра",
				nextSlideMessage: "Наступна гра",
				paginationBulletMessage: "Перейти до гри {{index}}",
				slideLabelMessage: "{{index}} з {{slidesLength}}",
			},
		});
	}

	// ===== Fancybox: галерея обкладинок =====
	// Усі посилання з data-fancybox="popular-games" — один альбом, між ними можна гортати
	if (typeof Fancybox !== "undefined") {
		Fancybox.bind('[data-fancybox="popular-games"]', {
			Carousel: {
				transition: "fade",          // ефект переходу між зображеннями
			},
			Images: {
				zoom: true,                  // зум-анімація: картинка «виростає» з обкладинки (збільшення колесом і жестами вмикає Panzoom)
			},
			Thumbs: {
				type: "classic",             // мініатюри внизу
			},
			Toolbar: {
				display: {
					left: ["infobar"],
					middle: ["zoomIn", "zoomOut", "toggle1to1"],
					right: ["slideshow", "fullscreen", "close"],
				},
			},
			l10n: {
				CLOSE: "Закрити",
				NEXT: "Далі",
				PREV: "Назад",
				ZOOMIN: "Збільшити",
				ZOOMOUT: "Зменшити",
				TOGGLE_FULLSCREEN: "На весь екран",
				TOGGLE_SLIDESHOW: "Слайдшоу",
				TOGGLE_1_TO_1: "Реальний розмір",
			},
		});
	}

	// ===== Typed.js: ефект друку в заголовку Hero =====
	if (typeof Typed !== "undefined" && document.getElementById("typed-text") && !reduceMotion) {
		new Typed("#typed-text", {
			strings: ["на вечір", "для компанії", "на вихідні", "до 500 ₴"],
			typeSpeed: 60,                   // швидкість друку, мс на символ
			backSpeed: 35,                   // швидкість стирання
			backDelay: 1800,                 // пауза перед стиранням
			startDelay: 400,
			loop: true,                      // повторювати список по колу
			cursorChar: "|",
		});
	}

	// ===== AOS: поява елементів при прокручуванні =====
	if (typeof AOS !== "undefined") {
		AOS.init({
			duration: 700,                   // тривалість анімації, мс
			offset: 60,                      // за скільки px до появи на екрані стартувати
			once: true,                      // анімувати лише один раз
			disable: reduceMotion,
		});
	} else {
		// Якщо CDN не завантажився, не лишаємо елементи прихованими
		document.querySelectorAll("[data-aos]").forEach((el) => el.removeAttribute("data-aos"));
	}
});
