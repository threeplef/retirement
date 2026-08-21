/* =========================================
   LOADER
========================================= */

window.addEventListener("load", () => {
  const loader = document.getElementById("loader");

  setTimeout(() => {
    loader.classList.add("hide");
  }, 1200);
});

/* =========================================
   ENTER BUTTON
========================================= */

const enterButton = document.getElementById("enterButton");

enterButton.addEventListener("click", () => {
  document.querySelector(".first-story").scrollIntoView({
    behavior: "smooth",
  });
});

/* =========================================
   SCROLL REVEAL
========================================= */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");

        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
  },
);

revealElements.forEach((element) => {
  revealObserver.observe(element);
});

/* =========================================
   PHOTO PARALLAX
========================================= */

const photoSection = document.querySelector(".photo-section");

const photoBackground = document.querySelector(".photo-background");

function updatePhotoParallax() {
  if (!photoSection) return;

  const rect = photoSection.getBoundingClientRect();

  const viewportHeight = window.innerHeight;

  const progress =
    1 - (rect.top + rect.height) / (viewportHeight + rect.height);

  const limitedProgress = Math.max(0, Math.min(1, progress));

  const scale = 1.08 - limitedProgress * 0.06;

  photoBackground.style.transform = `scale(${scale})`;
}

window.addEventListener("scroll", updatePhotoParallax, { passive: true });

updatePhotoParallax();

/* =========================================
   MUSIC
========================================= */

const musicButton = document.getElementById("musicButton");

const bgMusic = document.getElementById("bgMusic");

let musicPlaying = false;

musicButton.addEventListener("click", async () => {
  if (!musicPlaying) {
    try {
      await bgMusic.play();

      musicPlaying = true;

      musicButton.querySelector(".music-icon").textContent = "Ⅱ";

      musicButton.setAttribute("aria-label", "배경 음악 끄기");
    } catch (error) {
      alert("audio/music.mp3 파일을 넣으면 음악을 재생할 수 있습니다.");
    }
  } else {
    bgMusic.pause();

    musicPlaying = false;

    musicButton.querySelector(".music-icon").textContent = "♪";

    musicButton.setAttribute("aria-label", "배경 음악 켜기");
  }
});

/* =========================================
   IMAGE FALLBACK
========================================= */

document.querySelectorAll("img").forEach((image) => {
  image.addEventListener("error", () => {
    image.style.display = "none";

    const fallback = image.parentElement.querySelector(".image-fallback");

    if (fallback) {
      fallback.style.display = "flex";
    }
  });
});

/* =========================================
   FINAL CELEBRATION
========================================= */

const celebrateButton = document.getElementById("celebrateButton");

const finalLove = document.getElementById("finalLove");

const confettiContainer = document.getElementById("confettiContainer");

let celebrationStarted = false;

celebrateButton.addEventListener("click", () => {
  if (celebrationStarted) return;

  celebrationStarted = true;

  finalLove.classList.add("show");

  createConfetti();

  celebrateButton.innerHTML = "<span>정년퇴임을 축하합니다</span> ✦";

  setTimeout(() => {
    createConfetti();
  }, 700);

  setTimeout(() => {
    createConfetti();
  }, 1400);
});

/* =========================================
   CONFETTI
========================================= */

function createConfetti() {
  const colors = [
    "#d8b49c",
    "#b7c5c5",
    "#d6c79f",
    "#b2bdd0",
    "#e5d7c5",
    "#c8a39c",
  ];

  for (let i = 0; i < 90; i++) {
    const piece = document.createElement("div");

    piece.classList.add("confetti");

    const size = Math.random() * 6 + 5;

    piece.style.width = `${size}px`;

    piece.style.height = `${size * 1.6}px`;

    piece.style.left = `${Math.random() * 100}%`;

    piece.style.background = colors[Math.floor(Math.random() * colors.length)];

    piece.style.animationDuration = `${Math.random() * 2 + 2.5}s`;

    piece.style.animationDelay = `${Math.random() * 0.5}s`;

    piece.style.opacity = Math.random() * 0.5 + 0.5;

    confettiContainer.appendChild(piece);

    setTimeout(() => {
      piece.remove();
    }, 5000);
  }
}

/* =========================================
   KEYBOARD ACCESSIBILITY
========================================= */

document.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && document.activeElement === enterButton) {
    enterButton.click();
  }
});

/* =========================================
   LETTER MODAL
========================================= */

const letterModal = document.getElementById("letterModal");
const openLetter = document.getElementById("openLetter");
const closeLetter = document.getElementById("closeLetter");
const modalBackdrop = document.querySelector(".letter-modal-backdrop");

function openLetterModal() {
  if (!letterModal) return;

  letterModal.classList.add("active");

  letterModal.setAttribute("aria-hidden", "false");

  document.body.classList.add("modal-open");

  // 닫기 버튼에 포커스
  setTimeout(() => {
    closeLetter?.focus();
  }, 300);
}

function closeLetterModal() {
  if (!letterModal) return;

  letterModal.classList.remove("active");

  letterModal.setAttribute("aria-hidden", "true");

  document.body.classList.remove("modal-open");

  openLetter?.focus();
}

openLetter?.addEventListener("click", openLetterModal);

closeLetter?.addEventListener("click", closeLetterModal);

modalBackdrop?.addEventListener("click", closeLetterModal);

/* ESC 키로 닫기 */

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && letterModal?.classList.contains("active")) {
    closeLetterModal();
  }
});

/* =========================================
   ONE SECTION AT A TIME SCROLL
========================================= */

const snapSections = Array.from(
  document.querySelectorAll(
    ".hero, \
         .story-section, \
         .photo-section, \
         .gratitude-section, \
         .document-section, \
         .new-chapter, \
         .family-section, \
         .final-section",
  ),
);

let currentSection = 0;

let isSectionScrolling = false;

/*
    현재 위치에서 가장 가까운 섹션 찾기
*/

function updateCurrentSection() {
  const scrollPosition = window.scrollY;

  let closestIndex = 0;

  let closestDistance = Infinity;

  snapSections.forEach((section, index) => {
    const distance = Math.abs(section.offsetTop - scrollPosition);

    if (distance < closestDistance) {
      closestDistance = distance;

      closestIndex = index;
    }
  });

  currentSection = closestIndex;
}

/*
    특정 섹션으로 이동
*/

function goToSection(index) {
  if (index < 0) {
    index = 0;
  }

  if (index >= snapSections.length) {
    index = snapSections.length - 1;
  }

  currentSection = index;

  isSectionScrolling = true;

  snapSections[index].scrollIntoView({
    behavior: "smooth",
    block: "start",
  });

  setTimeout(() => {
    isSectionScrolling = false;
  }, 800);
}

/*
    PC 마우스 휠
*/

window.addEventListener(
  "wheel",
  (event) => {
    /*
            편지 모달 안에서는
            일반 스크롤 허용
        */

    if (event.target.closest(".letter-modal-content")) {
      return;
    }

    /*
            모달이 열려 있으면
            배경 페이지 이동 금지
        */

    if (document.body.classList.contains("modal-open")) {
      return;
    }

    if (Math.abs(event.deltaY) < 20) {
      return;
    }

    if (isSectionScrolling) {
      event.preventDefault();

      return;
    }

    event.preventDefault();

    updateCurrentSection();

    if (event.deltaY > 0) {
      goToSection(currentSection + 1);
    } else {
      goToSection(currentSection - 1);
    }
  },
  {
    passive: false,
  },
);

/*
    모바일 터치 스와이프
*/

let touchStartY = 0;
let touchEndY = 0;

window.addEventListener(
  "touchstart",
  (event) => {
    if (document.body.classList.contains("modal-open")) {
      return;
    }

    touchStartY = event.changedTouches[0].screenY;
  },
  {
    passive: true,
  },
);

window.addEventListener(
  "touchend",
  (event) => {
    if (document.body.classList.contains("modal-open")) {
      return;
    }

    touchEndY = event.changedTouches[0].screenY;

    const difference = touchStartY - touchEndY;

    /*
            너무 짧은 스와이프는 무시
        */

    if (Math.abs(difference) < 50) {
      return;
    }

    if (isSectionScrolling) {
      return;
    }

    updateCurrentSection();

    if (difference > 0) {
      // 위로 스와이프
      goToSection(currentSection + 1);
    } else {
      // 아래로 스와이프
      goToSection(currentSection - 1);
    }
  },
  {
    passive: true,
  },
);
