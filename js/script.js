// PowerGym JavaScript Functions

// Modal Functions
function openModal(modalId) {
  const modal = document.getElementById(modalId)
  if (modal) {
    modal.classList.add("active")
    document.body.style.overflow = "hidden"
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId)
  if (modal) {
    modal.classList.remove("active")
    document.body.style.overflow = "auto"
  }
}

// Close modal when clicking outside
window.addEventListener("click", (event) => {
  if (event.target.classList.contains("modal")) {
    event.target.classList.remove("active")
    document.body.style.overflow = "auto"
  }
})

// Close modal with Escape key
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    const activeModal = document.querySelector(".modal.active")
    if (activeModal) {
      activeModal.classList.remove("active")
      document.body.style.overflow = "auto"
    }
  }
})

// Form Validation
function validateForm(formId) {
  const form = document.getElementById(formId)
  const inputs = form.querySelectorAll("input[required], select[required]")
  let isValid = true

  inputs.forEach((input) => {
    if (!input.value.trim()) {
      input.style.borderColor = "#ef4444"
      isValid = false
    } else {
      input.style.borderColor = "#d1d5db"
    }
  })

  return isValid
}

// Auto-hide alerts after 5 seconds
document.addEventListener("DOMContentLoaded", () => {
  const alerts = document.querySelectorAll(".alert")
  alerts.forEach((alert) => {
    setTimeout(() => {
      alert.style.opacity = "0"
      setTimeout(() => {
        alert.remove()
      }, 300)
    }, 5000)
  })
})

// Smooth scrolling for anchor links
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

// Loading spinner for forms
function showLoading(buttonId) {
  const button = document.getElementById(buttonId)
  if (button) {
    button.innerHTML = '<div class="spinner"></div> Loading...'
    button.disabled = true
  }
}

// Confirm delete actions
function confirmDelete(message = "Are you sure you want to delete this item?") {
  return confirm(message)
}

// Auto-update membership status (for admin dashboard)
function updateMembershipStatus() {
  // This would typically make an AJAX call to update expired memberships
  console.log("Checking for expired memberships...")
}

// Initialize tooltips (if using a tooltip library)
function initTooltips() {
  const tooltipElements = document.querySelectorAll("[data-tooltip]")
  tooltipElements.forEach((element) => {
    element.addEventListener("mouseenter", () => {
      // Show tooltip
    })
    element.addEventListener("mouseleave", () => {
      // Hide tooltip
    })
  })
}

// Mobile menu toggle
function toggleMobileMenu() {
  const mobileMenu = document.querySelector(".mobile-menu")
  if (mobileMenu) {
    mobileMenu.classList.toggle("active")
  }
}

// Initialize all functions when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  initTooltips()

  // Add click handlers for delete buttons
  const deleteButtons = document.querySelectorAll('.btn-danger[href*="delete"]')
  deleteButtons.forEach((button) => {
    button.addEventListener("click", (e) => {
      if (!confirmDelete()) {
        e.preventDefault()
      }
    })
  })

  // Auto-focus first input in modals
  const modalTriggers = document.querySelectorAll('[onclick*="openModal"]')
  modalTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      setTimeout(() => {
        const activeModal = document.querySelector(".modal.active")
        if (activeModal) {
          const firstInput = activeModal.querySelector("input, select, textarea")
          if (firstInput) {
            firstInput.focus()
          }
        }
      }, 100)
    })
  })
})

// Utility functions
function formatCurrency(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount)
}

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

// Progress bar animation
function animateProgressBar(elementId, targetPercentage) {
  const progressBar = document.getElementById(elementId)
  if (progressBar) {
    let currentPercentage = 0
    const increment = targetPercentage / 50 // 50 steps for smooth animation

    const timer = setInterval(() => {
      currentPercentage += increment
      if (currentPercentage >= targetPercentage) {
        currentPercentage = targetPercentage
        clearInterval(timer)
      }
      progressBar.style.width = currentPercentage + "%"
    }, 20)
  }
}
