import React from 'react';
import { CppFunctionSymbol } from '../utils/cppSymbols';
import {
  IconAddToProject,
  IconCloseDoc,
  IconCompile,
  IconCompileAndRun,
  IconCopy,
  IconCut,
  IconDebug,
  IconFind,
  IconGotoBookmark,
  IconGotoLine,
  IconHelp,
  IconInsert,
  IconNewDropdown,
  IconNewFile,
  IconOpen,
  IconPaste,
  IconPrint,
  IconProjectOptions,
  IconRebuildAll,
  IconRedo,
  IconReplace,
  IconRun,
  IconSave,
  IconSaveAll,
  IconToggleBookmark,
  IconUndo,
} from './DevCppIcons';

interface ToolbarsProps {
  functions: CppFunctionSymbol[];
  classes: string[];
  selectedScopeClass: string;
  selectedFunctionLine: number | '';
  onSelectScopeClass: (className: string) => void;
  onSelectFunctionLine: (line: number) => void;
  onAction: (action: string) => void;
}

export const Toolbars: React.FC<ToolbarsProps> = ({
  functions,
  classes,
  selectedScopeClass,
  selectedFunctionLine,
  onSelectScopeClass,
  onSelectFunctionLine,
  onAction,
}) => {
  const filteredFunctions =
    selectedScopeClass === '(globals)'
      ? functions
      : functions.filter((f) => f.className === selectedScopeClass);

  return (
    <div className="ide-toolbars-wrap">
      {/* Row 1: Standard, Edit, Search, Compile/Run, Debug */}
      <div className="ide-toolbar-row">
        <div className="win32-gripper" />

        <button
          type="button"
          className="win32-toolbtn"
          title="New Source File (Ctrl+N)"
          onClick={() => onAction('file:new-source')}
        >
          <IconNewFile />
        </button>
        <button
          type="button"
          className="win32-toolbtn"
          title="Open Project or File (Ctrl+O)"
          onClick={() => onAction('file:open')}
        >
          <IconOpen />
        </button>
        <button
          type="button"
          className="win32-toolbtn"
          title="Save (Ctrl+S)"
          onClick={() => onAction('file:save')}
        >
          <IconSave />
        </button>
        <button
          type="button"
          className="win32-toolbtn"
          title="Save All"
          onClick={() => onAction('file:save-all')}
        >
          <IconSaveAll />
        </button>
        <button
          type="button"
          className="win32-toolbtn"
          title="Close (Ctrl+F4)"
          onClick={() => onAction('file:close')}
        >
          <IconCloseDoc />
        </button>

        <div className="win32-divider" />

        <button
          type="button"
          className="win32-toolbtn"
          title="Print (Ctrl+P)"
          disabled
        >
          <IconPrint />
        </button>

        <div className="win32-divider" />

        <button
          type="button"
          className="win32-toolbtn"
          title="Cut (Ctrl+X)"
          onClick={() => onAction('edit:cut')}
        >
          <IconCut />
        </button>
        <button
          type="button"
          className="win32-toolbtn"
          title="Copy (Ctrl+C)"
          onClick={() => onAction('edit:copy')}
        >
          <IconCopy />
        </button>
        <button
          type="button"
          className="win32-toolbtn"
          title="Paste (Ctrl+V)"
          onClick={() => onAction('edit:paste')}
        >
          <IconPaste />
        </button>

        <div className="win32-divider" />

        <button
          type="button"
          className="win32-toolbtn"
          title="Undo (Ctrl+Z)"
          onClick={() => onAction('edit:undo')}
        >
          <IconUndo />
        </button>
        <button
          type="button"
          className="win32-toolbtn"
          title="Redo (Shift+Ctrl+Z)"
          onClick={() => onAction('edit:redo')}
        >
          <IconRedo />
        </button>

        <div className="win32-divider" />

        <button
          type="button"
          className="win32-toolbtn"
          title="Find (Ctrl+F)"
          onClick={() => onAction('search:find')}
        >
          <IconFind />
        </button>
        <button
          type="button"
          className="win32-toolbtn"
          title="Replace (Ctrl+R)"
          onClick={() => onAction('search:replace')}
        >
          <IconReplace />
        </button>
        <button
          type="button"
          className="win32-toolbtn"
          title="Goto Line (Ctrl+G)"
          onClick={() => onAction('search:goto')}
        >
          <IconGotoLine />
        </button>

        <div className="win32-divider" />

        <button
          type="button"
          className="win32-toolbtn"
          title="Compile (Ctrl+F9)"
          onClick={() => onAction('exec:compile')}
        >
          <IconCompile />
        </button>
        <button
          type="button"
          className="win32-toolbtn"
          title="Run (Ctrl+F10)"
          onClick={() => onAction('exec:run')}
        >
          <IconRun />
        </button>
        <button
          type="button"
          className="win32-toolbtn"
          title="Compile & Run (F9)"
          onClick={() => onAction('exec:compile-run')}
        >
          <IconCompileAndRun />
        </button>
        <button
          type="button"
          className="win32-toolbtn"
          title="Rebuild All (Ctrl+F11)"
          onClick={() => onAction('exec:rebuild')}
        >
          <IconRebuildAll />
        </button>

        <div className="win32-divider" />

        <button
          type="button"
          className="win32-toolbtn"
          title="Debug (F8)"
          onClick={() => onAction('debug:start')}
        >
          <IconDebug />
        </button>

        <div className="win32-divider" />

        <button
          type="button"
          className="win32-toolbtn"
          title="About Dev-C++..."
          onClick={() => onAction('help:about')}
        >
          <IconHelp />
        </button>
      </div>

      <div className="win32-row-divider" />

      {/* Row 2: Specials Toolbar (New, Insert, Toggle, Goto, Project Tools) */}
      <div className="ide-toolbar-row">
        <div className="win32-gripper" />

        <button
          type="button"
          className="win32-toolbtn ide-toolbtn-labeled"
          title="New (Source / Project / Class)"
          onClick={() => onAction('file:new-source')}
        >
          <IconNewDropdown />
          <span>New</span>
          <span className="win32-toolbtn-split-arrow">▼</span>
        </button>

        <button
          type="button"
          className="win32-toolbtn ide-toolbtn-labeled"
          title="Insert Code Snippet / Header"
          onClick={() => onAction('tools:insert-header')}
        >
          <IconInsert />
          <span>Insert</span>
          <span className="win32-toolbtn-split-arrow">▼</span>
        </button>

        <div className="win32-divider" />

        <button
          type="button"
          className="win32-toolbtn ide-toolbtn-labeled"
          title="Toggle Bookmark"
          onClick={() => onAction('editor:toggle-bookmark')}
        >
          <IconToggleBookmark />
          <span>Toggle</span>
          <span className="win32-toolbtn-split-arrow">▼</span>
        </button>

        <button
          type="button"
          className="win32-toolbtn ide-toolbtn-labeled"
          title="Goto Bookmark / Function"
          onClick={() => onAction('search:goto')}
        >
          <IconGotoBookmark />
          <span>Goto</span>
          <span className="win32-toolbtn-split-arrow">▼</span>
        </button>

        <div className="win32-divider" />

        <button
          type="button"
          className="win32-toolbtn"
          title="Add to Project"
          onClick={() => onAction('project:new-file')}
        >
          <IconAddToProject />
        </button>
        <button
          type="button"
          className="win32-toolbtn"
          title="Project Options (Alt+P)"
          onClick={() => onAction('project:options')}
        >
          <IconProjectOptions />
        </button>
      </div>

      <div className="win32-row-divider" />

      {/* Row 3: Class / Function Scope Browser Bar */}
      <div className="ide-toolbar-row ide-scope-row">
        <div className="win32-gripper" />

        <div className="win32-select-wrap ide-scope-class">
          <select
            className="win32-select"
            value={selectedScopeClass}
            onChange={(e) => onSelectScopeClass(e.target.value)}
            aria-label="Class or Scope Filter"
          >
            <option value="(globals)">(globals)</option>
            {classes.map((cls) => (
              <option key={cls} value={cls}>
                {cls}
              </option>
            ))}
          </select>
          <div className="win32-select-btn">
            <svg width="7" height="5" viewBox="0 0 7 5">
              <polygon points="0,0 7,0 3.5,4" fill="#000000" />
            </svg>
          </div>
        </div>

        <div className="win32-select-wrap ide-scope-fn">
          <select
            className="win32-select"
            value={selectedFunctionLine}
            onChange={(e) => {
              const line = Number(e.target.value);
              if (line > 0) onSelectFunctionLine(line);
            }}
            aria-label="Function Signature"
          >
            {filteredFunctions.length === 0 ? (
              <option value="">(no functions)</option>
            ) : (
              filteredFunctions.map((fn) => (
                <option key={`${fn.signature}-${fn.line}`} value={fn.line}>
                  {fn.signature}
                </option>
              ))
            )}
          </select>
          <div className="win32-select-btn">
            <svg width="7" height="5" viewBox="0 0 7 5">
              <polygon points="0,0 7,0 3.5,4" fill="#000000" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};
