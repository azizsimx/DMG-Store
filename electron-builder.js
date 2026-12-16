// How the Mac app is packaged.
//
// With an Apple certificate in the environment, the app is signed and sent to
// Apple for notarization, and macOS opens it without a warning. Without one it
// gets an ad-hoc signature: it runs, but people must allow it once.
// docs/PUBLISHING.md explains how to add the certificate.

import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const SECRETS = ['CSC_LINK', 'CSC_NAME', 'CSC_KEY_PASSWORD', 'APPLE_ID', 'APPLE_APP_SPECIFIC_PASSWORD', 'APPLE_TEAM_ID'];

/** Electron says it may use these on behalf of any app. DMG Store never does, so it doesn't ask. */
const UNUSED = ['NSAudioCaptureUsageDescription', 'NSBluetoothAlwaysUsageDescription', 'NSBluetoothPeripheralUsageDescription', 'NSCameraUsageDescription', 'NSMicrophoneUsageDescription'];

export const withoutUnused = (plist) => UNUSED.reduce((text, key) => text.replace(new RegExp(`\\s*<key>${key}</key>\\s*<string>[^<]*</string>`), ''), plist);

/** Runs before signing, because the signature covers this file. */
async function removeUnusedPermissions({ appOutDir, electronPlatformName, packager }) {
  if (electronPlatformName !== 'darwin') return;
  const file = path.join(appOutDir, `${packager.appInfo.productFilename}.app`, 'Contents', 'Info.plist');
  const plist = withoutUnused(await readFile(file, 'utf8'));
  if (plist.includes('UsageDescription')) throw new Error('Info.plist still asks for something DMG Store doesn’t use.');
  await writeFile(file, plist);
}

export function configuration(env) {
  const certificate = Boolean(env.CSC_LINK || env.CSC_NAME);
  return {
    appId: 'io.github.azizsimx.dmgstore',
    productName: 'DMG Store',
    copyright: 'Copyright © 2026 Abdul Aziz Mandal and contributors',
    directories: { output: 'dist', buildResources: 'build' },
    files: ['src/**/*', 'catalog/catalog.json', 'catalog/icons/*.webp', 'package.json', 'LICENSE', 'THIRD_PARTY_NOTICES.md', '!**/*.map'],
    mac: {
      category: 'public.app-category.utilities',
      icon: 'build/icon.icns',
      ...(certificate
        ? { hardenedRuntime: true, notarize: true, entitlements: 'build/signing/entitlements.plist', entitlementsInherit: 'build/signing/entitlements.plist' }
        : { identity: '-', hardenedRuntime: false, notarize: false }),
      gatekeeperAssess: false,
      target: [{ target: 'dmg', arch: ['arm64'] }, { target: 'zip', arch: ['arm64'] }],
    },
    dmg: {
      title: 'DMG Store',
      // The second picture explains how to allow the app. A notarized app doesn't need it.
      background: certificate ? 'build/background.png' : 'build/background-allow.png',
      iconSize: 104,
      window: { width: 640, height: 440 },
      contents: [{ x: 170, y: 190, type: 'file' }, { x: 470, y: 190, type: 'link', path: '/Applications' }],
    },
    artifactName: 'DMG-Store-${version}-${arch}.${ext}',
    electronFuses: {
      runAsNode: false,
      enableNodeOptionsEnvironmentVariable: false,
      enableNodeCliInspectArguments: false,
      onlyLoadAppFromAsar: true,
      grantFileProtocolExtraPrivileges: false,
    },
    afterPack: removeUnusedPermissions,
    publish: null,
  };
}

// GitHub passes a secret that doesn't exist as empty text, which electron-builder takes for a broken certificate.
for (const name of SECRETS) if (!process.env[name]) delete process.env[name];

export default configuration(process.env);
