export default function decorate(block) {
  const cards = [...block.children];
  
  // Create cards grid container
  const cardsGrid = document.createElement('div');
  cardsGrid.classList.add('cards-grid');
  
  cards.forEach((card) => {
    const cardElement = document.createElement('div');
    cardElement.classList.add('card');
    
    // Get card content
    const [icon, title, description] = card.children;
    
    // Create card icon
    if (icon) {
      const cardIcon = document.createElement('div');
      cardIcon.classList.add('card-icon');
      cardIcon.innerHTML = icon.innerHTML;
      cardElement.appendChild(cardIcon);
    }
    
    // Create card title
    if (title) {
      const cardTitle = document.createElement('h3');
      cardTitle.textContent = title.textContent;
      cardElement.appendChild(cardTitle);
    }
    
    // Create card description
    if (description) {
      const cardDesc = document.createElement('p');
      cardDesc.textContent = description.textContent;
      cardElement.appendChild(cardDesc);
    }
    
    cardsGrid.appendChild(cardElement);
  });
  
  // Clear block and add new structure
  block.textContent = '';
  block.appendChild(cardsGrid);
}
