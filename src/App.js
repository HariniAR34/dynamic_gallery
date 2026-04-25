import { useEffect, useMemo, useState } from 'react';
import './App.css';
import ImageCard from './components/ImageCard';
import images from './data/images';

const LIKED_IMAGES_KEY = 'gallery-liked-images';
const THEME_KEY = 'gallery-theme';

const readTheme = () => {
  const storedTheme = localStorage.getItem(THEME_KEY);
  return storedTheme === 'dark' ? 'dark' : 'light';
};

const readLikedImages = () => {
  const storedValue = localStorage.getItem(LIKED_IMAGES_KEY);

  if (!storedValue) {
    return [];
  }

  try {
    const parsedValue = JSON.parse(storedValue);
    return Array.isArray(parsedValue) ? parsedValue : [];
  } catch {
    return [];
  }
};

function App() {
  const [galleryImages, setGalleryImages] = useState(images);
  const [theme, setTheme] = useState(readTheme);
  const [likedImageIds, setLikedImageIds] = useState(readLikedImages);
  const [formData, setFormData] = useState({
    imageUrl: '',
    title: '',
    description: '',
  });

  const totalImages = galleryImages.length;
  const likedCount = likedImageIds.length;

  const likedIdSet = useMemo(() => new Set(likedImageIds), [likedImageIds]);

  useEffect(() => {
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(LIKED_IMAGES_KEY, JSON.stringify(likedImageIds));
  }, [likedImageIds]);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const toggleLike = (imageId) => {
    setLikedImageIds((prev) => {
      if (prev.includes(imageId)) {
        return prev.filter((id) => id !== imageId);
      }

      return [...prev, imageId];
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedTitle = formData.title.trim();
    const trimmedDescription = formData.description.trim();
    const trimmedImageUrl = formData.imageUrl.trim();

    if (!trimmedTitle || !trimmedDescription || !trimmedImageUrl) {
      return;
    }

    const newImage = {
      id: Date.now(),
      imageUrl: trimmedImageUrl,
      title: trimmedTitle,
      description: trimmedDescription,
    };

    setGalleryImages((prev) => [newImage, ...prev]);
    setFormData({ imageUrl: '', title: '', description: '' });
  };

  return (
    <>
      <main className={`gallery-app theme-${theme}`}>
        <header className="gallery-header">
          <div className="gallery-header__top">
            <span className="gallery-badge">{totalImages} Scenic Moments</span>
            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
            </button>
          </div>
          <h1>Dynamic Image Gallery</h1>
          <p>
            Explore a curated collection of beautiful places captured around the world.
          </p>
          <p className="liked-counter">Liked images: {likedCount}</p>
        </header>

        <section className="gallery-form-section" aria-label="Add a new image">
          <h2>Add New Image</h2>
          <form className="gallery-form" onSubmit={handleSubmit}>
            <input
              type="url"
              name="imageUrl"
              placeholder="Image URL"
              value={formData.imageUrl}
              onChange={handleInputChange}
              required
            />
            <input
              type="text"
              name="title"
              placeholder="Image title"
              value={formData.title}
              onChange={handleInputChange}
              required
            />
            <input
              type="text"
              name="description"
              placeholder="Image description"
              value={formData.description}
              onChange={handleInputChange}
              required
            />
            <button type="submit">Add To Gallery</button>
          </form>
        </section>

        <section className="gallery-grid" aria-label="Image gallery">
          {galleryImages.map((image, index) => (
            <ImageCard
              key={image.id}
              imageId={image.id}
              imageUrl={image.imageUrl}
              title={image.title}
              description={image.description}
              isLiked={likedIdSet.has(image.id)}
              onToggleLike={toggleLike}
              animationIndex={index}
            />
          ))}
        </section>
      </main>
    </>
  );
}

export default App;
