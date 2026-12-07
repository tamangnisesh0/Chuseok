import { forwardRef, useState } from 'react';
import { Clock, Film, Maximize2, Pause, Play } from 'lucide-react';
import { DOCUMENTARY_CONFIG } from '../data/chuseokData';
import '../styles/DocumentarySection.css';

function formatDuration(seconds) {
  if (!Number.isFinite(seconds) || seconds <= 0) return DOCUMENTARY_CONFIG.defaultDuration;
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

const DocumentarySection = forwardRef(function DocumentarySection(_, videoRef) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [durationText, setDurationText] = useState(DOCUMENTARY_CONFIG.defaultDuration);
  const [currentTime, setCurrentTime] = useState(0);
  const [videoMissing, setVideoMissing] = useState(false);

  const togglePlay = () => {
    const video = videoRef?.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  const handleFullscreen = () => {
    const video = videoRef?.current;
    if (!video) return;
    if (video.requestFullscreen) {
      video.requestFullscreen();
    } else if (video.webkitEnterFullscreen) {
      video.webkitEnterFullscreen();
    }
  };

  const jumpToChapter = (seconds) => {
    const video = videoRef?.current;
    if (!video) return;
    video.currentTime = seconds;
    setHasStarted(true);
    video.play().catch(() => {});
  };

  const activeChapterIndex = DOCUMENTARY_CONFIG.chapters.reduce((acc, ch, idx) => {
    return currentTime >= ch.time ? idx : acc;
  }, 0);

  return (
    <section
      id="documentary"
      className="section section--charcoal doc-section"
      aria-labelledby="documentary-heading"
    >
      <div className="container">
        <div className="doc-header reveal">
          <div className="doc-header__left">
            <span className="eyebrow eyebrow--light">{DOCUMENTARY_CONFIG.label}</span>
            <h2 id="documentary-heading" className="section-header__title doc-header__title">
              {DOCUMENTARY_CONFIG.sectionHeading}
            </h2>
          </div>

          <div className="doc-header__right">
            <p className="doc-header__subtitle">{DOCUMENTARY_CONFIG.sectionSubtitle}</p>
            <div className="doc-header__specs">
              <span>{DOCUMENTARY_CONFIG.formatLabel}</span>
              <span aria-hidden="true">·</span>
              <span>RUNTIME {durationText}</span>
            </div>
          </div>
        </div>

        {/* Central 16:9 Documentary Cinema Stage */}
        <div className="doc-stage reveal reveal-delay-1">
          <div className="doc-player-frame">
            <video
              ref={videoRef}
              className="doc-video"
              controls
              playsInline
              preload="metadata"
              poster={DOCUMENTARY_CONFIG.posterSrc}
              onLoadedMetadata={(e) => {
                setDurationText(formatDuration(e.currentTarget.duration));
                setVideoMissing(false);
              }}
              onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
              onPlay={() => {
                setIsPlaying(true);
                setHasStarted(true);
              }}
              onPause={() => setIsPlaying(false)}
              onEnded={() => setIsPlaying(false)}
              onError={() => setVideoMissing(true)}
            >
              <source src={DOCUMENTARY_CONFIG.videoSrc} type="video/mp4" />
              Your browser does not support HTML5 video playback.
            </video>

            {!hasStarted && !videoMissing && (
              <button
                type="button"
                className="doc-poster-overlay"
                onClick={togglePlay}
                aria-label={`Play ${DOCUMENTARY_CONFIG.title}`}
              >
                <span className="doc-play-circle">
                  <Play size={26} strokeWidth={1.6} fill="currentColor" />
                </span>
                <span className="doc-play-caption">PLAY DOCUMENTARY · {durationText}</span>
              </button>
            )}

            {videoMissing && (
              <div className="doc-fallback" role="status">
                <Film size={28} strokeWidth={1.4} />
                <p className="doc-fallback__title">Documentary Video Placeholder Ready</p>
                <p className="doc-fallback__hint">
                  Place your documentary file at <code>public{DOCUMENTARY_CONFIG.videoSrc}</code>{' '}
                  to play immediately in this 16:9 cinema player.
                </p>
              </div>
            )}
          </div>

          {/* Documentary Metadata Strip */}
          <div className="doc-meta-bar">
            <div className="doc-meta-bar__primary">
              <div className="doc-meta-bar__badges">
                <span className="doc-badge">{DOCUMENTARY_CONFIG.label}</span>
                <span className="doc-duration">
                  <Clock size={13} strokeWidth={1.7} />
                  <span>{durationText}</span>
                </span>
              </div>
              <h3 className="doc-meta-bar__title">{DOCUMENTARY_CONFIG.title}</h3>
              <p className="doc-meta-bar__desc">{DOCUMENTARY_CONFIG.description}</p>
            </div>

            <div className="doc-meta-bar__controls">
              <button
                type="button"
                className="doc-action-btn"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Pause documentary' : 'Play documentary'}
              >
                {isPlaying ? (
                  <>
                    <Pause size={14} strokeWidth={1.8} />
                    <span>Pause Film</span>
                  </>
                ) : (
                  <>
                    <Play size={14} strokeWidth={1.8} fill="currentColor" />
                    <span>{hasStarted ? 'Resume Film' : 'Watch Film'}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                className="doc-action-btn doc-action-btn--ghost"
                onClick={handleFullscreen}
                aria-label="Enter fullscreen"
              >
                <Maximize2 size={14} strokeWidth={1.8} />
                <span>Fullscreen</span>
              </button>
            </div>
          </div>

          {/* Interactive Documentary Chapters */}
          <div className="doc-chapters" aria-label="Documentary chapters">
            <div className="doc-chapters__label">DOCUMENTARY CHAPTERS — SELECT TO JUMP</div>
            <div className="doc-chapters__grid">
              {DOCUMENTARY_CONFIG.chapters.map((chapter, idx) => (
                <button
                  key={chapter.num}
                  type="button"
                  className={`doc-chapter-item ${
                    hasStarted && activeChapterIndex === idx ? 'doc-chapter-item--active' : ''
                  }`}
                  onClick={() => jumpToChapter(chapter.time)}
                >
                  <span className="doc-chapter-item__top">
                    <span className="doc-chapter-item__num">{chapter.num}</span>
                    <span className="doc-chapter-item__time">{chapter.display}</span>
                  </span>
                  <span className="doc-chapter-item__title">{chapter.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

export default DocumentarySection;
