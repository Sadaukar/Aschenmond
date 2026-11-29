// Ersetzt das Programm im Paket durch ein Startskript, das Chromium ohne Sandbox startet.
// Grund: Viele Distributionen (Ubuntu 24.04, Linux Mint 22) blockieren die Chromium-Sandbox
// in AppImages, dann würde das Spiel gar nicht starten. Es lädt ohnehin nur lokale Dateien.
const fs = require('fs');
const path = require('path');
exports.default = async function (ctx) {
  if (ctx.electronPlatformName !== 'linux') return;
  const name = ctx.packager.executableName;
  const bin = path.join(ctx.appOutDir, name);
  fs.renameSync(bin, bin + '-bin');
  fs.writeFileSync(bin, '#!/bin/sh\nexec "$(dirname "$(readlink -f "$0")")/' + name + '-bin" --no-sandbox "$@"\n', { mode: 0o755 });
};
