import React, { useState } from 'react';

function ImageCard({
  imageId,
  imageUrl,
  title,
  description,
  isLiked,
  onToggleLike,
  animationIndex,
}) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const pointerX = (event.clientX - rect.left) / rect.width;
    const pointerY = (event.clientY - rect.top) / rect.height;

    const rotateY = (pointerX - 0.5) * 10;
    const rotateX = (0.5 - pointerY) * 10;

    setTilt({ x: rotateX, y: rotateY });
  };

  const resetTilt = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <article
      className="image-card"
      style={{
        '--card-index': animationIndex,
        '--rotate-x': `${tilt.x.toFixed(2)}deg`,
        '--rotate-y': `${tilt.y.toFixed(2)}deg`,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
    >
      <img src={imageUrl} alt={title} className="image-card__image" loading="lazy" />
      <button
        type="button"
        className={`image-card__like-button ${isLiked ? 'is-liked' : ''}`}
        aria-label={isLiked ? `Remove ${title} from favorites` : `Add ${title} to favorites`}
        onClick={() => onToggleLike(imageId)}
      >
        <span aria-hidden="true">❤</span>
      </button>
      <div className="image-card__content">
        <h2 className="image-card__title">{title}</h2>
        <p className="image-card__description">{description}</p>
      </div>
    </article>
  );
}

export default ImageCard;
