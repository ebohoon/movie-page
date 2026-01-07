const API_KEY = 'bfd0cdb49239b2a2d1e0186c726ef3f7';
const API_URL = 'https://api.themoviedb.org/3/movie/now_playing';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

const moviesGrid = document.getElementById('moviesGrid');
const loading = document.getElementById('loading');
const errorDiv = document.getElementById('error');

// 영화 데이터 가져오기
async function fetchMovies() {
    try {
        loading.style.display = 'block';
        errorDiv.style.display = 'none';

        const response = await fetch(`${API_URL}?api_key=${API_KEY}&language=ko-KR&page=1`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        
        if (data.results && data.results.length > 0) {
            displayMovies(data.results);
        } else {
            throw new Error('영화 데이터를 찾을 수 없습니다.');
        }
    } catch (error) {
        console.error('영화 데이터를 가져오는 중 오류 발생:', error);
        errorDiv.textContent = `오류 발생: ${error.message}`;
        errorDiv.style.display = 'block';
    } finally {
        loading.style.display = 'none';
    }
}

// 영화 카드 표시
function displayMovies(movies) {
    moviesGrid.innerHTML = '';

    movies.forEach(movie => {
        const movieCard = createMovieCard(movie);
        moviesGrid.appendChild(movieCard);
    });
}

// 영화 카드 생성
function createMovieCard(movie) {
    const card = document.createElement('div');
    card.className = 'movie-card';

    const posterPath = movie.poster_path 
        ? `${IMAGE_BASE_URL}${movie.poster_path}`
        : 'https://via.placeholder.com/500x750/2f2f2f/ffffff?text=No+Image';

    const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A';

    card.innerHTML = `
        <img src="${posterPath}" alt="${movie.title}" class="movie-poster" 
             onerror="this.src='https://via.placeholder.com/500x750/2f2f2f/ffffff?text=No+Image'">
        <div class="movie-info">
            <h3 class="movie-title">${movie.title}</h3>
            <div class="movie-rating">
                <span class="star">★</span>
                <span>${rating}</span>
            </div>
        </div>
    `;

    // 카드 클릭 시 상세 정보 표시 (선택사항)
    card.addEventListener('click', () => {
        console.log('영화 선택:', movie.title);
        // 여기에 상세 페이지로 이동하거나 모달을 띄우는 로직을 추가할 수 있습니다
    });

    return card;
}

// 페이지 로드 시 영화 데이터 가져오기
document.addEventListener('DOMContentLoaded', () => {
    fetchMovies();
});

