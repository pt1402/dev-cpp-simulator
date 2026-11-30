import React from 'react';
import { DevCppLogoIcon } from './DevCppIcons';

interface TitleBarProps {
  isMaximized?: boolean;
  onMinimize?: () => void;
  onMaximize?: () => void;
  onClose?: () => void;
}

export const STATIC_TITLE_TEXT = 'Dev-C++ 4.9.9.2 - [ main.cpp ] - Project1.dev';

export const TitleBar: React.FC<TitleBarProps> = ({
  isMaximized = true,
  onMinimize,
  onMaximize,
  onClose,
}) => {
  return (
    <div className="ide-titlebar">
      <div className="ide-titlebar-left">
        <span className="ide-titlebar-icon">
          <DevCppLogoIcon size={15} />
        </span>
        <span className="ide-titlebar-text" title={STATIC_TITLE_TEXT}>
          {STATIC_TITLE_TEXT}
        </span>
      </div>
      <div className="ide-titlebar-controls">
        <button
          type="button"
          className="ide-caption-btn"
          title="Minimize"
          aria-label="Minimize"
          onClick={onMinimize}
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <line x1="1" y1="5.5" x2="9" y2="5.5" stroke="currentColor" strokeWidth="1" />
          </svg>
        </button>
        <button
          type="button"
          className="ide-caption-btn"
          title={isMaximized ? 'Restore Down' : 'Maximize'}
          aria-label={isMaximized ? 'Restore Down' : 'Maximize'}
          onClick={onMaximize}
        >
          {isMaximized ? (
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path
                d="M3 3V1.5H8.5V7H7"
                stroke="currentColor"
                strokeWidth="1"
              />
              <rect
                x="1.5"
                y="3"
                width="5.5"
                height="5.5"
                stroke="currentColor"
                strokeWidth="1"
              />
            </svg>
          ) : (
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <rect
                x="1.5"
                y="1.5"
                width="7"
                height="7"
                stroke="currentColor"
                strokeWidth="1"
              />
            </svg>
          )}
        </button>
        <button
          type="button"
          className="ide-caption-btn ide-caption-btn-close"
          title="Close"
          aria-label="Close"
          onClick={onClose}
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path
              d="M1.5 1.5L8.5 8.5M8.5 1.5L1.5 8.5"
              stroke="currentColor"
              strokeWidth="1"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};
