// Toggle subject content expansion
function toggleSubject(button) {
  const card = button.closest(".subject-card")
  const content = card.querySelector(".subject-content")
  const isVisible = content.style.display !== "none"

  // Close all other open subjects
  document.querySelectorAll(".subject-card").forEach((c) => {
    if (c !== card) {
      c.querySelector(".subject-content").style.display = "none"
      c.querySelector(".expand-btn").classList.remove("active")
    }
  })

  // Toggle current subject
  content.style.display = isVisible ? "none" : "block"
  button.classList.toggle("active")
}

// Handle PDF downloads
function downloadPDF(filename, event) {
  event.preventDefault()

  // Update button visual feedback
  const originalText = event.target.textContent
  const originalBg = event.target.style.backgroundColor
  event.target.textContent = "↓ Downloading..."
  event.target.style.backgroundColor = "#229954"

  // Create download link - PDFs should be in a /pdfs/ folder
  const pdfPath = "/pdfs/" + filename
  const link = document.createElement("a")
  link.href = pdfPath
  link.download = filename
  link.style.display = "none"

  document.body.appendChild(link)

  // Trigger download
  link.click()

  // Clean up
  document.body.removeChild(link)

  // Reset button after 2 seconds
  setTimeout(() => {
    event.target.textContent = "✓ Downloaded"
    event.target.style.backgroundColor = "#27ae60"

    setTimeout(() => {
      event.target.textContent = originalText
      event.target.style.backgroundColor = originalBg
    }, 1500)
  }, 500)

  console.log("[v0] Download initiated for: " + filename)
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({ behavior: "smooth" })

      // Update active nav link
      document.querySelectorAll(".nav-link").forEach((link) => {
        link.classList.remove("active")
      })
      this.classList.add("active")
    }
  })
})

// Close subject content when clicking outside
document.addEventListener("click", (event) => {
  if (!event.target.closest(".subject-card")) {
    document.querySelectorAll(".subject-card").forEach((card) => {
      card.querySelector(".subject-content").style.display = "none"
      card.querySelector(".expand-btn").classList.remove("active")
    })
  }
})
