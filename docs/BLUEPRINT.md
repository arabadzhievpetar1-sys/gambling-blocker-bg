# Open-Source Gambling-Blocker Blueprint

This blueprint outlines a free, open-source platform to help users in Bulgaria (and eventually Eastern Europe) block online gambling content and reduce gambling harm. It combines lessons from existing tools (BetBlocker, Gamban, AppBlock) and covers user needs, core features, technical architecture, deployment steps, and legal/regulatory considerations. It is a plan, not a description of what exists: the [README](../README.md) lists what works today. Facts marked with a link were checked on 30 December 2026. Nothing here is legal advice.

## 1. User Needs and Feature Comparison

**User needs:** Many problem gamblers and their families seek *easy-to-use, effective tools* to restrict access to gambling sites/apps. Key needs include:
- **Wide coverage of sites/apps:** Block popular local and global gambling domains and apps.
- **Cross-device protection:** Cover desktop, mobile, and tablet, since users often use multiple devices.
- **Ease of installation:** Works without technical skills or payment.
- **No personal tracking:** Protect privacy; no user registration required.
- **Flexible scheduling:** Allow users to set break periods (short or long-term) with minimal manual intervention.
- **Tamper-resistance:** Once enabled, blocks should not be easily removable (to enforce self-exclusion).

**Existing solutions:** 
- **BetBlocker** – A *charity-funded* tool that is **free** and runs on multiple devices. Its [homepage](https://www.betblocker.org/) reports more than 523,700 sites and 3,100 apps blocked. Users choose a blocking duration, and *BetBlocker enforces that duration firmly* (restrictions cannot be lifted early). It requires no login or personal data, and supports parental controls and scheduling.
- **Gamban** – A paid app (with free trial) that blocks “tens of thousands” of gambling websites and apps worldwide. It is *multi-device via a single account*, and uses DNS-based blocking under the hood. Gamban emphasizes difficulty of removal (Gamban [says](https://gamban.com/blog/how-to-uninstall-gamban) it won't uninstall the app while a subscription is running) and is regularly updated. It also includes recovery tools (tracking time/gambling-free progress) beyond blocking.
- **AppBlock (Mobilesoft)** – A general-purpose screen-time blocker for Android (10M+ installs) that can block any apps or websites via Android’s Accessibility API. It offers “Strict Mode” to prevent bypass and uses Accessibility services to filter content. Though not gambling-specific, it demonstrates the power and limits of mobile blocking (requires user to grant accessibility permission).

**Feature gaps to address:** 
- **Gambling focus:** Unlike AppBlock, which is for productivity, our tool needs blocklists tailored to local gambling sites (especially in Bulgarian language) and point users to Bulgaria's national self-exclusion register, run by the National Revenue Agency (NRA).
- **Free and open:** Unlike Gamban, the new tool should be entirely free, not subscription-based, to remove barriers for vulnerable users. It should run locally (no central servers).
- **Regulatory alignment:** It should align with Bulgarian/EU regulations (e.g. GDPR) and app store policies.
- **Open-source:** Code must be public to build trust and enable community maintenance.

## 2. Technical Architecture (Cross-Platform Blocking)

No single approach blocks everything. We propose a **multi-pronged architecture** combining local DNS/hosts blocking, browser extensions, and mobile apps:

- **Desktop (Windows/macOS/Linux):** 
  - *Hosts file or DNS proxy:* Modify the system hosts file or use a local DNS resolver (e.g. Pi-hole) to map gambling domains to 127.0.0.1, effectively blocking them. Admin rights are needed to edit hosts, so installation requires permission. A companion app could automate hosts updates. 
  - *Browser extensions:* For Chromium/Firefox, a browser extension can block known gambling URLs. However, extensions only cover that browser; users can bypass by switching browsers or using incognito mode. 
  - *Parental controls:* Windows Family Safety or macOS Screen Time can filter websites by category, but they rely on built-in lists and are platform-specific.
  - *Local VPN/Firewall:* An optional app (like AdGuard) could set up a local VPN or firewall rule to block domains network-wide on the device, but this also requires permissions and can be disabled by the user.

- **Mobile (Android/iOS):**
  - *Android:* An Android app can use the **VPN or Accessibility** APIs to block content. For example, like AppBlock, it can act as a local VPN (no real remote VPN, just local filtering) or use Accessibility to detect app names/websites and block them. Accessibility blockers require user to grant permission and are generally effective, but can be turned off. 
  - *iOS:* Apple’s ecosystem is more restrictive. A native app cannot block other apps except by using a **VPN profile** or Apple’s **Screen Time**/Content Blocker APIs. Gamban uses a “secure DNS” profile to filter traffic. We can similarly instruct users to install a VPN/proxy profile that points to localhost, combined with our blocklist. Alternatively, an **iOS Safari Content Blocker** extension can block web gambling within Safari, but it will not block apps or non-Safari browsers. 
  - In practice, achieving system-wide block on iOS usually requires device supervision or MDM (not available to average users). The best we can do is DNS/VPN blocking for all traffic and Safari extension. Even then, motivated users can disable the profile or delete the app.

- **DNS/Network-level:** 
  - Users could set their device’s DNS to an open DNS filter (like AdGuard DNS) that includes gambling categories. Or the project could offer a public DNS resolver (though hosting costs money). DNS filtering covers all internet traffic but users can override it by changing DNS servers. 
  - On home networks, a router or Pi-hole can block gambling domains for all devices (including consoles and smart TVs), but this won’t work if the user switches to mobile data or another network.

**Summary of blocking methods** (from Cybernews):

| Method                  | Scope                                  | Strengths                    | Limitations                              |
|-------------------------|----------------------------------------|------------------------------|------------------------------------------|
| **Browser Extension**   | Single browser                         | Very easy to install/remove  | Can bypass by another browser/device; easy to disable |
| **OS Hosts/DNS file**   | One device (all browsers)              | Device-wide, simple concept  | Requires admin; tech-savvy; user can edit file to re-enable |
| **Mobile App (VPN)**    | Device (apps+web)                      | Blocks all network traffic on device | Requires active VPN permission; slight network overhead; user can disable VPN |
| **Mobile App (Accessibility)** | Device (apps UI & websites)      | Can block apps/Web even without root | Requires Accessibility permission; only Android; user can revoke permission |
| **DNS Filtering**       | One device or whole network            | Network-level, easy central management | User can override DNS; doesn’t block by IP only | 
| **Router Blocking**     | Entire Wi-Fi network (all devices)     | Covers every device on that network | Only works on that network; ignores mobile data; requires router config |

We will use **multiple methods in combination**. For instance, a user’s smartphone could have our app (VPN filter) *and* a Safari extension to catch different cases. A desktop user could install a host-file updater tool plus a browser extension. In all cases, **administrator privileges or user consent** are needed to enforce blocks, and users can in principle bypass any single method.

## 3. MVP and Phased Roadmap

**MVP (Minimum Viable Product):**  
- A *blocklist repository* (GitHub) containing verified gambling-related domains, starting with Bulgarian sites. 
- A **simple website** with instructions and links to downloads. 
- A **browser extension** (Chrome/Firefox) that blocks sites in the list. (Extensions are quick to develop and deploy.)  
- An **Android app** that uses either VPN or Accessibility to block domains/apps. (Android is easier than iOS and covers many users.)  
- A **desktop tool** (cross-platform) that updates the hosts file or runs a lightweight proxy. This could be an [Electron](https://www.electronjs.org/) app, or a Python app packaged with [PyInstaller](https://pyinstaller.org/).

These components can be released quickly to show functionality. Early users can manually update domains via the GitHub list.

**Phase 2 (enhancements):**  
- **iOS support:** Implement an iOS app with a Safari Content Blocker and VPN profile.  
- **Scheduling/Strict Mode:** Allow users to set block periods; once a period starts, blocks can’t be lifted easily (mimicking BetBlocker). (This may require storing a timer in the app/extension that disables the “disable” button for the chosen duration.)  
- **Localization:** Add Bulgarian UI and documentation (UI text, help) – see Accessibility & Localization below.  
- **Collaboration tools:** Public issue tracker and discussion forum for users to suggest new domains or improvements (as BetBlocker and Gamban do).  
- **Parental controls mode:** Optional profiles/configurations for parents who want to block gambling *and other adult content* on a child’s device (following BetBlocker’s example).

**Phase 3 (sustainability and growth):**  
- **Multi-device sync (opt-in):** Allow a user to sync their blocklists and schedules across devices (maybe via an encrypted cloud account). Gamban does “one license covers all your devices”, and BetBlocker runs per device, but a sync feature could help tech-savvy users. (We must consider privacy: any cloud sync should use end-to-end encryption.)  
- **Community management:** Form a steering committee or trustee group (especially if operating as a charity, like BetBlocker), to oversee updates, validate contributions, and liaise with charities/regulators.  
- **Analytics (opt-in/anonymous):** Implement optional anonymous usage stats to measure impact (active installs, sites blocked) without tracking personal data. BetBlocker's homepage reports more than 119,000 active users. We could report similar metrics to show value.

At each phase, we would perform user testing and get feedback from the target community (e.g. Bulgarian problem gambling groups, treatment centers, online forums).

## 4. Blocklist Discovery and Governance

An effective blocker needs a high-quality list of gambling-related domains and apps. For **Bulgarian/regional focus**, we will:

- **Seed with known operators:** Start with the websites of licensed Bulgarian operators. The NRA publishes [lists of licensed and unlicensed gambling websites](https://portal.nra.bg/details/gambling-websites). The unlicensed list matters most for coverage, because the NRA [reported stopping more than 2,500 such sites](https://kik-info.com/novini/nap/NAP-sprya-nad-2500-sayta-za-onlayn-zalaganiya.14745.php) in under a year.
- **Crowdsource updates:** Publish the blocklist on GitHub. Encourage users and NGOs to submit pull requests for new domains. Moderators (project maintainers) review and merge valid additions. BetBlocker and Gamban accept user suggestions for missing sites.
- **Categorize domains:** Label which domains are “gambling”, “sportsbook”, “casino”, etc. This helps allow users to customize (e.g. block only certain categories, like sports betting vs. lottery).
- **Automated scanning (optional):** For scale, the project could periodically scrape known lists (like Wikipedia’s list of casinos, online forums) or use heuristics (e.g. scanning for words like казино, bet, букмейкър) to find candidate domains for human review.
- **Governance:** Establish a *blocklist advisory committee* (could be part of the open-source community) to ensure updates are accurate and not overly broad (avoiding false positives). We’ll document a clear policy (e.g. “Sites must primarily offer gambling with real money to be blocked”). We should avoid political or unrelated content in the list (c.f. biases in some filters).

## 5. Tamper-Resistance and Ethical Safeguards

**Tamper-Resistance:** We aim to make it *hard* (but ethically not impossible) for users to undo the block mid-session. Examples from existing apps:
- BetBlocker: “Once enabled, the restriction cannot be removed until your selected period ends”.
- Gamban: does not remove the app on request while a subscription is active.
We can adopt a similar approach: once the user starts a break (say 24 hours or more), disable the “Stop blocking” button until time’s up. (Technical note: On open-source, one cannot *totally* prevent a determined user from killing the process or deleting the app, but we can at least disable easy UI exits. For example, on Android we can hide the “stop” option in the app for the duration, requiring reinstallation or other tedious steps to break it.)
  
**Ethical safeguards:** 
- **No deception:** Users must knowingly install the software; we should not install stealthily. 
- **No surveillance:** The software should *not* record browsing history or personal data beyond the blocklist itself. Privacy must be the default. Gamban stresses “maintaining your privacy”.
- **Undo option (cooldown):** After the break ends, the user can remove blocks. We may include a mandatory cooldown (like 24h notice) to exit “strict mode”, so users have a moment to reconsider.
- **No misuse:** Since our tool is user-driven, we avoid paternalism. We should clearly say it is voluntary aid, not legally enforced interdiction.
- **Transparency:** All code and blocklist criteria are public (open-source), so users know exactly what is being blocked and can audit it if desired.

The Wikipedia “Internet filter” page notes such tools are often used for self-censorship by addicts. We should emphasize to users that this is one tool in a larger recovery strategy, not a guaranteed cure.

## 6. Privacy, Security and Data Minimization

- **Local operation:** By default, the blocker runs entirely on the user’s device. No user accounts means no central database of user activities. 
- **Minimal data:** We will *not* log specific blocked URLs or user actions. If the app needs to store any state (e.g. a block timer), it stays on-device. 
- **Optional opt-in telemetry:** If we add usage metrics, they must be explicit opt-in and anonymized (e.g. “Allow anonymous stats: number of domains blocked”).
- **GDPR compliance:** In the EU (including Bulgaria), any user data processing must comply with GDPR. Since we collect virtually no personal data, compliance is easy – we just need a simple privacy notice stating “we do not collect or share your personal info.”
- **Security:** The blocker should use vetted libraries and avoid asking for unnecessary permissions. For example, if using a local VPN on Android, declare the service with `BIND_VPN_SERVICE` and request only what filtering needs. A local DNS filter still needs the `INTERNET` permission to forward allowed lookups, so the privacy guarantee has to come from open code and no logging. Avoid external CDN for blocklists (use static JSON from GitHub or embedded list).
- **Open source audit:** All code is public, so anyone can inspect for backdoors. This transparency helps security and trust.

## 7. Accessibility, Localization, and Support

- **Bulgarian localization:** The interface should be fully translated into Bulgarian (all buttons, menus, help text). BetBlocker already supports Bulgarian on its website. We will similarly localize our UI and documentation. This includes clear Bulgarian-language instructions for installation and troubleshooting.
- **User-friendly UI:** Use simple language (avoid technical jargon) and large, high-contrast text for readability. Include explanatory messages (e.g. “Your gambling block is active until 2027-01-31”) so users are never confused what the app is doing.
- **Accessibility features:** Ensure the app is usable with screen readers (for visually impaired users) and can operate without sound cues. Keep color choices high contrast. The website should be WCAG-compliant as much as possible.
- **Support resources:** Provide links (in Bulgarian and English) to local gambling help hotlines and counseling services. BetBlocker includes a global directory; we should at least link Bulgarian resources (the [National Drugs, Alcohol and Gambling Helpline](https://www.drugsinfo-bg.org/), 0888 99 18 66). 
- **Community forums:** A public issue tracker (e.g. GitHub issues) for users to report bugs or ask for help. Optionally, a moderated forum or social media presence (e.g. a Telegram channel, as many Bulgarians use it) could aid support and community building.

## 8. Open-Source Licensing and Contributions

- **License:** Use a permissive open-source license (e.g. MIT or Apache 2.0). This allows anyone to use, modify and redistribute the code, encouraging adoption and contributions.
- **Repository:** Host code on GitHub or similar. Include a clear **README** describing the project, build instructions, and usage. 
- **Contribution guidelines:** Write a `CONTRIBUTING.md` detailing how to submit bug reports or patches. Include a code of conduct to foster a welcoming community.
- **OSI-approved license:** Ensure any external libraries or code integrated are compatible with our license. Prefer libraries with similar open licenses.
- **Documentation:** Maintain inline code comments and user docs. Over time, the community should expand features, fix bugs, and update blocklists.
- **Governance:** If the project grows, consider a formal governance model (e.g. BDFL or committee) so decisions (like adding major features or changing license) are made transparently.

## 9. Legal, Regulatory and Platform Constraints

- **Gambling regulations:** Our tool *does not facilitate gambling*, so it generally avoids gambling laws. In fact, it supports public health goals. We found no Bulgarian law against voluntary self-blocking, but this has not been reviewed by a lawyer. Bulgaria runs a self-exclusion register under Article 10g of the Gambling Act. The NRA [reported more than 24,000 applications](https://kik-info.com/novini/nap/Nad-24-000-dushi-sa-se-vpisali-v.14282.php) between December 2022 and November 2023. We should state that this tool is neither licensed gambling nor financial service – it’s an **addiction aid**.
- **Data laws:** As above, GDPR governs personal data in EU; minimal data collection means compliance is straightforward. However, if we ever add optional account sync, we must be careful: either avoid storing identifiable data, or follow GDPR (explicit consent, data deletion options).
- **App Store rules:** 
  - *Apple App Store:* Allows content-blocking and “screen time” apps, but enforces strict privacy and background process rules. For our iOS app, we must comply with Apple’s guidelines for Content Blockers (part of Safari) and/or VPN apps. Since Gamban is in the App Store (and uses VPN DNS filtering), it is possible. Apple will likely require a Dev Program membership and ensure we don’t misuse VPN API (no tracking, no hidden functions). We must clearly state the app’s purpose in store listing and review notes.
  - *Google Play:* Our Android app would need a privacy policy, and Google reviews apps that use the VPN or Accessibility APIs. Check the current policies before choosing an approach. We need to declare any accessibility usage and explain why (to filter gambling apps/websites).  
- **EU regulations:** 
  - There is no specific “gambling software” regulation for self-exclusion tools. If the project collects user health info, it could be sensitive, but we won’t do that. If distributed via EU app stores, we should mention compliance with EU e-Privacy (using VPN and DNS is fine since the user opts in).
  - Platform stores often forbid apps that simply facilitate gambling, but here we do the opposite (block it), so no conflict.
- **Intellectual property:** Ensure branding/logos are original (do not copy BetBlocker or Gamban trademarks/UI). Give the project a unique name and icon.

## 10. Threat Model

We consider two threat categories:

1. **User circumvention:** A user (or someone controlling the device) may try to bypass the block (for example, a gambler trying to cheat). Possible tactics:
   - Uninstalling the app or extension (if they are not locked down by OS policies).
   - Changing DNS settings or router settings.
   - Using a different device or network.
   - Using a browser in “incognito/private” mode.
   - Physically resetting the device.
   
   *Mitigations:* We cannot 100% prevent these. But we can:
     - Require admin password to change hosts or DNS.
     - On Android, use device admin API to make uninstall difficult (though Android discourages device admin now).
     - Warn users that blocks are bypassable if they really try. Emphasize *self-commitment*, not trust the software blindly.
     - Show the lock's end date clearly. Uninstalling deletes a lock stored on the device, so a timer alone cannot survive removal.
     - Provide no easy “panic” button during a lock.
     
2. **Software vulnerabilities:** As with any software, there’s risk of bugs or malicious code. Because this is open source, we rely on public review and standard security practices:
   - Keep dependencies updated.
   - Conduct code reviews for security issues (e.g. injection risks if parsing blocklists).
   - If running a local VPN, ensure it cannot be hijacked to redirect traffic elsewhere.
   - If using a backend service (e.g. for blocklist updates), secure it (HTTPS, rate limit, input validation).

We do *not* consider adversaries who want to exploit the user’s gambling (since we’re not facilitating gambling or processing money). The main adversary is the user’s addictive behavior; the software’s job is to be a deterrent, not an impenetrable fortress.

## 11. Testing, Maintenance, and Sustainability

- **Testing:** 
  - *Unit tests* for code (especially domain matching, timers). 
  - *Integration tests:* e.g. install on a device/emulator and verify that known gambling sites/apps are blocked.
  - *Cross-platform tests:* Ensure browser extension works on all supported browsers.  
  - *Accessibility tests:* Use tools (like Lighthouse) to check website accessibility.
  - *Beta testing:* Release early builds to a small group (preferably gamblers-in-recovery or addiction counselors) for feedback.
- **Continuous integration (CI):** Use GitHub Actions (or similar) to automatically run tests and build artifacts on code changes.
- **Maintenance:** 
  - Regularly update blocklists (weekly or monthly). Possibly automate by checking for pull requests and high-priority gambling events (e.g. new sportsbook launches).
  - Monitor app store updates (Android/iOS OS updates may break VPN or extension functionality).
- **Costs:** 
  - **Development:** Initially volunteer-run or grant-funded. Possibly partner with a university research group or NGO for support.
  - **Hosting:** Minimal – the website could be static (e.g. GitHub Pages), blocklist hosted on GitHub. If we offer a cloud sync or DNS service, costs rise (would need fundraising).
  - **Long-term:** Seek small donations or in-kind support (like servers from tech donors). Operating as a non-profit charity (like BetBlocker) could allow tax-deductible donations, though that adds admin overhead.
- **Community:** Keep a healthy contributor base by publicizing the project in open-source and problem-gambling communities. Good documentation and responsive maintainers will attract volunteers.

## 12. Realistic Launch Plan

1. **Preparation:** Finalize MVP as above (GitHub, website, browser extension, Android APK). Ensure all Bulgarian UI is ready.
2. **Pilot Release:** Release to a small user group in Bulgaria (via a testing channel or direct download). Collect feedback on usability, missing domains, bugs.
3. **Iterate:** Fix issues, expand blocklist from feedback, refine UI.
4. **Official Launch:** 
   - Publish on Google Play (Android) and possibly the App Store (iOS) once ready.
   - Announce on social media, Bulgarian tech press, gambling addiction forums, and partner NGOs. BetBlocker gained visibility through charity networks and user stories; we should similarly gather testimonials (with consent) from beta users.
   - Provide press kit to Bulgarian media: emphasize the public benefit (similar to how BetBlocker is a free, charitable tool).
   - Reach out to Bulgarian health authorities or NGOs; they might list the tool as a resource.
5. **Post-Launch:** Maintain momentum by responding to bug reports, releasing updates, and expanding translations. Monitor usage (if ethical) and success stories to demonstrate impact.

**Limitations and Disclaimers:** We must explicitly avoid overpromising. For example, we should not claim “guaranteed prevention of gambling” since no software can do that. We will include disclaimers like BetBlocker’s (“we cannot guarantee list is exhaustive”) and emphasize that this is a *self-help aid*, not therapy. Users should be directed to seek professional help if needed.

---

## Changes from the first draft

- Replaced outdated BetBlocker figures.
- Replaced the unclear notes on Bulgarian self-exclusion, licensing lists and helplines with checked sources.
- Removed unverified claims about how BetBlocker and Gamban resist removal, and an unverified operator domain.
- Corrected the Android permission advice: a local DNS filter needs `INTERNET`.
- Corrected the claim that a timer survives uninstalling the app.
- Removed a library name that did not match its link.

Statements without a link come from the first draft and have not been independently checked.
