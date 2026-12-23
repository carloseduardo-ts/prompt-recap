import { useEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n';
import type { ShareFormat } from '../lib/shareImage';

export interface ShareImage {
  url: string;
  filename: string;
  format: ShareFormat;
}

export function ShareModal({ image, onClose }: { image: ShareImage; onClose: () => void }) {
  const t = useI18n().t.modal;
  const dialog = useRef<HTMLDialogElement>(null);
  const [saved, setSaved] = useState(false);

  // showModal cuida do foco, do Esc e de bloquear o que está atrás
  useEffect(() => {
    const el = dialog.current!;
    if (!el.open) el.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      className="modal"
      aria-label={t.label}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="box">
        <img src={image.url} alt={t.preview} />
        <p role="status">{saved ? t.saved : t[image.format]}</p>
        <div className="row">
          <a className="btn solid" href={image.url} download={image.filename} onClick={() => setSaved(true)}>
            {t.save}
          </a>
          <button className="btn" type="button" onClick={onClose}>{t.close}</button>
        </div>
      </div>
    </dialog>
  );
}
