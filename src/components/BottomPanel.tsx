import React from 'react';
import { IconTabCheck, IconTabLog } from './DevCppIcons';

export type BottomTab =
  | 'Compiler'
  | 'Resources'
  | 'Compile Log'
  | 'Debug'
  | 'Find Results';

export interface CompilerMessageRow {
  line: string;
  file: string;
  message: string;
}

interface BottomPanelProps {
  height: number;
  activeTab: BottomTab;
  onTabChange: (tab: BottomTab) => void;
  compilerRows: CompilerMessageRow[];
  compileLogText: string;
}

export const BottomPanel: React.FC<BottomPanelProps> = ({
  height,
  activeTab,
  onTabChange,
  compilerRows,
  compileLogText,
}) => {
  const tabs: BottomTab[] = [
    'Compiler',
    'Resources',
    'Compile Log',
    'Debug',
    'Find Results',
  ];

  return (
    <section className="ide-bottom-panel" style={{ height: `${height}px` }}>
      {/* Sunken Content Box */}
      <div className="win32-sunken-deep ide-bottom-content">
        {activeTab === 'Compiler' && (
          <div className="ide-compiler-table">
            <div className="ide-compiler-header">
              <div className="win32-raised-thin ide-col-line">Line</div>
              <div className="win32-raised-thin ide-col-file">File</div>
              <div className="win32-raised-thin ide-col-msg">Message</div>
            </div>
            <div className="ide-compiler-rows">
              {compilerRows.map((row, idx) => (
                <div key={idx} className="ide-compiler-row">
                  <div className="ide-col-line">{row.line}</div>
                  <div className="ide-col-file">{row.file}</div>
                  <div className="ide-col-msg">{row.message}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'Resources' && (
          <div className="ide-compiler-table">
            <div className="ide-compiler-header">
              <div className="win32-raised-thin ide-col-line">Line</div>
              <div className="win32-raised-thin ide-col-file">File</div>
              <div className="win32-raised-thin ide-col-msg">Message</div>
            </div>
            <div className="ide-compiler-rows">
              <div className="ide-compiler-row">
                <div className="ide-col-line" />
                <div className="ide-col-file" />
                <div className="ide-col-msg">No resource script messages.</div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Compile Log' && (
          <pre className="ide-compile-log">{compileLogText}</pre>
        )}

        {activeTab === 'Debug' && (
          <div className="ide-bottom-plain">
            GDB 5.2.1 (MinGW) standby. Ready when debugging starts.
          </div>
        )}

        {activeTab === 'Find Results' && (
          <div className="ide-bottom-plain">
            No search results yet. Use Search -&gt; Find (Ctrl+F).
          </div>
        )}
      </div>

      {/* Bottom Win32 Tabs */}
      <div className="ide-bottom-tabs">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            className={`win32-tab-bottom ${activeTab === tab ? 'is-active' : ''}`}
            onClick={() => onTabChange(tab)}
          >
            {tab === 'Compiler' && <IconTabCheck />}
            {tab === 'Compile Log' && <IconTabLog />}
            <span>{tab}</span>
          </button>
        ))}
      </div>
    </section>
  );
};
