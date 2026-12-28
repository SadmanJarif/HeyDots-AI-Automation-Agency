import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { ContactForm } from './ContactForm';

/** Short message form in a native dialog. `topic` says which button opened it. */
const ContactDialog: React.FC<{ topic: string; onClose: () => void }> = ({ topic, onClose }) => {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    d?.showModal();
    return () => d?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="contact-dialog-title"
      data-lenis-prevent
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="max-h-[94dvh] w-[calc(100%-24px)] max-w-[540px] overflow-y-auto overscroll-contain rounded-panel bg-[#f7f7fd] p-6 text-navy sm:p-9"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[15px] font-medium text-[#4a31d6]">{topic}</p>
          <h2 id="contact-dialog-title" className="display mt-1 text-[38px] !text-navy">
            Tell us what you need
          </h2>
        </div>
        <button type="button" onClick={onClose} aria-label="Close" className="grid h-12 w-12 shrink-0 cursor-pointer place-items-center rounded-control bg-[#e4e6f4] focus-visible:outline-2 focus-visible:outline-[#6d4aff]">
          <X size={20} aria-hidden="true" />
        </button>
      </div>
      <p className="mb-6 mt-2 text-[16px] text-[#414a70]">A founder replies within one business day.</p>
      <ContactForm topic={topic} source="Contact dialog" onDone={onClose} />
    </dialog>
  );
};

export default ContactDialog;
