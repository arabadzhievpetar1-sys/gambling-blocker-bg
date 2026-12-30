# Contributing

Issues are public. Please don't share personal gambling, health or financial details in them. For support, see [the README](README.md#need-help-now).

## Change the blocklist

1. Edit `data/domains.json`, keeping entries sorted by domain:

   ```json
   {
     "domain": "example.bg",
     "category": "casino",
     "source": "https://page-showing-what-this-site-is.example",
     "checked": "2026-12-30"
   }
   ```

2. Run `npm run build` and `npm test`.
3. Open a pull request that includes the generated files.

Categories: `betting`, `casino`, `poker`, `bingo`, `lottery`.

### What belongs on the list

- **Include** sites whose main purpose is gambling with real money, licensed or not.
- **Don't include** news, sports results, support services, regulators, or sites that only carry some gambling ads.
- Every entry needs a public source. The National Revenue Agency's [list of gambling websites](https://portal.nra.bg/details/gambling-websites) is preferred.
- Don't use an affiliate or referral link as a source.

Report a wrongly blocked site with an issue. Wrong blocks are treated as bugs.

## Change the code

Keep it small and dependency-free. New permissions, network requests or data collection need an issue and agreement first. Add both English and Bulgarian text for anything users see.

By contributing, you agree to license your work under the MIT License.
