import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Edit3,
  Heart,
  ImagePlus,
  Info,
  RefreshCw,
  Trash2,
  X,
} from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { resolveAssetUrl } from '../data/defaultContent';
import { compressImageToDataUrl, formatFileCaption } from '../utils/imageUtils';
import { Lightbox } from './Lightbox';

const TILT_ANGLES = [-1.4, 1.1, -0.8, 1.5, -1.1, 0.9];

export function PhotoGallery() {
  const { content, updateContent, showToast } = useSite();
  const photos = content.photos || [];

  const uploadInputRef = useRef(null);
  const replaceInputRef = useRef(null);

  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [draftCaption, setDraftCaption] = useState('');
  const [draftDate, setDraftDate] = useState('');
  const [replaceTargetId, setReplaceTargetId] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleUploadMultiple = async (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    if (!files.length) return;

    setIsUploading(true);
    const added = [];
    for (const file of files) {
      try {
        const dataUrl = await compressImageToDataUrl(file);
        added.push({
          id: `photo-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          src: dataUrl,
          caption: formatFileCaption(file.name),
          date: new Date().toLocaleDateString(undefined, {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          }),
          isDefault: false,
        });
      } catch (err) {
        showToast(err.message || `Could not add ${file.name}`, 'error');
      }
    }
    setIsUploading(false);

    if (added.length > 0) {
      updateContent(
        (prev) => ({
          ...prev,
          photos: [...added, ...(prev.photos || [])],
        }),
        { toastMessage: `Added ${added.length} memory photo${added.length > 1 ? 's' : ''} ❤️` }
      );
    }
  };

  const handleReplacePhoto = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    const targetId = replaceTargetId;
    setReplaceTargetId(null);
    if (!file || !targetId) return;

    try {
      const dataUrl = await compressImageToDataUrl(file);
      updateContent(
        (prev) => ({
          ...prev,
          photos: prev.photos.map((p) =>
            p.id === targetId ? { ...p, src: dataUrl, isDefault: false } : p
          ),
        }),
        { toastMessage: 'Photo replaced ❤️' }
      );
    } catch (err) {
      showToast(err.message || 'Could not replace photo.', 'error');
    }
  };

  const startEditing = (photo) => {
    setEditingId(photo.id);
    setDraftCaption(photo.caption || '');
    setDraftDate(photo.date || '');
  };

  const saveEdit = (id) => {
    updateContent(
      (prev) => ({
        ...prev,
        photos: prev.photos.map((p) =>
          p.id === id
            ? {
                ...p,
                caption: draftCaption.trim() || 'Our Beautiful Memory',
                date: draftDate.trim(),
              }
            : p
        ),
      }),
      { toastMessage: 'Memory caption updated ❤️' }
    );
    setEditingId(null);
  };

  const deletePhoto = (id) => {
    updateContent(
      (prev) => ({
        ...prev,
        photos: prev.photos.filter((p) => p.id !== id),
      }),
      { toastMessage: 'Photo removed from this browser.' }
    );
  };

  const movePhoto = (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= photos.length) return;
    updateContent(
      (prev) => {
        const next = [...prev.photos];
        const [item] = next.splice(index, 1);
        next.splice(target, 0, item);
        return { ...prev, photos: next };
      },
      { toastMessage: 'Photo order updated.' }
    );
  };

  return (
    <div>
      {/* Hidden file inputs compatible with Android gallery & laptop file pickers */}
      <input
        ref={uploadInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple
        onChange={handleUploadMultiple}
        className="visually-hidden"
        aria-label="Upload multiple memory photos"
      />
      <input
        ref={replaceInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleReplacePhoto}
        className="visually-hidden"
        aria-label="Replace memory photo"
      />

      {/* Toolbar */}
      <div className="glass-card gallery-toolbar">
        <div>
          <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '1.08rem' }}>
            {photos.length} {photos.length === 1 ? 'Memory' : 'Memories'} Captured
          </strong>
          <div style={{ fontSize: '0.82rem', color: 'var(--plum-soft)' }}>
            Tap any photo to open fullscreen &amp; zoom · JPG, PNG, WEBP supported
          </div>
        </div>

        <button
          type="button"
          className="btn btn-primary"
          disabled={isUploading}
          onClick={() => uploadInputRef.current?.click()}
        >
          <ImagePlus size={18} aria-hidden="true" />
          <span>{isUploading ? 'Optimizing...' : 'Add Photos'}</span>
        </button>
      </div>

      {/* Clear explanation about local browser storage vs public/images/ */}
      <div className="storage-notice" role="note">
        <Info size={18} color="#C58B83" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
        <span>
          <strong>Sharing tip:</strong> Photos uploaded here are saved in <em>this browser&apos;s IndexedDB</em> and
          won&apos;t automatically appear on another phone or laptop. To share permanent photos with your
          girlfriend everywhere, place them in <code>public/images/</code> before publishing to GitHub Pages.
        </span>
      </div>

      {/* Empty State vs Polaroid Masonry Grid */}
      {photos.length === 0 ? (
        <motion.div
          className="glass-card"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            padding: '56px 24px',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 16,
          }}
        >
          <span
            style={{
              width: 68,
              height: 68,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #F8DDE5, #DCD2F5)',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <Heart size={30} color="#C58B83" fill="#EFA9BC" aria-hidden="true" />
          </span>
          <h2
            style={{
              margin: 0,
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.35rem, 3vw, 1.85rem)',
            }}
          >
            Our beautiful memories will live here forever ❤️
          </h2>
          <p style={{ margin: 0, maxWidth: 440, color: 'var(--plum-soft)', fontSize: '0.94rem' }}>
            Upload your favorite moments together from your phone gallery or computer to build your
            Polaroid wall.
          </p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => uploadInputRef.current?.click()}
          >
            <ImagePlus size={18} aria-hidden="true" />
            <span>Add Photos</span>
          </button>
        </motion.div>
      ) : (
        <div className="polaroid-grid">
          {photos.map((photo, index) => {
            const tilt = TILT_ANGLES[index % TILT_ANGLES.length];
            const isEditing = editingId === photo.id;

            return (
              <motion.article
                key={photo.id}
                className="polaroid-card"
                style={{ transform: `rotate(${tilt}deg)` }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.25) }}
              >
                <div
                  className="polaroid-card__media"
                  role="button"
                  tabIndex={0}
                  aria-label={`Open ${photo.caption || 'memory photo'} in fullscreen`}
                  onClick={() => setLightboxIndex(index)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setLightboxIndex(index);
                    }
                  }}
                >
                  <img
                    src={resolveAssetUrl(photo.src)}
                    alt={photo.caption || 'Memory photograph'}
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <div className="polaroid-card__body">
                  {isEditing ? (
                    <div>
                      <div className="field-group" style={{ marginBottom: 8 }}>
                        <label className="field-label" htmlFor={`cap-${photo.id}`}>
                          Caption
                        </label>
                        <input
                          id={`cap-${photo.id}`}
                          className="field-input"
                          value={draftCaption}
                          onChange={(e) => setDraftCaption(e.target.value)}
                          placeholder="Write a sweet caption..."
                        />
                      </div>
                      <div className="field-group" style={{ marginBottom: 10 }}>
                        <label className="field-label" htmlFor={`date-${photo.id}`}>
                          Memory Date
                        </label>
                        <input
                          id={`date-${photo.id}`}
                          className="field-input"
                          value={draftDate}
                          onChange={(e) => setDraftDate(e.target.value)}
                          placeholder="e.g., May 14, 2025"
                        />
                      </div>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <button
                          type="button"
                          className="btn btn-primary btn-sm"
                          onClick={() => saveEdit(photo.id)}
                        >
                          <Check size={14} /> Save
                        </button>
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          onClick={() => setEditingId(null)}
                        >
                          <X size={14} /> Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <h3 className="polaroid-card__caption">{photo.caption || 'Sweet Memory'}</h3>
                      {photo.date && (
                        <p className="polaroid-card__date">
                          <Calendar
                            size={12}
                            style={{ display: 'inline', verticalAlign: '-1px', marginRight: 5 }}
                            aria-hidden="true"
                          />
                          {photo.date}
                        </p>
                      )}
                    </>
                  )}

                  {!isEditing && (
                    <div className="polaroid-card__actions">
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        style={{ padding: '6px 10px', minHeight: 34 }}
                        onClick={() => startEditing(photo)}
                        aria-label={`Edit caption for ${photo.caption}`}
                        title="Edit caption & date"
                      >
                        <Edit3 size={14} />
                      </button>

                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        style={{ padding: '6px 10px', minHeight: 34 }}
                        onClick={() => {
                          setReplaceTargetId(photo.id);
                          replaceInputRef.current?.click();
                        }}
                        aria-label={`Replace photo for ${photo.caption}`}
                        title="Replace photo"
                      >
                        <RefreshCw size={14} />
                      </button>

                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        style={{ padding: '6px 10px', minHeight: 34 }}
                        onClick={() => movePhoto(index, -1)}
                        disabled={index === 0}
                        aria-label="Move photo earlier"
                        title="Move earlier"
                      >
                        <ArrowLeft size={14} />
                      </button>

                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        style={{ padding: '6px 10px', minHeight: 34 }}
                        onClick={() => movePhoto(index, 1)}
                        disabled={index === photos.length - 1}
                        aria-label="Move photo later"
                        title="Move later"
                      >
                        <ArrowRight size={14} />
                      </button>

                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        style={{ padding: '6px 10px', minHeight: 34, marginLeft: 'auto', color: '#a4283b' }}
                        onClick={() => deletePhoto(photo.id)}
                        aria-label={`Delete ${photo.caption}`}
                        title="Delete photo"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      )}

      <Lightbox
        photos={photos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
