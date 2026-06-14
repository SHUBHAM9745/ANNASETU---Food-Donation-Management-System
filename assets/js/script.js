const path = window.location.pathname;
const items = document.querySelectorAll("#sidebar-nav a");
const activeItem = [].slice.call(items).find(item => item.getAttribute("href") == path);
if(activeItem) {
	activeItem.classList.add("active");
}

window.setTimeout(() => {
	let alertsWrapper = document.querySelector(".alerts-wrapper");
	if(alertsWrapper) {
		alertsWrapper.style.display = "none";
	}
}, 5000);


let btn = document.querySelector("#sidebar-toggler-btn");
if(btn) {
	btn.addEventListener("click", () => {
		document.querySelector("#sidebar").classList.toggle("sidebar-hide");
	});
}

// Add Interactive Animations & Effects
document.addEventListener('DOMContentLoaded', function() {
	// Animate elements on page load
	const animateOnScroll = (entries, observer) => {
		entries.forEach(entry => {
			if(entry.isIntersecting) {
				entry.target.style.opacity = '1';
				entry.target.style.transform = 'translateY(0)';
			}
		});
	};

	const observer = new IntersectionObserver(animateOnScroll, {
		threshold: 0.1
	});

	document.querySelectorAll('.card, .bg-white, .badge, table tbody tr').forEach(el => {
		el.style.opacity = '0';
		el.style.transform = 'translateY(20px)';
		el.style.transition = 'all 0.5s ease';
		observer.observe(el);
	});

	// Add ripple effect to buttons
	document.querySelectorAll('.btn').forEach(button => {
		button.addEventListener('click', function(e) {
			const ripple = document.createElement('span');
			const rect = this.getBoundingClientRect();
			const size = Math.max(rect.width, rect.height);
			const x = e.clientX - rect.left - size / 2;
			const y = e.clientY - rect.top - size / 2;
			
			ripple.style.width = ripple.style.height = size + 'px';
			ripple.style.left = x + 'px';
			ripple.style.top = y + 'px';
			ripple.classList.add('ripple');
			
			this.appendChild(ripple);
			
			setTimeout(() => ripple.remove(), 600);
		});
	});

	// Add smooth scroll behavior
	document.querySelectorAll('a[href^="#"]').forEach(anchor => {
		anchor.addEventListener('click', function (e) {
			e.preventDefault();
			const target = document.querySelector(this.getAttribute('href'));
			if(target) {
				target.scrollIntoView({ behavior: 'smooth' });
			}
		});
	});

	// Add hover effects to form inputs
	document.querySelectorAll('.form-control, .form-date-input').forEach(input => {
		input.addEventListener('focus', function() {
			this.style.transform = 'scale(1.02)';
		});
		
		input.addEventListener('blur', function() {
			this.style.transform = 'scale(1)';
		});
	});

	// Add count up animation for numbers
	const animateNumbers = () => {
		document.querySelectorAll('.fs-1').forEach(el => {
			if(!isNaN(el.textContent)) {
				const finalValue = parseInt(el.textContent);
				let currentValue = 0;
				const increment = Math.ceil(finalValue / 30);
				
				const counter = setInterval(() => {
					currentValue += increment;
					if(currentValue >= finalValue) {
						el.textContent = finalValue;
						clearInterval(counter);
					} else {
						el.textContent = currentValue;
					}
				}, 50);
			}
		});
	};

	// Call animation when page loads
	animateNumbers();

	// Animate header on scroll
	let lastScrollTop = 0;
	window.addEventListener('scroll', function() {
		let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
		const header = document.querySelector('header');
		
		if(header) {
			if(scrollTop > 50) {
				header.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.2)';
			} else {
				header.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.15)';
			}
		}
		lastScrollTop = scrollTop;
	});
});

// Add ripple CSS
const style = document.createElement('style');
style.textContent = `
	.btn {
		position: relative;
		overflow: hidden;
	}
	
	.ripple {
		position: absolute;
		border-radius: 50%;
		background: rgba(255, 255, 255, 0.6);
		transform: scale(0);
		animation: rippleAnimation 0.6s ease-out;
		pointer-events: none;
	}
	
	@keyframes rippleAnimation {
		to {
			transform: scale(4);
			opacity: 0;
		}
	}
`;
document.head.appendChild(style);
