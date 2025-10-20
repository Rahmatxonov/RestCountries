const countries = document.querySelector('.countries');
let myData = [];
let pagination = document.createElement('div');
pagination.classList.add('pagination');
let currentPage = 1;
let pageData = 25;

async function getCountry(url) {
  try {
    const response = await fetch(url);
    const data = await response.json();
    // console.log(data);
    myData = data;
    renderCountries(myData);
  } catch (error) {
    console.log(error);
  }
}

getCountry(
  'https://restcountries.com/v3.1/all?fields=name,capital,flags,region,population,area,languages,currencies,timezones,borders'
);

const loader = document.querySelector('.loader');
function renderCountries(data) {
  countries.innerHTML = '';
  loader.style.display = 'block';
  const fragment = new DocumentFragment();

  if (data.length === 0) {
    loader.style.display = 'none';
    countries.innerHTML = `<p class='not-found'>Kechirasiz siz qidirgan davlat topilmadi</p>`;
    pagination.innerHTML = '';
  }

  // pagination

  const start = (currentPage - 1) * pageData;
  const end = start + pageData;
  const paginationData = data.slice(start, end);

  paginationData.forEach((item) => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.addEventListener('click', () => {
      localStorage.setItem('selectedCountry', JSON.stringify(item));
      window.location.href = 'html/deteils.html';
    });
    const img = document.createElement('img');
    img.classList.add('img');
    img.src = item.flags.png;
    img.alt = item.flags.alt;
    const info = document.createElement('div');
    info.classList.add('info');
    const title = document.createElement('h2');
    title.classList.add('title');
    title.textContent = `Name: ${item.name.common}`;

    fragment.appendChild(img);
    fragment.appendChild(info);
    info.append(title);
    card.appendChild(fragment);
    countries.append(card);
  });

  loader.style.display = 'none';
  renderPagination(data.length);
  document.body.appendChild(pagination);
}

function renderPagination(totalItem) {
  pagination.innerHTML = '';
  const totalPage = Math.ceil(totalItem / pageData);

  const oldingaBtn = document.createElement('button');
  oldingaBtn.textContent = 'Oldinga';
  oldingaBtn.classList.add('oldingaBtn');
  oldingaBtn.addEventListener('click', () => {
    console.log('oldinga');

    if (currentPage < totalPage) {
      currentPage++;
      renderCountries(myData);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  const orqagaBtn = document.createElement('button');
  orqagaBtn.textContent = 'Orqaga';
  orqagaBtn.classList.add('orqagaBtn');
  orqagaBtn.addEventListener('click', () => {
    if (currentPage > 1) {
      currentPage--;
      renderCountries(myData);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  const info = document.createElement('span');
  info.textContent = `Page ${currentPage} of ${totalPage}`;

  pagination.appendChild(orqagaBtn);
  pagination.appendChild(info);
  pagination.appendChild(oldingaBtn);
}

// search

const form = document.querySelector('form');
const searchBtn = document.querySelector('.btn');
const searchInput = document.getElementById('search');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const searchValue = searchInput.value.trim().toLowerCase();

  if (!searchValue) {
    renderCountries(myData);
  }

  try {
    const response = await fetch(
      `https://restcountries.com/v3.1/name/${searchValue}`
    );
    const searchData = await response.json();
    renderCountries(searchData);
  } catch (error) {
    console.log(error.message);
  }
});
// searchInput.addEventListener('input', () => {
//   countries.innerHTML = '';
//   const value = searchInput.value.toLowerCase().trim();

//   const filtered = myData.filter((a) =>
//     a.name.common.toLowerCase().includes(value)
//   );
//   renderCountries(filtered);
// });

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

// sorted

const sortedData = document.querySelector('.sort-btn');

sortedData.addEventListener('click', () => {
  const sorted = myData.sort((a, b) => {
    if (a.name.common < b.name.common) {
      return -1;
    } else if (a.name.common > b.name.common) {
      return 1;
    } else {
      return 0;
    }
  });
  renderCountries(sorted);
});

// filter data

const filterData = document.getElementById('region-filter');

filterData.addEventListener('change', () => {
  const filterValue = filterData.value;

  if (filterValue == '') {
    renderCountries(myData);
  } else {
    const regionValue = filterValue
      ? myData.filter((a) => a.region === filterValue)
      : renderCountries();

    renderCountries(regionValue);
  }
});
