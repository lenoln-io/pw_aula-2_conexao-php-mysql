let slideAtual = 0;
const slides = document.querySelectorAll(".slide");
const totalSlides = slides.length;
const slideDots = document.querySelectorAll(".slide-dot");

document.getElementById("totalSlides").textContent = totalSlides;

function mostrarSlide(n) {
	// Remove classes do slide atual
	slides[slideAtual].classList.remove("slide-active");
	slides[slideAtual].classList.add("slide-exit");

	// Remove active do dot atual
	slideDots[slideAtual].classList.remove("active", "bg-forest-500");
	slideDots[slideAtual].classList.add("bg-sage-300");

	slideAtual = (n + totalSlides) % totalSlides;

	// Atualiza todos os slides
	slides.forEach((slide, index) => {
		slide.classList.remove("slide-active", "slide-enter", "slide-exit");
		if (index === slideAtual) {
			slide.classList.add("slide-active");
		} else if (index > slideAtual) {
			slide.classList.add("slide-enter");
		} else {
			slide.classList.add("slide-exit");
		}
	});

	// Atualiza dot ativo
	slideDots[slideAtual].classList.add("active", "bg-forest-500");
	slideDots[slideAtual].classList.remove("bg-sage-300");

	document.getElementById("slideAtual").textContent = slideAtual + 1;

	// Atualizar botões
	document.getElementById("prevBtn").disabled = slideAtual === 0;
	document.getElementById("nextBtn").disabled = slideAtual === totalSlides - 1;
}

function mudarSlide(direcao) {
	const novoSlide = slideAtual + direcao;
	if (novoSlide >= 0 && novoSlide < totalSlides) {
		mostrarSlide(novoSlide);
	}
}

// Navegação por dots
slideDots.forEach((dot, index) => {
	dot.addEventListener("cli<script>ck", () => {
		mostrarSlide(index);
	});
	dot.style.cursor = "pointer";
});

// Navegação por teclado
document.addEventListener("keydown", (e) => {
	if (e.key === "ArrowLeft") {
		mudarSlide(-1);
	} else if (e.key === "ArrowRight") {
		mudarSlide(1);
	}
});

// Inicializar
mostrarSlide(0);

// Adicionar efeitos de hover aos elementos interativos
document.querySelectorAll(".interactive-hover").forEach((element) => {
	element.addEventListener("mouseenter", function () {
		this.style.transform = "translateY(-4px)";
		this.style.boxShadow = "0 20px 40px rgba(0,0,0,0.1)";
	});

	element.addEventListener("mouseleave", function () {
		this.style.transform = "translateY(0)";
		this.style.boxShadow = "";
	});
});
