# Gambling Blocker BG

[На български](README.bg.md)

A free, open-source gambling blocker focused on Bulgaria. No account, no tracking, no server.

> **Status: early prototype (0.1.0).** It covers one browser and 31 domains, so many gambling sites are still reachable. If you need protection today, start with the options below.

## Need help now?

- **Talk to someone:** the Bulgarian National Drugs, Alcohol and Gambling Helpline, [0888 99 18 66](tel:+359888991866), on working days. Hours and chat: [drugsinfo-bg.org](https://www.drugsinfo-bg.org/).
- **Exclude yourself from licensed operators:** apply to the [National Revenue Agency register](https://nra.bg/wps/portal/nra/gambling/responsible.gambling). Check the current rules there before you apply.
- **Block more sites and apps:** [BetBlocker](https://www.betblocker.org/) is a free charity tool with a far larger list, and its app is available in Bulgarian.

## What works today

| Part | State |
|---|---|
| Browser extension (Chrome, Edge, other Chromium) | Working, tested in Chrome |
| Browser extension (Firefox 121+) | Should work, not tested yet |
| Blocklist for Pi-hole, AdGuard Home and hosts files | Working, in [`dist/`](dist) |
| Android, iOS and desktop apps | Planned, not started |

The extension blocks listed domains and all their subdomains. You can lock it for 24 hours up to 1 year. A lock can be extended but not shortened, and blocking stays on after it ends until you turn it off.

## Install the extension

It isn't in the browser stores yet.

1. Download this repository (**Code → Download ZIP**) and unzip it.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Choose **Load unpacked** and select the `extension` folder. Keep the folder where it is.
4. In the extension's details, turn on **Allow in Incognito**.

## Use the blocklist elsewhere

| File | For |
|---|---|
| [`dist/adblock.txt`](dist/adblock.txt) | Pi-hole and AdGuard Home (includes subdomains) |
| [`dist/hosts.txt`](dist/hosts.txt) | Hosts files (the domain and `www.` only) |
| [`dist/domains.txt`](dist/domains.txt) | Plain list |

## Limits

A determined person can get around this. Removing the extension, using another browser or device, or moving the system clock forward all bypass it. The goal is to add friction, not to guarantee prevention. It is a self-help aid, not treatment.

## Develop

Needs Node.js 20 or newer. There are no dependencies.

```sh
npm run build   # regenerate dist/ and extension/rules.json
npm run check   # validate the list and confirm generated files are current
npm test
```

To add or remove a site, edit `data/domains.json` and see [CONTRIBUTING.md](CONTRIBUTING.md). The full plan is in [docs/BLUEPRINT.md](docs/BLUEPRINT.md).

## Privacy and license

The extension collects nothing: see [PRIVACY.md](PRIVACY.md). Code and list are under the [MIT License](LICENSE).

This project is independent. It is not affiliated with BetBlocker, Gamban, the National Revenue Agency or any gambling operator.
