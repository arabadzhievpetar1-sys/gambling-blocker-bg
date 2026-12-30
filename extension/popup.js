import { DURATIONS, isLocked, nextLock } from './lock.js';

const RULESET = 'gambling';
const $ = (id) => document.getElementById(id);
const t = (key) => chrome.i18n.getMessage(key);
const date = (ms) => new Date(ms).toLocaleString(chrome.i18n.getUILanguage(), { dateStyle: 'long', timeStyle: 'short' });

const getUntil = async () => (await chrome.storage.local.get('until')).until;
const isOn = async () => (await chrome.declarativeNetRequest.getEnabledRulesets()).includes(RULESET);
const setOn = (on) => chrome.declarativeNetRequest.updateEnabledRulesets(
  on ? { enableRulesetIds: [RULESET] } : { disableRulesetIds: [RULESET] });

async function draw() {
  const until = await getUntil();
  const locked = isLocked(until, Date.now());
  if (locked && !(await isOn())) await setOn(true);
  const on = await isOn();
  $('status').textContent = t(on ? 'statusOn' : 'statusOff');
  $('until').hidden = !locked;
  if (locked) $('until').textContent = `${t('lockedUntil')} ${date(until)}`;
  $('start').textContent = t(locked ? 'extend' : 'lock');
  $('toggle').hidden = locked;
  $('toggle').textContent = t(on ? 'turnOff' : 'turnOn');
  $('form').hidden = false;
  $('confirm').hidden = true;
}

let pending;
$('form').addEventListener('submit', async (event) => {
  event.preventDefault();
  pending = Number($('days').value);
  $('end').textContent = date(nextLock(await getUntil(), pending, Date.now()));
  $('form').hidden = true;
  $('confirm').hidden = false;
  $('no').focus();
});
$('yes').addEventListener('click', async () => {
  await setOn(true);
  await chrome.storage.local.set({ until: nextLock(await getUntil(), pending, Date.now()) });
  await draw();
});
$('no').addEventListener('click', draw);
$('toggle').addEventListener('click', async () => {
  // Re-check here: another window may have started a lock.
  if (!isLocked(await getUntil(), Date.now())) await setOn(!(await isOn()));
  await draw();
});

document.documentElement.lang = chrome.i18n.getUILanguage();
document.title = t('name');
for (const el of document.querySelectorAll('[data-i18n]')) el.textContent = t(el.dataset.i18n);
for (const days of DURATIONS) $('days').add(new Option(t(`d${days}`), days));
$('private').hidden = await chrome.extension.isAllowedIncognitoAccess();
await draw();
