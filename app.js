document.addEventListener("DOMContentLoaded", () => {
    // 1. 헤더 배경 전환 (스크롤 감지)
    const navbar = document.getElementById("navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 80) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    // 2. 히어로 이미지를 위한 메인 슬라이더 로직
    const slides = document.querySelectorAll(".slide-item");
    const nextBtns = document.querySelectorAll(".arrow.next");
    const prevBtns = document.querySelectorAll(".arrow.prev");
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        // 기존 활성화 슬라이드 제거
        slides.forEach(slide => slide.classList.remove('active'));
        // 새 슬라이드 표시
        slides[index].classList.add('active');
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    }

    // 각각의 슬라이드에 있는 버튼 객체에 이벤트 리스너 바인딩
    nextBtns.forEach(btn => btn.addEventListener("click", () => {
        nextSlide();
        resetTimer();
    }));
    
    prevBtns.forEach(btn => btn.addEventListener("click", () => {
        prevSlide();
        resetTimer();
    }));

    function resetTimer() {
        clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, 5000); // 5초 간격 전환
    }

    resetTimer(); // 자동 재생 시작
});
