/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import { motion, usePresence } from 'motion/react';

const escapeStack: Array<{ close: () => void }> = [];

const onEscape = (e: KeyboardEvent) => {
  if (e.key !== 'Escape' || e.defaultPrevented || e.isComposing) return;
  const top = escapeStack[escapeStack.length - 1];
  if (!top) return;
  e.preventDefault();
  top.close();
};

/** Esc chỉ đóng lớp mở sau cùng, không đóng dồn các popup nằm dưới. */
export function useEscapeToClose(isOpen: boolean, onClose: () => void): void {
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    if (!isOpen) return;
    const layer = { close: () => closeRef.current() };
    if (escapeStack.length === 0) window.addEventListener('keydown', onEscape);
    escapeStack.push(layer);
    return () => {
      escapeStack.splice(escapeStack.indexOf(layer), 1);
      if (escapeStack.length === 0) window.removeEventListener('keydown', onEscape);
    };
  }, [isOpen]);
}

const EXIT_MS = 180;

interface OverlayShellProps {
  onClose: () => void;
  label: string;
  placement?: 'right' | 'center';
  /** Lớp CSS của khung nội dung (độ rộng, bo góc…) */
  className: string;
  children: React.ReactNode;
}

/**
 * Khung popup dùng chung, đặt trực tiếp trong <AnimatePresence>.
 * Bấm đóng là lớp phủ nhả chuột ngay. Khung được gỡ theo hẹn giờ, không chờ hoạt họa chạy xong,
 * nên không bị kẹt khi máy chậm, tab chạy ngầm hoặc app đang đồng bộ dữ liệu.
 */
export const OverlayShell: React.FC<OverlayShellProps> = ({ onClose, label, placement = 'right', className, children }) => {
  const [isPresent, safeToRemove] = usePresence();
  const removeRef = useRef(safeToRemove);
  removeRef.current = safeToRemove;
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isPresent) return;
    const timer = window.setTimeout(() => removeRef.current?.(), EXIT_MS);
    return () => window.clearTimeout(timer);
  }, [isPresent]);

  // Đưa focus vào popup để phím Enter/Space không bấm lại hàng công việc phía sau
  useEffect(() => {
    const panel = panelRef.current;
    if (panel && !panel.contains(document.activeElement)) panel.focus({ preventScroll: true });
  }, []);

  const isRight = placement === 'right';
  const shown = isRight ? { x: 0 } : { opacity: 1, scale: 1, y: 0 };
  const hidden = isRight ? { x: '100%' } : { opacity: 0, scale: 0.96, y: 8 };
  const enter = isRight
    ? { type: 'spring' as const, damping: 30, stiffness: 300, mass: 0.8 }
    : { duration: 0.22, ease: [0.16, 1, 0.3, 1] as const };
  const leave = { duration: EXIT_MS / 1000, ease: 'easeOut' as const };

  return (
    <div
      className={`fixed inset-0 z-50 flex overflow-hidden ${isRight ? 'justify-end' : 'items-center justify-center p-4'}`}
      style={{ pointerEvents: isPresent ? undefined : 'none' }}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isPresent ? 1 : 0 }}
        transition={isPresent ? { duration: 0.22, ease: 'easeOut' } : leave}
        className="fixed inset-0 bg-black/40 backdrop-blur-xs"
        onClick={onClose}
      />
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        style={{ outline: 'none' }}
        initial={hidden}
        animate={isPresent ? shown : hidden}
        transition={isPresent ? enter : leave}
        className={`relative z-10 bg-surface shadow-sheet flex flex-col overflow-hidden ${className}`}
      >
        {children}
      </motion.div>
    </div>
  );
};
