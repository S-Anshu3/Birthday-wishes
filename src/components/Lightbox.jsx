import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';
import { resolveAssetUrl } from '../data/defaultContent';

export function Lightbox({ photos, activeIndex, onClose, onChangeIndex }) {
  const dialogRef = useRef(null);
  const [zoom, setZoom] = useState(1);

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < photos.length;
  const activePhoto = isOpen ? photos[activeIndex] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      setZoom(1);
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    setZoom(1);
  }, [activeIndex]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'ArrowRight' && photos.length > 1) {
        onChangeIndex((activeIndex + 1) % photos.length);
      } else if (e.key === 'ArrowLeft' && photos.length > 1) {
        onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
      } else if (e.key === '+' || e.key === '=') {
        setZoom((z) => Math.min(2.6, Number((z + 0.3).toFixed(2))));
      } else if (e.key === '-') {
        setZoom((z) => Math.max(1, Number((z - 0.3).toFixed(2))));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, isOpen, onChangeIndex, photos.length]);

  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="lightbox-dialog"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
      aria-label={activePhoto ? `Memory photo: ${activePhoto.caption}` : 'Photo lightbox'}
    >
      {activePhoto && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            background: 'rgba(47, 31, 44, 0.94)',
            borderRadius: 22,
            border: '1px solid rgba(255, 255, 255, 0.18)',
            padding: 16,
            boxShadow: '0 24px 64px rgba(0,0,0,0.5)',
          }}
        >
          {/* Top toolbar */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
              flexWrap: 'wrap',
            }}
          >
            <div style={{ fontSize: '0.86rem', color: '#F8DDE5', fontWeight: 500 }}>
              {activeIndex + 1} / {photos.length}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setZoom((z) => Math.max(1, Number((z - 0.3).toFixed(2))))}
                aria-label="Zoom out"
                title="Zoom out"
              >
                <ZoomOut size={16} />
              </button>
              <span style={{ fontSize: '0.82rem', minWidth: 44, textAlign: 'center' }}>
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setZoom((z) => Math.min(2.6, Number((z + 0.3).toFixed(2))))}
                aria-label="Zoom in"
                title="Zoom in"
              >
                <ZoomIn size={16} />
              </button>
              {zoom !== 1 && (
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => setZoom(1)}
                  aria-label="Reset zoom"
                  title="Reset zoom"
                >
                  <RotateCcw size={15} />
                </button>
              )}
              <button
                type="button"
                className="icon-btn"
                onClick={onClose}
                aria-label="Close lightbox"
                title="Close (Esc)"
              >
                <X size={17} />
              </button>
            </div>
          </div>

          {/* Image Viewport */}
          <div
            style={{
              position: 'relative',
              height: 'min(66dvh, 560px)',
              overflow: zoom === 1 ? 'hidden' : 'auto',
              display: 'grid',
              placeItems: 'center',
              borderRadius: 14,
              background: 'rgba(18, 10, 17, 0.6)',
              padding: zoom === 1 ? 8 : 0,
            }}
          >
            <img
              src={resolveAssetUrl(activePhoto.src)}
              alt={activePhoto.caption || 'Romantic memory'}
              onClick={() => setZoom((z) => (z === 1 ? 1.6 : 1))}
              style={{
                maxHeight: zoom === 1 ? 'calc(min(66dvh, 560px) - 16px)' : 'none',
                maxWidth: zoom === 1 ? '100%' : 'none',
                width: zoom === 1 ? 'auto' : `${zoom * 100}%`,
                height: 'auto',
                objectFit: 'contain',
                borderRadius: 10,
                cursor: zoom === 1 ? 'zoom-in' : 'zoom-out',
                transition: 'width 0.25s ease',
              }}
            />

            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => onChangeIndex((activeIndex - 1 + photos.length) % photos.length)}
                  aria-label="Previous photo"
                  style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)' }}
                >
                  <ChevronLeft size={19} />
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => onChangeIndex((activeIndex + 1) % photos.length)}
                  aria-label="Next photo"
                  style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)' }}
                >
                  <ChevronRight size={19} />
                </button>
              </>
            )}
          </div>

          {/* Caption & Date */}
          <div style={{ textAlign: 'center', padding: '2px 8px 4px' }}>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem', color: '#FFF8F0' }}>
              {activePhoto.caption || 'Our Memory'}
            </div>
            {activePhoto.date && (
              <div style={{ fontSize: '0.84rem', color: '#EFA9BC', marginTop: 2 }}>
                {activePhoto.date}
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
