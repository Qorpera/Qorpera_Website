import { X } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { NAME } from "./brand.js";

const TRAILER_SOURCE = "/v24/qorpera-v24-audio.mp4";

function ProductFilm({ onClose, returnFocusTo }) {
  const dialog = useRef(null);
  const video = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const modal = dialog.current;
    const player = video.current;
    const overflow = document.body.style.overflow;
    modal.showModal();
    document.body.style.overflow = "hidden";
    // Restart after StrictMode's mount cleanup; native controls remain available
    // if the browser declines the user-requested playback.
    player?.play().catch(() => {});
    return () => {
      player?.pause();
      modal.close();
      document.body.style.overflow = overflow;
      returnFocusTo?.focus({ preventScroll: true });
    };
  }, [returnFocusTo]);

  return (
    <dialog
      className="product-film"
      ref={dialog}
      aria-labelledby="product-film-title"
      onCancel={onClose}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          onClose();
        }
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="product-film__inner">
        <header>
          <span>
            <strong id="product-film-title">{NAME} · Traileren</strong>
            <small>60 sekunder · Med lyd</small>
          </span>
          <button type="button" onClick={onClose} aria-label="Luk traileren">
            <X size={22} />
          </button>
        </header>
        <video
          ref={video}
          src={TRAILER_SOURCE}
          poster="/v24/product-poster.png"
          width="1920"
          height="1080"
          controls
          playsInline
          autoPlay
          preload="none"
          onError={() => setFailed(true)}
          aria-label="Trailer: opret agenter, fordel ansvar, inviter mennesker og følg agentens computer"
        >
          <track
            kind="captions"
            src="/v24/qorpera-v24-audio.da.vtt"
            srcLang="da"
            label="Dansk (lyde)"
          />
        </video>
        <footer>
          <p>
            Fra den første idé til et fælles arbejdsrum. Se agenter, afdelinger, mennesker og computerarbejde
            i samme produktvisning.
          </p>
          {failed ? <a href={TRAILER_SOURCE}>Åbn traileren direkte</a> : null}
        </footer>
      </div>
    </dialog>
  );
}

export { ProductFilm };
