import { useEffect, useRef, useState } from 'react';
import type { ShareFormat } from '../lib/shareImage';

export interface ShareImage {
  url: string;
  filename: string;
  format: ShareFormat;
}

const HINT: Record<ShareFormat, string> = {
  story: 'Formato 9:16, para os stories.',
  post: 'Formato quadrado, para o feed.',
};

export function ShareModal({ image, onClose }: { image: ShareImage; onClose: () => void }) {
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
      aria-label="Imagem para o Instagram"
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="box">
        <img src={image.url} alt="Prévia da imagem para o Instagram" />
        <p role="status">{saved ? 'Pronto! Agora é só abrir o Instagram e postar.' : HINT[image.format]}</p>
        <div className="row">
          <a className="btn solid" href={image.url} download={image.filename} onClick={() => setSaved(true)}>
            Salvar imagem
          </a>
          <button className="btn" type="button" onClick={onClose}>Fechar</button>
        </div>
      </div>
    </dialog>
  );
}
