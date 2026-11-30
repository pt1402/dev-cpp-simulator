import React, { useEffect, useImperativeHandle, useRef } from 'react';
import {
  EditorState,
  EditorSelection,
  Compartment,
  Prec,
  RangeSetBuilder,
} from '@codemirror/state';
import {
  Decoration,
  DecorationSet,
  EditorView,
  ViewPlugin,
  ViewUpdate,
  WidgetType,
  keymap,
  lineNumbers,
  highlightSpecialChars,
  drawSelection,
  rectangularSelection,
} from '@codemirror/view';
import {
  defaultKeymap,
  history,
  historyKeymap,
  indentWithTab,
  isolateHistory,
  undo,
  redo,
} from '@codemirror/commands';
import { cpp } from '@codemirror/lang-cpp';
import {
  HighlightStyle,
  syntaxHighlighting,
  bracketMatching,
  indentUnit,
} from '@codemirror/language';
import { tags as t } from '@lezer/highlight';

export interface CodeEditorHandle {
  undo: () => void;
  redo: () => void;
  selectAll: () => void;
  focus: () => void;
  jumpToLine: (line: number) => void;
  insertText: (text: string) => void;
  replaceCodeUndoable: (nextCode: string) => void;
  completeTraceLine: () => boolean;
  getSelectedText: () => string;
  replaceSelection: (text: string) => void;
}

interface CodeEditorProps {
  value: string;
  docKey: string;
  overwriteMode: boolean;
  traceMode: boolean;
  lastPulledCode: string | null;
  onRepullPractical: () => void;
  onToggleTraceMode: () => void;
  onChange: (nextValue: string) => void;
  onCursorChange: (line: number, col: number, lineCount: number) => void;
  onToggleOverwrite: () => void;
}

class TraceGhostWidget extends WidgetType {
  constructor(readonly text: string) {
    super();
  }

  eq(other: TraceGhostWidget): boolean {
    return other.text === this.text;
  }

  toDOM(): HTMLElement {
    const span = document.createElement('span');
    span.className = 'cm-trace-ghost';
    span.textContent = this.text;
    span.setAttribute('aria-hidden', 'true');
    return span;
  }

  ignoreEvent(): boolean {
    return true;
  }
}

function getVisualWidth(text: string, tabWidth = 4): number {
  let col = 0;
  for (let i = 0; i < text.length; i++) {
    if (text[i] === '\t') {
      col += tabWidth - (col % tabWidth);
    } else {
      col += 1;
    }
  }
  return col;
}

function sliceTargetFromVisualCol(
  targetLine: string,
  targetStartCol: number,
  tabWidth = 4
): string {
  let col = 0;
  let idx = 0;
  while (idx < targetLine.length && col < targetStartCol) {
    if (targetLine[idx] === '\t') {
      const nextCol = col + (tabWidth - (col % tabWidth));
      if (nextCol > targetStartCol) {
        return ' '.repeat(nextCol - targetStartCol) + targetLine.slice(idx + 1);
      }
      col = nextCol;
    } else {
      col += 1;
    }
    idx++;
  }
  return targetLine.slice(idx);
}

function buildTraceModeExtension(enabled: boolean, targetCode: string | null) {
  if (!enabled || !targetCode) {
    return [];
  }

  const targetLines = targetCode.replace(/\r\n/g, '\n').split('\n');

  const computeDecorations = (view: EditorView): DecorationSet => {
    const builder = new RangeSetBuilder<Decoration>();
    const sel = view.state.selection.main;
    if (!sel.empty) {
      return builder.finish();
    }

    const activeLine = view.state.doc.lineAt(sel.head);
    const lineIndex = activeLine.number - 1;
    if (lineIndex < 0 || lineIndex >= targetLines.length) {
      return builder.finish();
    }

    const targetLine = targetLines[lineIndex];
    const typedText = activeLine.text;
    const typedVisualWidth = getVisualWidth(typedText, 4);
    const targetVisualWidth = getVisualWidth(targetLine, 4);

    if (targetVisualWidth > typedVisualWidth) {
      const remaining = sliceTargetFromVisualCol(targetLine, typedVisualWidth, 4);
      if (remaining.length > 0) {
        builder.add(
          activeLine.to,
          activeLine.to,
          Decoration.widget({
            widget: new TraceGhostWidget(remaining),
            side: 1,
          })
        );
      }
    }

    return builder.finish();
  };

  return ViewPlugin.fromClass(
    class {
      decorations: DecorationSet;
      constructor(view: EditorView) {
        this.decorations = computeDecorations(view);
      }
      update(update: ViewUpdate) {
        if (update.docChanged || update.selectionSet) {
          this.decorations = computeDecorations(update.view);
        }
      }
    },
    {
      decorations: (v) => v.decorations,
    }
  );
}

/**
 * Classic Bloodshed Dev-C++ 4.9.9.2 syntax highlighting palette
 */
const devCppHighlightStyle = HighlightStyle.define([
  { tag: t.keyword, color: '#000000', fontWeight: 'bold' },
  { tag: [t.controlKeyword, t.operatorKeyword, t.definitionKeyword], color: '#000000', fontWeight: 'bold' },
  { tag: [t.typeName, t.standard(t.typeName)], color: '#000000', fontWeight: 'bold' },
  { tag: t.meta, color: '#008000' },
  { tag: t.processingInstruction, color: '#008000' },
  { tag: [t.comment, t.lineComment, t.blockComment], color: '#0078D7', fontStyle: 'italic' },
  { tag: [t.string, t.special(t.string), t.character], color: '#FF0000' },
  { tag: [t.number, t.integer, t.float], color: '#800080' },
  { tag: [t.bool, t.null], color: '#000000', fontWeight: 'bold' },
  { tag: t.operator, color: '#FF0000' },
  { tag: t.punctuation, color: '#000000' },
  { tag: [t.variableName, t.propertyName], color: '#000000' },
  { tag: t.function(t.variableName), color: '#000000' },
  { tag: t.className, color: '#000000' },
]);

const devCppEditorTheme = EditorView.theme({
  '&': {
    height: '100%',
    width: '100%',
    backgroundColor: '#FFFFFF',
    color: '#000000',
    fontFamily: "'Courier New', Courier, monospace",
    fontSize: '13px',
    lineHeight: '17px',
  },
  '.cm-scroller': {
    overflow: 'auto',
    fontFamily: "'Courier New', Courier, monospace",
    fontSize: '13px',
    lineHeight: '17px',
  },
  '.cm-content': {
    padding: '2px 0 16px 0',
    caretColor: '#000000',
    tabSize: '4',
  },
  '.cm-line': {
    padding: '0 8px 0 6px',
  },
  '.cm-gutters': {
    backgroundColor: '#E4E4E4',
    color: '#808080',
    borderRight: '1px solid #C0C0C0',
    minWidth: '42px',
    fontFamily: "'Courier New', Courier, monospace",
    fontSize: '13px',
  },
  '.cm-lineNumbers .cm-gutterElement': {
    padding: '0 6px 0 8px',
    minWidth: '34px',
    textAlign: 'right',
  },
  '&.cm-focused': {
    outline: 'none',
  },
  '&.cm-focused .cm-selectionBackground, .cm-selectionBackground, ::selection': {
    backgroundColor: '#0A246A !important',
    color: '#FFFFFF !important',
  },
  '.cm-cursor, .cm-dropCursor': {
    borderLeftColor: '#000000',
    borderLeftWidth: '1.5px',
  },
  '&.cm-focused .cm-matchingBracket': {
    backgroundColor: '#D6EBFF',
    outline: '1px solid #80A0C0',
  },
  '.cm-trace-ghost': {
    color: '#D8D8D8',
    pointerEvents: 'none',
    userSelect: 'none',
    fontWeight: 'normal',
    fontStyle: 'normal',
    tabSize: '4',
  },
});

export const CodeEditor = React.forwardRef<CodeEditorHandle, CodeEditorProps>(
  (
    {
      value,
      docKey,
      overwriteMode,
      traceMode,
      lastPulledCode,
      onRepullPractical,
      onToggleTraceMode,
      onChange,
      onCursorChange,
      onToggleOverwrite,
    },
    ref
  ) => {
    const hostRef = useRef<HTMLDivElement | null>(null);
    const viewRef = useRef<EditorView | null>(null);
    const overwriteCompartmentRef = useRef(new Compartment());
    const traceCompartmentRef = useRef(new Compartment());

    const onChangeRef = useRef(onChange);
    const onCursorRef = useRef(onCursorChange);
    const onToggleOverwriteRef = useRef(onToggleOverwrite);
    const onRepullPracticalRef = useRef(onRepullPractical);
    const onToggleTraceModeRef = useRef(onToggleTraceMode);
    const traceModeRef = useRef(traceMode);
    const lastPulledCodeRef = useRef(lastPulledCode);

    onChangeRef.current = onChange;
    onCursorRef.current = onCursorChange;
    onToggleOverwriteRef.current = onToggleOverwrite;
    onRepullPracticalRef.current = onRepullPractical;
    onToggleTraceModeRef.current = onToggleTraceMode;
    traceModeRef.current = traceMode;
    lastPulledCodeRef.current = lastPulledCode;

    const completeTraceLineInternal = (): boolean => {
      if (!traceModeRef.current || !lastPulledCodeRef.current) {
        return false;
      }
      const view = viewRef.current;
      if (!view) return false;

      const targetLines = lastPulledCodeRef.current.replace(/\r\n/g, '\n').split('\n');
      const head = view.state.selection.main.head;
      const activeLine = view.state.doc.lineAt(head);
      const lineIndex = activeLine.number - 1;

      if (lineIndex < 0 || lineIndex >= targetLines.length) {
        return false;
      }

      const targetLine = targetLines[lineIndex];
      const typedText = activeLine.text;

      if (typedText !== targetLine) {
        if (targetLine.startsWith(typedText)) {
          const suffix = targetLine.slice(typedText.length);
          view.dispatch({
            changes: { from: activeLine.to, to: activeLine.to, insert: suffix },
            selection: EditorSelection.cursor(activeLine.from + targetLine.length),
            scrollIntoView: true,
            userEvent: 'input',
            annotations: isolateHistory.of('full'),
          });
        } else {
          view.dispatch({
            changes: { from: activeLine.from, to: activeLine.to, insert: targetLine },
            selection: EditorSelection.cursor(activeLine.from + targetLine.length),
            scrollIntoView: true,
            userEvent: 'input',
            annotations: isolateHistory.of('full'),
          });
        }
        view.focus();
        return true;
      }

      if (lineIndex + 1 < targetLines.length) {
        const nextTarget = targetLines[lineIndex + 1];
        if (activeLine.number < view.state.doc.lines) {
          const nextDocLine = view.state.doc.line(activeLine.number + 1);
          if (nextDocLine.text !== nextTarget) {
            view.dispatch({
              changes: { from: nextDocLine.from, to: nextDocLine.to, insert: nextTarget },
              selection: EditorSelection.cursor(nextDocLine.from + nextTarget.length),
              scrollIntoView: true,
              userEvent: 'input',
              annotations: isolateHistory.of('full'),
            });
          } else {
            view.dispatch({
              selection: EditorSelection.cursor(nextDocLine.to),
              scrollIntoView: true,
            });
          }
        } else {
          view.dispatch({
            changes: { from: activeLine.to, to: activeLine.to, insert: '\n' + nextTarget },
            selection: EditorSelection.cursor(activeLine.to + 1 + nextTarget.length),
            scrollIntoView: true,
            userEvent: 'input',
            annotations: isolateHistory.of('full'),
          });
        }
        view.focus();
        return true;
      }

      return true;
    };

    useImperativeHandle(ref, () => ({
      undo: () => {
        const view = viewRef.current;
        if (view) undo(view);
      },
      redo: () => {
        const view = viewRef.current;
        if (view) redo(view);
      },
      selectAll: () => {
        const view = viewRef.current;
        if (view) {
          view.dispatch({
            selection: EditorSelection.range(0, view.state.doc.length),
          });
          view.focus();
        }
      },
      focus: () => {
        viewRef.current?.focus();
      },
      jumpToLine: (line: number) => {
        const view = viewRef.current;
        if (!view) return;
        const clamped = Math.max(1, Math.min(line, view.state.doc.lines));
        const lineInfo = view.state.doc.line(clamped);
        view.dispatch({
          selection: { anchor: lineInfo.from },
          effects: EditorView.scrollIntoView(lineInfo.from, { y: 'center' }),
        });
        view.focus();
      },
      insertText: (text: string) => {
        const view = viewRef.current;
        if (!view) return;
        const { from, to } = view.state.selection.main;
        view.dispatch({
          changes: { from, to, insert: text },
          selection: { anchor: from + text.length },
        });
        view.focus();
      },
      replaceCodeUndoable: (nextCode: string) => {
        const view = viewRef.current;
        if (!view) return;
        view.dispatch({
          changes: { from: 0, to: view.state.doc.length, insert: nextCode },
          selection: EditorSelection.cursor(0),
          scrollIntoView: true,
          userEvent: 'input',
          annotations: isolateHistory.of('full'),
        });
        view.focus();
      },
      completeTraceLine: () => completeTraceLineInternal(),
      getSelectedText: () => {
        const view = viewRef.current;
        if (!view) return '';
        const { from, to } = view.state.selection.main;
        return view.state.sliceDoc(from, to);
      },
      replaceSelection: (text: string) => {
        const view = viewRef.current;
        if (!view) return;
        const { from, to } = view.state.selection.main;
        view.dispatch({
          changes: { from, to, insert: text },
          selection: { anchor: from + text.length },
        });
        view.focus();
      },
    }));

    const buildOverwriteHandler = (isOverwrite: boolean) =>
      EditorView.domEventHandlers({
        keydown: (event) => {
          if (event.key === 'Insert' && !event.ctrlKey && !event.altKey) {
            event.preventDefault();
            onToggleOverwriteRef.current();
            return true;
          }
          return false;
        },
        beforeinput: (event, v) => {
          if (
            isOverwrite &&
            event.inputType === 'insertText' &&
            event.data &&
            event.data.length === 1
          ) {
            const sel = v.state.selection.main;
            if (sel.empty) {
              const line = v.state.doc.lineAt(sel.head);
              if (sel.head < line.to) {
                v.dispatch({
                  changes: { from: sel.head, to: sel.head + 1, insert: event.data },
                  selection: { anchor: sel.head + 1 },
                });
                return true;
              }
            }
          }
          return false;
        },
      });

    const buildState = (docText: string, isOverwrite: boolean) => {
      return EditorState.create({
        doc: docText,
        extensions: [
          lineNumbers(),
          highlightSpecialChars(),
          history(),
          drawSelection(),
          rectangularSelection(),
          bracketMatching(),
          cpp(),
          syntaxHighlighting(devCppHighlightStyle),
          devCppEditorTheme,
          EditorState.tabSize.of(4),
          indentUnit.of('    '),
          overwriteCompartmentRef.current.of(buildOverwriteHandler(isOverwrite)),
          traceCompartmentRef.current.of(
            buildTraceModeExtension(traceMode, lastPulledCode)
          ),
          Prec.highest(
            EditorView.domEventHandlers({
              keydown: (e) => {
                if (
                  e.ctrlKey &&
                  !e.metaKey &&
                  !e.altKey &&
                  e.key.toLowerCase() === 'k'
                ) {
                  e.preventDefault();
                  e.stopPropagation();
                  onRepullPracticalRef.current();
                  return true;
                }
                if (
                  e.altKey &&
                  !e.ctrlKey &&
                  !e.metaKey &&
                  e.key.toLowerCase() === 't'
                ) {
                  e.preventDefault();
                  e.stopPropagation();
                  onToggleTraceModeRef.current();
                  return true;
                }
                if (
                  e.ctrlKey &&
                  !e.metaKey &&
                  !e.altKey &&
                  !e.shiftKey &&
                  e.key === 'ArrowRight' &&
                  traceModeRef.current &&
                  lastPulledCodeRef.current !== null
                ) {
                  e.preventDefault();
                  e.stopPropagation();
                  return completeTraceLineInternal();
                }
                return false;
              },
            })
          ),
          Prec.highest(
            keymap.of([
              {
                key: 'Ctrl-k',
                preventDefault: true,
                run: () => {
                  onRepullPracticalRef.current();
                  return true;
                },
              },
              {
                key: 'Alt-t',
                preventDefault: true,
                run: () => {
                  onToggleTraceModeRef.current();
                  return true;
                },
              },
              {
                key: 'Ctrl-ArrowRight',
                preventDefault: true,
                run: () => {
                  if (!traceModeRef.current || lastPulledCodeRef.current === null) {
                    return false;
                  }
                  return completeTraceLineInternal();
                },
              },
            ])
          ),
          keymap.of([indentWithTab, ...defaultKeymap, ...historyKeymap]),
          EditorView.updateListener.of((update) => {
            if (update.docChanged) {
              onChangeRef.current(update.state.doc.toString());
            }

            if (update.docChanged || update.selectionSet) {
              const head = update.state.selection.main.head;
              const line = update.state.doc.lineAt(head);
              onCursorRef.current(
                line.number,
                head - line.from + 1,
                update.state.doc.lines
              );
            }
          }),
        ],
      });
    };

    // Initialize CodeMirror once
    useEffect(() => {
      if (!hostRef.current) return;
      const view = new EditorView({
        state: buildState(value, overwriteMode),
        parent: hostRef.current,
      });
      viewRef.current = view;

      const head = view.state.selection.main.head;
      const line = view.state.doc.lineAt(head);
      onCursorRef.current(line.number, head - line.from + 1, view.state.doc.lines);

      return () => {
        view.destroy();
        viewRef.current = null;
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Reset editor state cleanly when switching file (docKey changes)
    useEffect(() => {
      const view = viewRef.current;
      if (!view) return;
      const nextState = buildState(value, overwriteMode);
      view.setState(nextState);
      onCursorRef.current(1, 1, nextState.doc.lines);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [docKey]);

    // Update overwrite mode handler without resetting undo history
    useEffect(() => {
      const view = viewRef.current;
      if (!view) return;
      view.dispatch({
        effects: overwriteCompartmentRef.current.reconfigure(
          buildOverwriteHandler(overwriteMode)
        ),
      });
    }, [overwriteMode]);

    // Reconfigure Trace Mode overlay cleanly without touching document or undo history
    useEffect(() => {
      const view = viewRef.current;
      if (!view) return;
      view.dispatch({
        effects: traceCompartmentRef.current.reconfigure(
          buildTraceModeExtension(traceMode, lastPulledCode)
        ),
      });
    }, [traceMode, lastPulledCode]);

    return (
      <div
        ref={hostRef}
        className={`ide-codemirror-host ${overwriteMode ? 'is-overwrite' : ''}`}
      />
    );
  }
);

CodeEditor.displayName = 'CodeEditor';
