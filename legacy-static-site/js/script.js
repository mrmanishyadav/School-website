// Loading overlay and scroll progress
const loader = document.getElementById("loader")
const progressBar = document.getElementById("scrollProgress")
const backToTopButton = document.getElementById("backToTop")

if (!loader) {
  const loaderEl = document.createElement("div")
  loaderEl.id = "loader"
  loaderEl.innerHTML = '<div class="loader-ring"></div>'
  document.body.appendChild(loaderEl)
}

const updateProgress = () => {
  const scrollTop = window.pageYOffset
  const height = document.documentElement.scrollHeight - window.innerHeight
  const progress = height > 0 ? (scrollTop / height) * 100 : 0

  if (progressBar) {
    progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`
  }

  if (backToTopButton) {
    backToTopButton.classList.toggle("visible", scrollTop > 480)
  }
}

window.addEventListener("scroll", updateProgress, { passive: true })
window.addEventListener("load", () => {
  updateProgress()
  const activeLoader = document.getElementById("loader")
  if (activeLoader) {
    activeLoader.classList.add("hidden")
    setTimeout(() => activeLoader.remove(), 320)
  }
  document.body.style.opacity = "1"
})

// Navbar scroll effect
const navbar = document.getElementById("navbar")
let lastScroll = 0

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset

  if (currentScroll > 50) {
    navbar.classList.add("scrolled")
  } else {
    navbar.classList.remove("scrolled")
  }

  lastScroll = currentScroll
})

// Mobile menu toggle
const hamburger = document.getElementById("hamburger")
const navMenu = document.getElementById("navMenu")

if (hamburger) {
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active")
    navMenu.classList.toggle("active")
  })

  // Close menu when clicking on a link
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active")
      navMenu.classList.remove("active")
    })
  })
}

// Animated counter for stats
const animateCounter = (element) => {
  const target = Number.parseInt(element.getAttribute("data-target"))
  const duration = 2000
  const increment = target / (duration / 16)
  let current = 0

  const updateCounter = () => {
    current += increment
    if (current < target) {
      element.textContent = Math.floor(current)
      requestAnimationFrame(updateCounter)
    } else {
      element.textContent = target
    }
  }

  updateCounter()
}

// Intersection Observer for animations
const observerOptions = {
  threshold: 0.2,
  rootMargin: "0px 0px -100px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible", "reveal-visible")

      // Animate counters when stats section is visible
      if (entry.target.classList.contains("stat-number")) {
        animateCounter(entry.target)
      }

      observer.unobserve(entry.target)
    }
  })
}, observerOptions)

// Observe reveal elements
const revealElements = document.querySelectorAll(".reveal")
revealElements.forEach((element) => {
  observer.observe(element)
})

// Observe all feature cards
document.querySelectorAll(".feature-card").forEach((card) => {
  observer.observe(card)
})

// Observe stat numbers
document.querySelectorAll(".stat-number").forEach((stat) => {
  observer.observe(stat)
})

// Testimonial slider
let currentTestimonial = 0
const testimonials = document.querySelectorAll(".testimonial-card")
const dots = document.querySelectorAll(".dot")

const showTestimonial = (index) => {
  testimonials.forEach((testimonial, i) => {
    testimonial.classList.remove("active")
    if (i === index) {
      testimonial.classList.add("active")
    }
  })

  dots.forEach((dot, i) => {
    dot.classList.remove("active")
    if (i === index) {
      dot.classList.add("active")
    }
  })
}

// Auto-rotate testimonials
if (testimonials.length > 0) {
  setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length
    showTestimonial(currentTestimonial)
  }, 5000)

  // Dot click handlers
  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      currentTestimonial = index
      showTestimonial(currentTestimonial)
    })
  })
}

// Accordion functionality
const accordionHeaders = document.querySelectorAll(".accordion-header")

accordionHeaders.forEach((header) => {
  header.addEventListener("click", () => {
    const accordionItem = header.parentElement
    const isActive = accordionItem.classList.contains("active")

    // Close all accordion items
    document.querySelectorAll(".accordion-item").forEach((item) => {
      item.classList.remove("active")
    })

    // Open clicked item if it wasn't active
    if (!isActive) {
      accordionItem.classList.add("active")
    }
  })
})

// FAQ functionality
const faqQuestions = document.querySelectorAll(".faq-question")

faqQuestions.forEach((question) => {
  question.addEventListener("click", () => {
    const faqItem = question.parentElement
    const isActive = faqItem.classList.contains("active")

    // Close all FAQ items
    document.querySelectorAll(".faq-item").forEach((item) => {
      item.classList.remove("active")
    })

    // Open clicked item if it wasn't active
    if (!isActive) {
      faqItem.classList.add("active")
    }
  })
})

// Form submission handlers
const applicationForm = document.getElementById("applicationForm")
if (applicationForm) {
  applicationForm.addEventListener("submit", (e) => {
    e.preventDefault()

    // Get form data
    const formData = new FormData(applicationForm)
    const data = Object.fromEntries(formData)

    // Show success message
    alert("Thank you for your application! We will contact you within 24 hours.")

    // Reset form
    applicationForm.reset()

    console.log("Application submitted:", data)
  })
}

const contactForm = document.getElementById("contactForm")
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault()

    // Get form data
    const formData = new FormData(contactForm)
    const data = Object.fromEntries(formData)

    // Show success message
    alert("Thank you for contacting us! We will respond to your message shortly.")

    // Reset form
    contactForm.reset()

    console.log("Contact form submitted:", data)
  })
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Parallax effect for hero section
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset
  const heroBackground = document.querySelector(".hero-background")

  if (heroBackground) {
    heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`
  }
})

// Add animation to elements on scroll
const animateOnScroll = () => {
  const elements = document.querySelectorAll(".stat-card, .achievement-card, .facility-card, .program-card")

  elements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top
    const elementBottom = element.getBoundingClientRect().bottom

    if (elementTop < window.innerHeight && elementBottom > 0) {
      element.style.opacity = "1"
      element.style.transform = "translateY(0)"
    }
  })
}

window.addEventListener("scroll", animateOnScroll)
window.addEventListener("load", animateOnScroll)

// Initialize animations on page load
document.addEventListener("DOMContentLoaded", () => {
  // Add entrance animations to hero elements
  const heroElements = document.querySelectorAll(".hero-text > *")
  heroElements.forEach((element, index) => {
    element.style.animationDelay = `${index * 0.2}s`
  })

  // Trigger initial animations
  animateOnScroll()
})

// Back to top button
backToTopButton?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" })
})

// Add hover effect to cards
const cards = document.querySelectorAll(".feature-card, .program-card, .facility-card, .achievement-card")

cards.forEach((card) => {
  card.addEventListener("mouseenter", function () {
    this.style.transform = "translateY(-10px) scale(1.02)"
  })

  card.addEventListener("mouseleave", function () {
    this.style.transform = "translateY(0) scale(1)"
  })
})

// Loading animation
window.addEventListener("load", () => {
  document.body.style.opacity = "0"
  setTimeout(() => {
    document.body.style.transition = "opacity 0.5s ease"
    document.body.style.opacity = "1"
  }, 100)
})
