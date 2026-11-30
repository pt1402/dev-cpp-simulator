import React from 'react';

interface IconProps {
  size?: number;
}

export const DevCppLogoIcon: React.FC<IconProps> = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges">
    <rect x="1" y="1" width="14" height="14" fill="#1E4B9E" stroke="#0A246A" strokeWidth="1" />
    <rect x="2" y="2" width="12" height="12" fill="#2E6BC6" />
    <rect x="2" y="2" width="12" height="2" fill="#8AB8F2" />
    <text
      x="8"
      y="12"
      textAnchor="middle"
      fill="#FFFFFF"
      fontSize="7"
      fontWeight="bold"
      fontFamily="Tahoma, sans-serif"
    >
      C++
    </text>
  </svg>
);

export const IconNewFile: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" shapeRendering="crispEdges">
    <polygon points="3,2 10,2 13,5 13,14 3,14" fill="#FFFFFF" stroke="#404040" strokeWidth="1" />
    <polygon points="10,2 10,5 13,5" fill="#D4D0C8" stroke="#404040" strokeWidth="1" />
    <rect x="1" y="1" width="5" height="5" fill="#FFD800" opacity="0.9" />
    <path d="M3 0V6M0 3H6" stroke="#C07000" strokeWidth="1" />
  </svg>
);

export const IconOpen: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" shapeRendering="crispEdges">
    <path d="M1 4H6L7 6H13V13H1V4Z" fill="#E8C65B" stroke="#806000" strokeWidth="1" />
    <path d="M1 13L3 7H15L13 13H1Z" fill="#FFE680" stroke="#806000" strokeWidth="1" />
  </svg>
);

export const IconSave: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" shapeRendering="crispEdges">
    <polygon points="2,2 12,2 14,4 14,14 2,14" fill="#2A58B0" stroke="#102860" strokeWidth="1" />
    <rect x="4" y="2" width="6" height="4" fill="#E6E6E6" stroke="#404040" strokeWidth="1" />
    <rect x="8" y="3" width="1" height="2" fill="#2A58B0" />
    <rect x="4" y="8" width="8" height="6" fill="#FFFFFF" stroke="#404040" strokeWidth="1" />
    <rect x="5" y="10" width="6" height="1" fill="#808080" />
    <rect x="5" y="12" width="6" height="1" fill="#808080" />
  </svg>
);

export const IconSaveAll: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" shapeRendering="crispEdges">
    <rect x="4" y="1" width="10" height="10" fill="#2A58B0" stroke="#102860" strokeWidth="1" />
    <rect x="6" y="1" width="5" height="3" fill="#E6E6E6" />
    <rect x="2" y="4" width="10" height="10" fill="#3B72D6" stroke="#102860" strokeWidth="1" />
    <rect x="4" y="4" width="5" height="3" fill="#FFFFFF" />
    <rect x="4" y="9" width="6" height="5" fill="#FFFFFF" stroke="#404040" strokeWidth="1" />
  </svg>
);

export const IconCloseDoc: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" shapeRendering="crispEdges">
    <rect x="2" y="2" width="10" height="12" fill="#FFFFFF" stroke="#404040" strokeWidth="1" />
    <path d="M6 6L13 13M13 6L6 13" stroke="#CC0000" strokeWidth="2" />
  </svg>
);

export const IconPrint: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" shapeRendering="crispEdges">
    <rect x="4" y="2" width="8" height="4" fill="#FFFFFF" stroke="#404040" strokeWidth="1" />
    <rect x="2" y="6" width="12" height="6" fill="#C8C4BC" stroke="#404040" strokeWidth="1" />
    <rect x="4" y="9" width="8" height="5" fill="#FFFFFF" stroke="#404040" strokeWidth="1" />
    <rect x="11" y="7" width="2" height="1" fill="#00AA00" />
  </svg>
);

export const IconCut: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" shapeRendering="crispEdges">
    <path d="M4 2L9 9M12 2L7 9" stroke="#404040" strokeWidth="1.5" />
    <circle cx="4.5" cy="11.5" r="2.5" fill="none" stroke="#000080" strokeWidth="1.4" />
    <circle cx="11.5" cy="11.5" r="2.5" fill="none" stroke="#000080" strokeWidth="1.4" />
  </svg>
);

export const IconCopy: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" shapeRendering="crispEdges">
    <rect x="2" y="2" width="8" height="10" fill="#FFFFFF" stroke="#404040" strokeWidth="1" />
    <rect x="6" y="4" width="8" height="10" fill="#FFFFFF" stroke="#000080" strokeWidth="1" />
    <line x1="8" y1="7" x2="12" y2="7" stroke="#000080" strokeWidth="1" />
    <line x1="8" y1="9" x2="12" y2="9" stroke="#000080" strokeWidth="1" />
    <line x1="8" y1="11" x2="11" y2="11" stroke="#000080" strokeWidth="1" />
  </svg>
);

export const IconPaste: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" shapeRendering="crispEdges">
    <rect x="2" y="3" width="9" height="11" fill="#C68C48" stroke="#604010" strokeWidth="1" />
    <rect x="5" y="1" width="3" height="3" fill="#A0A0A0" stroke="#404040" strokeWidth="1" />
    <rect x="6" y="6" width="8" height="9" fill="#FFFFFF" stroke="#000080" strokeWidth="1" />
    <line x1="8" y1="9" x2="12" y2="9" stroke="#808080" strokeWidth="1" />
    <line x1="8" y1="11" x2="12" y2="11" stroke="#808080" strokeWidth="1" />
  </svg>
);

export const IconUndo: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" shapeRendering="crispEdges">
    <path d="M4 6H10C12.5 6 13.5 8 13.5 10C13.5 12 12 13 9.5 13H6" fill="none" stroke="#1E5CB3" strokeWidth="2" />
    <polygon points="2,6 6,2 6,10" fill="#1E5CB3" />
  </svg>
);

export const IconRedo: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" shapeRendering="crispEdges">
    <path d="M12 6H6C3.5 6 2.5 8 2.5 10C2.5 12 4 13 6.5 13H10" fill="none" stroke="#1E5CB3" strokeWidth="2" />
    <polygon points="14,6 10,2 10,10" fill="#1E5CB3" />
  </svg>
);

export const IconFind: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" shapeRendering="crispEdges">
    <rect x="2" y="5" width="4" height="8" fill="#404040" />
    <rect x="10" y="5" width="4" height="8" fill="#404040" />
    <rect x="5" y="7" width="6" height="3" fill="#808080" />
    <rect x="3" y="3" width="3" height="2" fill="#2E6BC6" />
    <rect x="10" y="3" width="3" height="2" fill="#2E6BC6" />
  </svg>
);

export const IconReplace: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" shapeRendering="crispEdges">
    <rect x="1" y="2" width="7" height="6" fill="#FFFFFF" stroke="#404040" strokeWidth="1" />
    <text x="2.5" y="7" fontSize="6" fill="#000080" fontFamily="Tahoma">A</text>
    <rect x="8" y="8" width="7" height="6" fill="#FFFFCC" stroke="#404040" strokeWidth="1" />
    <text x="9.5" y="13" fontSize="6" fill="#CC0000" fontFamily="Tahoma">B</text>
    <path d="M10 3H13V6" fill="none" stroke="#008000" strokeWidth="1.5" />
  </svg>
);

export const IconGotoLine: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" shapeRendering="crispEdges">
    <rect x="2" y="2" width="12" height="12" fill="#FFFFFF" stroke="#404040" strokeWidth="1" />
    <line x1="7" y1="5" x2="12" y2="5" stroke="#808080" strokeWidth="1" />
    <line x1="7" y1="8" x2="12" y2="8" stroke="#0000FF" strokeWidth="1.5" />
    <line x1="7" y1="11" x2="12" y2="11" stroke="#808080" strokeWidth="1" />
    <polygon points="3,6 6,8 3,10" fill="#008000" />
  </svg>
);

export const IconCompile: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" shapeRendering="crispEdges">
    <rect x="2" y="2" width="5" height="5" fill="#E04040" stroke="#404040" strokeWidth="1" />
    <rect x="9" y="2" width="5" height="5" fill="#40A040" stroke="#404040" strokeWidth="1" />
    <rect x="2" y="9" width="5" height="5" fill="#4070D0" stroke="#404040" strokeWidth="1" />
    <rect x="9" y="9" width="5" height="5" fill="#E8C030" stroke="#404040" strokeWidth="1" />
  </svg>
);

export const IconRun: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" shapeRendering="crispEdges">
    <rect x="2" y="2" width="12" height="12" fill="#FFFFFF" stroke="#404040" strokeWidth="1" />
    <rect x="2" y="2" width="12" height="3" fill="#0A246A" />
    <polygon points="6,7 12,10 6,13" fill="#009000" />
  </svg>
);

export const IconCompileAndRun: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" shapeRendering="crispEdges">
    <rect x="1" y="1" width="4" height="4" fill="#E04040" stroke="#404040" strokeWidth="0.8" />
    <rect x="6" y="1" width="4" height="4" fill="#40A040" stroke="#404040" strokeWidth="0.8" />
    <rect x="1" y="6" width="4" height="4" fill="#4070D0" stroke="#404040" strokeWidth="0.8" />
    <rect x="6" y="6" width="4" height="4" fill="#E8C030" stroke="#404040" strokeWidth="0.8" />
    <polygon points="9,8 15,11.5 9,15" fill="#009900" stroke="#004400" strokeWidth="0.8" />
  </svg>
);

export const IconRebuildAll: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" shapeRendering="crispEdges">
    <rect x="2" y="2" width="4" height="4" fill="#E04040" stroke="#404040" strokeWidth="0.8" />
    <rect x="7" y="2" width="4" height="4" fill="#40A040" stroke="#404040" strokeWidth="0.8" />
    <rect x="2" y="7" width="4" height="4" fill="#4070D0" stroke="#404040" strokeWidth="0.8" />
    <rect x="7" y="7" width="4" height="4" fill="#E8C030" stroke="#404040" strokeWidth="0.8" />
    <path d="M12 6V13H6" fill="none" stroke="#000080" strokeWidth="1.5" />
  </svg>
);

export const IconDebug: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" shapeRendering="crispEdges">
    <ellipse cx="8" cy="9" rx="3.5" ry="4.5" fill="#2E6BC6" stroke="#102860" strokeWidth="1" />
    <circle cx="8" cy="4" r="2" fill="#404040" />
    <path d="M3 7L5 8M3 10L5 10M3 13L5 12M13 7L11 8M13 10L11 10M13 13L11 12" stroke="#404040" strokeWidth="1" />
  </svg>
);

export const IconNewDropdown: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" shapeRendering="crispEdges">
    <polygon points="3,2 10,2 13,5 13,14 3,14" fill="#FFFFFF" stroke="#404040" strokeWidth="1" />
    <polygon points="10,2 10,5 13,5" fill="#D4D0C8" stroke="#404040" strokeWidth="1" />
    <path d="M6 8H10M8 6V10" stroke="#008000" strokeWidth="1.5" />
  </svg>
);

export const IconInsert: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" shapeRendering="crispEdges">
    <rect x="5" y="2" width="9" height="12" fill="#FFFFFF" stroke="#404040" strokeWidth="1" />
    <line x1="7" y1="5" x2="12" y2="5" stroke="#808080" strokeWidth="1" />
    <line x1="7" y1="8" x2="12" y2="8" stroke="#0000FF" strokeWidth="1" />
    <line x1="7" y1="11" x2="12" y2="11" stroke="#808080" strokeWidth="1" />
    <polygon points="1,6 5,8 1,10" fill="#CC0000" />
  </svg>
);

export const IconToggleBookmark: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" shapeRendering="crispEdges">
    <rect x="4" y="2" width="8" height="12" fill="#4B8DF8" stroke="#103880" strokeWidth="1" />
    <polygon points="4,14 8,11 12,14" fill="#D4D0C8" />
    <rect x="6" y="4" width="4" height="3" fill="#FFFFFF" />
  </svg>
);

export const IconGotoBookmark: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" shapeRendering="crispEdges">
    <rect x="7" y="2" width="6" height="11" fill="#4B8DF8" stroke="#103880" strokeWidth="1" />
    <polygon points="2,6 7,8.5 2,11" fill="#009000" />
  </svg>
);

export const IconAddToProject: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" shapeRendering="crispEdges">
    <rect x="2" y="3" width="10" height="10" fill="#ECE9D8" stroke="#404040" strokeWidth="1" />
    <rect x="2" y="3" width="10" height="3" fill="#2E6BC6" />
    <path d="M10 11H15M12.5 8.5V13.5" stroke="#008800" strokeWidth="2" />
  </svg>
);

export const IconProjectOptions: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" shapeRendering="crispEdges">
    <rect x="2" y="2" width="11" height="11" fill="#ECE9D8" stroke="#404040" strokeWidth="1" />
    <rect x="2" y="2" width="11" height="3" fill="#0A246A" />
    <rect x="4" y="7" width="3" height="3" fill="#FFFFFF" stroke="#404040" strokeWidth="1" />
    <line x1="8" y1="8" x2="11" y2="8" stroke="#404040" strokeWidth="1" />
    <line x1="4" y1="11" x2="11" y2="11" stroke="#404040" strokeWidth="1" />
  </svg>
);

export const IconHelp: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" shapeRendering="crispEdges">
    <circle cx="8" cy="8" r="6" fill="#2E6BC6" stroke="#102860" strokeWidth="1" />
    <text x="8" y="11.5" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="bold" fontFamily="Tahoma">
      ?
    </text>
  </svg>
);

/* Tree & Tab Mini Icons */

export const IconProjectNode: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" shapeRendering="crispEdges">
    <rect x="1" y="2" width="12" height="10" fill="#D4D0C8" stroke="#404040" strokeWidth="1" />
    <rect x="1" y="2" width="12" height="3" fill="#0A246A" />
    <rect x="3" y="7" width="3" height="3" fill="#2E6BC6" />
    <rect x="7" y="7" width="4" height="1" fill="#404040" />
    <rect x="7" y="9" width="4" height="1" fill="#404040" />
  </svg>
);

export const IconFolderOpen: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" shapeRendering="crispEdges">
    <path d="M1 3H5L6 4.5H12V11H1V3Z" fill="#E8C65B" stroke="#806000" strokeWidth="1" />
    <path d="M1 11L2.5 6H13.5L12 11H1Z" fill="#FFE680" stroke="#806000" strokeWidth="1" />
  </svg>
);

export const IconCppFile: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" shapeRendering="crispEdges">
    <polygon points="2,1 9,1 12,4 12,13 2,13" fill="#FFFFFF" stroke="#404040" strokeWidth="1" />
    <polygon points="9,1 9,4 12,4" fill="#D4D0C8" stroke="#404040" strokeWidth="1" />
    <text x="7" y="11" textAnchor="middle" fill="#0040C0" fontSize="5.5" fontWeight="bold" fontFamily="Tahoma">
      C++
    </text>
  </svg>
);

export const IconClassNode: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" shapeRendering="crispEdges">
    <rect x="2" y="2" width="10" height="10" fill="#FFE680" stroke="#806000" strokeWidth="1" />
    <text x="7" y="10" textAnchor="middle" fill="#800000" fontSize="7" fontWeight="bold" fontFamily="Tahoma">
      C
    </text>
  </svg>
);

export const IconMethodNode: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" shapeRendering="crispEdges">
    <polygon points="7,2 12,7 7,12 2,7" fill="#C060E0" stroke="#501070" strokeWidth="1" />
  </svg>
);

export const IconFieldNode: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" shapeRendering="crispEdges">
    <rect x="3" y="4" width="8" height="6" fill="#60B0E8" stroke="#104080" strokeWidth="1" />
  </svg>
);

export const IconTabCheck: React.FC = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" shapeRendering="crispEdges">
    <path d="M2 6L5 9L10 3" fill="none" stroke="#008800" strokeWidth="1.8" />
  </svg>
);

export const IconTabLog: React.FC = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" shapeRendering="crispEdges">
    <rect x="2" y="1" width="8" height="10" fill="#FFFFFF" stroke="#404040" strokeWidth="1" />
    <line x1="4" y1="4" x2="8" y2="4" stroke="#000080" strokeWidth="1" />
    <line x1="4" y1="6" x2="8" y2="6" stroke="#808080" strokeWidth="1" />
    <line x1="4" y1="8" x2="7" y2="8" stroke="#808080" strokeWidth="1" />
  </svg>
);
