# SWC Double Minification Test Case

This is a minimal reproduction case for demonstrating the SWC double minification issue with Next.js.

## Project Structure

```
.
├── app/
│   ├── page.tsx              # Main test page with interactive UI
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── packages/
│   └── test_swc/             # Test package that reproduces the issue
│       ├── package.json
│       ├── index.js
│       ├── dist/
│       │   └── test.min.js   # Pre-minified code
│       └── README.md
└── pnpm-workspace.yaml       # pnpm workspace configuration
```

## The Issue

The `@test/swc-repro` package contains pre-minified code in `packages/test_swc/dist/test.min.js`. When Next.js builds the project, SWC performs double minification on this already-minified code.

### Original Code (packages/test_swc/dist/test.min.js)

```javascript
ShapeManager.prototype.veV = function(t, V) {
  var n, i;
  if (t.JVV) {
    n = Mt(V);
    i = o.ShapeTextEditor.getInstance();
    if (n && n.length === 1 && !i.isOpened && n[0].ttV === 0) {
      i.initEditor(n[0].JVV);
    }
  }
};
```

### After SWC Double Minification (.next/static/chunks/)

```javascript
i.prototype.veV=function(t,s){var i,n;t.JVV&&(i=s?s.items||[]:null,n=e(),i&&1===i.length&&!n.isOpened&&0===i[0].ttV&&n.initEditor(i[0].JVV))}
```

**Key Changes:**
- Constructor name: `ShapeManager` → `i`
- Parameter: `V` → `s`
- Variables: `n, i` → `i, n`
- Function inlining: `Mt(V)` → `s ? s.items || [] : null`
- Function reference: `o.ShapeTextEditor.getInstance()` → `e()`

## Setup

Install dependencies:

```bash
pnpm install
```

## Development

Run the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see the test page.

## Build

Build the project to see the double minification:

```bash
pnpm build
```

The minified output will be in `.next/static/chunks/`.

## Testing

The main page (`app/page.tsx`) provides an interactive UI to test the package methods:

1. **Test veV() Method** - Tests the problematic `veV` method
2. **Test ucV() Method** - Tests the `ucV` method
3. **Test setSelect() Method** - Tests the `setSelect` method

Open the browser console to see additional output.

## Verifying the Issue

1. Build the project: `pnpm build`
2. Find files containing `veV`:
   ```bash
   find .next -name "*.js" -exec grep -l "veV" {} \;
   ```
3. Inspect the minified code:
   ```bash
   grep "prototype.veV" .next/static/chunks/*.js
   ```

## Expected vs Actual

**Expected:** SWC should detect `.min.js` files and skip minification, or provide a configuration option to exclude them.

**Actual:** SWC re-minifies already minified code, which:
- Makes debugging extremely difficult
- May cause source map issues
- Increases build time unnecessarily
- Could potentially introduce bugs in complex cases

## Reporting the Bug

Use this repository as a reproduction case when reporting to:

- **Next.js**: https://github.com/vercel/next.js/issues
- **SWC**: https://github.com/swc-project/swc/issues

## Package Details

The test package `@test/swc-repro` is located in `packages/test_swc/` and mimics the structure of `@mescius/spread-sheets-shapes` which originally exhibited this issue.

## License

MIT
