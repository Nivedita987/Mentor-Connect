'use strict';



/**
 * add event on element
 */

const addEventOnElem = function (elem, type, callback) {
  if (elem.length > 1) {
    for (let i = 0; i < elem.length; i++) {
      elem[i].addEventListener(type, callback);
    }
  } else {
    elem.addEventListener(type, callback);
  }
}



/**
 * navbar toggle
 */

const navbar = document.querySelector("[data-navbar]");
const navTogglers = document.querySelectorAll("[data-nav-toggler]");
const navLinks = document.querySelectorAll("[data-nav-link]");
const overlay = document.querySelector("[data-overlay]");

const toggleNavbar = function () {
  navbar.classList.toggle("active");
  overlay.classList.toggle("active");
}

addEventOnElem(navTogglers, "click", toggleNavbar);

const closeNavbar = function () {
  navbar.classList.remove("active");
  overlay.classList.remove("active");
}

addEventOnElem(navLinks, "click", closeNavbar);



/**
 * header active when scroll down to 100px
 */

const header = document.querySelector("[data-header]");
const backTopBtn = document.querySelector("[data-back-top-btn]");

const activeElem = function () {
  if (window.scrollY > 100) {
    header.classList.add("active");
    backTopBtn.classList.add("active");
  } else {
    header.classList.remove("active");
    backTopBtn.classList.remove("active");
  }
}

addEventOnElem(window, "scroll", activeElem);

// Search toggle button

const toggleSearch = (search, button) =>{
  const searchBar = document.getElementById(search),
        searchButton = document.getElementById(button)

  searchButton.addEventListener('click', () =>{
      // We add the show-search class, so that the search bar expands
      searchBar.classList.toggle('show-search')
  })
}
toggleSearch('search-bar', 'search-button')


// // blog section code 
//   // Your GNews API Key
//   const apiKey = 'e194c120aaeef6580a21d19d0a7b8bea';

//   // URL to fetch trending technology news
//   const apiUrl = `https://gnews.io/api/v4/top-headlines?topic=technology&lang=en&token=${apiKey}`;

//   // Store all articles globally
//   let articles = [];

//   // Function to fetch and display articles
//   async function fetchTrendingArticles() {
//     try {
//       const response = await fetch(apiUrl);
//       const data = await response.json();

//       // Store fetched articles in the global variable
//       articles = data.articles;

//       // Display the first 3 articles
//       displayArticles(3);

//       // If more than 3 articles, show "View More Blogs" button
//       if (articles.length > 3) {
//         document.getElementById('view-more-btn').style.display = 'block';
//       }

//     } catch (error) {
//       console.error('Error fetching the articles:', error);
//     }
//   }

//   // Function to display a certain number of articles
//   function displayArticles(count) {
//     const blogList = document.getElementById('blog-list');

//     // Clear any existing content
//     blogList.innerHTML = '';

//     // Loop through the specified number of articles and inject into HTML
//     articles.slice(0, count).forEach(article => {
//       const blogItem = `
//         <li>
//           <div class="blog-card">
//             <figure class="card-banner img-holder has-after" style="--width: 370; --height: 370;">
//               <img src="${article.image}" width="370" height="370" loading="lazy"
//                    alt="${article.title}" class="img-cover">
//             </figure>
//             <div class="card-content">
//               <a href="${article.url}" class="card-btn" aria-label="read more" target="_blank">
//                 <ion-icon name="arrow-forward-outline" aria-hidden="true"></ion-icon>
//               </a>
//               <a href="${article.source.url}" class="card-subtitle" target="_blank">${article.source.name}</a>
//               <h3 class="h3">
//                 <a href="${article.url}" class="card-title" target="_blank">${article.title}</a>
//               </h3>
//               <ul class="card-meta-list">
//                 <li class="card-meta-item">
//                   <ion-icon name="calendar-outline" aria-hidden="true"></ion-icon>
//                   <span class="span">${new Date(article.publishedAt).toLocaleDateString()}</span>
//                 </li>
//                 <li class="card-meta-item">
//                   <ion-icon name="chatbubbles-outline" aria-hidden="true"></ion-icon>
//                   <span class="span">Comments: N/A</span>
//                 </li>
//               </ul>
//               <p class="card-text">
//                 ${article.description || 'No description available.'}
//               </p>
//             </div>
//           </div>
//         </li>`;
//       blogList.innerHTML += blogItem;
//     });
//   }

//   // Event listener for the "View More Blogs" button
//   document.getElementById('view-more-btn').addEventListener('click', () => {
//     // Show all the remaining articles
//     displayArticles(articles.length);
    
//     // Hide the "View More Blogs" button after all articles are shown
//     document.getElementById('view-more-btn').style.display = 'none';
//   });

//   // Fetch the articles when the page loads
//   window.onload = fetchTrendingArticles;

