import React, { useEffect, useRef, useState } from 'react';
import { PracticalEntry } from '../data/practicals';

export interface MenuBarProps {
  practicals: PracticalEntry[];
  activePracticalId: string | null;
  hasLastSelectedPractical: boolean;
  traceMode: boolean;
  onSelectPractical: (entry: PracticalEntry) => void;
  onMenuAction: (action: string) => void;
  showSidebar: boolean;
  showStatusBar: boolean;
}

interface MenuItemDef {
  id?: string;
  label: string;
  shortcut?: string;
  disabled?: boolean;
  checked?: boolean;
  separator?: boolean;
  practical?: PracticalEntry;
  children?: MenuItemDef[];
}

interface TopMenuDef {
  key: string;
  label: React.ReactNode;
  items: MenuItemDef[];
}

export const MenuBar: React.FC<MenuBarProps> = ({
  practicals,
  activePracticalId,
  hasLastSelectedPractical,
  traceMode,
  onSelectPractical,
  onMenuAction,
  showSidebar,
  showStatusBar,
}) => {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [hoveredSubmenuKey, setHoveredSubmenuKey] = useState<string | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handlePointerDown = (e: MouseEvent) => {
      if (barRef.current && !barRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
        setHoveredSubmenuKey(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setHoveredSubmenuKey(null);
      }
    };
    window.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const corePracticals = practicals.filter((p) => p.group === 'practicals');
  const p11Variants = practicals.filter((p) => p.group === 'practical-11');
  const addOns = practicals.filter((p) => p.group === 'addons');

  const helpItems: MenuItemDef[] = [
    { id: 'help:about', label: 'About Dev-C++...' },
    { id: 'help:contents', label: 'Help on Dev-C++', shortcut: 'F1' },
    { separator: true, label: '' },
    {
      id: 'help:repull-practical',
      label: 'Re-pull Selected Practical',
      shortcut: 'Ctrl+K',
      disabled: !hasLastSelectedPractical,
    },
    {
      id: 'help:trace-mode',
      label: 'Trace Mode (Ctrl+Right to complete line)',
      shortcut: 'Alt+T',
      checked: traceMode,
    },
    { separator: true, label: '' },
    {
      id: 'help:custom-code',
      label: 'Custom Code...',
      checked: activePracticalId === 'custom',
    },
    { separator: true, label: '' },
    {
      label: 'Lab Manual Practicals (Zero-STL)',
      disabled: true,
    },
    ...corePracticals.map((p) => ({
      id: `practical:${p.id}`,
      label: p.title,
      checked: activePracticalId === p.id,
      practical: p,
    })),
    {
      id: 'submenu:p11',
      label: 'Practical 11: Hashing (All 3 Variants)',
      checked: p11Variants.some((v) => v.id === activePracticalId),
      children: p11Variants.map((p) => ({
        id: `practical:${p.id}`,
        label: p.shortTitle,
        checked: activePracticalId === p.id,
        practical: p,
      })),
    },
    { separator: true, label: '' },
    {
      id: 'submenu:addons',
      label: 'Generalized Modular Add-On Functions',
      checked: addOns.some((a) => a.id === activePracticalId),
      children: addOns.map((p) => ({
        id: `practical:${p.id}`,
        label: `${Number(p.subPart)}. ${p.shortTitle}`,
        checked: activePracticalId === p.id,
        practical: p,
      })),
    },
  ];

  const menus: TopMenuDef[] = [
    {
      key: 'File',
      label: (
        <>
          <u>F</u>ile
        </>
      ),
      items: [
        { id: 'file:new-source', label: 'New Source File', shortcut: 'Ctrl+N' },
        { id: 'file:open', label: 'Open Project or File...', shortcut: 'Ctrl+O' },
        { separator: true, label: '' },
        { id: 'file:save', label: 'Save', shortcut: 'Ctrl+S' },
        { id: 'file:save-as', label: 'Save As...' },
        { id: 'file:save-all', label: 'Save All' },
        { id: 'file:close', label: 'Close', shortcut: 'Ctrl+F4' },
        { separator: true, label: '' },
        { id: 'file:print', label: 'Print...', shortcut: 'Ctrl+P', disabled: true },
        { separator: true, label: '' },
        { id: 'file:exit', label: 'Exit', shortcut: 'Alt+F4' },
      ],
    },
    {
      key: 'Edit',
      label: (
        <>
          <u>E</u>dit
        </>
      ),
      items: [
        { id: 'edit:undo', label: 'Undo', shortcut: 'Ctrl+Z' },
        { id: 'edit:redo', label: 'Redo', shortcut: 'Shift+Ctrl+Z' },
        { separator: true, label: '' },
        { id: 'edit:cut', label: 'Cut', shortcut: 'Ctrl+X' },
        { id: 'edit:copy', label: 'Copy', shortcut: 'Ctrl+C' },
        { id: 'edit:paste', label: 'Paste', shortcut: 'Ctrl+V' },
        { separator: true, label: '' },
        { id: 'edit:select-all', label: 'Select All', shortcut: 'Ctrl+A' },
        { id: 'edit:toggle-insert', label: 'Toggle Insert / Overwrite', shortcut: 'Ins' },
      ],
    },
    {
      key: 'Search',
      label: (
        <>
          <u>S</u>earch
        </>
      ),
      items: [
        { id: 'search:find', label: 'Find...', shortcut: 'Ctrl+F' },
        { id: 'search:replace', label: 'Replace...', shortcut: 'Ctrl+R' },
        { id: 'search:find-next', label: 'Search Again', shortcut: 'F3' },
        { separator: true, label: '' },
        { id: 'search:goto', label: 'Goto Line...', shortcut: 'Ctrl+G' },
      ],
    },
    {
      key: 'View',
      label: (
        <>
          <u>V</u>iew
        </>
      ),
      items: [
        { id: 'view:toggle-sidebar', label: 'Project/Class Browser', checked: showSidebar },
        { id: 'view:toggle-statusbar', label: 'Statusbar', checked: showStatusBar },
        { separator: true, label: '' },
        { id: 'view:compiler-tab', label: 'Compiler Output' },
        { id: 'view:compile-log-tab', label: 'Compile Log' },
      ],
    },
    {
      key: 'Project',
      label: (
        <>
          <u>P</u>roject
        </>
      ),
      items: [
        { id: 'project:new-file', label: 'New Unit in Project' },
        { id: 'project:add', label: 'Add to Project...', disabled: true },
        { id: 'project:remove', label: 'Remove from Project...', disabled: true },
        { separator: true, label: '' },
        { id: 'project:options', label: 'Project Options', shortcut: 'Alt+P' },
      ],
    },
    {
      key: 'Execute',
      label: (
        <>
          E<u>x</u>ecute
        </>
      ),
      items: [
        { id: 'exec:compile', label: 'Compile', shortcut: 'Ctrl+F9' },
        { id: 'exec:run', label: 'Run', shortcut: 'Ctrl+F10' },
        { id: 'exec:compile-run', label: 'Compile & Run', shortcut: 'F9' },
        { id: 'exec:rebuild', label: 'Rebuild All', shortcut: 'Ctrl+F11' },
        { separator: true, label: '' },
        { id: 'exec:syntax', label: 'Syntax Check' },
      ],
    },
    {
      key: 'Debug',
      label: (
        <>
          <u>D</u>ebug
        </>
      ),
      items: [
        { id: 'debug:start', label: 'Debug', shortcut: 'F8' },
        { id: 'debug:toggle-bp', label: 'Toggle Breakpoint', shortcut: 'Ctrl+F5' },
        { id: 'debug:step-over', label: 'Next Step', shortcut: 'F7', disabled: true },
        { id: 'debug:stop', label: 'Stop Execution', shortcut: 'Ctrl+Alt+F2', disabled: true },
      ],
    },
    {
      key: 'Tools',
      label: (
        <>
          <u>T</u>ools
        </>
      ),
      items: [
        { id: 'tools:compiler-opts', label: 'Compiler Options' },
        { id: 'tools:env-opts', label: 'Environment Options' },
        { id: 'tools:editor-opts', label: 'Editor Options' },
      ],
    },
    {
      key: 'CVS',
      label: (
        <>
          <u>C</u>VS
        </>
      ),
      items: [
        { id: 'cvs:update', label: 'Update', disabled: true },
        { id: 'cvs:commit', label: 'Commit', disabled: true },
        { id: 'cvs:diff', label: 'Diff', disabled: true },
      ],
    },
    {
      key: 'Window',
      label: (
        <>
          <u>W</u>indow
        </>
      ),
      items: [
        { id: 'window:full-screen', label: 'Full Screen Mode', shortcut: 'F12', disabled: true },
        { id: 'window:next', label: 'Next', shortcut: 'Ctrl+Tab', disabled: true },
        { id: 'window:prev', label: 'Previous', shortcut: 'Ctrl+Shift+Tab', disabled: true },
      ],
    },
    {
      key: 'Help',
      label: (
        <>
          <u>H</u>elp
        </>
      ),
      items: helpItems,
    },
  ];

  const handleItemClick = (item: MenuItemDef) => {
    if (item.disabled || item.separator || item.children) return;
    if (item.practical) {
      onSelectPractical(item.practical);
    } else if (item.id) {
      onMenuAction(item.id);
    }
    setOpenMenu(null);
    setHoveredSubmenuKey(null);
  };

  return (
    <div className="ide-menubar" ref={barRef}>
      {menus.map((menu) => {
        const isOpen = openMenu === menu.key;
        return (
          <div key={menu.key} className="ide-menu-wrap">
            <button
              type="button"
              className={`ide-menu-trigger ${isOpen ? 'is-open' : ''}`}
              onMouseDown={(e) => {
                e.preventDefault();
                setHoveredSubmenuKey(null);
                setOpenMenu(isOpen ? null : menu.key);
              }}
              onMouseEnter={() => {
                if (openMenu && openMenu !== menu.key) {
                  setHoveredSubmenuKey(null);
                  setOpenMenu(menu.key);
                }
              }}
            >
              {menu.label}
            </button>

            {isOpen && (
              <div className="win32-raised ide-menu-dropdown">
                {menu.items.map((item, idx) => {
                  if (item.separator) {
                    return <div key={`sep-${idx}`} className="ide-menu-separator" />;
                  }
                  const hasChildren = Boolean(item.children && item.children.length > 0);
                  const subKey = item.id || `sub-${idx}`;
                  const isSubOpen = hasChildren && hoveredSubmenuKey === subKey;

                  return (
                    <div
                      key={item.id || `item-${idx}`}
                      className={`ide-menu-item ${item.disabled ? 'is-disabled' : ''} ${
                        isSubOpen ? 'is-hovered' : ''
                      }`}
                      onMouseEnter={() => {
                        if (hasChildren) {
                          setHoveredSubmenuKey(subKey);
                        } else {
                          setHoveredSubmenuKey(null);
                        }
                      }}
                      onClick={() => handleItemClick(item)}
                    >
                      <span className="ide-menu-gutter">
                        {item.checked ? '✓' : ''}
                      </span>
                      <span className="ide-menu-label">{item.label}</span>
                      {item.shortcut && (
                        <span className="ide-menu-shortcut">{item.shortcut}</span>
                      )}
                      {hasChildren && <span className="ide-menu-arrow">►</span>}

                      {hasChildren && isSubOpen && (
                        <div className="win32-raised ide-menu-submenu">
                          {item.children!.map((subItem, sIdx) => (
                            <div
                              key={subItem.id || `subitem-${sIdx}`}
                              className={`ide-menu-item ${
                                subItem.disabled ? 'is-disabled' : ''
                              }`}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleItemClick(subItem);
                              }}
                            >
                              <span className="ide-menu-gutter">
                                {subItem.checked ? '✓' : ''}
                              </span>
                              <span className="ide-menu-label">{subItem.label}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
