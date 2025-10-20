const country = JSON.parse(localStorage.getItem('selectedCountry'));
console.log(country);

const details = document.querySelector('.details');
const backButton = document.querySelector('.back');

backButton.addEventListener('click', () => {
  window.location.href = '/';
});

if (country) {
  const currencies = country.currencies
    ? Object.values(country.currencies)
        .map((cur) => cur.name)
        .join(', ')
    : 'No currency data';

  const languages = country.languages
    ? Object.values(country.languages).join(', ')
    : 'No languages data';

  const borders = country.borders ? country.borders : [];

  details.innerHTML = `
    <div class="details-card">
      <img src="${country.flags.png}" alt="${country.flags.alt}" class="flag" />
      <div class="info">
        <h2>${country.name.common}</h2>
        <p><strong>Official name:</strong> ${country.name.official || 'N/A'}</p>
        <p><strong>Region:</strong> ${country.region || 'N/A'}</p>
        <p><strong>Capital:</strong> ${
          country.capital ? country.capital.join(', ') : 'N/A'
        }</p>
        <p><strong>Population:</strong> ${country.population}</p>
        <p><strong>Area:</strong> ${country.area} km²</p>
        <p><strong>Timezones:</strong> ${
          country.timezones ? country.timezones.join(', ') : 'N/A'
        }</p>
        <p><strong>Languages:</strong> ${languages}</p>
        <p><strong>Currencies:</strong> ${currencies}</p>

        <div class="borders">
          <strong>Borders:</strong>
          <div class="borders-list">
            ${
              borders.length > 0
                ? borders
                    .map((b) => `<button class="border-btn">${b}</button>`)
                    .join('')
                : 'No border countries'
            }
          </div>
        </div>
      </div>
    </div>
  `;

  const borderButtons = document.querySelectorAll('.border-btn');
  borderButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const response = await fetch(
        `https://restcountries.com/v3.1/alpha/${btn.textContent}`
      );
      const [data] = await response.json();
      localStorage.setItem('selectedCountry', JSON.stringify(data));
      window.location.reload();
    });
  });
}

// dark mode
const dark = document.getElementById('dark');
const light = document.getElementById('light');
const body = document.querySelector('body');
body.classList.add('body');

light.addEventListener('click', () => {
  console.log('clicked');
  dark.style.display = 'block';
  light.style.display = 'none';
  body.classList.add('body');
});

dark.addEventListener('click', () => {
  console.log('clicked');
  dark.style.display = 'none';
  light.style.display = 'block';
  body.classList.remove('body');
});
