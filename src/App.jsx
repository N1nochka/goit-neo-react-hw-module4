import React, { useState, useEffect } from 'react';
import axios from 'axios';
import SearchBar from './components/SearchBar/SearchBar.jsx';
import ImageGallery from './components/ImageGallery/ImageGallery.jsx';
import Loader from './components/Loader/Loader.jsx';
import ErrorMessage from './components/ErrorMessage/ErrorMessage.jsx';
import LoadMoreBtn from './components/LoadMoreBtn/LoadMoreBtn.jsx';
import ImageModal from './components/ImageModal/ImageModal.jsx';
import './App.css';

const ACCESS_KEY = '4ajogw8pQjmL_XEDS5U2zkysSHtF9qxpi-Ex_4q9GIE';

const App = () => {
  const [images, setImages] = useState([]);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    if (!query) return;

    const fetchImages = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await axios.get('https://api.unsplash.com/search/photos', {
          params: {
            query,
            page,
            per_page: 12,
            orientation: 'landscape',
          },
          headers: { Authorization: `Client-ID ${ACCESS_KEY}` },
        });

        const data = response.data;
        setImages(prev => (page === 1 ? data.results : [...prev, ...data.results]));
      } catch (err) {
        console.error(err.response || err);
        setError('Что-то пошло не так. Попробуйте еще раз.');
      } finally {
        setLoading(false);
      }
    };

    fetchImages();
  }, [query, page]);

  const handleSearch = searchQuery => {
    setQuery(searchQuery);
    setPage(1);
    setImages([]);
  };

  const handleLoadMore = () => setPage(prev => prev + 1);

  const openModal = image => setSelectedImage(image);
  const closeModal = () => setSelectedImage(null);

  return (
    <div className="app">
      <header className="header">
        <SearchBar onSubmit={handleSearch} />

        {loading && page === 1 && (
          <div className="loader-wrapper">
            <Loader />
          </div>
        )}
      </header>

      {error && <ErrorMessage message={error} />}
      <ImageGallery images={images} onImageClick={openModal} />

      {images.length > 0 && (
        <div className="load-more-wrapper">
          {!loading && <LoadMoreBtn onClick={handleLoadMore} />}
          {loading && page > 1 && <Loader />} 
        </div>
      )}

      {selectedImage && <ImageModal image={selectedImage} onClose={closeModal} />}
    </div>
  );
};

export default App;
