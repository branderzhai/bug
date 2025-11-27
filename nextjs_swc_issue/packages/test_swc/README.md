# @test/swc-repro

Minimal test package to reproduce SWC double minification issue.

## Structure

- `package.json` - Package configuration
- `index.js` - Entry point that requires dist/test.min.js
- `dist/test.min.js` - Pre-minified code (already compressed)

## The Problem

This package contains pre-minified code in `dist/test.min.js`. When imported in a Next.js project, SWC will re-minify this code during the build process, causing:

1. **Double compression**: Code is compressed twice
2. **Variable name conflicts**: May cause runtime issues
3. **Debugging difficulties**: Source maps become unreliable
4. **Build time overhead**: Unnecessary re-processing

## Usage

This package is used via pnpm workspace in the parent project:

```json
{
  "dependencies": {
    "@test/swc-repro": "workspace:*"
  }
}
```

## Key Method: veV

The `veV` method in `dist/test.min.js` demonstrates the issue:

```javascript
t.prototype.veV = function (t, V) {
  var n, i;
  t.JVV && (n = Mt(V),
    i = o.ShapeTextEditor.getInstance(),
    n && 1 === n.length && !i.isOpened && 0 === n[0].ttV && i.initEditor(n[0].JVV))
};
```

After Next.js SWC build, this becomes further compressed with different variable names and optimizations.

## Real-world Context

This mimics the structure of `@mescius/spread-sheets-shapes` package which contains pre-minified code that experiences similar issues when used with Next.js.
