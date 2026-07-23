'use client';
import React, { useState, useEffect } from 'react';
import { IoClose } from "react-icons/io5";

interface ContactProps {
  showModal: boolean;
  closeModal: () => void;
}

const Contact: React.FC<ContactProps> = ({ showModal, closeModal }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState('');
  const [isClosing, setIsClosing] = useState(false);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = 'hidden';
      setIsClosing(false);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [showModal]);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      closeModal();
      setIsClosing(false);
    }, 300);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => {
          setStatus('');
          handleClose();
        }, 2000);
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  if (!showModal && !isClosing) {
    return null;
  }

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-300 ${
        showModal && !isClosing ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
    >
      {/* Dark Backdrop */}
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-md transition-opacity duration-300"
        onClick={handleClose}
      />

      {/* Modal Content */}
      <div
        className={`relative w-full max-w-lg transform overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card-bg)] p-8 sm:p-10 shadow-2xl backdrop-blur-2xl transition-all duration-300 ${
          showModal && !isClosing ? 'scale-100 translate-y-0' : 'scale-95 translate-y-4'
        }`}
      >
        {/* Subtle Ambient Glow */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute right-5 top-5 p-2 text-[var(--text-secondary)] transition-colors hover:text-[var(--foreground)] cursor-pointer rounded-full hover:bg-white/10"
        >
          <IoClose size={22} />
        </button>

        <div className="mb-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--foreground)] tracking-tight">Get in Touch</h2>
          <p className="mt-2 text-sm text-[var(--text-secondary)] font-normal">I'd love to hear from you. Send me a message!</p>
        </div>

        {status === 'success' ? (
          <div className="flex flex-col items-center justify-center py-8 text-center space-y-4 animate-in fade-in zoom-in duration-300">
            <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mb-2 border border-emerald-500/20">
              <svg className="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
            <p className="text-xl font-bold text-[var(--foreground)]">Message Sent!</p>
            <p className="text-sm text-[var(--text-secondary)]">Thanks for reaching out. I'll get back to you soon.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] ml-1">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full rounded-2xl bg-black/40 dark:bg-white/[0.03] border border-[var(--input-border)] px-4 py-3 text-sm text-[var(--foreground)] placeholder-[var(--text-muted)] transition-all focus:border-white/40 focus:bg-black/60 focus:outline-none focus:ring-1 focus:ring-white/20"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] ml-1">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full rounded-2xl bg-black/40 dark:bg-white/[0.03] border border-[var(--input-border)] px-4 py-3 text-sm text-[var(--foreground)] placeholder-[var(--text-muted)] transition-all focus:border-white/40 focus:bg-black/60 focus:outline-none focus:ring-1 focus:ring-white/20"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="message" className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] ml-1">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                className="w-full resize-none rounded-2xl bg-black/40 dark:bg-white/[0.03] border border-[var(--input-border)] px-4 py-3 text-sm text-[var(--foreground)] placeholder-[var(--text-muted)] transition-all focus:border-white/40 focus:bg-black/60 focus:outline-none focus:ring-1 focus:ring-white/20"
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="group w-full cursor-pointer rounded-2xl bg-[var(--button-primary)] px-4 py-3.5 font-semibold text-sm text-[var(--button-primary-text)] transition-all hover:opacity-90 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed mt-2 shadow-lg shadow-black/20"
              disabled={status === 'sending'}
            >
              {status === 'sending' ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-4 w-4 text-[var(--button-primary-text)]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Sending...
                </span>
              ) : (
                'Send Message'
              )}
            </button>

            {status === 'error' && (
              <p className="text-center text-xs font-medium text-rose-400 animate-pulse mt-2">
                Something went wrong. Please try again.
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
};

export default Contact;