import React, { useEffect, useRef, useState } from 'react';
import { DevCppLogoIcon } from './DevCppIcons';

interface CustomCodeModalProps {
  initialDraft: string;
  currentEditorCode: string;
  lastHardcodedPracticalCode: string | null;
  lastHardcodedPracticalTitle: string | null;
  onSaveAndSelect: (code: string) => void;
  onPullIntoEditor: (code: string) => void;
  onCancel: () => void;
}

export const CustomCodeModal: React.FC<CustomCodeModalProps> = ({
  initialDraft,
  currentEditorCode,
  lastHardcodedPracticalCode,
  lastHardcodedPracticalTitle,
  onSaveAndSelect,
  onPullIntoEditor,
  onCancel,
}) => {
  const [draft, setDraft] = useState<string>(initialDraft);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onCancel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onCancel]);

  const handleTextareaKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const el = e.currentTarget;
      const start = el.selectionStart;
      const end = el.selectionEnd;

      if (!e.shiftKey && start === end) {
        const next = draft.slice(0, start) + '    ' + draft.slice(end);
        setDraft(next);
        requestAnimationFrame(() => {
          if (textareaRef.current) {
            textareaRef.current.selectionStart = start + 4;
            textareaRef.current.selectionEnd = start + 4;
          }
        });
        return;
      }

      // Multi-line or Shift+Tab indent/outdent by 4 spaces
      const lineStart = draft.lastIndexOf('\n', start - 1) + 1;
      const blockEndSearch = end > start && draft[end - 1] === '\n' ? end - 1 : end;
      const rawLineEnd = draft.indexOf('\n', blockEndSearch);
      const lineEnd = rawLineEnd === -1 ? draft.length : rawLineEnd;
      const block = draft.slice(lineStart, lineEnd);
      const lines = block.split('\n');

      let firstLineDelta = 0;
      let totalDelta = 0;

      const updatedLines = lines.map((ln, idx) => {
        if (e.shiftKey) {
          let removed = 0;
          if (ln.startsWith('    ')) removed = 4;
          else if (ln.startsWith('\t')) removed = 1;
          else {
            const m = ln.match(/^ {1,3}/);
            if (m) removed = m[0].length;
          }
          if (idx === 0) firstLineDelta = -removed;
          totalDelta -= removed;
          return ln.slice(removed);
        }
        if (idx === 0) firstLineDelta = 4;
        totalDelta += 4;
        return '    ' + ln;
      });

      const next =
        draft.slice(0, lineStart) +
        updatedLines.join('\n') +
        draft.slice(lineEnd);
      setDraft(next);

      requestAnimationFrame(() => {
        if (textareaRef.current) {
          const nextStart = Math.max(lineStart, start + firstLineDelta);
          const nextEnd = Math.max(nextStart, end + totalDelta);
          textareaRef.current.selectionStart = nextStart;
          textareaRef.current.selectionEnd = nextEnd;
        }
      });
    }
  };

  return (
    <div className="win32-modal-backdrop" onClick={onCancel}>
      <div
        className="win32-raised win32-dialog win32-dialog-custom"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="ide-titlebar">
          <div className="ide-titlebar-left">
            <DevCppLogoIcon size={14} />
            <span className="ide-titlebar-text">
              Custom Code (Ctrl+K &amp; Trace Mode Target)
            </span>
          </div>
          <button
            type="button"
            className="win32-btn ide-winbtn"
            title="Close"
            aria-label="Close"
            onClick={onCancel}
          >
            ×
          </button>
        </div>

        <div className="win32-dialog-body">
          <div className="win32-dialog-custom-header">
            <label htmlFor="custom-code-textarea">
              Paste or edit custom C++ code:
            </label>
            <div className="win32-dialog-custom-tools">
              <button
                type="button"
                className="win32-btn"
                title="Copy current contents of main.cpp into this editor"
                onClick={() => {
                  setDraft(currentEditorCode);
                  textareaRef.current?.focus();
                }}
              >
                Load Current Editor
              </button>
              <button
                type="button"
                className="win32-btn"
                disabled={!lastHardcodedPracticalCode}
                title={
                  lastHardcodedPracticalTitle
                    ? `Load ${lastHardcodedPracticalTitle}`
                    : 'Select a practical from Help first'
                }
                onClick={() => {
                  if (lastHardcodedPracticalCode) {
                    setDraft(lastHardcodedPracticalCode);
                    textareaRef.current?.focus();
                  }
                }}
              >
                Load Selected Practical
              </button>
              <button
                type="button"
                className="win32-btn"
                onClick={() => {
                  setDraft('');
                  textareaRef.current?.focus();
                }}
              >
                Clear
              </button>
            </div>
          </div>

          <div className="win32-sunken-deep win32-dialog-textarea-wrap">
            <textarea
              id="custom-code-textarea"
              ref={textareaRef}
              className="win32-dialog-textarea"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={handleTextareaKeyDown}
              spellCheck={false}
              autoFocus
              placeholder="// Paste custom C++ code or functions here..."
            />
          </div>

          <div className="win32-dialog-hint">
            Tip: Tab indents 4 spaces. Use <strong>Save &amp; Select</strong> to set this as
            your target for <strong>Ctrl+K</strong> and <strong>Trace Mode (Alt+T)</strong>{' '}
            without overwriting <code>main.cpp</code>.
          </div>

          <div className="win32-dialog-actions">
            <button
              type="button"
              className="win32-btn"
              style={{ minWidth: 96 }}
              onClick={() => onSaveAndSelect(draft)}
            >
              Save &amp; Select
            </button>
            <button
              type="button"
              className="win32-btn"
              style={{ minWidth: 108 }}
              onClick={() => onPullIntoEditor(draft)}
            >
              Pull into main.cpp
            </button>
            <button
              type="button"
              className="win32-btn"
              style={{ minWidth: 68 }}
              onClick={onCancel}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
