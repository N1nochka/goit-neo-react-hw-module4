import React from 'react';
import ReactModal from 'react-modal';
import css from './ImageModal.module.css';

ReactModal.setAppElement('#root');

const ImageModal = ({ image, onClose }) => {
  return (
    <ReactModal
      isOpen={!!image}
      onRequestClose={onClose} 
      overlayClassName={css.overlay}
      className={css.content}
    >
      <img src={image.urls.regular} alt={image.alt_description} className={css.image} />
    </ReactModal>
  );
};

export default ImageModal;
