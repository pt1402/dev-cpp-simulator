import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { PRACTICALS, PracticalEntry } from './data/practicals';
import { parseCppSymbols } from './utils/cppSymbols';
import { TitleBar, STATIC_TITLE_TEXT } from './components/TitleBar';
import { MenuBar } from './components/MenuBar';
import { Toolbars } from './components/Toolbars';
import { LeftSidebar, SidebarTab } from './components/LeftSidebar';
import { CodeEditor, CodeEditorHandle } from './components/CodeEditor';
import { BottomPanel, BottomTab, CompilerMessageRow } from './components/BottomPanel';
import { StatusBar } from './components/StatusBar';
import { DevCppLogoIcon, IconCppFile } from './components/DevCppIcons';
import { CustomCodeModal } from './components/CustomCodeModal';

const FIXED_FILENAME = 'main.cpp';
const CUSTOM_CODE_STORAGE_KEY = 'devcpp_custom_code';

function loadSavedCustomCode(): string {
  try {
    return localStorage.getItem(CUSTOM_CODE_STORAGE_KEY) ?? '';
  } catch {
    return '';
  }
}

function createCustomPracticalEntry(source: string): PracticalEntry {
  return {
    id: 'custom',
    group: 'practicals',
    practicalNumber: null,
    subPart: null,
    title: 'Custom Code',
    shortTitle: 'Custom Code',
    filename: FIXED_FILENAME,
    code: source,
  };
}

export const App: React.FC = () => {
  const [lastSelectedPractical, setLastSelectedPractical] =
    useState<PracticalEntry | null>(null);
  const [lastHardcodedPractical, setLastHardcodedPractical] =
    useState<PracticalEntry | null>(null);
  const [customCode, setCustomCode] = useState<string>(() => loadSavedCustomCode());
  const [code, setCode] = useState<string>('');
  const [savedCode, setSavedCode] = useState<string>('');
  const [isMaximized, setIsMaximized] = useState<boolean>(true);
  const [traceMode, setTraceMode] = useState<boolean>(false);

  // Cursor & editor state
  const [line, setLine] = useState<number>(1);
  const [col, setCol] = useState<number>(1);
  const [lineCount, setLineCount] = useState<number>(1);
  const [overwriteMode, setOverwriteMode] = useState<boolean>(false);

  // Panels & layout
  const [showSidebar, setShowSidebar] = useState<boolean>(true);
  const [showStatusBar, setShowStatusBar] = useState<boolean>(true);
  const [sidebarWidth, setSidebarWidth] = useState<number>(200);
  const [bottomHeight, setBottomHeight] = useState<number>(110);
  const [sidebarTab, setSidebarTab] = useState<SidebarTab>('Project');
  const [bottomTab, setBottomTab] = useState<BottomTab>('Compiler');

  // Scope dropdown state
  const [selectedScopeClass, setSelectedScopeClass] = useState<string>('(globals)');
  const [selectedFunctionLine, setSelectedFunctionLine] = useState<number | ''>('');

  // Status & compile messages
  const [statusMessage, setStatusMessage] = useState<string>('Ready');
  const [compilerRows, setCompilerRows] = useState<CompilerMessageRow[]>([
    {
      line: '',
      file: FIXED_FILENAME,
      message: 'Dev-C++ 4.9.9.2 ready.',
    },
  ]);
  const [compileLogText, setCompileLogText] = useState<string>(
    `Compiler: Default compiler\nBuilding Makefile: "D:\\Projects\\dev-cpp-simulator\\Makefile.win"\nReady.`
  );

  // Classic Win32 dialogs
  const [showAboutModal, setShowAboutModal] = useState<boolean>(false);
  const [showGotoModal, setShowGotoModal] = useState<boolean>(false);
  const [showCustomModal, setShowCustomModal] = useState<boolean>(false);
  const [gotoInput, setGotoInput] = useState<string>('1');

  const editorRef = useRef<CodeEditorHandle | null>(null);
  const isResizingSidebar = useRef<boolean>(false);
  const isResizingBottom = useRef<boolean>(false);

  const isModified = code !== savedCode;

  // Dynamic C++ symbol parsing for Classes tab & Scope dropdown
  const parsedSymbols = useMemo(() => parseCppSymbols(code), [code]);
  const classNames = useMemo(
    () => parsedSymbols.classes.map((c) => c.name),
    [parsedSymbols.classes]
  );

  useEffect(() => {
    document.title = STATIC_TITLE_TEXT;
  }, []);

  useEffect(() => {
    if (
      selectedScopeClass !== '(globals)' &&
      !classNames.includes(selectedScopeClass)
    ) {
      setSelectedScopeClass('(globals)');
    }
  }, [classNames, selectedScopeClass]);

  // Resizable splitter drag handlers
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isResizingSidebar.current) {
        const nextWidth = Math.max(120, Math.min(450, e.clientX - 4));
        setSidebarWidth(nextWidth);
      }
      if (isResizingBottom.current) {
        const statusOffset = showStatusBar ? 22 : 4;
        const nextHeight = Math.max(
          64,
          Math.min(420, window.innerHeight - e.clientY - statusOffset)
        );
        setBottomHeight(nextHeight);
      }
    };
    const handleMouseUp = () => {
      isResizingSidebar.current = false;
      isResizingBottom.current = false;
      document.body.style.cursor = '';
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [showStatusBar]);

  const persistCustomCode = useCallback((source: string) => {
    setCustomCode(source);
    try {
      localStorage.setItem(CUSTOM_CODE_STORAGE_KEY, source);
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, []);

  const pullPracticalCode = useCallback((entry: PracticalEntry) => {
    setLastSelectedPractical(entry);
    if (entry.id !== 'custom') {
      setLastHardcodedPractical(entry);
    }
    editorRef.current?.replaceCodeUndoable(entry.code);
    setSelectedScopeClass('(globals)');
    setSelectedFunctionLine('');
    setStatusMessage('Ready');
  }, []);

  const handleSaveAndSelectCustom = useCallback(
    (source: string) => {
      persistCustomCode(source);
      setLastSelectedPractical(createCustomPracticalEntry(source));
      setShowCustomModal(false);
      editorRef.current?.focus();
    },
    [persistCustomCode]
  );

  const handlePullCustomIntoEditor = useCallback(
    (source: string) => {
      persistCustomCode(source);
      pullPracticalCode(createCustomPracticalEntry(source));
      setShowCustomModal(false);
    },
    [persistCustomCode, pullPracticalCode]
  );

  const handleToggleTraceMode = useCallback(() => {
    const next = !traceMode;
    setTraceMode(next);
    if (next && !lastSelectedPractical) {
      setBottomTab('Compiler');
      setCompilerRows([
        {
          line: '',
          file: FIXED_FILENAME,
          message:
            'Trace Mode enabled. Select a Practical from the Help menu to set the trace guide.',
        },
      ]);
    } else {
      editorRef.current?.focus();
    }
  }, [lastSelectedPractical, traceMode]);

  const handleRepullPractical = useCallback(() => {
    if (!lastSelectedPractical) {
      setStatusMessage('No practical selected from Help yet.');
      setCompilerRows([
        {
          line: '',
          file: FIXED_FILENAME,
          message: 'No practical selected from Help yet.',
        },
      ]);
      return;
    }
    pullPracticalCode(lastSelectedPractical);
  }, [lastSelectedPractical, pullPracticalCode]);

  // Global Ctrl+K, Alt+T, and Ctrl+RightArrow shortcut listener when focus is outside CodeMirror
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented || showCustomModal || showAboutModal || showGotoModal) {
        return;
      }
      if (
        e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        e.key.toLowerCase() === 'k'
      ) {
        e.preventDefault();
        e.stopPropagation();
        handleRepullPractical();
        return;
      }
      if (
        e.altKey &&
        !e.ctrlKey &&
        !e.metaKey &&
        e.key.toLowerCase() === 't'
      ) {
        e.preventDefault();
        e.stopPropagation();
        handleToggleTraceMode();
        return;
      }
      if (
        e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        !e.shiftKey &&
        e.key === 'ArrowRight' &&
        traceMode &&
        lastSelectedPractical !== null
      ) {
        e.preventDefault();
        e.stopPropagation();
        editorRef.current?.completeTraceLine();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    handleRepullPractical,
    handleToggleTraceMode,
    lastSelectedPractical,
    showAboutModal,
    showCustomModal,
    showGotoModal,
    traceMode,
  ]);

  const handleCursorChange = useCallback(
    (nextLine: number, nextCol: number, nextLines: number) => {
      setLine(nextLine);
      setCol(nextCol);
      setLineCount(nextLines);
    },
    []
  );

  const handleJumpToLine = useCallback((targetLine: number) => {
    setSelectedFunctionLine(targetLine);
    editorRef.current?.jumpToLine(targetLine);
  }, []);

  const handleAction = useCallback(
    (action: string) => {
      switch (action) {
        case 'file:new-source':
        case 'project:new-file':
        case 'file:close': {
          editorRef.current?.replaceCodeUndoable('');
          setSelectedScopeClass('(globals)');
          setSelectedFunctionLine('');
          setStatusMessage('Cleared main.cpp');
          break;
        }
        case 'help:repull-practical':
          handleRepullPractical();
          break;
        case 'help:trace-mode':
          handleToggleTraceMode();
          break;
        case 'help:custom-code':
          setShowCustomModal(true);
          break;
        case 'file:save':
        case 'file:save-all':
          setSavedCode(code);
          setStatusMessage(`Saved ${FIXED_FILENAME}`);
          break;
        case 'edit:undo':
          editorRef.current?.undo();
          break;
        case 'edit:redo':
          editorRef.current?.redo();
          break;
        case 'edit:select-all':
          editorRef.current?.selectAll();
          break;
        case 'edit:cut': {
          const selected = editorRef.current?.getSelectedText() || '';
          if (selected) {
            navigator.clipboard?.writeText(selected).catch(() => {});
            editorRef.current?.replaceSelection('');
          }
          break;
        }
        case 'edit:copy': {
          const selected = editorRef.current?.getSelectedText() || '';
          if (selected) {
            navigator.clipboard?.writeText(selected).catch(() => {});
          }
          break;
        }
        case 'edit:paste':
          navigator.clipboard
            ?.readText()
            .then((text) => {
              if (text) editorRef.current?.insertText(text);
            })
            .catch(() => {});
          break;
        case 'edit:toggle-insert':
          setOverwriteMode((prev) => !prev);
          break;
        case 'search:goto':
          setGotoInput(String(line));
          setShowGotoModal(true);
          break;
        case 'view:toggle-sidebar':
          setShowSidebar((v) => !v);
          break;
        case 'view:toggle-statusbar':
          setShowStatusBar((v) => !v);
          break;
        case 'view:compiler-tab':
          setBottomTab('Compiler');
          break;
        case 'view:compile-log-tab':
          setBottomTab('Compile Log');
          break;
        case 'tools:insert-header':
          editorRef.current?.insertText('#include <iostream>\nusing namespace std;\n');
          break;
        case 'exec:compile':
        case 'exec:rebuild':
        case 'exec:syntax': {
          const exeName = FIXED_FILENAME.replace(/\.cpp$/i, '.exe');
          setBottomTab('Compiler');
          setCompilerRows([
            {
              line: '',
              file: FIXED_FILENAME,
              message: `g++.exe "${FIXED_FILENAME}" -o "${exeName}" -I"C:\\Dev-Cpp\\include" (0 errors, 0 warnings)`,
            },
          ]);
          setCompileLogText(
            `Compiler: Default compiler\nExecuting  g++.exe...\ng++.exe "${FIXED_FILENAME}" -o "${exeName}" -I"C:\\Dev-Cpp\\lib\\gcc\\mingw32\\3.4.2\\include" -I"C:\\Dev-Cpp\\include"\nExecution terminated\nCompilation successful`
          );
          setStatusMessage(`Compiled ${FIXED_FILENAME} - 0 errors, 0 warnings`);
          break;
        }
        case 'exec:run':
        case 'exec:compile-run':
          setBottomTab('Compile Log');
          setCompileLogText(
            `Compiler: Default compiler\nExecuting  ${FIXED_FILENAME.replace(/\.cpp$/i, '.exe')}...\n[Phase 1 IDE Shell] Execution engine will connect in Phase 2.`
          );
          setStatusMessage(`Ready (${FIXED_FILENAME})`);
          break;
        case 'help:about':
        case 'help:contents':
          setShowAboutModal(true);
          break;
        default:
          setStatusMessage(`Command: ${action}`);
      }
    },
    [code, handleRepullPractical, handleToggleTraceMode, line]
  );

  return (
    <div className="ide-shell">
      <TitleBar
        isMaximized={isMaximized}
        onMinimize={() => setStatusMessage('Window minimize (web shell)')}
        onMaximize={() => setIsMaximized((v) => !v)}
        onClose={() => handleAction('file:close')}
      />

      <MenuBar
        practicals={PRACTICALS}
        activePracticalId={lastSelectedPractical?.id ?? null}
        hasLastSelectedPractical={lastSelectedPractical !== null}
        traceMode={traceMode}
        onSelectPractical={pullPracticalCode}
        onMenuAction={handleAction}
        showSidebar={showSidebar}
        showStatusBar={showStatusBar}
      />

      <Toolbars
        functions={parsedSymbols.functions}
        classes={classNames}
        selectedScopeClass={selectedScopeClass}
        selectedFunctionLine={selectedFunctionLine}
        onSelectScopeClass={(cls) => {
          setSelectedScopeClass(cls);
          setSelectedFunctionLine('');
        }}
        onSelectFunctionLine={handleJumpToLine}
        onAction={handleAction}
      />

      {/* Main Split Workspace */}
      <div className="ide-workspace">
        {showSidebar && (
          <>
            <LeftSidebar
              width={sidebarWidth}
              activeTab={sidebarTab}
              onTabChange={setSidebarTab}
              activeFilename={FIXED_FILENAME}
              classes={parsedSymbols.classes}
              onJumpToLine={handleJumpToLine}
            />
            <div
              className="ide-splitter-v"
              role="separator"
              aria-orientation="vertical"
              onMouseDown={() => {
                isResizingSidebar.current = true;
                document.body.style.cursor = 'col-resize';
              }}
            />
          </>
        )}

        <div className="ide-main-col">
          {/* Center Document Pane */}
          <main className="ide-editor-pane">
            <div className="ide-doc-tabs">
              <div className="ide-doc-tabs-left">
                <div className="win32-tab is-active ide-doc-tab">
                  <IconCppFile />
                  <span>
                    {FIXED_FILENAME}
                    {isModified ? ' *' : ''}
                  </span>
                  <button
                    type="button"
                    className="ide-doc-tab-close"
                    title="Close File"
                    aria-label="Close File"
                    onClick={() => handleAction('file:close')}
                  >
                    ×
                  </button>
                </div>
              </div>
            </div>

            <div className="win32-sunken-deep ide-editor-container">
              <CodeEditor
                ref={editorRef}
                value={code}
                docKey={FIXED_FILENAME}
                overwriteMode={overwriteMode}
                traceMode={traceMode}
                lastPulledCode={lastSelectedPractical ? lastSelectedPractical.code : null}
                onRepullPractical={handleRepullPractical}
                onToggleTraceMode={handleToggleTraceMode}
                onChange={setCode}
                onCursorChange={handleCursorChange}
                onToggleOverwrite={() => setOverwriteMode((v) => !v)}
              />
            </div>
          </main>

          {/* Horizontal Splitter */}
          <div
            className="ide-splitter-h"
            role="separator"
            aria-orientation="horizontal"
            onMouseDown={() => {
              isResizingBottom.current = true;
              document.body.style.cursor = 'row-resize';
            }}
          />

          <BottomPanel
            height={bottomHeight}
            activeTab={bottomTab}
            onTabChange={setBottomTab}
            compilerRows={compilerRows}
            compileLogText={compileLogText}
          />
        </div>
      </div>

      {showStatusBar && (
        <StatusBar
          message={statusMessage}
          line={line}
          col={col}
          overwriteMode={overwriteMode}
          lineCount={lineCount}
          onToggleOverwrite={() => setOverwriteMode((v) => !v)}
        />
      )}

      {/* Classic Win32 Custom Code Modal */}
      {showCustomModal && (
        <CustomCodeModal
          initialDraft={customCode}
          currentEditorCode={code}
          lastHardcodedPracticalCode={lastHardcodedPractical?.code ?? null}
          lastHardcodedPracticalTitle={lastHardcodedPractical?.title ?? null}
          onSaveAndSelect={handleSaveAndSelectCustom}
          onPullIntoEditor={handlePullCustomIntoEditor}
          onCancel={() => setShowCustomModal(false)}
        />
      )}

      {/* Classic Win32 About Dev-C++ Dialog */}
      {showAboutModal && (
        <div className="win32-modal-backdrop" onClick={() => setShowAboutModal(false)}>
          <div
            className="win32-raised win32-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="ide-titlebar">
              <div className="ide-titlebar-left">
                <DevCppLogoIcon size={14} />
                <span className="ide-titlebar-text">About Dev-C++</span>
              </div>
              <button
                type="button"
                className="win32-btn ide-winbtn"
                onClick={() => setShowAboutModal(false)}
              >
                ×
              </button>
            </div>
            <div className="win32-dialog-body">
              <div className="win32-dialog-row">
                <DevCppLogoIcon size={32} />
                <div>
                  <strong>Bloodshed Dev-C++ 4.9.9.2</strong>
                  <div style={{ marginTop: 4 }}>
                    Classic Win32 IDE Simulator — Data Structures Lab Manual Edition
                  </div>
                  <div style={{ marginTop: 4, color: '#404040' }}>
                    Loaded Practicals: {PRACTICALS.length} Zero-STL C++ programs available in{' '}
                    <strong>Help</strong> menu.
                  </div>
                </div>
              </div>
              <div className="win32-dialog-actions">
                <button
                  type="button"
                  className="win32-btn"
                  style={{ minWidth: 72 }}
                  onClick={() => setShowAboutModal(false)}
                >
                  OK
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Classic Win32 Goto Line Dialog */}
      {showGotoModal && (
        <div className="win32-modal-backdrop" onClick={() => setShowGotoModal(false)}>
          <div
            className="win32-raised win32-dialog"
            style={{ width: 260 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="ide-titlebar">
              <div className="ide-titlebar-left">
                <span className="ide-titlebar-text">Goto Line</span>
              </div>
              <button
                type="button"
                className="win32-btn ide-winbtn"
                onClick={() => setShowGotoModal(false)}
              >
                ×
              </button>
            </div>
            <form
              className="win32-dialog-body"
              onSubmit={(e) => {
                e.preventDefault();
                const target = Number(gotoInput);
                if (!Number.isNaN(target) && target >= 1) {
                  handleJumpToLine(target);
                }
                setShowGotoModal(false);
              }}
            >
              <label htmlFor="goto-line-input">
                Enter new line number (1 - {lineCount}):
              </label>
              <input
                id="goto-line-input"
                type="number"
                min={1}
                max={lineCount}
                className="win32-dialog-input"
                value={gotoInput}
                onChange={(e) => setGotoInput(e.target.value)}
                autoFocus
              />
              <div className="win32-dialog-actions">
                <button type="submit" className="win32-btn" style={{ minWidth: 68 }}>
                  OK
                </button>
                <button
                  type="button"
                  className="win32-btn"
                  style={{ minWidth: 68 }}
                  onClick={() => setShowGotoModal(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
