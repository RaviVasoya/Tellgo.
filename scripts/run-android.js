const { spawn, spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

function exists(target) {
  return Boolean(target) && fs.existsSync(target);
}

function getJavaHome() {
  const candidates = [
    process.env.JAVA_HOME,
    'C:\\Program Files\\Android\\Android Studio\\jbr',
    'C:\\Program Files\\Android\\Android Studio\\jre',
  ];

  for (const candidate of candidates) {
    if (exists(path.join(candidate || '', 'bin', 'java.exe'))) {
      return candidate;
    }
  }

  throw new Error(
    'Java was not found. Install Android Studio or a JDK, then retry.'
  );
}

function getAndroidSdk() {
  const localAppData = process.env.LOCALAPPDATA || 'C:\\Users\\solan\\AppData\\Local';
  const candidates = [
    process.env.ANDROID_HOME,
    process.env.ANDROID_SDK_ROOT,
    path.join(localAppData, 'Android', 'Sdk'),
  ];

  for (const candidate of candidates) {
    if (exists(path.join(candidate || '', 'platform-tools', 'adb.exe'))) {
      return candidate;
    }
  }

  throw new Error(
    'Android SDK was not found. Install Android Studio SDK components, then retry.'
  );
}

function run(command, args, options = {}) {
  return spawnSync(command, args, {
    stdio: 'pipe',
    encoding: 'utf8',
    ...options,
  });
}

function getDevices(adbPath) {
  const result = run(adbPath, ['devices']);
  const output = `${result.stdout || ''}\n${result.stderr || ''}`;
  return output
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => /^emulator-\d+\s+device$/.test(line) || /^[A-Za-z0-9._:-]+\s+device$/.test(line));
}

function listAvds(emulatorPath) {
  const result = run(emulatorPath, ['-list-avds']);
  return (result.stdout || '')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function startEmulator(emulatorPath, adbPath) {
  const avds = listAvds(emulatorPath);
  if (avds.length === 0) {
    return;
  }

  const preferred = avds.includes('Pixel_6') ? 'Pixel_6' : avds[0];
  spawn(emulatorPath, ['-avd', preferred], {
    detached: true,
    stdio: 'ignore',
  }).unref();

  for (let i = 0; i < 48; i += 1) {
    const devices = getDevices(adbPath);
    if (devices.length > 0) {
      return;
    }
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 5000);
  }
}

function main() {
  const javaHome = getJavaHome();
  const androidSdk = getAndroidSdk();
  const adbPath = path.join(androidSdk, 'platform-tools', 'adb.exe');
  const emulatorPath = path.join(androidSdk, 'emulator', 'emulator.exe');

  const env = {
    ...process.env,
    JAVA_HOME: javaHome,
    ANDROID_HOME: androidSdk,
    ANDROID_SDK_ROOT: androidSdk,
    PATH: [
      path.join(javaHome, 'bin'),
      path.join(androidSdk, 'platform-tools'),
      path.join(androidSdk, 'emulator'),
      process.env.PATH || '',
    ].join(';'),
  };

  if (exists(emulatorPath) && getDevices(adbPath).length === 0) {
    console.log('Starting Android emulator...');
    startEmulator(emulatorPath, adbPath);
  }

  const extraArgs = process.argv.slice(2);
  const hasPortFlag = extraArgs.includes('--port') || extraArgs.includes('-p');
  const args = ['expo', 'run:android', ...(hasPortFlag ? [] : ['--port', '8085']), ...extraArgs];

  console.log(`Using JAVA_HOME=${javaHome}`);
  console.log(`Using ANDROID_HOME=${androidSdk}`);

  const child = spawn(process.env.ComSpec || 'cmd.exe', ['/d', '/s', '/c', `npx ${args.join(' ')}`], {
    cwd: process.cwd(),
    env,
    stdio: 'inherit',
  });

  child.on('exit', (code) => {
    process.exit(code ?? 1);
  });
}

try {
  main();
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
