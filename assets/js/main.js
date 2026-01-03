// offcanvas toggle
document.addEventListener("DOMContentLoaded", function () {
	const offcanvasToggle = document.querySelector(".offcanvas-toggle");
	const offcanvasMenu = document.querySelector(".offcanvas");
	const offcanvasClose = document.querySelector(".offcanvas__close");
	const offcanvasOverlay = document.querySelector("#offcanvas-overlay");

	offcanvasToggle.addEventListener("click", () => {
		offcanvasMenu.classList.add("show");
		offcanvasOverlay.classList.add("show");
	});
	offcanvasClose.addEventListener("click", function () {
		offcanvasMenu.classList.remove("show");
		offcanvasOverlay.classList.remove("show");
	});
	offcanvasOverlay.addEventListener("click", function () {
		this.classList.remove("show");
		offcanvasMenu.classList.remove("show");
	});
});

// accordion start
class Accordion {
	constructor(container) {
		this.container = container;
		this.accordionItems = this.container.querySelectorAll(".accordion-item");
		this.activeTab = null;

		this.init();
	}

	init() {
		this.accordionItems.forEach((item, index) => {
			const button = item.querySelector(".accordion-button");
			const body = item.querySelector(".accordion-body");

			button.addEventListener("click", () => {
				this.toggleAccordion(item, body, index);
			});

			// Set initial active state
			if (item.classList.contains("active")) {
				this.activeTab = index;
				this.openAccordion(body);
			}
		});
	}

	toggleAccordion(item, body, index) {
		if (this.activeTab === index) {
			this.closeAccordion(body);
			item.classList.remove("active");
			this.activeTab = null;
		} else {
			if (this.activeTab !== null) {
				const activeItem = this.accordionItems[this.activeTab];
				const activeBody = activeItem.querySelector(".accordion-body");
				this.closeAccordion(activeBody);
				activeItem.classList.remove("active");
			}

			this.openAccordion(body);
			item.classList.add("active");
			this.activeTab = index;
		}
	}

	openAccordion(body) {
		body.style.maxHeight = body.scrollHeight + "px";
	}

	closeAccordion(body) {
		body.style.maxHeight = null;
	}
}

// Initialize accordion
document.querySelectorAll(".accordion").forEach((container) => {
	new Accordion(container);
});
// accordion end

// map slider active
var mapSlider = new Swiper(".map-slider", {
	slidesPerView: 1,
	loop: true,
	spaceBetween: 20,
	speed: 1000,
	navigation: {
		nextEl: ".map-slider-nav-next",
		prevEl: ".map-slider-nav-prev",
	},
});

// story slider
var storySlider = new Swiper(".story-slider", {
	slidesPerView: "auto",
	loop: true,
	spaceBetween: 48,
	speed: 1000,
	navigation: {
		nextEl: ".story-slider-nav-next",
		prevEl: ".story-slider-nav-prev",
	},
	breakpoints: {
		0: {
			spaceBetween: 16,
			centeredSlides: true,
		},
		768: {
			spaceBetween: 20,
			centeredSlides: false,
		},
		992: {
			spaceBetween: 28,
		},
		1200: {
			spaceBetween: 36,
		},
		1400: {
			spaceBetween: 48,
		},
	},
});

// story detail slider active
var storyDetailSlider = new Swiper(".story-detail-slider", {
	slidesPerView: 1,
	loop: true,
	spaceBetween: 20,
	speed: 1000,
	navigation: {
		nextEl: ".story-detail-slider-nav-next",
		prevEl: ".story-detail-slider-nav-prev",
	},
});
