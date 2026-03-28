const yearEl = document.getElementById('year')
if (yearEl) {
  yearEl.textContent = new Date().getFullYear()
}

const navbarCollapse = document.getElementById('mainNav')
if (navbarCollapse) {
  const navLinks = navbarCollapse.querySelectorAll('.nav-link')
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (navbarCollapse.classList.contains('show')) {
        const collapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapse)
        collapse.hide()
      }
    })
  })
}

const calculatorForm = document.getElementById('calculatorForm')
if (calculatorForm) {
  calculatorForm.addEventListener('submit', (event) => {
    event.preventDefault()
    const load = Number(document.getElementById('load').value)
    const sunHours = Number(document.getElementById('sunHours').value)
    const losses = Number(document.getElementById('losses').value)

    if (!load || !sunHours) return

    const lossFactor = 1 - losses / 100
    const systemSize = load / (sunHours * lossFactor)
    const annualEnergy = load * 365

    document.getElementById('systemSize').textContent = systemSize.toFixed(1)
    document.getElementById('annualEnergy').textContent = annualEnergy.toLocaleString('en-IN')
  })
}

const capacityForm = document.getElementById('capacityForm')
if (capacityForm) {
  capacityForm.addEventListener('submit', (event) => {
    event.preventDefault()
    const capacityMw = Number(document.getElementById('capacityMw').value)
    const landFactor = Number(document.getElementById('landFactor').value)
    const capacityFactor = Number(document.getElementById('capacityFactor').value)

    if (!capacityMw || !landFactor || !capacityFactor) return

    const landRequired = capacityMw * landFactor
    const annualGeneration = capacityMw * (capacityFactor / 100) * 24 * 365

    document.getElementById('landRequired').textContent = landRequired.toFixed(1)
    document.getElementById('annualGeneration').textContent = annualGeneration.toFixed(1)
  })
}

const enquiryForm = document.getElementById('enquiryForm')
if (enquiryForm) {
  enquiryForm.addEventListener('submit', async (event) => {
    event.preventDefault()
    const formNote = document.getElementById('formNote')
    if (!formNote) return

    formNote.textContent = 'Sending your enquiry...'
    formNote.className = 'form-note'
    formNote.style.display = 'block'

    const payload = {
      name: document.getElementById('name')?.value || '',
      email: document.getElementById('email')?.value || '',
      phone: document.getElementById('phone')?.value || '',
      message: document.getElementById('message')?.value || ''
    }

    try {
      const endpoint = enquiryForm.getAttribute('data-endpoint') || '/api/enquiry'
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      if (!response.ok) throw new Error('Failed request')

      formNote.textContent = 'Thanks! Your enquiry has been sent successfully.'
      formNote.className = 'form-note success'
      enquiryForm.reset()
    } catch (error) {
      formNote.textContent = 'Unable to send right now. Please email info@solarenergy.com.'
      formNote.className = 'form-note error'
    }

    setTimeout(() => {
      formNote.style.display = 'none'
    }, 5000)
  })
}
