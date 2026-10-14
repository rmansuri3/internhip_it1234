	document.documentElement.classList.add("js");
		const progressBar = document.querySelector("#reading-progress");
		const progressFill = document.querySelector("#reading-progress-fill");

		function updateReadingProgress() {
			const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
			const progress = scrollableHeight > 0 ? Math.round((window.scrollY / scrollableHeight) * 100) : 0;
			progressFill.style.transform = `scaleX(${progress / 100})`;
			progressBar.setAttribute("aria-valuenow", progress);
		}

		window.addEventListener("scroll", updateReadingProgress, { passive: true });
		window.addEventListener("resize", updateReadingProgress);
		updateReadingProgress();

		const revealItems = document.querySelectorAll(".reveal");
		if ("IntersectionObserver" in window) {
			const revealObserver = new IntersectionObserver((entries, observer) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						entry.target.classList.add("is-visible");
						observer.unobserve(entry.target);
					}
				});
			}, { threshold: 0.15 });
			revealItems.forEach((item) => revealObserver.observe(item));
		} else {
			revealItems.forEach((item) => item.classList.add("is-visible"));
		}

		const contactForm = document.querySelector("#contact-form");
		const formStatus = document.querySelector("#form-status");

		contactForm.addEventListener("submit", (event) => {
			event.preventDefault();

			const recipient = contactForm.dataset.recipient;
			const formData = new FormData(contactForm);
			const subject = `Portfolio message from ${formData.get("name")}`;
			const body = `From: ${formData.get("name")} (${formData.get("email")})\n\n${formData.get("message")}`;
			window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
			formStatus.textContent = "Your email app should open with the message ready to send.";
		});