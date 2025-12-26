import React, { useState } from 'react';
import { FiSearch } from 'react-icons/fi';
import toast, { Toaster } from 'react-hot-toast';
import css from './SearchBar.module.css';

const SearchBar = ({ onSubmit }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSubmit = e => {
    e.preventDefault();
    if (searchTerm.trim() === '') {
      toast.error('Введите текст для поиска');
      return;
    }
    onSubmit(searchTerm.trim());
    setSearchTerm('');
  };

  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />
      <form className={css.searchBar} onSubmit={handleSubmit}>
        <button type="button" className={css.searchButton} onClick={handleSubmit}>
          <FiSearch />
        </button>
        <input
          id="search-input"
          name="search"
          className={css.input}
          type="text"
          autoComplete="off"
          autoFocus
          placeholder="Search images and photos"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
      </form>
    </>
  );
};

export default SearchBar;
