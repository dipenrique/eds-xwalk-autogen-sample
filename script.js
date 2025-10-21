// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }));
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Crosswalk Tool Functionality
const crosswalkData = {
    'sif-qti': [
        { source: 'StudentPersonal', target: 'assessmentItem', description: 'Student information mapping' },
        { source: 'Assessment', target: 'assessmentTest', description: 'Assessment structure mapping' },
        { source: 'StudentScoreSet', target: 'assessmentResult', description: 'Score and result mapping' },
        { source: 'LearningResource', target: 'itemBody', description: 'Learning content mapping' }
    ],
    'sif-xapi': [
        { source: 'StudentPersonal', target: 'Actor', description: 'Student as learning actor' },
        { source: 'StudentActivityInfo', target: 'Activity', description: 'Learning activity mapping' },
        { source: 'StudentScoreSet', target: 'Result', description: 'Performance result mapping' },
        { source: 'LearningResource', target: 'Activity Definition', description: 'Resource to activity mapping' }
    ],
    'sif-ceds': [
        { source: 'StudentPersonal', target: 'Person', description: 'Student demographic data' },
        { source: 'SchoolInfo', target: 'Organization', description: 'School organization mapping' },
        { source: 'StudentSchoolEnrollment', target: 'PersonEnrollment', description: 'Enrollment information' },
        { source: 'StudentGrade', target: 'AssessmentResult', description: 'Academic performance data' }
    ],
    'qti-sif': [
        { source: 'assessmentItem', target: 'StudentPersonal', description: 'Assessment item to student mapping' },
        { source: 'assessmentTest', target: 'Assessment', description: 'Test structure mapping' },
        { source: 'assessmentResult', target: 'StudentScoreSet', description: 'Result to score mapping' },
        { source: 'itemBody', target: 'LearningResource', description: 'Content to resource mapping' }
    ],
    'qti-xapi': [
        { source: 'assessmentItem', target: 'Activity', description: 'Question as learning activity' },
        { source: 'assessmentTest', target: 'Activity', description: 'Test as compound activity' },
        { source: 'assessmentResult', target: 'Result', description: 'Assessment outcome mapping' },
        { source: 'responseDeclaration', target: 'Result Extensions', description: 'Response data mapping' }
    ],
    'qti-ceds': [
        { source: 'assessmentItem', target: 'AssessmentItem', description: 'Direct assessment item mapping' },
        { source: 'assessmentTest', target: 'Assessment', description: 'Test to assessment mapping' },
        { source: 'assessmentResult', target: 'AssessmentResult', description: 'Result data mapping' },
        { source: 'itemBody', target: 'AssessmentItemCharacteristic', description: 'Item content mapping' }
    ],
    'xapi-sif': [
        { source: 'Actor', target: 'StudentPersonal', description: 'Learning actor to student' },
        { source: 'Activity', target: 'StudentActivityInfo', description: 'xAPI activity to SIF activity' },
        { source: 'Result', target: 'StudentScoreSet', description: 'Learning result to score' },
        { source: 'Statement', target: 'StudentDataTransferNote', description: 'Learning statement mapping' }
    ],
    'xapi-qti': [
        { source: 'Activity', target: 'assessmentItem', description: 'Learning activity to assessment item' },
        { source: 'Result', target: 'assessmentResult', description: 'xAPI result to QTI result' },
        { source: 'Actor', target: 'testTaker', description: 'Learning actor to test taker' },
        { source: 'Context', target: 'testSession', description: 'Learning context mapping' }
    ],
    'xapi-ceds': [
        { source: 'Actor', target: 'Person', description: 'Learning actor to person' },
        { source: 'Activity', target: 'LearningActivity', description: 'xAPI to CEDS activity' },
        { source: 'Result', target: 'AssessmentResult', description: 'Learning outcome mapping' },
        { source: 'Statement', target: 'LearningStandardDocument', description: 'Learning evidence mapping' }
    ],
    'ceds-sif': [
        { source: 'Person', target: 'StudentPersonal', description: 'Person to student mapping' },
        { source: 'Organization', target: 'SchoolInfo', description: 'Organization to school mapping' },
        { source: 'PersonEnrollment', target: 'StudentSchoolEnrollment', description: 'Enrollment data mapping' },
        { source: 'AssessmentResult', target: 'StudentGrade', description: 'Assessment to grade mapping' }
    ],
    'ceds-qti': [
        { source: 'AssessmentItem', target: 'assessmentItem', description: 'CEDS to QTI assessment item' },
        { source: 'Assessment', target: 'assessmentTest', description: 'Assessment to test mapping' },
        { source: 'AssessmentResult', target: 'assessmentResult', description: 'Result data mapping' },
        { source: 'AssessmentItemCharacteristic', target: 'itemBody', description: 'Item characteristics mapping' }
    ],
    'ceds-xapi': [
        { source: 'Person', target: 'Actor', description: 'Person to learning actor' },
        { source: 'LearningActivity', target: 'Activity', description: 'CEDS to xAPI activity' },
        { source: 'AssessmentResult', target: 'Result', description: 'Assessment outcome mapping' },
        { source: 'LearningStandardDocument', target: 'Statement', description: 'Standard to statement mapping' }
    ]
};

document.getElementById('generate-crosswalk').addEventListener('click', function() {
    const sourceStandard = document.getElementById('source-standard').value;
    const targetStandard = document.getElementById('target-standard').value;
    const resultsContainer = document.getElementById('crosswalk-results');

    if (!sourceStandard || !targetStandard) {
        resultsContainer.innerHTML = `
            <div class="results-placeholder">
                <i class="fas fa-exclamation-triangle"></i>
                <p>Please select both source and target standards</p>
            </div>
        `;
        return;
    }

    if (sourceStandard === targetStandard) {
        resultsContainer.innerHTML = `
            <div class="results-placeholder">
                <i class="fas fa-info-circle"></i>
                <p>Source and target standards cannot be the same</p>
            </div>
        `;
        return;
    }

    const crosswalkKey = `${sourceStandard}-${targetStandard}`;
    const mappings = crosswalkData[crosswalkKey];

    if (mappings) {
        let tableHTML = `
            <table class="crosswalk-table">
                <thead>
                    <tr>
                        <th>${sourceStandard.toUpperCase()} Element</th>
                        <th>${targetStandard.toUpperCase()} Element</th>
                        <th>Mapping Description</th>
                    </tr>
                </thead>
                <tbody>
        `;

        mappings.forEach(mapping => {
            tableHTML += `
                <tr>
                    <td><strong>${mapping.source}</strong></td>
                    <td><strong>${mapping.target}</strong></td>
                    <td>${mapping.description}</td>
                </tr>
            `;
        });

        tableHTML += `
                </tbody>
            </table>
        `;

        resultsContainer.innerHTML = tableHTML;
    } else {
        resultsContainer.innerHTML = `
            <div class="results-placeholder">
                <i class="fas fa-search"></i>
                <p>Crosswalk mapping for ${sourceStandard.toUpperCase()} to ${targetStandard.toUpperCase()} is not available yet</p>
            </div>
        `;
    }
});

// Contact Form Handling
document.querySelector('.contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(this);
    const name = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    const message = this.querySelector('textarea').value;

    // Simple validation
    if (!name || !email || !message) {
        alert('Please fill in all fields');
        return;
    }

    // Simulate form submission
    const submitButton = this.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    
    submitButton.textContent = 'Sending...';
    submitButton.disabled = true;

    setTimeout(() => {
        alert('Thank you for your message! We will get back to you soon.');
        this.reset();
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }, 2000);
});

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    const animateElements = document.querySelectorAll('.about-card, .standard-card, .resource-card');
    animateElements.forEach(el => observer.observe(el));
});

// Header background change on scroll
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
    }
});

// Navbar active link highlighting
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Add loading state for crosswalk generation
function showLoadingState() {
    const resultsContainer = document.getElementById('crosswalk-results');
    resultsContainer.innerHTML = `
        <div class="results-placeholder">
            <i class="fas fa-spinner fa-spin"></i>
            <p>Generating crosswalk mapping...</p>
        </div>
    `;
}

// Enhanced crosswalk generation with loading state
document.getElementById('generate-crosswalk').addEventListener('click', function() {
    const sourceStandard = document.getElementById('source-standard').value;
    const targetStandard = document.getElementById('target-standard').value;
    
    if (!sourceStandard || !targetStandard) {
        return;
    }
    
    if (sourceStandard === targetStandard) {
        return;
    }
    
    // Show loading state
    showLoadingState();
    
    // Simulate API call delay
    setTimeout(() => {
        const crosswalkKey = `${sourceStandard}-${targetStandard}`;
        const mappings = crosswalkData[crosswalkKey];
        const resultsContainer = document.getElementById('crosswalk-results');

        if (mappings) {
            let tableHTML = `
                <table class="crosswalk-table">
                    <thead>
                        <tr>
                            <th>${sourceStandard.toUpperCase()} Element</th>
                            <th>${targetStandard.toUpperCase()} Element</th>
                            <th>Mapping Description</th>
                        </tr>
                    </thead>
                    <tbody>
            `;

            mappings.forEach(mapping => {
                tableHTML += `
                    <tr>
                        <td><strong>${mapping.source}</strong></td>
                        <td><strong>${mapping.target}</strong></td>
                        <td>${mapping.description}</td>
                    </tr>
                `;
            });

            tableHTML += `
                    </tbody>
                </table>
            `;

            resultsContainer.innerHTML = tableHTML;
        } else {
            resultsContainer.innerHTML = `
                <div class="results-placeholder">
                    <i class="fas fa-search"></i>
                    <p>Crosswalk mapping for ${sourceStandard.toUpperCase()} to ${targetStandard.toUpperCase()} is not available yet</p>
                </div>
            `;
        }
    }, 1500);
});
