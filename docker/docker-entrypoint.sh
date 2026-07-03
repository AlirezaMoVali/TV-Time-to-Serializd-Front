#!/bin/sh
set -eu

node <<'EOF'
const fs = require("fs");
const apiBase = process.env.VITE_API_BASE ?? "";
fs.writeFileSync(
  "dist/runtime-config.js",
  `window.__RUNTIME_CONFIG__ = {\n  VITE_API_BASE: ${JSON.stringify(apiBase)},\n};\n`,
);
EOF

exec npm run preview -- --host 0.0.0.0 --port "${PORT:-8081}"
