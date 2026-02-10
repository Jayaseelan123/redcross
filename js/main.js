document.addEventListener("DOMContentLoaded", () => {

  /* =====================================================
     MOBILE NAVIGATION (BURGER + DROPDOWN)
  ====================================================== */
  const burger = document.getElementById("burger");
  const navLinks = document.getElementById("navLinks");
  const dropdownLinks = document.querySelectorAll(".has-dropdown > a");

  if (burger && navLinks) {
    burger.addEventListener("click", () => {
      navLinks.classList.toggle("active");

      // lock / unlock background scroll
      document.body.style.overflow =
        navLinks.classList.contains("active") ? "hidden" : "auto";
    });
  }

  dropdownLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      if (window.innerWidth <= 992) {
        e.preventDefault();
        link.parentElement.classList.toggle("active");
      }
    });
  });

  /* =====================================================
     CONTACT FORM
  ====================================================== */
  const contactForm = document.getElementById("contactForm");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Your message has been received. We will contact you soon.");
      contactForm.reset();
    });
  }

  /* =====================================================
     JOIN NOW & TRAINING BUTTONS
  ====================================================== */
  window.joinNow = function () {
    alert("Thank you for your interest! Redirecting to membership page.");
    window.location.href = "membership.html";
  };

  window.registerTraining = function () {
    alert("Upcoming NHQ training details will be announced soon.");
  };

  /* =====================================================
     CARD SCROLL FADE ANIMATION
  ====================================================== */
  const cards = document.querySelectorAll(
    ".card, .program-card, .activity-card, .mv-card, .csr-project-card"
  );

  cards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";
    card.style.transition = "all 0.6s ease";
  });

  const revealOnScroll = () => {
    cards.forEach(card => {
      const rect = card.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100) {
        card.style.opacity = "1";
        card.style.transform = "translateY(0)";
      }
    });
  };

  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll();

  /* =====================================================
     PROGRAM LIST (TABS)
  ====================================================== */
  const programs = [
    {
      title: "Our Program And Activities",
      text: "A comprehensive overview of our humanitarian efforts across the nation.",
      image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c"
    },
    {
      title: "Disaster Management",
      text: "Immediate relief during disasters including rescue and shelters.",
      image: "https://images.unsplash.com/photo-1593113598332-cd288d649433"
    },
    {
      title: "Blood Services",
      text: "Managing one of the largest blood bank networks in India.",
      image: "https://images.unsplash.com/photo-1615461066841-6116ecaaba30"
    },
    {
      title: "Livelihood Program",
      text: "Empowered developed by thousands through vocational training.",
      image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
      completed: true
    }
  ];

  const programList = document.getElementById("programList");
  const programTitle = document.getElementById("programTitle");
  const programText = document.getElementById("programText");
  const programImage = document.getElementById("programImage");
  const completedBadge = document.getElementById("completedBadge");

  if (programList && programTitle && programText && programImage) {

    const loadProgram = (index) => {
      const p = programs[index];

      programTitle.textContent = p.title;
      programText.textContent = p.text;
      programImage.src = p.image;

      if (completedBadge) {
        completedBadge.style.display = p.completed ? "block" : "none";
      }

      programList.querySelectorAll("button").forEach(btn =>
        btn.classList.remove("active")
      );

      programList.children[index].classList.add("active");
    };

    programs.forEach((program, index) => {
      const btn = document.createElement("button");
      btn.textContent = program.title;
      btn.addEventListener("click", () => loadProgram(index));
      programList.appendChild(btn);
    });

    loadProgram(0);
  }

  /* =====================================================
     REPORT FILTER (YEAR)
  ====================================================== */
  const yearFilter = document.getElementById("yearFilter");
  const reportItems = document.querySelectorAll(".report-item");

  if (yearFilter) {
    yearFilter.addEventListener("change", () => {
      const selectedYear = yearFilter.value;

      reportItems.forEach(item => {
        const year = item.getAttribute("data-year");
        item.style.display =
          selectedYear === "all" || year === selectedYear
            ? "flex"
            : "none";
      });
    });
  }

});
function openTab(evt, tabId) {
  const contents = document.querySelectorAll('.tab-content');
  const buttons = document.querySelectorAll('.tab-btn');

  contents.forEach(c => c.classList.remove('active'));
  buttons.forEach(b => b.classList.remove('active'));

  document.getElementById(tabId).classList.add('active');
  evt.currentTarget.classList.add('active');
}
 document.querySelectorAll(".dropdown-toggle").forEach(item => {
    item.addEventListener("click", function (e) {
      e.preventDefault();

      const dropdown = this.nextElementSibling;

      // Close other dropdowns
      document.querySelectorAll(".dropdown").forEach(d => {
        if (d !== dropdown) d.style.display = "none";
      });

      // Toggle current
      dropdown.style.display =
        dropdown.style.display === "block" ? "none" : "block";
    });
  });
  
  if (window.innerWidth <= 768) {
    document.querySelectorAll(".mobile-toggle").forEach(toggle => {
      toggle.addEventListener("click", function (e) {
        e.preventDefault();

        const submenu = this.nextElementSibling;

        // Close other submenus
        document.querySelectorAll(".mobile-submenu").forEach(menu => {
          if (menu !== submenu) menu.style.display = "none";
        });

        // Toggle current submenu
        submenu.style.display =
          submenu.style.display === "block" ? "none" : "block";
      });
    });
  }

document.addEventListener("DOMContentLoaded", function () {

  const accordions = document.querySelectorAll(".accordion-btn");

  accordions.forEach(btn => {
    btn.addEventListener("click", function () {

      if (window.innerWidth > 768) return;

      const parent = this.parentElement;

      // close others
      document.querySelectorAll(".mobile-accordion").forEach(item => {
        if (item !== parent) {
          item.classList.remove("active");
        }
      });

      parent.classList.toggle("active");
    });
  });

});
document.addEventListener("DOMContentLoaded", function () {

  const dropdownLinks = document.querySelectorAll(".has-dropdown > .nav-link");

  dropdownLinks.forEach(link => {
    link.addEventListener("click", function (e) {

      if (window.innerWidth > 768) return;

      e.preventDefault();

      const parent = this.parentElement;

      // Close other submenus
      document.querySelectorAll(".has-dropdown").forEach(item => {
        if (item !== parent) {
          item.classList.remove("active");
        }
      });

      // Toggle current submenu
      parent.classList.toggle("active");
    });
  });

});
