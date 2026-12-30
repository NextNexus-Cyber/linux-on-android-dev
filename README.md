# Linux dev environment on Android

A full Linux command line on an Android phone, ready for Node.js work, with no root needed.

## Quick path: Node.js right in Termux
1. Install Termux from F-Droid.
2. Update packages: `pkg update && pkg upgrade`
3. Install Node and Git: `pkg install nodejs-lts git`
4. Check it works: `node -v && npm -v`

Run these in Termux itself. This Node install is separate from any Node inside a proot distro.

## Option: full Ubuntu userland (proot-distro)
Use this if your project needs a more conventional Linux environment.
1. In Termux: `pkg update && pkg upgrade`
2. Install proot-distro: `pkg install proot-distro`
3. Install Ubuntu: `proot-distro install ubuntu`
4. Log in: `proot-distro login ubuntu`
5. Install tools: `apt update && apt install -y nodejs npm git`
6. Check the version: `node -v && npm -v`. The apt version depends on the Ubuntu release, so compare it with what your project needs.

Andronix also works, but it uses its own install and start scripts instead of `proot-distro`.

## Test app
`server.js` starts a small web server on port 3000. Run `node server.js` and open http://localhost:3000 in the phone's browser.
