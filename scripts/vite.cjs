const childProcess = require('node:child_process');
const { EventEmitter } = require('node:events');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const originalExec = childProcess.exec;

childProcess.exec = function patchedExec(command, options, callback) {
  const normalizedCommand = String(command).trim().toLowerCase();
  const done = typeof options === 'function' ? options : callback;

  if (normalizedCommand === 'net use') {
    const fakeChild = new EventEmitter();
    fakeChild.stdout = new EventEmitter();
    fakeChild.stderr = new EventEmitter();

    process.nextTick(() => {
      if (done) done(null, '', '');
      fakeChild.emit('close', 0);
      fakeChild.emit('exit', 0);
    });

    return fakeChild;
  }

  return originalExec.apply(this, arguments);
};

const viteCliPath = path.resolve(__dirname, '../node_modules/vite/bin/vite.js');
import(pathToFileURL(viteCliPath).href);
