export default function decorate(block) {
  const standards = [...block.children];
  
  // Create standards grid container
  const standardsGrid = document.createElement('div');
  standardsGrid.classList.add('standards-grid');
  
  standards.forEach((standard) => {
    const standardElement = document.createElement('div');
    standardElement.classList.add('standard-card');
    
    // Get standard content
    const [logo, title, description] = standard.children;
    
    // Create standard logo
    if (logo) {
      const standardLogo = document.createElement('div');
      standardLogo.classList.add('standard-logo');
      standardLogo.innerHTML = logo.innerHTML;
      standardElement.appendChild(standardLogo);
    }
    
    // Create standard title
    if (title) {
      const standardTitle = document.createElement('h3');
      standardTitle.textContent = title.textContent;
      standardElement.appendChild(standardTitle);
    }
    
    // Create standard description
    if (description) {
      const standardDesc = document.createElement('p');
      standardDesc.textContent = description.textContent;
      standardElement.appendChild(standardDesc);
    }
    
    standardsGrid.appendChild(standardElement);
  });
  
  // Clear block and add new structure
  block.textContent = '';
  block.appendChild(standardsGrid);
}
