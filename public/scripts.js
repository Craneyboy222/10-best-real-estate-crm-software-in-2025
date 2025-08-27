/* JavaScript */
const apiUrl = 'https://api.example.com';

async function fetchCRMs() {
  try {
    const response = await fetch(`${apiUrl}/crms`);
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    const data = await response.json();
    displayCRMs(data);
  } catch (error) {
    console.error('Fetching CRMs failed:', error);
  }
}

function displayCRMs(crms) {
  const crmList = document.querySelector('.crm-list');
  crmList.innerHTML = '';
  crms.forEach(crm => {
    const crmItem = document.createElement('div');
    crmItem.className = 'crm-item';
    crmItem.innerHTML = `<h3>${crm.name}</h3><p>${crm.features}</p><p>Rating: ${crm.rating}</p>`;
    crmList.appendChild(crmItem);
  });
}

document.addEventListener('DOMContentLoaded', fetchCRMs);
