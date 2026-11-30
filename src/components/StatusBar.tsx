import React from 'react';

interface StatusBarProps {
  message: string;
  line: number;
  col: number;
  overwriteMode: boolean;
  lineCount: number;
  onToggleOverwrite: () => void;
}

export const StatusBar: React.FC<StatusBarProps> = ({
  message,
  line,
  col,
  overwriteMode,
  lineCount,
  onToggleOverwrite,
}) => {
  return (
    <div className="ide-statusbar">
      <div className="win32-sunken ide-status-panel ide-status-msg" title={message}>
        {message}
      </div>
      <div className="win32-sunken ide-status-panel ide-status-pos">
        Line: {line} &nbsp;Col: {col}
      </div>
      <div
        className="win32-sunken ide-status-panel ide-status-ins"
        title="Click to toggle Insert / Overwrite mode"
        onClick={onToggleOverwrite}
      >
        {overwriteMode ? 'Overwrite' : 'Insert'}
      </div>
      <div className="win32-sunken ide-status-panel ide-status-lines">
        <span>{lineCount} Lines in file</span>
        <span className="ide-status-grip" aria-hidden="true">
          <svg width="11" height="11" viewBox="0 0 11 11" shapeRendering="crispEdges">
            <line x1="9" y1="2" x2="2" y2="9" stroke="#808080" strokeWidth="1" />
            <line x1="10" y1="2" x2="2" y2="10" stroke="#FFFFFF" strokeWidth="1" />
            <line x1="9" y1="5" x2="5" y2="9" stroke="#808080" strokeWidth="1" />
            <line x1="10" y1="5" x2="5" y2="10" stroke="#FFFFFF" strokeWidth="1" />
            <line x1="9" y1="8" x2="8" y2="9" stroke="#808080" strokeWidth="1" />
            <line x1="10" y1="8" x2="8" y2="10" stroke="#FFFFFF" strokeWidth="1" />
          </svg>
        </span>
      </div>
    </div>
  );
};
