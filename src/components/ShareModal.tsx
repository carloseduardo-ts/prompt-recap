import { useEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n';
import type { ShareFormat } from '../lib/shareImage';

export interface ShareImage {
  url: string;
  file: File;
  format: ShareFormat;
}

export function ShareModal({ image, onClose }: { image: ShareImage; onClose: () => void }) {
  const t = useI18n().t.modal;
  const dialog = useRef<HTMLDialogElement>(null);
  const [message, setMessage] = useState(t[image.format]);
  const shareData = { files: [image.file] };
  // só alguns navegadores, quase sempre em celulares, compartilham arquivos
  const canShare = navigator.canShare?.(shareData) ?? false;

  async function share() {
    try {
      await navigator.share(shareData);
    } catch (e) {
      // AbortError: a pessoa fechou o menu sem escolher um app
      if (!(e instanceof DOMException && e.name === 'AbortError')) setMessage(t.shareFailed);
    }
  }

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
        <p role="status">{message}</p>
        <div className="row">
          {canShare && <button className="btn solid" type="button" onClick={share}>{t.share}</button>}
          <a
            className={`btn${canShare ? '' : ' solid'}`}
            href={image.url}
            download={image.file.name}
            onClick={() => setMessage(t.saved)}
          >
            {t.save}
          </a>
          <button className="btn" type="button" onClick={onClose}>{t.close}</button>
        </div>
      </div>
    </dialog>
  );
}
