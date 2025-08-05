const apiKey = 'cc32909d72e846d3bf37cf1031b0f3a7';

async function getNews() {
  const category = document.getElementById('categoryInput').value.trim();
  const newsContainer = document.getElementById('newsContainer');
  newsContainer.innerHTML = ''; // Clear old news

  if (!category) {
    alert('Please enter a category.');
    return;
  }

  const url = `https://newsapi.org/v2/everything?q=apple&from=2025-06-29&to=2025-06-29&sortBy=popularity&apiKey=cc32909d72e846d3bf37cf1031b0f3a7`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.articles && data.articles.length > 0) {
      data.articles.forEach(article => {
        const card = document.createElement('div');
        card.className = 'news-card';
        card.innerHTML = `
          <h3>${article.title}</h3>
          <p>${article.description || 'No description available.'}</p>
          <a href="${article.url}" target="_blank">Read more</a>
        `;
        newsContainer.appendChild(card);
      });
    } else {
      newsContainer.innerHTML = '<p>No news found for this category.</p>';
    }
  } catch (error) {
    console.error('Error fetching news:', error);
    newsContainer.innerHTML = '<p>Error fetching news. Try again later.</p>';
  }
}
