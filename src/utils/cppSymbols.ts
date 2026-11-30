export interface CppFunctionSymbol {
  name: string;
  signature: string;
  className: string | null;
  line: number;
}

export interface CppClassSymbol {
  name: string;
  kind: 'class' | 'struct';
  line: number;
  members: { label: string; kind: 'method' | 'field'; line: number }[];
}

export interface ParsedCppSymbols {
  classes: CppClassSymbol[];
  functions: CppFunctionSymbol[];
}

/**
 * Extracts classes/structs and function definitions from C++ source code
 * for the Dev-C++ Scope Bar dropdowns and Class Browser tree.
 */
export function parseCppSymbols(code: string): ParsedCppSymbols {
  const lines = code.split(/\r?\n/);
  const classes: CppClassSymbol[] = [];
  const functions: CppFunctionSymbol[] = [];

  let currentClass: CppClassSymbol | null = null;
  let braceDepth = 0;
  let classStartDepth = 0;

  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i];
    const lineNo = i + 1;
    const trimmed = rawLine.trim();

    if (!trimmed || trimmed.startsWith('//') || trimmed.startsWith('#')) {
      continue;
    }

    // Track class or struct declarations
    const classMatch = trimmed.match(/^(class|struct)\s+([A-Za-z_]\w*)\s*\{?/);
    if (classMatch && braceDepth === 0 && !trimmed.endsWith(';')) {
      currentClass = {
        name: classMatch[2],
        kind: classMatch[1] as 'class' | 'struct',
        line: lineNo,
        members: [],
      };
      classes.push(currentClass);
      classStartDepth = braceDepth;
    }

    // Inside a class/struct body at depth 1
    if (currentClass && braceDepth === classStartDepth + 1) {
      if (
        !/^(public|private|protected)\s*:/.test(trimmed) &&
        !trimmed.startsWith('}')
      ) {
        const methodDecl = trimmed.match(
          /^(?:static\s+)?(?:[\w:*&<>]+\s+)?([A-Za-z_~]\w*\s*\([^;]*\))\s*(?:const)?\s*(?::[^;{]*)?[;{]/
        );
        if (methodDecl && !trimmed.startsWith('return ')) {
          currentClass.members.push({
            label: methodDecl[1].replace(/\s+/g, ' ').trim(),
            kind: 'method',
            line: lineNo,
          });
        } else {
          const fieldDecl = trimmed.match(
            /^([\w:*&<>]+(?:\s*\*|\s*&)?\s+[A-Za-z_]\w*(?:\s*\[[^\]]*\])?(?:\s*,\s*\*?\s*[A-Za-z_]\w*)*)\s*(?:=[^;]*)?;/
          );
          if (fieldDecl) {
            currentClass.members.push({
              label: fieldDecl[1].replace(/\s+/g, ' ').trim(),
              kind: 'field',
              line: lineNo,
            });
          }
        }
      }
    }

    // Top-level function definitions (depth 0)
    if (braceDepth === 0) {
      const fnMatch = trimmed.match(
        /^(?:[\w:*&<>]+\s+)?(?:([A-Za-z_]\w*)::)?([A-Za-z_~]\w*\s*\([^)]*\))\s*(?:const)?\s*(?::\s*[^{]+)?\{/
      );
      if (fnMatch && !/^(if|for|while|switch|catch|class|struct)\b/.test(trimmed)) {
        const className = fnMatch[1] || null;
        const sig = fnMatch[2].replace(/\s+/g, ' ').trim();
        const fullName = className ? `${className}::${sig}` : sig;
        functions.push({
          name: sig,
          signature: fullName,
          className,
          line: lineNo,
        });
      }
    }

    // Update brace depth naively (ignoring string/char literals for fast IDE browsing)
    const stripped = trimmed
      .replace(/"(?:\\.|[^"\\])*"/g, '""')
      .replace(/'(?:\\.|[^'\\])*'/g, "''")
      .replace(/\/\/.*$/, '');

    for (const ch of stripped) {
      if (ch === '{') braceDepth++;
      else if (ch === '}') {
        braceDepth = Math.max(0, braceDepth - 1);
        if (currentClass && braceDepth <= classStartDepth) {
          currentClass = null;
        }
      }
    }
  }

  return { classes, functions };
}
