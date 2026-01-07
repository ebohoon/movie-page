const API_KEY = 'bfd0cdb49239b2a2d1e0186c726ef3f7';
const API_BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

// 그리드 요소들
const nowPlayingGrid = document.getElementById('nowPlayingGrid');
const popularGrid = document.getElementById('popularGrid');
const latestGrid = document.getElementById('latestGrid');
const topRatedGrid = document.getElementById('topRatedGrid');
const searchGrid = document.getElementById('searchGrid');

// 검색 관련
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const searchResults = document.getElementById('searchResults');

// 모달 관련
const movieModal = document.getElementById('movieModal');
const modalBody = document.getElementById('modalBody');
const closeModal = document.querySelector('.close');

// 영화 데이터 가져오기 (범용 함수)
async function fetchMovies(endpoint, gridElement, loadingElement, errorElement) {
    try {
        loadingElement.style.display = 'block';
        errorElement.style.display = 'none';

        const response = await fetch(`${API_BASE_URL}${endpoint}?api_key=${API_KEY}&language=ko-KR&page=1`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        
        if (data.results && data.results.length > 0) {
            displayMovies(data.results, gridElement);
        } else {
            throw new Error('영화 데이터를 찾을 수 없습니다.');
        }
    } catch (error) {
        console.error('영화 데이터를 가져오는 중 오류 발생:', error);
        errorElement.textContent = `오류 발생: ${error.message}`;
        errorElement.style.display = 'block';
    } finally {
        loadingElement.style.display = 'none';
    }
}

// 영화 카드 표시
function displayMovies(movies, gridElement) {
    gridElement.innerHTML = '';

    movies.forEach(movie => {
        const movieCard = createMovieCard(movie);
        gridElement.appendChild(movieCard);
    });
}

// 검색 기능
async function searchMovies(query) {
    if (!query.trim()) {
        alert('검색어를 입력해주세요.');
        return;
    }

    try {
        const loadingSearch = document.getElementById('loadingSearch');
        const errorSearch = document.getElementById('errorSearch');
        
        loadingSearch.style.display = 'block';
        errorSearch.style.display = 'none';
        searchResults.style.display = 'block';

        // 검색 결과로 스크롤
        searchResults.scrollIntoView({ behavior: 'smooth' });

        const response = await fetch(
            `${API_BASE_URL}/search/movie?api_key=${API_KEY}&language=ko-KR&query=${encodeURIComponent(query)}&page=1`
        );
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        
        if (data.results && data.results.length > 0) {
            displayMovies(data.results, searchGrid);
        } else {
            errorSearch.textContent = '검색 결과가 없습니다.';
            errorSearch.style.display = 'block';
            searchGrid.innerHTML = '';
        }
    } catch (error) {
        console.error('검색 중 오류 발생:', error);
        document.getElementById('errorSearch').textContent = `오류 발생: ${error.message}`;
        document.getElementById('errorSearch').style.display = 'block';
    } finally {
        document.getElementById('loadingSearch').style.display = 'none';
    }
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

    // 카드 클릭 시 상세 정보 표시
    card.addEventListener('click', () => {
        showMovieDetails(movie.id);
    });

    return card;
}

// 영화 상세 정보 가져오기
async function showMovieDetails(movieId) {
    try {
        const response = await fetch(
            `${API_BASE_URL}/movie/${movieId}?api_key=${API_KEY}&language=ko-KR`
        );
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const movie = await response.json();
        displayMovieModal(movie);
    } catch (error) {
        console.error('영화 상세 정보를 가져오는 중 오류 발생:', error);
        alert('영화 상세 정보를 불러올 수 없습니다.');
    }
}

// 모달에 영화 상세 정보 표시
function displayMovieModal(movie) {
    const posterPath = movie.poster_path 
        ? `${IMAGE_BASE_URL}${movie.poster_path}`
        : 'https://via.placeholder.com/500x750/2f2f2f/ffffff?text=No+Image';

    const releaseDate = movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A';
    const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A';
    const genres = movie.genres ? movie.genres.map(g => g.name).join(', ') : 'N/A';
    const runtime = movie.runtime ? `${movie.runtime}분` : 'N/A';

    modalBody.innerHTML = `
        <div class="movie-detail">
            <div class="movie-detail-poster">
                <img src="${posterPath}" alt="${movie.title}" 
                     onerror="this.src='https://via.placeholder.com/500x750/2f2f2f/ffffff?text=No+Image'">
            </div>
            <div class="movie-detail-info">
                <h2 class="movie-detail-title">${movie.title}</h2>
                <div class="movie-detail-meta">
                    <span>${releaseDate}</span>
                    <span>${runtime}</span>
                    <span>${genres}</span>
                </div>
                <div class="movie-detail-rating">
                    <span class="star">★</span>
                    <span>${rating} / 10</span>
                </div>
                <p class="movie-detail-overview">${movie.overview || '줄거리 정보가 없습니다.'}</p>
            </div>
        </div>
    `;

    movieModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// 페이지 로드 시 모든 영화 데이터 가져오기
document.addEventListener('DOMContentLoaded', () => {
    // 현재 상영 중인 영화
    fetchMovies(
        '/movie/now_playing',
        nowPlayingGrid,
        document.getElementById('loading1'),
        document.getElementById('error1')
    );

    // 인기 영화
    fetchMovies(
        '/movie/popular',
        popularGrid,
        document.getElementById('loading2'),
        document.getElementById('error2')
    );

    // 최신 영화
    fetchMovies(
        '/movie/upcoming',
        latestGrid,
        document.getElementById('loading3'),
        document.getElementById('error3')
    );

    // 평점 높은 영화
    fetchMovies(
        '/movie/top_rated',
        topRatedGrid,
        document.getElementById('loading4'),
        document.getElementById('error4')
    );
});

// 검색 버튼 클릭 이벤트
searchBtn.addEventListener('click', () => {
    searchMovies(searchInput.value);
});

// 엔터 키로 검색
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchMovies(searchInput.value);
    }
});

// 모달 닫기
closeModal.addEventListener('click', () => {
    movieModal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

// 모달 외부 클릭 시 닫기
window.addEventListener('click', (e) => {
    if (e.target === movieModal) {
        movieModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

