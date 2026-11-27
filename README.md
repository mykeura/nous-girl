# Nous Girl

**A warm monochrome theme for Hermes Desktop and the Hermes Agent CLI.** Light and real dark palettes in the native picker, muted terminal colours, and the Nous Girl — the character the terminal banner draws in braille, painted from the theme's own palette.

![The Hermes Agent CLI with the nous-girl-dark skin: the Hermes wordmark and the Nous Girl portrait painted in the skin's own palette](images/nous-girl-cli.png)

- **Two real palettes**, light and dark, in Hermes' native theme picker.
- **Matching CLI/TUI skins** (`nous-girl-light`, `nous-girl-dark`), each carrying the character and the wordmark as braille banner art.
- **Legible by measurement**: at least 4.5:1 contrast for primary and secondary text and 3:1 for controls, borders and focus states, measured against WCAG AA on the surfaces and text tiers the host actually renders.
- **Colours only**: no fonts, no stylesheet, no DOM, no changes to Hermes core. Your typography and layout stay exactly as they are.

## Requirements

- Hermes Desktop and Hermes Agent `0.21.3` or newer.
- `git` in the shell you install from. Hermes fetches the plugin by cloning this public repository over HTTPS — no account, token or `gh` login is involved.

## Install

```bash
hermes plugins install mykeura/nous-girl --enable
```

Reopen Hermes Desktop and select **Nous Girl** in the theme picker. The package is installed at `$HERMES_HOME/plugins/nous-girl-theme`; nothing is copied by hand. If the theme is missing or still shows an older description after an update, use **⌘K → Reload desktop plugins**.

Install only code you have reviewed. Plugins run inside the Desktop process with the same access as Hermes itself, so read the source before enabling one.

### The CLI skins need one copy step

Hermes only reads skins from the `skins/` directory of the active Hermes home (`~/.hermes` by default), so the two skins that travel inside the plugin are not picked up on their own. Copy them once after installing, and again after every update:

```bash
mkdir -p "${HERMES_HOME:-$HOME/.hermes}/skins"
cp "${HERMES_HOME:-$HOME/.hermes}"/plugins/nous-girl-theme/skins/*.yaml "${HERMES_HOME:-$HOME/.hermes}/skins/"
hermes skin use nous-girl-dark
```

Confirm the version first: `hermes plugins list` should show the release you followed. Copying from an older install silently overwrites your skins with stale colours — there is no error and no warning. The path uses the plugin's manifest name, `nous-girl-theme`, not the repository directory name. Skins are scoped per home: if you run a named profile (`hermes -p work`), copy them into that profile's home instead — `~/.hermes/profiles/work/skins/` by default.

Inside a running session, `/skin nous-girl-dark` switches skins without leaving the TUI. Use `nous-girl-dark` on a black terminal: the light skin's dark ink is not legible there.

Choosing a CLI skin also moves the Desktop appearance, because `display.skin` is shared per profile. The Desktop theme keeps both palettes and picks the half that matches the app's own appearance setting, not the skin the terminal happens to be using.

## Switch back or remove

Select another Desktop theme to revert the interface. To disable or delete the package:

```bash
hermes plugins disable nous-girl-theme   # keep it installed, stop loading it
hermes plugins remove nous-girl-theme    # delete it
```

Do not edit or delete files inside Hermes core. If you copied the skins, remove them from `~/.hermes/skins/` as well.

## Preview

### Light mode

![Nous Girl in Hermes Desktop, light mode: warm neutral surfaces with near-black text](images/nous-girl-light.png)

### Dark mode

![Nous Girl in Hermes Desktop, dark mode: near-black surfaces with bone-white text](images/nous-girl-dark.png)

## A small way to support the project

If your agent ever needs live data — scraping a page, SEO metrics, social profiles, enrichment, or generated media — [treg](https://treg.to/?ref=mykeura-39v4k) gives it 4,200+ tools across 141 providers through one MCP server, pay-per-call at the provider's own rate, with no subscriptions and no API keys on your machine. Hermes supports it natively. Signing up through that link costs you nothing: new accounts start with $1.00 of free credit, and if you ever deposit $10, the full $10 stays yours — treg credits me $5 out of their own budget. It is the one way of supporting these plugins that does not cost you a cent.

If you are considering the Nous Portal **Plus** plan, you can use [my Nous Portal referral link](https://portal.nousresearch.com/r/mykeura). Your first month costs **$5 instead of $20**, and I receive a $10 referral credit that helps cover the API usage behind my ongoing work on Nous Girl and related Hermes plugins. It is entirely optional, but it is a simple way for both of us to benefit.

The offer is for new customers starting a new Plus subscription. It applies to the first invoice, and each payment card can be used for only one referral. If the card has already backed another referral, the discount is reversed and no referral reward is paid.

If you would rather support my work directly, you can also [sponsor me on GitHub](https://github.com/sponsors/mykeura). Every bit helps me keep building and maintaining these open-source plugins. Thank you!

## License

This project is licensed under the [MIT License](LICENSE): you may use, copy, modify and redistribute it freely, with attribution. Hermes Desktop and Hermes Agent are separate projects — Nous Girl is an independent plugin, not affiliated with or endorsed by the Hermes authors.

