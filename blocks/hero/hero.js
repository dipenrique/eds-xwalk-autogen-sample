export default function decorate(block) {
  const [pic, info] = block.children;
  
  // Create hero container
  const heroContainer = document.createElement('div');
  heroContainer.classList.add('hero-container');
  
  // Create hero content section
  const heroContent = document.createElement('div');
  heroContent.classList.add('hero-content');
  
  // Move info content to hero content
  if (info) {
    heroContent.innerHTML = info.innerHTML;
    
    // Add proper classes to elements
    const title = heroContent.querySelector('h1');
    if (title) title.classList.add('hero-title');
    
    const subtitle = heroContent.querySelector('p');
    if (subtitle) subtitle.classList.add('hero-subtitle');
    
    // Create buttons container for links
    const links = heroContent.querySelectorAll('a');
    if (links.length > 0) {
      const buttonsContainer = document.createElement('div');
      buttonsContainer.classList.add('hero-buttons');
      
      links.forEach((link, index) => {
        link.classList.add('btn');
        if (index === 0) {
          link.classList.add('btn-primary');
        } else {
          link.classList.add('btn-secondary');
        }
        buttonsContainer.appendChild(link);
      });
      
      heroContent.appendChild(buttonsContainer);
    }
  }
  
  // Create hero image section
  const heroImage = document.createElement('div');
  heroImage.classList.add('hero-image');
  
  if (pic) {
    heroImage.innerHTML = pic.innerHTML;
  }
  
  // Append sections to container
  heroContainer.appendChild(heroContent);
  heroContainer.appendChild(heroImage);
  
  // Clear block and add new structure
  block.textContent = '';
  block.appendChild(heroContainer);
}
