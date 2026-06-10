// --- Workflow 1: Mobile Hamburger Menu ---
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    // Toggles the slide-in animation for mobile
    navLinks.classList.toggle('active');
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// --- Workflow 2: Scroll Animation for Skills ---
// We use IntersectionObserver to detect when skill bars are visible on screen
const skillBars = document.querySelectorAll('.progress-bar');

const observerOptions = {
    threshold: 0.5 // Trigger when 50% of the element is visible
};

const skillObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Get the target width from the data attribute and apply it
            const targetWidth = entry.target.getAttribute('data-progress');
            entry.target.style.width = targetWidth;
            observer.unobserve(entry.target); // Only animate once
        }
    });
}, observerOptions);

skillBars.forEach(bar => skillObserver.observe(bar));

// --- Workflow 3: Dynamic Modals for Projects & Experience ---
// A dictionary storing the data for your different cards
const modalData = {
    'exp-modal-1': {
        title: 'Consulting Intern @ RT-MSSU',
        body: 'Assisted the VC’s Office in strategic planning and academic workflow optimizations. Impact: Streamlined administrative reporting, improving efficiency by 20%.',
        link: ''
    },
    'exp-modal-2': {
        title: 'Business Analyst Intern @ Sapio Analytics',
        body: 'Handled complex datasets to derive business insights. Achievements: Delivered comprehensive market analysis reports guiding the Q3 product strategy.',
        link: ''
    },
    'proj-modal-1': {
        title: 'Smart India Hackathon Solution',
        body: 'National Runner-Up. Developed a predictive model using Python and SQL to solve [Insert Specific Problem]. Dataset: 50,000+ rows of government data.',
        link: 'https://github.com/yourusername/sih'
    },
    // Add other projects here...
};

const modal = document.getElementById('dynamic-modal');
const modalTitle = document.getElementById('modal-title');
const modalBody = document.getElementById('modal-body');
const modalLink = document.getElementById('modal-link');

function openModal(id) {
    const data = modalData[id] || { title: 'Coming Soon', body: 'Details are being updated.', link: '' };
    
    // Populate the modal with the specific data
    modalTitle.innerText = data.title;
    modalBody.innerText = data.body;
    
    if(data.link) {
        modalLink.style.display = 'inline-block';
        modalLink.href = data.link;
    } else {
        modalLink.style.display = 'none';
    }
    
    modal.style.display = 'block';
}

function closeModal() {
    modal.style.display = 'none';
}

// Close modal if user clicks outside of the modal content
window.onclick = function(event) {
    if (event.target === modal) {
        closeModal();
    }
}

// --- Workflow 4: Contact Form Validation Stub ---
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault(); // Prevent page reload
    
    // Here you would typically send data to a backend (e.g., via fetch API)
    // For now, we show a success message
    formMessage.style.display = 'block';
    formMessage.style.color = 'var(--primary)';
    formMessage.innerText = "Thank you! Your message has been sent successfully.";
    
    // Clear form
    contactForm.reset();
    
    // Hide message after 3 seconds
    setTimeout(() => { formMessage.style.display = 'none'; }, 3000);
});