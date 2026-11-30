import React, { useState } from 'react';
import { CppClassSymbol } from '../utils/cppSymbols';
import {
  IconClassNode,
  IconCppFile,
  IconFieldNode,
  IconFolderOpen,
  IconMethodNode,
  IconProjectNode,
} from './DevCppIcons';

export type SidebarTab = 'Project' | 'Classes' | 'Debug';

interface LeftSidebarProps {
  width: number;
  activeTab: SidebarTab;
  onTabChange: (tab: SidebarTab) => void;
  activeFilename: string;
  classes: CppClassSymbol[];
  onJumpToLine: (line: number) => void;
}

export const LeftSidebar: React.FC<LeftSidebarProps> = ({
  width,
  activeTab,
  onTabChange,
  activeFilename,
  classes,
  onJumpToLine,
}) => {
  const [projectExpanded, setProjectExpanded] = useState(true);
  const [sourcesExpanded, setSourcesExpanded] = useState(true);
  const [expandedClasses, setExpandedClasses] = useState<Record<string, boolean>>({});
  const [selectedTreeKey, setSelectedTreeKey] = useState<string>('active-file');

  const toggleClass = (name: string) => {
    setExpandedClasses((prev) => ({
      ...prev,
      [name]: prev[name] === undefined ? false : !prev[name],
    }));
  };

  return (
    <aside className="ide-sidebar" style={{ width: `${width}px` }}>
      {/* Classic Win32 Top Tab Strip */}
      <div className="ide-tab-strip">
        {(['Project', 'Classes', 'Debug'] as SidebarTab[]).map((tab) => (
          <button
            key={tab}
            type="button"
            className={`win32-tab ${activeTab === tab ? 'is-active' : ''}`}
            onClick={() => onTabChange(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Sunken Tree / Browser Area */}
      <div className="win32-sunken-deep ide-sidebar-body">
        {activeTab === 'Project' && (
          <div className="win32-tree" role="tree" aria-label="Project Tree">
            {/* Root: Project1 */}
            <div className="win32-tree-row">
              <button
                type="button"
                className="win32-tree-pm"
                aria-label={projectExpanded ? 'Collapse Project1' : 'Expand Project1'}
                onClick={() => setProjectExpanded((v) => !v)}
              >
                {projectExpanded ? '−' : '+'}
              </button>
              <div
                className={`win32-tree-node ${
                  selectedTreeKey === 'project' ? 'is-selected' : ''
                }`}
                onClick={() => setSelectedTreeKey('project')}
              >
                <IconProjectNode />
                <span>Project1</span>
              </div>
            </div>

            {projectExpanded && (
              <div className="win32-tree-children">
                {/* Sources folder */}
                <div className="win32-tree-row win32-tree-branch">
                  <button
                    type="button"
                    className="win32-tree-pm"
                    aria-label={sourcesExpanded ? 'Collapse Sources' : 'Expand Sources'}
                    onClick={() => setSourcesExpanded((v) => !v)}
                  >
                    {sourcesExpanded ? '−' : '+'}
                  </button>
                  <div
                    className={`win32-tree-node ${
                      selectedTreeKey === 'sources' ? 'is-selected' : ''
                    }`}
                    onClick={() => setSelectedTreeKey('sources')}
                  >
                    <IconFolderOpen />
                    <span>Sources</span>
                  </div>
                </div>

                {sourcesExpanded && (
                  <div className="win32-tree-children win32-tree-children-last">
                    <div className="win32-tree-row win32-tree-leaf">
                      <span className="win32-tree-leaf-spacer" />
                      <div
                        className={`win32-tree-node ${
                          selectedTreeKey === 'active-file' ? 'is-selected' : ''
                        }`}
                        onClick={() => {
                          setSelectedTreeKey('active-file');
                          onJumpToLine(1);
                        }}
                      >
                        <IconCppFile />
                        <span>{activeFilename}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {activeTab === 'Classes' && (
          <div className="win32-tree" role="tree" aria-label="Class Browser">
            {classes.length === 0 ? (
              <div className="ide-sidebar-empty">(No classes or structs found)</div>
            ) : (
              classes.map((cls, cIdx) => {
                const isExp = expandedClasses[cls.name] ?? true;
                const isLastClass = cIdx === classes.length - 1;
                return (
                  <div key={cls.name}>
                    <div className="win32-tree-row">
                      <button
                        type="button"
                        className="win32-tree-pm"
                        onClick={() => toggleClass(cls.name)}
                      >
                        {isExp ? '−' : '+'}
                      </button>
                      <div
                        className={`win32-tree-node ${
                          selectedTreeKey === `cls-${cls.name}` ? 'is-selected' : ''
                        }`}
                        onClick={() => {
                          setSelectedTreeKey(`cls-${cls.name}`);
                          onJumpToLine(cls.line);
                        }}
                      >
                        <IconClassNode />
                        <span>{cls.name}</span>
                      </div>
                    </div>

                    {isExp && cls.members.length > 0 && (
                      <div
                        className={`win32-tree-children ${
                          isLastClass ? 'win32-tree-children-last' : ''
                        }`}
                      >
                        {cls.members.map((m, mIdx) => (
                          <div
                            key={`${cls.name}-${m.label}-${mIdx}`}
                            className="win32-tree-row win32-tree-leaf"
                          >
                            <span className="win32-tree-leaf-spacer" />
                            <div
                              className={`win32-tree-node ${
                                selectedTreeKey === `m-${cls.name}-${mIdx}`
                                  ? 'is-selected'
                                  : ''
                              }`}
                              onClick={() => {
                                setSelectedTreeKey(`m-${cls.name}-${mIdx}`);
                                onJumpToLine(m.line);
                              }}
                              title={m.label}
                            >
                              {m.kind === 'method' ? (
                                <IconMethodNode />
                              ) : (
                                <IconFieldNode />
                              )}
                              <span className="win32-tree-truncate">{m.label}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        )}

        {activeTab === 'Debug' && (
          <div className="ide-debug-watches">
            <div className="ide-sidebar-empty">
              No active debug session.
              <br />
              Use Debug (F8) or Ctrl+F5 to add watches.
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
