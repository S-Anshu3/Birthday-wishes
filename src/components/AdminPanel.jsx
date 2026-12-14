import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  BookOpen,
  Download,
  Eye,
  Heart,
  Image,
  Info,
  Mail,
  Music,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  Settings,
  Sparkles,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { resolveAssetUrl } from '../data/defaultContent';
import { compressImageToDataUrl, formatFileCaption } from '../utils/imageUtils';

const TABS = [
  { id: 'general', label: 'General', icon: Settings },
  { id: 'photos', label: 'Photos', icon: Image },
  { id: 'story', label: 'Love Story', icon: BookOpen },
  { id: 'reasons', label: 'Reasons', icon: Heart },
  { id: 'letter', label: 'Love Letter', icon: Mail },
  { id: 'music', label: 'Music', icon: Music },
  { id: 'final', label: 'Final Page', icon: Sparkles },
  { id: 'settings', label: 'Backup & Reset', icon: Download },
];

export function AdminPanel() {
  const {
    content,
    updateContent,
    isAdminOpen,
    adminInitialTab,
    closeAdmin,
    showToast,
    music,
    resetAllContent,
    exportConfig,
    importConfig,
  } = useSite();

  const dialogRef = useRef(null);
  const multiPhotoRef = useRef(null);
  const replacePhotoRef = useRef(null);
  const milestoneImgRef = useRef(null);
  const finalPhotoRef = useRef(null);
  const musicInputRef = useRef(null);
  const importInputRef = useRef(null);

  const [activeTab, setActiveTab] = useState(adminInitialTab || 'general');
  const [replacePhotoId, setReplacePhotoId] = useState(null);
  const [milestoneTargetId, setMilestoneTargetId] = useState(null);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    setActiveTab(adminInitialTab || 'general');
  }, [adminInitialTab, isAdminOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isAdminOpen && !dialog.open) {
      setConfirmReset(false);
      dialog.showModal();
    } else if (!isAdminOpen && dialog.open) {
      dialog.close();
    }
  }, [isAdminOpen]);

  const setGeneralField = (key, value) => {
    updateContent(
      (prev) => ({
        ...prev,
        general: { ...prev.general, [key]: value },
      }),
      { silent: true }
    );
  };

  const handleMultiPhotoUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    if (!files.length) return;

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
        showToast(err.message || 'Image upload failed.', 'error');
      }
    }

    if (added.length) {
      updateContent(
        (prev) => ({ ...prev, photos: [...added, ...prev.photos] }),
        { toastMessage: `Uploaded ${added.length} photo${added.length > 1 ? 's' : ''} ❤️` }
      );
    }
  };

  const handleReplacePhoto = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    const targetId = replacePhotoId;
    setReplacePhotoId(null);
    if (!file || !targetId) return;

    try {
      const dataUrl = await compressImageToDataUrl(file);
      updateContent(
        (prev) => ({
          ...prev,
          photos: prev.photos.map((p) => (p.id === targetId ? { ...p, src: dataUrl, isDefault: false } : p)),
        }),
        { toastMessage: 'Photo replaced ❤️' }
      );
    } catch (err) {
      showToast(err.message || 'Could not replace photo.', 'error');
    }
  };

  const moveItem = (listKey, index, dir) => {
    updateContent(
      (prev) => {
        const list = [...prev[listKey]];
        const target = index + dir;
        if (target < 0 || target >= list.length) return prev;
        const [item] = list.splice(index, 1);
        list.splice(target, 0, item);
        return { ...prev, [listKey]: list };
      },
      { silent: true }
    );
  };

  const handleMilestoneImage = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    const targetId = milestoneTargetId;
    setMilestoneTargetId(null);
    if (!file || !targetId) return;

    try {
      const dataUrl = await compressImageToDataUrl(file);
      updateContent(
        (prev) => ({
          ...prev,
          story: prev.story.map((m) => (m.id === targetId ? { ...m, image: dataUrl } : m)),
        }),
        { toastMessage: 'Milestone photo updated ❤️' }
      );
    } catch (err) {
      showToast(err.message || 'Could not upload milestone photo.', 'error');
    }
  };

  const handleFinalPhoto = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await compressImageToDataUrl(file);
      updateContent(
        (prev) => ({
          ...prev,
          finalSurprise: { ...prev.finalSurprise, photo: dataUrl },
        }),
        { toastMessage: 'Final surprise photograph updated ❤️' }
      );
    } catch (err) {
      showToast(err.message || 'Could not upload final photo.', 'error');
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="modal-dialog"
      aria-labelledby="admin-panel-title"
      onCancel={(e) => {
        e.preventDefault();
        closeAdmin();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) closeAdmin();
      }}
    >
      {/* Hidden File Pickers */}
      <input
        ref={multiPhotoRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple
        className="visually-hidden"
        onChange={handleMultiPhotoUpload}
      />
      <input
        ref={replacePhotoRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="visually-hidden"
        onChange={handleReplacePhoto}
      />
      <input
        ref={milestoneImgRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="visually-hidden"
        onChange={handleMilestoneImage}
      />
      <input
        ref={finalPhotoRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="visually-hidden"
        onChange={handleFinalPhoto}
      />
      <input
        ref={musicInputRef}
        type="file"
        accept="audio/*,.mp3,.wav,.ogg,.m4a"
        className="visually-hidden"
        onChange={async (e) => {
          const f = e.target.files?.[0];
          e.target.value = '';
          if (f) await music.uploadMusicFile(f);
        }}
      />
      <input
        ref={importInputRef}
        type="file"
        accept="application/json,.json"
        className="visually-hidden"
        onChange={async (e) => {
          const f = e.target.files?.[0];
          e.target.value = '';
          if (f) await importConfig(f);
        }}
      />

      <div style={{ display: 'flex', flexDirection: 'column', maxHeight: 'min(90vh, 90dvh)' }}>
        {/* Header */}
        <div
          style={{
            padding: '16px 20px',
            borderBottom: '1px solid rgba(197, 139, 131, 0.25)',
            background: 'linear-gradient(135deg, rgba(248, 221, 229, 0.72), rgba(220, 210, 245, 0.6))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
          }}
        >
          <div>
            <h2
              id="admin-panel-title"
              style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: '1.35rem' }}
            >
              Customize Your Surprise Studio ❤️
            </h2>
            <p style={{ margin: '2px 0 0', fontSize: '0.8rem', color: 'var(--plum-soft)' }}>
              Edit texts, photos, reasons, love story, letter, music &amp; passcode.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button type="button" className="btn btn-secondary btn-sm" onClick={closeAdmin}>
              <Eye size={15} />
              <span>Preview Site</span>
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={closeAdmin}
              aria-label="Close customization panel"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Local Browser Storage Notice */}
        <div
          style={{
            padding: '10px 20px',
            background: '#FFF3E8',
            borderBottom: '1px solid rgba(197, 139, 131, 0.24)',
            fontSize: '0.8rem',
            color: 'var(--plum)',
            display: 'flex',
            alignItems: 'flex-start',
            gap: 8,
          }}
        >
          <Info size={16} color="#C58B83" style={{ flexShrink: 0, marginTop: 2 }} />
          <span>
            <strong>Important:</strong> Edits &amp; uploads here save automatically to{' '}
            <strong>this browser&apos;s local storage (IndexedDB)</strong> and do not sync across devices.
            To publish permanent shared photos for your girlfriend on any device, place them in{' '}
            <code>public/images/</code> and update <code>src/data/defaultContent.js</code>.
          </span>
        </div>

        {/* Tab Strip */}
        <div
          role="tablist"
          aria-label="Customization sections"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 6,
            padding: '10px 16px',
            borderBottom: '1px solid rgba(197, 139, 131, 0.2)',
            background: 'rgba(255, 255, 255, 0.7)',
            flexShrink: 0,
          }}
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(tab.id)}
                className={`btn btn-sm ${selected ? 'btn-primary' : 'btn-ghost'}`}
                style={{ whiteSpace: 'nowrap', flexShrink: 0 }}
              >
                <Icon size={15} aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div style={{ padding: '20px', overflowY: 'auto', flex: 1 }}>
          {/* GENERAL TAB */}
          {activeTab === 'general' && (
            <div>
              <div className="field-group">
                <label className="field-label" htmlFor="gen-title">
                  Website Browser Title
                </label>
                <input
                  id="gen-title"
                  className="field-input"
                  value={content.general.siteTitle}
                  onChange={(e) => setGeneralField('siteTitle', e.target.value)}
                />
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="gen-name">
                  Girlfriend&apos;s Name / Pet Name
                </label>
                <input
                  id="gen-name"
                  className="field-input"
                  value={content.general.girlfriendName}
                  onChange={(e) => setGeneralField('girlfriendName', e.target.value)}
                />
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="gen-welcome-head">
                  Welcome Page Heading
                </label>
                <input
                  id="gen-welcome-head"
                  className="field-input"
                  value={content.general.welcomeHeading}
                  onChange={(e) => setGeneralField('welcomeHeading', e.target.value)}
                />
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="gen-welcome-sub">
                  Welcome Page Subtitle
                </label>
                <input
                  id="gen-welcome-sub"
                  className="field-input"
                  value={content.general.welcomeSubheading}
                  onChange={(e) => setGeneralField('welcomeSubheading', e.target.value)}
                />
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="gen-bday-head">
                  Birthday Page Heading
                </label>
                <input
                  id="gen-bday-head"
                  className="field-input"
                  value={content.general.birthdayHeading}
                  onChange={(e) => setGeneralField('birthdayHeading', e.target.value)}
                />
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="gen-bday-msg">
                  Birthday Message
                </label>
                <textarea
                  id="gen-bday-msg"
                  className="field-textarea"
                  value={content.general.birthdayMessage}
                  onChange={(e) => setGeneralField('birthdayMessage', e.target.value)}
                />
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="gen-wish-msg">
                  Special Wish Reveal Message (after blowing out candles)
                </label>
                <textarea
                  id="gen-wish-msg"
                  className="field-textarea"
                  value={content.general.specialWishText}
                  onChange={(e) => setGeneralField('specialWishText', e.target.value)}
                />
              </div>

              <div
                style={{
                  padding: 16,
                  borderRadius: 16,
                  background: 'rgba(248, 221, 229, 0.4)',
                  border: '1px solid rgba(197, 139, 131, 0.3)',
                  marginTop: 18,
                }}
              >
                <label
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  <input
                    type="checkbox"
                    checked={Boolean(content.general.passwordEnabled)}
                    onChange={(e) => setGeneralField('passwordEnabled', e.target.checked)}
                    style={{ width: 18, height: 18, accentColor: '#493344' }}
                  />
                  <span>Enable Optional Secret Password Gate on Welcome Page</span>
                </label>

                {content.general.passwordEnabled && (
                  <div style={{ marginTop: 12 }}>
                    <div className="field-group">
                      <label className="field-label" htmlFor="gen-pass">
                        Secret Password
                      </label>
                      <input
                        id="gen-pass"
                        className="field-input"
                        value={content.general.password}
                        onChange={(e) => setGeneralField('password', e.target.value)}
                      />
                    </div>
                    <div className="field-group" style={{ marginBottom: 0 }}>
                      <label className="field-label" htmlFor="gen-pass-hint">
                        Password Hint
                      </label>
                      <input
                        id="gen-pass-hint"
                        className="field-input"
                        value={content.general.passwordHint}
                        onChange={(e) => setGeneralField('passwordHint', e.target.value)}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* PHOTOS TAB */}
          {activeTab === 'photos' && (
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 12,
                  flexWrap: 'wrap',
                  marginBottom: 16,
                }}
              >
                <strong>Gallery Photos ({content.photos.length})</strong>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => multiPhotoRef.current?.click()}
                >
                  <Upload size={15} />
                  <span>Upload Multiple Photos</span>
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {content.photos.map((photo, idx) => (
                  <div
                    key={photo.id}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '84px 1fr',
                      gap: 12,
                      padding: 12,
                      borderRadius: 14,
                      background: '#fff',
                      border: '1px solid rgba(197, 139, 131, 0.25)',
                    }}
                  >
                    <img
                      src={resolveAssetUrl(photo.src)}
                      alt={photo.caption}
                      style={{
                        width: 84,
                        height: 84,
                        objectFit: 'cover',
                        borderRadius: 10,
                      }}
                    />
                    <div>
                      <div className="field-group" style={{ marginBottom: 8 }}>
                        <input
                          className="field-input"
                          value={photo.caption}
                          aria-label="Photo caption"
                          placeholder="Photo caption"
                          onChange={(e) =>
                            updateContent(
                              (prev) => ({
                                ...prev,
                                photos: prev.photos.map((p) =>
                                  p.id === photo.id ? { ...p, caption: e.target.value } : p
                                ),
                              }),
                              { silent: true }
                            )
                          }
                        />
                      </div>
                      <div className="field-group" style={{ marginBottom: 8 }}>
                        <input
                          className="field-input"
                          value={photo.date}
                          aria-label="Memory date"
                          placeholder="Memory date"
                          onChange={(e) =>
                            updateContent(
                              (prev) => ({
                                ...prev,
                                photos: prev.photos.map((p) =>
                                  p.id === photo.id ? { ...p, date: e.target.value } : p
                                ),
                              }),
                              { silent: true }
                            )
                          }
                        />
                      </div>

                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          onClick={() => {
                            setReplacePhotoId(photo.id);
                            replacePhotoRef.current?.click();
                          }}
                        >
                          <RefreshCw size={13} /> Replace
                        </button>
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          disabled={idx === 0}
                          onClick={() => moveItem('photos', idx, -1)}
                          aria-label="Move up"
                        >
                          <ArrowUp size={13} />
                        </button>
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          disabled={idx === content.photos.length - 1}
                          onClick={() => moveItem('photos', idx, 1)}
                          aria-label="Move down"
                        >
                          <ArrowDown size={13} />
                        </button>
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          style={{ color: '#a4283b', marginLeft: 'auto' }}
                          onClick={() =>
                            updateContent(
                              (prev) => ({
                                ...prev,
                                photos: prev.photos.filter((p) => p.id !== photo.id),
                              }),
                              { toastMessage: 'Photo deleted.' }
                            )
                          }
                        >
                          <Trash2 size={13} /> Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* LOVE STORY TAB */}
          {activeTab === 'story' && (
            <div>
              <div className="field-group">
                <label className="field-label" htmlFor="story-heading">
                  Love Story Section Heading
                </label>
                <input
                  id="story-heading"
                  className="field-input"
                  value={content.storyHeading}
                  onChange={(e) =>
                    updateContent((prev) => ({ ...prev, storyHeading: e.target.value }), { silent: true })
                  }
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '16px 0' }}>
                <strong>Timeline Milestones ({content.story.length})</strong>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() =>
                    updateContent(
                      (prev) => ({
                        ...prev,
                        story: [
                          ...prev.story,
                          {
                            id: `story-${Date.now()}`,
                            title: 'A New Special Moment',
                            date: 'A Day to Remember',
                            description: 'Write the story behind this memory...',
                            image: '',
                          },
                        ],
                      }),
                      { toastMessage: 'Added new timeline milestone ❤️' }
                    )
                  }
                >
                  <Plus size={15} /> Add Milestone
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {content.story.map((item, idx) => (
                  <div
                    key={item.id}
                    style={{
                      padding: 14,
                      borderRadius: 16,
                      background: '#fff',
                      border: '1px solid rgba(197, 139, 131, 0.25)',
                    }}
                  >
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                      <input
                        className="field-input"
                        value={item.title}
                        placeholder="Milestone title"
                        aria-label="Milestone title"
                        onChange={(e) =>
                          updateContent(
                            (prev) => ({
                              ...prev,
                              story: prev.story.map((m) =>
                                m.id === item.id ? { ...m, title: e.target.value } : m
                              ),
                            }),
                            { silent: true }
                          )
                        }
                      />
                      <input
                        className="field-input"
                        value={item.date}
                        placeholder="Date or chapter"
                        aria-label="Milestone date"
                        onChange={(e) =>
                          updateContent(
                            (prev) => ({
                              ...prev,
                              story: prev.story.map((m) =>
                                m.id === item.id ? { ...m, date: e.target.value } : m
                              ),
                            }),
                            { silent: true }
                          )
                        }
                      />
                    </div>
                    <textarea
                      className="field-textarea"
                      style={{ marginTop: 8, minHeight: 74 }}
                      value={item.description}
                      aria-label="Milestone description"
                      onChange={(e) =>
                        updateContent(
                          (prev) => ({
                            ...prev,
                            story: prev.story.map((m) =>
                              m.id === item.id ? { ...m, description: e.target.value } : m
                            ),
                          }),
                          { silent: true }
                        )
                      }
                    />
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10, alignItems: 'center' }}>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => {
                          setMilestoneTargetId(item.id);
                          milestoneImgRef.current?.click();
                        }}
                      >
                        <Upload size={13} /> {item.image ? 'Change Image' : 'Add Image'}
                      </button>

                      {item.image && (
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          onClick={() =>
                            updateContent(
                              (prev) => ({
                                ...prev,
                                story: prev.story.map((m) =>
                                  m.id === item.id ? { ...m, image: '' } : m
                                ),
                              }),
                              { toastMessage: 'Milestone image removed.' }
                            )
                          }
                        >
                          Remove Image
                        </button>
                      )}

                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        disabled={idx === 0}
                        onClick={() => moveItem('story', idx, -1)}
                        aria-label="Move milestone up"
                      >
                        <ArrowUp size={13} />
                      </button>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        disabled={idx === content.story.length - 1}
                        onClick={() => moveItem('story', idx, 1)}
                        aria-label="Move milestone down"
                      >
                        <ArrowDown size={13} />
                      </button>

                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        style={{ color: '#a4283b', marginLeft: 'auto' }}
                        onClick={() =>
                          updateContent(
                            (prev) => ({
                              ...prev,
                              story: prev.story.filter((m) => m.id !== item.id),
                            }),
                            { toastMessage: 'Milestone deleted.' }
                          )
                        }
                      >
                        <Trash2 size={13} /> Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* REASONS TAB */}
          {activeTab === 'reasons' && (
            <div>
              <div className="field-group">
                <label className="field-label" htmlFor="reasons-heading">
                  Reasons Page Heading
                </label>
                <input
                  id="reasons-heading"
                  className="field-input"
                  value={content.reasonsHeading}
                  onChange={(e) =>
                    updateContent((prev) => ({ ...prev, reasonsHeading: e.target.value }), { silent: true })
                  }
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '14px 0' }}>
                <strong>Love Reasons ({content.reasons.length})</strong>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() =>
                    updateContent(
                      (prev) => ({
                        ...prev,
                        reasons: [
                          ...prev.reasons,
                          {
                            id: `reason-${Date.now()}`,
                            title: 'Another reason I adore you.',
                            message: 'Write the heartfelt message revealed when this card flips.',
                          },
                        ],
                      }),
                      { toastMessage: 'Added a new reason ❤️' }
                    )
                  }
                >
                  <Plus size={15} /> Add Reason
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {content.reasons.map((reason, idx) => (
                  <div
                    key={reason.id}
                    style={{
                      padding: 14,
                      borderRadius: 16,
                      background: '#fff',
                      border: '1px solid rgba(197, 139, 131, 0.25)',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                      <strong style={{ fontSize: '0.86rem', color: 'var(--rose-gold)' }}>
                        Reason #{idx + 1}
                      </strong>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        style={{ color: '#a4283b' }}
                        onClick={() =>
                          updateContent(
                            (prev) => ({
                              ...prev,
                              reasons: prev.reasons.filter((r) => r.id !== reason.id),
                            }),
                            { toastMessage: 'Reason removed.' }
                          )
                        }
                      >
                        <Trash2 size={13} /> Delete
                      </button>
                    </div>
                    <input
                      className="field-input"
                      style={{ marginBottom: 8 }}
                      value={reason.title}
                      placeholder="Card front title"
                      onChange={(e) =>
                        updateContent(
                          (prev) => ({
                            ...prev,
                            reasons: prev.reasons.map((r) =>
                              r.id === reason.id ? { ...r, title: e.target.value } : r
                            ),
                          }),
                          { silent: true }
                        )
                      }
                    />
                    <textarea
                      className="field-textarea"
                      style={{ minHeight: 70 }}
                      value={reason.message}
                      placeholder="Hidden romantic message shown on flip"
                      onChange={(e) =>
                        updateContent(
                          (prev) => ({
                            ...prev,
                            reasons: prev.reasons.map((r) =>
                              r.id === reason.id ? { ...r, message: e.target.value } : r
                            ),
                          }),
                          { silent: true }
                        )
                      }
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* LOVE LETTER TAB */}
          {activeTab === 'letter' && (
            <div>
              <div className="field-group">
                <label className="field-label" htmlFor="letter-head">
                  Letter Page Heading
                </label>
                <input
                  id="letter-head"
                  className="field-input"
                  value={content.letter.heading}
                  onChange={(e) =>
                    updateContent(
                      (prev) => ({ ...prev, letter: { ...prev.letter, heading: e.target.value } }),
                      { silent: true }
                    )
                  }
                />
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="letter-body">
                  Full Love Letter Text
                </label>
                <textarea
                  id="letter-body"
                  className="field-textarea"
                  style={{ minHeight: 240 }}
                  value={content.letter.body}
                  onChange={(e) =>
                    updateContent(
                      (prev) => ({ ...prev, letter: { ...prev.letter, body: e.target.value } }),
                      { silent: true }
                    )
                  }
                />
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="letter-sig">
                  Closing Signature
                </label>
                <input
                  id="letter-sig"
                  className="field-input"
                  value={content.letter.signature}
                  onChange={(e) =>
                    updateContent(
                      (prev) => ({ ...prev, letter: { ...prev.letter, signature: e.target.value } }),
                      { silent: true }
                    )
                  }
                />
              </div>
            </div>
          )}

          {/* MUSIC TAB */}
          {activeTab === 'music' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div
                style={{
                  padding: 18,
                  borderRadius: 16,
                  background: '#fff',
                  border: '1px solid rgba(197, 139, 131, 0.25)',
                }}
              >
                <div style={{ fontWeight: 600, marginBottom: 4 }}>
                  Current Song: {music.track ? music.track.name : 'Built-in Romantic Music Box'}
                </div>
                <p style={{ margin: '0 0 14px', fontSize: '0.86rem', color: 'var(--plum-soft)' }}>
                  Upload any MP3, WAV, M4A, or OGG romantic song. It will be stored in this browser&apos;s
                  IndexedDB and never autoplays without visitor interaction.
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => musicInputRef.current?.click()}
                  >
                    <Upload size={15} />
                    <span>{music.track ? 'Change MP3 Song' : 'Upload MP3 Song'}</span>
                  </button>

                  {music.track && (
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={music.deleteMusicFile}
                    >
                      <Trash2 size={15} />
                      <span>Remove Music</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* FINAL PAGE TAB */}
          {activeTab === 'final' && (
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  flexWrap: 'wrap',
                  padding: 14,
                  borderRadius: 16,
                  background: '#fff',
                  border: '1px solid rgba(197, 139, 131, 0.25)',
                  marginBottom: 16,
                }}
              >
                <img
                  src={resolveAssetUrl(content.finalSurprise.photo)}
                  alt="Final surprise preview"
                  style={{ width: 96, height: 96, objectFit: 'cover', borderRadius: 14 }}
                />
                <div style={{ flex: 1, minWidth: 200 }}>
                  <strong style={{ display: 'block', marginBottom: 6 }}>Special Final Photograph</strong>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => finalPhotoRef.current?.click()}
                  >
                    <Upload size={14} /> Upload Final Photograph
                  </button>
                </div>
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="final-lead">
                  Lead Wish Line
                </label>
                <input
                  id="final-lead"
                  className="field-input"
                  value={content.finalSurprise.wishLead}
                  onChange={(e) =>
                    updateContent(
                      (prev) => ({
                        ...prev,
                        finalSurprise: { ...prev.finalSurprise, wishLead: e.target.value },
                      }),
                      { silent: true }
                    )
                  }
                />
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="final-main">
                  Main Wish Statement
                </label>
                <input
                  id="final-main"
                  className="field-input"
                  value={content.finalSurprise.wishMain}
                  onChange={(e) =>
                    updateContent(
                      (prev) => ({
                        ...prev,
                        finalSurprise: { ...prev.finalSurprise, wishMain: e.target.value },
                      }),
                      { silent: true }
                    )
                  }
                />
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="final-closing">
                  Gratitude Statement
                </label>
                <textarea
                  id="final-closing"
                  className="field-textarea"
                  value={content.finalSurprise.wishClosing}
                  onChange={(e) =>
                    updateContent(
                      (prev) => ({
                        ...prev,
                        finalSurprise: { ...prev.finalSurprise, wishClosing: e.target.value },
                      }),
                      { silent: true }
                    )
                  }
                />
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="final-hug-msg">
                  Final Hug Ending Message (after clicking &quot;One Last Hug? ❤️&quot;)
                </label>
                <textarea
                  id="final-hug-msg"
                  className="field-textarea"
                  value={content.finalSurprise.finalMessage}
                  onChange={(e) =>
                    updateContent(
                      (prev) => ({
                        ...prev,
                        finalSurprise: { ...prev.finalSurprise, finalMessage: e.target.value },
                      }),
                      { silent: true }
                    )
                  }
                />
              </div>
            </div>
          )}

          {/* BACKUP & RESET TAB */}
          {activeTab === 'settings' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div
                style={{
                  padding: 18,
                  borderRadius: 16,
                  background: '#fff',
                  border: '1px solid rgba(197, 139, 131, 0.25)',
                }}
              >
                <h3 style={{ margin: '0 0 8px', fontFamily: 'var(--font-serif)' }}>
                  Export or Import Configuration
                </h3>
                <p style={{ margin: '0 0 14px', fontSize: '0.88rem', color: 'var(--plum-soft)' }}>
                  Download all your customized messages, reasons, story milestones, and uploaded photo
                  data as a JSON backup file, or restore from a saved backup.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  <button type="button" className="btn btn-primary btn-sm" onClick={exportConfig}>
                    <Download size={15} /> Export Configuration
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => importInputRef.current?.click()}
                  >
                    <Upload size={15} /> Import Configuration
                  </button>
                </div>
              </div>

              <div
                style={{
                  padding: 18,
                  borderRadius: 16,
                  background: '#FFF4F4',
                  border: '1px solid rgba(164, 40, 59, 0.28)',
                }}
              >
                <h3 style={{ margin: '0 0 8px', fontFamily: 'var(--font-serif)', color: '#8f1d2c' }}>
                  Reset to Default Content
                </h3>
                <p style={{ margin: '0 0 14px', fontSize: '0.88rem', color: 'var(--plum)' }}>
                  This removes all local edits, uploaded photos, and uploaded music stored in this
                  browser&apos;s IndexedDB and restores the original defaults.
                </p>

                {!confirmReset ? (
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() => setConfirmReset(true)}
                  >
                    <RotateCcw size={15} /> Reset to Defaults...
                  </button>
                ) : (
                  <div
                    style={{
                      padding: 14,
                      borderRadius: 12,
                      background: '#fff',
                      border: '1px solid #a4283b',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        fontWeight: 600,
                        color: '#8f1d2c',
                        marginBottom: 10,
                      }}
                    >
                      <AlertTriangle size={18} />
                      <span>Are you sure? All locally uploaded photos &amp; edits will be deleted.</span>
                    </div>
                    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={async () => {
                          await resetAllContent();
                          setConfirmReset(false);
                        }}
                      >
                        Yes, Delete Stored Data &amp; Reset
                      </button>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => setConfirmReset(false)}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          style={{
            padding: '12px 20px',
            borderTop: '1px solid rgba(197, 139, 131, 0.25)',
            background: 'rgba(255, 255, 255, 0.85)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
            flexWrap: 'wrap',
          }}
        >
          <span style={{ fontSize: '0.8rem', color: 'var(--plum-soft)' }}>
            All changes auto-save to IndexedDB in this browser.
          </span>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => {
              showToast('All changes saved ❤️');
              closeAdmin();
            }}
          >
            <Save size={15} />
            <span>Save &amp; Preview</span>
          </button>
        </div>
      </div>
    </dialog>
  );
}
