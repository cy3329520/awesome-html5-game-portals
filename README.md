# Awesome HTML5 Game Portals

A structured, source-checked directory of HTML5 game portals for developers shipping one web game to many places: size limits, SDK requirements, ads and revenue share, save systems, submission rules, and payout thresholds — every fact with a source link and a verified date.

This is not a link dump. The dataset lives in [`data/portals.json`](data/portals.json) (schema: [`data/schema.json`](data/schema.json)), the table below is generated from it, and CI rejects unsourced numbers. Fields we could not verify from official or reputable sources are marked _unknown_ rather than guessed.

## Comparison

<!-- portals:start -->

| Portal | Ads & revenue share | Size limit | SDK | Payout | Verified |
|---|---|---|---|---|---|
| [Playgama](https://developer.playgama.com/) | In-game ads + IAP (IAP needs prior approval) via Bridge. Monthly net revenue share per developer terms: 50% on playgama.com, 50% on Partner Network, tiered 70%/80%/90% on third-party platforms (first $1,000 / $1,000-3,000 / above $3,000), 75% on YouTube Playables | Archive of all files up to 300 MB, index.html at archive root, Latin-only file/folder names (third-party summary of official technical requirements) | Required: Playgama Bridge SDK (ads, saves, payments, leaderboards; ads/payments only via Bridge, no third-party ads or external analytics) | Withdraw from $100 via PayPal, Wise, crypto or bank transfer (official blog/FAQ summary); terms say payment within 60 business days after Playgama is paid in full, against developer invoice | 2026-12-17 |
| [CrazyGames](https://docs.crazygames.com/) | Ads only via SDK: midgame, rewarded video, in-game banners; IAP only for selected games. No published revenue-share percentage: terms calculate monthly compensation from users reached, ad performance and advertiser interest, paid only for Full Launch games meeting SDK/no-other-ads/originality conditions; Developer Terms (2026-04-14) section 5.5: keeping a Full Launch game exclusive to CrazyGames among browser sites for 2 months raises compensation by 50% (Steam/App Store/Google Play do not count as browser sites) | Initial download at most 50 MB (at most 20 MB to be eligible for mobile homepage); total at most 250 MB; at most 1,500 files; without SDK the total counts as initial download; relative paths | CrazyGames SDK (HTML5 v3): optional for Basic Launch (send gameplayStart if integrated), required for Full Launch (gameplayStart/Stop plus Data/User modules where applicable) | Monthly via Tipalti, minimum EUR 100, balance rolls over; wire/ACH/eCheck/PayPal depending on country | 2026-12-28 |
| [Poki](https://developers.poki.com/guide/share) | Poki SDK ads only: commercialBreak() interstitials and rewardedBreak(); no IAP or other ad systems. Indicative share per developer guide (final terms in agreement): 50/50 when Poki brings the player, 100% to developer for direct traffic. Default web exclusivity; non-exclusive is a one-time license fee with no share | _unknown_ | Required: Poki SDK with correct events (gameplayStart on first player input, gameplayStop on interruption, no repeated consecutive events) for Web Fit testing and release | Wire transfer or PayPal, currency selectable, billing set in Poki for Developers after release; minimum threshold and schedule not published | 2026-12-30 |
| [itch.io](https://itch.io/docs/creators/getting-started) | No ad model; sales/donations with Open Revenue Sharing: developer chooses 0%-100% to itch.io (10% default example) plus payment processing (typically $0.30 + 2.9%). Browser-playable HTML5 games can only take donations; paid access must be Downloadable | HTML5 ZIP extracted: at most 1,000 files, at most 500 MB total, at most 200 MB per file, path names at most 240 chars, UTF-8 case-sensitive; new accounts have an unpublished upload limit (can request increase) | None required: self-publish a ZIP (index.html entry for multi-file) or a single self-contained .html | Direct to you (own PayPal/Stripe, no itch.io threshold) or Collected by itch.io (PayPal/Payoneer, funds available 7 days after sale, $5.00 minimum, payout review at least 7 days typically 10-14, tax interview required first) | 2026-12-17 |
| [Wavedash](https://wavedash.com/developers) | No ad share described; monetization is Paid Content ($0.99-$99.99) plus Donations with Wavedash taking 10% plus a $0.50 flat fee per transaction, plus a monthly Creator Fund pool split by share of qualified playtime (opt-in per game, no marketplace fee) | Developer Portal upload up to 1 GB uncompressed (build folder or zip); larger builds via CLI per third-party summary | One required call: Wavedash.init() after load (SDK auto-injected, nothing to install); multiplayer, achievements, leaderboards, cloud saves and Paid Content optional; native bindings for Godot/Unity/Defold, JavaScript API otherwise | Stripe Connect, paid on the 1st monthly, minimum available balance $20 (rolls over); sales funds available 48 hours after purchase; Creator Fund paid with the next monthly payout at the same $20 threshold | 2026-12-17 |
| [GamePix](https://partners.gamepix.com/developers) | Interstitials via GamePix.ads.interstitial() (between levels, never during gameplay or on a timer) and rewarded via GamePix.ads.reward() (reward must be stated, skippable); developer receives 50% of net revenues; non-exclusive | _unknown_ | GamePix SDK (JavaScript v3; Unity/Godot/Construct/GDevelop/Cocos plugins); FAQ flow expects SDK integration and Testing Toolkit checks, but Submission Guidelines allow entirely SDK-free games; only GamePix and Xsolla SDKs permitted, no third-party ads/analytics | Automatic monthly via Tipalti, about 60 days after the revenue month ends; minimum payout EUR 100, rolls over; SEPA/wire/PayPal | 2026-12-17 |
| [Y8](https://developer.y8.com/) | Y8 SDK ads (showAd types: start/pause/next/browse/reward); developers receive 50% of eligible advertising revenue from in-game ads, plus (from 2026-12-18) 50% of eligible display-banner revenue on their Y8.com game pages, applied automatically to live Developer Portal games with no extra integration; Y8 Managed Partnership (Y8 pays) or AdSense for Platforms (Google pays directly, eligible developers only) | _unknown_ | Y8 SDK requirements shown in Developer Portal must be completed (monetization requires Y8 SDK ads; incorrect integration can lose monetization eligibility); JavaScript/Unity/Construct 3/Haxe; cloud storage, leaderboards, achievements, accounts optional; no own/third-party ads or external links | Managed partnership: monthly, minimum $100 for PayPal / $500 for wire transfer, rolls over; valid invoice required, normally processed within 10 business days of accepting a complete invoice; individuals can be paid (18+ where legal). AdSense for Platforms is paid by Google under its terms | 2026-12-31 |
| [GameDistribution](https://gamedistribution.com/dev-panel/) | Interstitials, banners, pre-roll/mid-roll/post-roll and rewarded video; guidelines say preroll and midroll are mandatory for revenue, display/rewarded optional; developer receives 33% of Net Revenue from in-game ads and/or purchases (terms updated 2025-06-19); non-exclusive, but the GameDistribution build must stay in sync with the latest version elsewhere | _unknown_ | Required GameDistribution SDK: implement before upload or the publishing request is denied; no third-party ads/IAP/data tracking or unapproved external links; game must be fully hosted by GameDistribution unless written consent | Official sources conflict: Developer Terms say payment within 60 days after reports, threshold at least EUR 100; official FAQ says invoice generated first week of next month and paid by end of the following month, threshold EUR 50 PayPal / EUR 100 bank transfer, rolls over. Confirm in your actual agreement | 2026-12-17 |
| [Yandex Games](https://games.yandex.com/console) | Fullscreen, rewarded and sticky banner ads, only via the Yandex Games SDK (no third-party ads); license agreement pays the developer 50% of Yandex Revenue (excl. VAT where applicable) as license fee, revisable in special cases, monthly report governs; monetization requires ads or IAP enabled | Total size of all game files at most 100 MB uncompressed; index.html at archive root | Required Yandex Games SDK (requirement #1), initialized per docs with LoadingAPI.ready() etc. | Thresholds by contract currency: 3,000 RUB / $150 / EUR 100 / 500 AED; paid automatically within 20 business days of the following month to the account in the YAN Partner interface; license agreement describes wire transfer to bank details in Partner Interface | 2026-12-29 |
| [YouTube Playables](https://developers.google.com/youtube/gaming/playables) | Only YouTube-provided ads: pre-roll handled automatically by YouTube, interstitial and rewarded via SDK (rewarded strictly opt-in); no off-platform ads/IAP or real-money-value rewards. Eligible developers earn 55% of net ad revenue (net of platform/device/distribution partner fees). Eligibility: channel with 500 subscribers plus 100,000 valid play hours across published Playables in the last 365 days plus at least one compliant published Playable; expanded YPP members with a published Playable are exempt from the play-hours requirement (official monetization FAQ, rechecked 2026-12-30) | Initial bundle must be under 30 MiB (should be under 15 MiB); total bundle by default under 250 MiB; every file under 30 MiB (should be under 512 KiB); at most 8,000 files; relative path references | YouTube Playables SDK (ytgame) loaded before game code, required for certification: firstFrameReady/gameReady, audio/pause, saves and ads APIs; standard web tech (WebGL/Canvas) | AdSense, monthly once the balance reaches USD 100; must be 18+ and hold an AdSense account (official monetization FAQ) | 2026-12-30 |
| [TapTap Mini Games (H5)](https://developer.taptap.cn/) | H5 supports rewarded video only (interstitial/banner/native unsupported for H5); platform takes 0%: developers receive 100% cash share, individuals and companies both eligible; rewarded ads must be player-initiated with reward on completion. H5 in-app purchases are not open (Unity only, requires game license) | Official statements conflict, confirm in the console at submission: review standards say package under 20 MB; creation guide says first package at most 60 MB+; Unity guide says first package under 60 MB compressed. Package is a zip produced by the TapTap packaging tool | H5 needs no SDK install: tap is a global object (e.g. tap.getCloudSaveManager()); TapTap login must be integrated; H5 ads are enabled in the developer console, no adUnitId in code | Developer center settlement: previous month ad revenue updated on the 28th monthly, minimum withdrawal 100 CNY, about 7 business days to arrive after applying; individuals have tax withheld per rules, companies invoice; payout account details must be completed first | 2026-12-17 |
| [Lagged](https://lagged.dev/) | Interstitial ads required (natural breaks, SDK handles cooldown), rewarded recommended; 50% revenue share via your own Google AdSense account, stated on the official Lagged developer homepage (checked 2026-12-24); Lagged describes itself as an official Google AdSense partner | _unknown_ | Lagged SDK (JavaScript/Construct 3/Unity/GameMaker guides): include lagged.js and call LaggedAPI.init(devId, publisherId); interstitial/rewarded ads, achievements, high scores, user info APIs; no save API seen on the official SDK page | Paid by Google through your own AdSense account with AdSense reporting; Lagged publishes no own threshold (AdSense account rules apply; threshold figure not verified here) | 2026-12-24 |
| [Kongregate](https://blog.kongregate.com/hc/en-us/articles/44780064060429-List-of-Revenue-Share-Programs) | 2026 Welcome Back Revenue Share Program: 70% of net revenue, applicable from 2026-04-26 until further notice, all newly approved games enrolled automatically (official developer support page, updated 2026-04-01) | HTML5/WebGL; ZIP up to 1 GB (secondary guide, not confirmed on official pages) | _unknown_ | _unknown_ | 2026-12-31 |
| [GameMonetize](https://gamemonetize.co/publishers) | Distribution network: website publishers earn 45% revenue share (official publishers page); developer share reported as 45%, or 45+45=90% when the developer is also the publisher on their own site (secondary comparison, verify in dashboard terms) | _unknown_ | SDK integration required for ads/revenue tracking (secondary comparison) | Net 30, paid within 25 days of the previous month via PayPal or bank transfer (official publishers page); reported minimum USD 30 (secondary) | 2026-12-17 |
| [Yes2Games](https://developer.yes2games.com/developer-agreement) | Distribution network (Poki, YouTube Playables, CrazyGames, Yandex Games, GameDistribution and partners): standard 70% of net revenue to developer; games submitted before 2026-12-31 get 100% of net revenue up to a cumulative USD 5,000 cap per developer, then 70%; revenue tiers raise share to 75%/80%/85% at USD 50K/250K/500K cumulative (official Developer Agreement v2026-09-25); the promotional submission window closes 2026-12-31, so games submitted from 2027-01-01 are on the standard 70% terms (re-checked 2026-12-31, agreement still v2026-09-25) | Target initial load <5MB, full load <30s (official agreement game requirements) | Yes2SDK required after approval: ads, IAP, saves, analytics, player auth (official agreement) | Monthly net-30, USD 100 minimum monthly net revenue threshold, bank transfer in USD (official agreement) | 2026-12-31 |
| [PlayKovo](https://developer.playkovo.com/submission-rules) | 70% of ad revenue on PlayKovo's own site, 60% on partner sites (launched 2026-12-01); valid traffic only, rates may change; third-party ads you bring are not counted | _unknown_ | PlayKovo SDK (window.PlayKovoSDK global): ads and cloud save/storage | Monthly, USD 100 minimum, balance rolls over; finalized by the 10th of the following month, paid by month end (official submission rules) | 2026-12-19 |
| [Bounty Board Arcade](https://www.bountyboard.gg/arcade/submit) | Eligible studios receive 90% of finalized attributed ad revenue (rewarded ads via Arcade SDK; build must be platform-hosted) | Single file <=64 MB, total <=250 MB, <=160 files, index.html at root; or link a self-hosted URL | Optional Arcade SDK: leaderboards, cloud saves, multiplayer, rewarded ads | Monthly via Stripe, USD 50 minimum | 2026-12-19 |
| [Funox](https://dev.funox.com/) | Interstitial and rewarded ads via Funox SDK; developer page states 70-90% of ad revenue on players Funox brings (90% locked for launch partners) and 100% on players the developer brings; exact rate for a game is set in the developer agreement | Game folder with index.html at top level, 100 MB or less in total; square 1:1 logo up to 5 MB | Required: Funox SDK single script loaded from funox.com (do not bundle); four required calls checked in portal preview: init, gameplayStart, gameplayStop, commercialBreak; rewarded ads via rewardedBreak | Monthly revenue share, $25 minimum; payout method not published (unknown) | 2026-12-20 |
| [FUNTECH](https://funtech.kz/ru/creator) | No ads of any kind; CSP blocks external scripts inside game iframes. No revenue share — FUNTECH is a free, ad-free portal (positioning on the home page). Portal publishes games under a perpetual license; the author can withdraw their game on request | ZIP at most 30 MB, unpacked at most 60 MB, at most 2000 files. index.html and funtech.json at archive root; game-id subdomain per published game (g-<id>.funtech.kz) | FUNTECH SDK v1 (JavaScript, /__funtech/sdk-v1.js served per game): init, ready, exit, lang, loadProgress/saveProgress, praise, submitResult, room API (host-authoritative multiplayer). Template ZIP at /sdk/template.zip. Only the FUNTECH SDK is loaded, external scripts are blocked by CSP | _unknown_ | 2026-12-21 |
| [Game Jolt](https://gamejolt.com/marketplace) | Marketplace sales: developer sets Game Jolt's percentage, capped at less than 10%; fixed price or pay-what-you-want per item. Charged stickers: a share of that day's platform ad revenue, converted to Gems (1 Gem = 1 cent USD) | _unknown_ | Optional Game Jolt Game API: trophies, leaderboards, cloud data storage, sessions; no SDK required to upload a browser build (third-party summary) | Gems held 7 business days; minimum withdrawal $20 USD / 2,000 Gems, then automatic monthly payouts within first 15 days of following month via PayPal, wire transfer or ACH; Game Jolt handles taxes incl. VAT | 2026-12-21 |
| [Armor Games](https://developers.armorgames.com/docs/introduction/overview/) | No published percentage; negotiated options include paid Armor Games branding/links in the game, in-game purchases via their API, and timed site exclusivity (described as one of the highest-paying options) (official developer docs) | _unknown_ | Optional Armor Games API: accounts, saves and in-game purchases (official developer docs) | _unknown_ | 2026-12-22 |
| [I Love Web Games](https://ilovewebgames.com/submit-game/) | Portal takes no cut: either embed your own build from your own URL so your ads keep running, or embed a Playgama/GameMonetize/GamePix version and the network pays your usual share (official developer guide) | _unknown_ | No portal SDK described; games are embedded from your own URL or via a network build (official developer guide) | Paid by your own ads or your network; portal itself pays nothing and takes nothing | 2026-12-23 |
| [heyVR](https://developer.heyvr.io/) | Two streams (official developer page): in-game ads and IAP via heyVR Coins/Inventory SDK. Ads: developer receives ad revenue share less 30% (i.e. 70% of gross collected, minus tax/refunds/costs) per Advertisement Agreement. IAP: $0.049 per Coin earned; first $250/month per game with no revenue share taken, heyVR takes 30% on additional in-game sales earnings (Monetization API Terms section 3.5) | Maximum upload size per game build 300 MB (official requirements page); index.html at ZIP root or single directory containing it; no executable file types (exe/php/py/cgi) | Optional Gameplay SDK (saves, leaderboards, inventory items, multiplayer); not required to publish | Monthly. IAP: wire transfer, one payment in Euro per month 28 calendar days after month end, payout threshold $250 (sections 3.7-3.8). Ads: paid 80 days after the calendar month in which balance reaches the $250 threshold (Advertisement Agreement) | 2026-12-25 |
| [SameRound](https://sameroundgames.com/for-creators/) | Directory takes no cut and runs no ad SDK: Play buttons link straight to the developer's official URL (never an iframe embed), so creators keep 100% of their own monetization; zero listing fees and no pay-to-rank for organic placement (official creator page) | _unknown_ | None required: directory links directly to the creator's hosted web game URL, no iframe wrapping or SDK lock-in | No platform payout or fee; creators keep their own site traffic and monetization | 2026-12-26 |
| [Coolmath Games](https://developers.coolmathgames.com/) | No revenue share: Coolmath purchases a non-exclusive license to host the game (official submission page); license fee amount not published. In-game ads (including ads for your own site/company) must be removed | _unknown_ | Simple Coolmath SDK must be added if licensed (official developer page); SDK details not published on pages read | _unknown_ | 2026-12-27 |
| [Famobi](https://famobi.com/developers) | Famobi monetizes the game across its affiliate network with a revenue share described as 'Lifetime-Cashflow' (official developer page); percentage not published | No hard cap published; official API docs prefer under 2 MB total, over 10 MB called 'worst solution', lazy loading required above 5 MB | Famobi Game API (official API docs); branding options and Famobi Game Services documented at developers.famobi.com | _unknown_ | 2026-12-27 |
| [SOFTGAMES](https://softgames.com/html5-game-publishing) | Sponsorship options 'from instant cash to long-term revenue shares' for HTML5 games (official publishing page); no percentage published | _unknown_ | _unknown_ | _unknown_ | 2026-12-27 |
| [Google GameSnacks](https://adsense.google.com/adsense/gamesnacks/developer) | Interstitial and rewarded ads via the GameSnacks SDK only (no own ads, IAP, sponsorships or outbound links); official GameSnacks for Developers Agreement sets the Revenue Share Percentage at 40% of Ad Revenues (net revenue as determined under AdSense terms) | Single file under 10 MiB, total game at most 100 MiB excluding marketing assets; relative paths, lowercase filenames; portrait/responsive best, load under 5 seconds | GameSnacks Developer SDK required; loading other ad APIs (e.g. adsbygoogle) is prohibited; saves go through the SDK storage interface | Paid through an active AdSense account (required by the agreement); GameSnacks-specific threshold and cycle not separately published (unknown) | 2026-12-28 |
| [Foundplay](https://foundplay.io/for-developers) | Directory takes 0% and charges no listing fee; Play links to the developer's own URL (optional Instant Play iframe), so creators keep 100% of their own ads/sales; optional paid Boost from $7.50 per 20 plays (official page price at verification) | _unknown_ | None required | No platform payout; creators keep their own monetization | 2026-12-28 |
| [PaperFox](https://paperfox.studio/submit-game) | 50% of pre-game and between-round ad revenue (official page calls it a launch deal, changes announced in advance); non-exclusive | _unknown_ | _unknown_ | Monthly after reaching a payout minimum; minimum amount and payment methods not published (unknown) | 2026-12-28 |
| [Arkadium](https://developers.arkadium.com/) | 75% revenue share to developers under Arkadium for Developers (official launch announcement dated 2024-04-24; current FAQ does not restate the percentage); launched games integrate static, video and rewarded-video ads and may include microtransactions | _unknown_ | Dedicated Arkadium SDK mentioned on the official developer page; integration details not published on pages read | _unknown_ | 2026-12-29 |
| [Playhop](https://playhop.com/developers) | Developers publish and monetize browser games on Playhop (official developer page); revenue-share percentage not published | _unknown_ | _unknown_ | _unknown_ | 2026-12-29 |
| [BizziBeeArcade](https://bizzibeearcade.com/submit-game) | 75% of net ad revenue to the developer, 25% to BizziBeeArcade; portal integrates banner, sidebar and between-level ads | _unknown_ | _unknown_ | Monthly after reaching a minimum threshold; threshold amount and payment methods not published (unknown) | 2026-12-29 |
| [GameTwiz](https://gametwiz.com/developers) | 70% revenue share for approved games (official developer page) | Maximum file size 50 MB; loading under 10 seconds; self-contained package with no external dependencies or API calls | _unknown_ | Monthly payments; $50 minimum payout. Payment methods not published on page read | 2026-12-29 |
| [GamePush](https://docs.gamepush.com/docs/distribution) | Distribution network (CrazyGames, Yandex Games, VK Games, OK Games, Pikabu Games, GameDistribution, PlayDeck, Kongregate, GameMonetize, Coolmath Games, GamePix, WG Playground, Y8, VK Play and partner platforms). Contracts signed on/after 2026-03-01: Pikabu Games and partner platforms pay 70% of revenue to self-employed/sole proprietors/LLCs and 60% to individuals; a second tier on the same official page pays 80% / 60% respectively (its platform heading is missing in the page as fetched, confirm in contract). Contracts signed before 2026-03-01 (non-individuals) stay at 80% to developer | _unknown_ | Required after approval: GamePush SDK (JavaScript/HTML5, Construct 3, Unity, GameMaker, Godot, Defold guides) | Payments start from USD 100 total across all platforms, as a single payment through a legal entity convenient for the developer (works with legal entities, individual entrepreneurs, individuals and self-employed); payment terms about 30 days, up to 60 days for OK Games. Exact payment method not published | 2026-12-30 |
| [Fluby](https://fluby.com/developer) | 60% of all ad and in-app purchase revenue; top performers unlock higher shares up to 70% (official developer page). Interstitial and rewarded video ads via the Fluby SDK | _unknown_ | Fluby SDK script tag (sdk.fluby.com/v1/fluby-sdk.min.js) in the page head, API key from the developer panel, FlubySDK.init() early in startup; ads, leaderboards, achievements and cloud saves | _unknown_ | 2026-12-30 |
| [Khelogy](https://khelogy.com/developers) | 70% developer ad revenue split (official developer page); portal displays ads around the game container, optional in-game rewarded video via KhelogySDK.showAd('rewarded') | _unknown_ | Optional Khelogy SDK script for high-score submissions, analytics and rewarded ads | _unknown_ | 2026-12-30 |
| [GameGhost](https://gameghost.gg/developers) | Ad revenue splits 70/30 in the developer's favor on every impression (banners, interstitials and rewarded ads around the game), plus a monthly engagement pool funded from portal revenue divided by validated human playtime share; the pool percentage is not published | _unknown_ | None required: no ad SDK and no metering code | Monthly once the wallet clears a USD 10 minimum; payment method not published | 2026-12-30 |
| [California Games](https://californiagames.io/en/developers) | 50% of net ad revenue on house/search traffic and 80% on players the developer brings via referral link; ads only through the SDK, no external ads or tracking; non-exclusive and no publishing fee | _unknown_ | Required: one-script-tag California Games SDK (loading events, gameplay start/stop, ad breaks, rewarded ads and banners); QA inspector shows SDK events before submission | Earnings shown in real time in the developer area; payouts currently only by Pix (Brazil), international payouts on the roadmap (developers outside Brazil can publish and accumulate); payout minimum not published | 2026-12-31 |
| [GameFunLife](https://developer.gamefunlife.com/) | 70% of net ad revenue to the developer on gamefunlife.com and partner-site embeds; preroll, interstitial and rewarded ads through Google H5 Games Ads; non-exclusive, but the submitted build may use only the GameFunLife SDK and no other ad networks, and the game stays listed at least 6 months | _unknown_ | Required: GameFunLife SDK loaded from gamefunlife.com (branded loading screen, GFL.gameReady(), interstitial and rewarded ads with pause/mute events); HTML5 engines and Unity WebGL | Request payout once the balance passes USD 50, by Payoneer, PayPal, USDT (TRC20 or BEP20) or bank transfer; GameFunLife covers the transfer fee for Payoneer and USDT | 2026-12-31 |
| [gd.games (GDevelop)](https://wiki.gdevelop.io/gdevelop5/monetization/) | Ads on the gd.games game page earn the creator GDevelop credits per play; current official monetization docs do not publish a revenue-share percentage (GDevelop's July 2024 announcement said 60% to the creator / 40% to GDevelop at rollout, not restated in the current docs, so treat the percentage as unconfirmed for 2026) | _unknown_ | None required: no ad SDK to integrate; GDevelop shows ads on the game page and the creator can turn ad revenue sharing off in the game dashboard (Marketing & Ads tab) | Cash out earnings from the games dashboard once the balance reaches USD 60, or exchange earnings for GDevelop credits with no minimum; current docs do not state the cash-out payment method (the 2024 announcement said PayPal initially) | 2026-12-31 |
| [GameFlare](https://distribution.gameflare.com/developers/) | 85% to the developer for ads on GameFlare's own sites; on publisher sites 50% developer / 35% publisher / 15% GameFlare (official developer page) | _unknown_ | Optional SDK (sitelock); non-exclusive distribution | Monthly, from EUR 50, via PayPal or Wise; bank transfer for European companies | 2027-01-01 |
| [GameBooth](https://gamebooth.online/developers/) | 50% ad revenue share (official developer page) | Zip up to 20 MB with index.html at root, relative paths only | Required: bundle the GameBooth SDK to call interstitial/rewarded ads; no own ads, no external network requests | Monthly via PayPal or Wise once balance exceeds USD 50 | 2027-01-01 |
| [Spielcade](https://spielcade.com/developers) | Up to 70% ad revenue share (official developer page) | _unknown_ | Required: include the Spielcade SDK script | Net-30 monthly from USD 50 via Stripe, PayPal or bank transfer | 2027-01-01 |
| [PlayMesa](https://www.playmesa.com/en/for-developers) | No ads and ad-bearing games are not accepted; player donations split 80% creator / 20% platform, possibly after transaction fees (official developer page) | Under 100 MB and 1000 files | Optional Mesa SDK (leaderboards, saves) | Monthly from USD 25 via Wise | 2027-01-01 |
| [Rocket Sloth Launch](https://rocketsloth.ai/launch/submit) | _unknown_ | _unknown_ | None required: listing links to the developer's public HTTPS URL, no SDK step | _unknown_ | 2027-01-02 |

### Playgama

- **Developer entry:** [https://developer.playgama.com/](https://developer.playgama.com/)
- **Size limit:** Archive of all files up to 300 MB, index.html at archive root, Latin-only file/folder names (third-party summary of official technical requirements)
- **SDK:** Required: Playgama Bridge SDK (ads, saves, payments, leaderboards; ads/payments only via Bridge, no third-party ads or external analytics)
- **Ads & revenue share:** In-game ads + IAP (IAP needs prior approval) via Bridge. Monthly net revenue share per developer terms: 50% on playgama.com, 50% on Partner Network, tiered 70%/80%/90% on third-party platforms (first $1,000 / $1,000-3,000 / above $3,000), 75% on YouTube Playables
- **Saves:** Only via Bridge storage module; direct localStorage/sessionStorage/IndexedDB/cookies or engine saves (e.g. Unity PlayerPrefs) are prohibited; Bridge picks storage incl. cloud saves where available
- **Submission:** Register in developer portal, integrate Bridge, upload build, self-test with QA tool; review/moderation before listing and partner distribution; no external login/analytics/purchases
- **Payout:** Withdraw from $100 via PayPal, Wise, crypto or bank transfer (official blog/FAQ summary); terms say payment within 60 business days after Playgama is paid in full, against developer invoice
- **Best for:** _unknown_
- **Notes:** Revenue tiers from official terms (updated 2026-12-09). Review timing reports conflict: official blog says 24h feedback, third parties report 3-5 business days moderation plus up to 2 weeks for partners.
- **Verified:** 2026-12-17
- **Sources:**
  - developerUrl — https://developer.playgama.com/
  - ads, sdk, submission — https://developer.playgama.com/terms
  - saves — https://wiki.playgama.com/playgama/game-requirements/user-experience-requirements
  - saves, sdk — https://wiki.playgama.com/playgama/bridge-sdk/api/storage
  - size, sdk, payout, submission (third-party summary) — https://publishers.bitbite.games/guides/publish-on-playgama/
  - ads, payout — https://playgama.com/blog/business-faqs/where-can-i-publish-my-html5-game/

### CrazyGames

- **Developer entry:** [https://docs.crazygames.com/](https://docs.crazygames.com/)
- **Size limit:** Initial download at most 50 MB (at most 20 MB to be eligible for mobile homepage); total at most 250 MB; at most 1,500 files; without SDK the total counts as initial download; relative paths
- **SDK:** CrazyGames SDK (HTML5 v3): optional for Basic Launch (send gameplayStart if integrated), required for Full Launch (gameplayStart/Stop plus Data/User modules where applicable)
- **Ads & revenue share:** Ads only via SDK: midgame, rewarded video, in-game banners; IAP only for selected games. No published revenue-share percentage: terms calculate monthly compensation from users reached, ad performance and advertiser interest, paid only for Full Launch games meeting SDK/no-other-ads/originality conditions; Developer Terms (2026-04-14) section 5.5: keeping a Full Launch game exclusive to CrazyGames among browser sites for 2 months raises compensation by 50% (Steam/App Store/Google Play do not count as browser sites)
- **Saves:** SDK Data module for cross-device persistent data (localStorage-style API; third parties report a 1 MB cap); required for Full Launch where applicable
- **Submission:** Complete payout onboarding first (payments can be held); QA team plays and reviews; Basic Launch (limited audience 7-21 days, no monetization), then full SDK + QA for Full Launch; description, instructions, covers and videos required
- **Payout:** Monthly via Tipalti, minimum EUR 100, balance rolls over; wire/ACH/eCheck/PayPal depending on country
- **Best for:** _unknown_
- **Notes:** Do not cite game-jam 60%/70% figures as the standard share; the regular percentage is unpublished. Payout timing statements conflict (NET 60 vs 30 days after invoice).
- **Verified:** 2026-12-28
- **Sources:**
  - developerUrl, submission, sdk — https://docs.crazygames.com/
  - submission, sdk — https://docs.crazygames.com/faq/
  - sdk, saves, ads — https://docs.crazygames.com/sdk/intro/
  - size, ads, payout, submission (third-party summary) — https://portalready.world/portals/crazygames/
  - size, submission (third-party summary) — https://launchkoi.com/guides/web-game-publishing-checklist
  - adsAndRevenueShare (2-month browser exclusivity +50% compensation, Developer Terms 2026-04-14 section 5.5) — https://files.crazygames.com/documents/developer_terms_20260414.pdf

### Poki

- **Developer entry:** [https://developers.poki.com/guide/share](https://developers.poki.com/guide/share)
- **Size limit:** _unknown_
- **SDK:** Required: Poki SDK with correct events (gameplayStart on first player input, gameplayStop on interruption, no repeated consecutive events) for Web Fit testing and release
- **Ads & revenue share:** Poki SDK ads only: commercialBreak() interstitials and rewardedBreak(); no IAP or other ad systems. Indicative share per developer guide (final terms in agreement): 50/50 when Poki brings the player, 100% to developer for direct traffic. Default web exclusivity; non-exclusive is a one-time license fee with no share
- **Saves:** localStorage wrapped in try/catch for private mode; no official cloud-save API found in requirements
- **Submission:** Curated, not open upload: submit team info, game description, engine, playable browser build without login (or gameplay video), 3 real gameplay screenshots (PNG/JPEG/WebP, each at most 5 MiB); if selected, sign agreement, integrate SDK, pass QA/Web Fit, soft then global release; desktop/mobile/tablet, 16:9 scaling, no external requests by default, playable with ad blocker
- **Payout:** Wire transfer or PayPal, currency selectable, billing set in Poki for Developers after release; minimum threshold and schedule not published
- **Best for:** _unknown_
- **Notes:** No hard size cap in official requirements; third-party guidance mentions roughly 5 MB initial / 8 MB total as guidance, not a limit, so sizeLimit is null. Exclusive deals run for 5 years by default per official guide (rechecked 2026-12-30); final term in agreement.
- **Verified:** 2026-12-30
- **Sources:**
  - developerUrl, submission — https://developers.poki.com/guide/share
  - sdk, ads, saves, submission — https://developers.poki.com/guide/requirements-quality
  - payout — https://developers.poki.com/guide/payouts-billing
  - ads, submission (third-party summary) — https://tyrbo.ai/blog/how-to-publish-a-web-game-on-poki
  - size guidance, saves (third-party summary) — https://freeplays.site/guides/portals
  - exclusivity term 5 years default — https://developers.poki.com/guide/revenue-deal-types

### itch.io

- **Developer entry:** [https://itch.io/docs/creators/getting-started](https://itch.io/docs/creators/getting-started)
- **Size limit:** HTML5 ZIP extracted: at most 1,000 files, at most 500 MB total, at most 200 MB per file, path names at most 240 chars, UTF-8 case-sensitive; new accounts have an unpublished upload limit (can request increase)
- **SDK:** None required: self-publish a ZIP (index.html entry for multi-file) or a single self-contained .html
- **Ads & revenue share:** No ad model; sales/donations with Open Revenue Sharing: developer chooses 0%-100% to itch.io (10% default example) plus payment processing (typically $0.30 + 2.9%). Browser-playable HTML5 games can only take donations; paid access must be Downloadable
- **Saves:** _unknown_
- **Submission:** Self-service, no pre-publication review: free account, project page (cover 315:250 ratio, 3-5 screenshots suggested), upload build, set Public; a project needs at least one upload to be purchasable
- **Payout:** Direct to you (own PayPal/Stripe, no itch.io threshold) or Collected by itch.io (PayPal/Payoneer, funds available 7 days after sale, $5.00 minimum, payout review at least 7 days typically 10-14, tax interview required first)
- **Best for:** _unknown_
- **Notes:** Save storage is not prescribed by official docs, so saves is null; games typically use localStorage/IndexedDB under the itch.io iframe origin.
- **Verified:** 2026-12-17
- **Sources:**
  - developerUrl, submission, size — https://itch.io/docs/creators/getting-started
  - size, ads, sdk — https://github.com/itchio/itch.io/blob/HEAD/docs/creators/html5.md
  - ads, payout — https://github.com/itchio/itch.io/blob/HEAD/docs/creators/payments.md
  - payout, size (third-party summary) — https://portalready.world/portals/itch-io/

### Wavedash

- **Developer entry:** [https://wavedash.com/developers](https://wavedash.com/developers)
- **Size limit:** Developer Portal upload up to 1 GB uncompressed (build folder or zip); larger builds via CLI per third-party summary
- **SDK:** One required call: Wavedash.init() after load (SDK auto-injected, nothing to install); multiplayer, achievements, leaderboards, cloud saves and Paid Content optional; native bindings for Godot/Unity/Defold, JavaScript API otherwise
- **Ads & revenue share:** No ad share described; monetization is Paid Content ($0.99-$99.99) plus Donations with Wavedash taking 10% plus a $0.50 flat fee per transaction, plus a monthly Creator Fund pool split by share of qualified playtime (opt-in per game, no marketplace fee)
- **Saves:** Cloud saves via Remote Storage API (uploadRemoteFile/downloadRemoteFile), per-player files synced across devices
- **Submission:** Free developer account; static browser build with index.html; upload and Publish (no review wait described in Quickstart); part of every game must stay free, paywall must not trigger at load or before meaningful free play; content guidelines apply
- **Payout:** Stripe Connect, paid on the 1st monthly, minimum available balance $20 (rolls over); sales funds available 48 hours after purchase; Creator Fund paid with the next monthly payout at the same $20 threshold
- **Best for:** _unknown_
- **Notes:** Not an ad portal: paid content plus playtime-based Creator Fund. Stripe availability by country decides whether you can actually collect.
- **Verified:** 2026-12-17
- **Sources:**
  - developerUrl, ads (Creator Fund), saves overview — https://wavedash.com/developers
  - size, sdk, submission — https://docs.wavedash.com/getting-started/quickstart
  - ads, payout, submission free portion — https://docs.wavedash.com/publishing/monetization
  - ads (Creator Fund), payout — https://docs.wavedash.com/publishing/creator-fund
  - saves — https://docs.wavedash.com/sdk/cloud-saves

### GamePix

- **Developer entry:** [https://partners.gamepix.com/developers](https://partners.gamepix.com/developers)
- **Size limit:** _unknown_
- **SDK:** GamePix SDK (JavaScript v3; Unity/Godot/Construct/GDevelop/Cocos plugins); FAQ flow expects SDK integration and Testing Toolkit checks, but Submission Guidelines allow entirely SDK-free games; only GamePix and Xsolla SDKs permitted, no third-party ads/analytics
- **Ads & revenue share:** Interstitials via GamePix.ads.interstitial() (between levels, never during gameplay or on a timer) and rewarded via GamePix.ads.reward() (reward must be stated, skippable); developer receives 50% of net revenues; non-exclusive
- **Saves:** Browser localStorage for light progress, auto-synced by the SDK and restored next session (SDK must load before game scripts); complex structured data needs your own backend per official docs
- **Submission:** Register as developer, create entry (title/description/category/icon/cover), integrate SDK, test in Testing Toolkit, upload build for review; reviews take up to two weeks; complete games only, no drafts/demos; test iframe at least 640x480, loading screen required, no external links, relative asset paths, both orientations playable
- **Payout:** Automatic monthly via Tipalti, about 60 days after the revenue month ends; minimum payout EUR 100, rolls over; SEPA/wire/PayPal
- **Best for:** _unknown_
- **Notes:** No official size cap found, so sizeLimit is null.
- **Verified:** 2026-12-17
- **Sources:**
  - developerUrl, ads 50% — https://partners.gamepix.com/developers
  - sdk, ads, submission, payout — https://partners.gamepix.com/faq
  - sdk, ads rules, submission — https://partners.gamepix.com/guidelines/submission
  - sdk, ads API, saves — https://partners.gamepix.com/sdk/doc/javascript

### Y8

- **Developer entry:** [https://developer.y8.com/](https://developer.y8.com/)
- **Size limit:** _unknown_
- **SDK:** Y8 SDK requirements shown in Developer Portal must be completed (monetization requires Y8 SDK ads; incorrect integration can lose monetization eligibility); JavaScript/Unity/Construct 3/Haxe; cloud storage, leaderboards, achievements, accounts optional; no own/third-party ads or external links
- **Ads & revenue share:** Y8 SDK ads (showAd types: start/pause/next/browse/reward); developers receive 50% of eligible advertising revenue from in-game ads, plus (from 2026-12-18) 50% of eligible display-banner revenue on their Y8.com game pages, applied automatically to live Developer Portal games with no extra integration; Y8 Managed Partnership (Y8 pays) or AdSense for Platforms (Google pays directly, eligible developers only)
- **Saves:** Y8 SDK Cloud Storage (y8Sdk.saveData/loadData) with player login; single value at most 30 KB; cross-device progress sync
- **Submission:** Create a studio (no registered company needed) and link games; HTML5/WebGL/Unity WebGL browser formats, desktop-only allowed, may already be published elsewhere; every game and every update build is reviewed; resubmission cooldowns escalate (none, 6h, 12h, 24h, 2 days, then 5 days; studios over 10M plays exempt); games created in the Developer Portal on or after 2027-01-01 carry a 12-month minimum publishing commitment (removal may be requested after 10 months, with a 2-month player notice); games created before 2027-01-01 keep existing removal terms
- **Payout:** Managed partnership: monthly, minimum $100 for PayPal / $500 for wire transfer, rolls over; valid invoice required, normally processed within 10 business days of accepting a complete invoice; individuals can be paid (18+ where legal). AdSense for Platforms is paid by Google under its terms
- **Best for:** _unknown_
- **Notes:** No official size cap found, so sizeLimit is null. Every update is re-reviewed, unlike most portals.
- **Verified:** 2026-12-31
- **Sources:**
  - developerUrl, sdk, ads, submission, payout — https://developer.y8.com/
  - sdk, ads showAd types, saves overview — https://docs.y8.com/sdk/intro/
  - saves — https://docs.y8.com/sdk/cloud-storage/
  - adsAndRevenueShare (game-page banner share from 2026-12-18), submission (12-month commitment from 2027-01-01) — https://www.y8.com/newsroom/y8-expands-developer-revenue-sharing-to-include-game-page-banner-ads

### GameDistribution

- **Developer entry:** [https://gamedistribution.com/dev-panel/](https://gamedistribution.com/dev-panel/)
- **Size limit:** _unknown_
- **SDK:** Required GameDistribution SDK: implement before upload or the publishing request is denied; no third-party ads/IAP/data tracking or unapproved external links; game must be fully hosted by GameDistribution unless written consent
- **Ads & revenue share:** Interstitials, banners, pre-roll/mid-roll/post-roll and rewarded video; guidelines say preroll and midroll are mandatory for revenue, display/rewarded optional; developer receives 33% of Net Revenue from in-game ads and/or purchases (terms updated 2025-06-19); non-exclusive, but the GameDistribution build must stay in sync with the latest version elsewhere
- **Saves:** _unknown_
- **Submission:** Register, complete the Game Submissions Checklist, Request Activation for review; correct SDK integration and Developer Guidelines compliance (quality, audio, visuals, tutorial, copyright, AI deepfake labeling, at least English localization)
- **Payout:** Official sources conflict: Developer Terms say payment within 60 days after reports, threshold at least EUR 100; official FAQ says invoice generated first week of next month and paid by end of the following month, threshold EUR 50 PayPal / EUR 100 bank transfer, rolls over. Confirm in your actual agreement
- **Best for:** _unknown_
- **Notes:** Lowest published share in this dataset (33%) and payout terms conflict between Terms and FAQ. No official size cap or save method found.
- **Verified:** 2026-12-17
- **Sources:**
  - developerUrl — https://gamedistribution.com/dev-panel/
  - sdk, ads, payout terms, submission version sync — https://static.gamedistribution.com/terms/developer.html
  - ads preroll/midroll, submission — https://static.gamedistribution.com/developer/developers-guidelines.html
  - submission — https://gamedistribution.com/developers/faq/getting-started/submitting-your-game/
  - payout FAQ — https://gamedistribution.com/developers/faq/general-questions/when-will-i-get-paid/

### Yandex Games

- **Developer entry:** [https://games.yandex.com/console](https://games.yandex.com/console)
- **Size limit:** Total size of all game files at most 100 MB uncompressed; index.html at archive root
- **SDK:** Required Yandex Games SDK (requirement #1), initialized per docs with LoadingAPI.ready() etc.
- **Ads & revenue share:** Fullscreen, rewarded and sticky banner ads, only via the Yandex Games SDK (no third-party ads); license agreement pays the developer 50% of Yandex Revenue (excl. VAT where applicable) as license fee, revisable in special cases, monthly report governs; monetization requires ads or IAP enabled
- **Saves:** Optional cloud saves via SDK on Yandex servers (enable the cloud save option in the draft, recommended, cross-device); external server allowed; simple games without IAP may use localStorage/IndexedDB; games with IAP must use cloud saves; save immediately after player actions or via a save button
- **Submission:** Developer console review, moderation usually 3-5 business days; SDK installed, monetization on, automatic language detection, complete game (not a test build), main content over 10 minutes or a replay reason, long-term rating at most 30 gets delisted; unified licensing model covers ads+IAP in one console contract; availability varies by country and entity type. From 2027-02-01, the first review submission of each new game costs a RUB 5,000 registration fee (excl. VAT, includes five review rounds; drafts, draft edits and updates to published games stay free); after the game earns RUB 10,000 in license fees, Yandex credits a further fixed RUB 5,000 (official developer channel, announced 2026-12-25).
- **Payout:** Thresholds by contract currency: 3,000 RUB / $150 / EUR 100 / 500 AED; paid automatically within 20 business days of the following month to the account in the YAN Partner interface; license agreement describes wire transfer to bank details in Partner Interface
- **Best for:** _unknown_
- **Notes:** Most complete published terms here, but cooperation form and payout depend heavily on country and legal entity; individual availability must be tested at contracting.
- **Verified:** 2026-12-29
- **Sources:**
  - developerUrl, submission — https://games.yandex.com/console
  - size, sdk, submission, ads SDK-only — https://yandex.com/dev/games/doc/en/concepts/requirements.html
  - ads formats and unified licensing, submission — https://yandex.com/dev/games/doc/en/services/about-monetization
  - ads 50% license fee, payout wire — https://yandex.com/legal/licensegames/24122024/
  - payout thresholds, ads definitions — https://yandex.com/dev/games/doc/en/console/adv-monetization
  - saves — https://yandex.com/dev/games/doc/en/requirements/1/9
  - 2027-02-01 paid first-review registration fee RUB 5,000 and RUB 10,000 earn-back credit — https://t.me/yangamesdevnews/543

### YouTube Playables

- **Developer entry:** [https://developers.google.com/youtube/gaming/playables](https://developers.google.com/youtube/gaming/playables)
- **Size limit:** Initial bundle must be under 30 MiB (should be under 15 MiB); total bundle by default under 250 MiB; every file under 30 MiB (should be under 512 KiB); at most 8,000 files; relative path references
- **SDK:** YouTube Playables SDK (ytgame) loaded before game code, required for certification: firstFrameReady/gameReady, audio/pause, saves and ads APIs; standard web tech (WebGL/Canvas)
- **Ads & revenue share:** Only YouTube-provided ads: pre-roll handled automatically by YouTube, interstitial and rewarded via SDK (rewarded strictly opt-in); no off-platform ads/IAP or real-money-value rewards. Eligible developers earn 55% of net ad revenue (net of platform/device/distribution partner fees). Eligibility: channel with 500 subscribers plus 100,000 valid play hours across published Playables in the last 365 days plus at least one compliant published Playable; expanded YPP members with a published Playable are exempt from the play-hours requirement (official monetization FAQ, rechecked 2026-12-30)
- **Saves:** Cloud saves via SDK loadData()/saveData(); saved game under 3 MiB (should be under 500 KiB)
- **Submission:** Early access: apply via Playables interest form; Developer Portal is invite-only (Private Preview). Flow: Details (ZIP, metadata, thumbnails, ad settings), Test, Age rating (IARC required), Review and publish; certification review covers technical, Trust and Safety, privacy and channel history
- **Payout:** AdSense, monthly once the balance reaches USD 100; must be 18+ and hold an AdSense account (official monetization FAQ)
- **Best for:** _unknown_
- **Notes:** Specs are public and strict, but entry is invite-only. Monetization is still beta: qualifying developers are queued and contacted by YouTube to sign a Playables Monetization Addendum (no application); ads before signing earn no retroactive share.
- **Verified:** 2026-12-30
- **Sources:**
  - developerUrl, submission early access — https://developers.google.com/youtube/gaming/playables
  - size, saves size — https://developers.google.com/youtube/gaming/playables/certification/requirements_stability
  - sdk, saves API, ads API — https://developers.google.com/youtube/gaming/playables/reference/sdk
  - ads pre-roll/interstitial/rewarded, revenue pilot — https://developers.google.com/youtube/gaming/playables/reference/monetization
  - ads no off-platform — https://developers.google.com/youtube/gaming/playables/certification/requirements_monetization
  - submission flow — https://developers.google.com/youtube/gaming/playables/developer_portal
  - submission certification — https://developers.google.com/youtube/gaming/playables/certification/requirements
  - adsAndRevenueShare 55%, eligibility, payout — https://developers.google.com/youtube/gaming/playables/support/monetization_faq

### TapTap Mini Games (H5)

- **Developer entry:** [https://developer.taptap.cn/](https://developer.taptap.cn/)
- **Size limit:** Official statements conflict, confirm in the console at submission: review standards say package under 20 MB; creation guide says first package at most 60 MB+; Unity guide says first package under 60 MB compressed. Package is a zip produced by the TapTap packaging tool
- **SDK:** H5 needs no SDK install: tap is a global object (e.g. tap.getCloudSaveManager()); TapTap login must be integrated; H5 ads are enabled in the developer console, no adUnitId in code
- **Ads & revenue share:** H5 supports rewarded video only (interstitial/banner/native unsupported for H5); platform takes 0%: developers receive 100% cash share, individuals and companies both eligible; rewarded ads must be player-initiated with reward on completion. H5 in-app purchases are not open (Unity only, requires game license)
- **Saves:** TapTap cloud saves: write to local file system (tapfile://) then sync to cloud, cross-device; single save at most 10 MB, at most 1 upload per minute, cover image at most 512 KB
- **Submission:** Register and verify as developer, create mini game in developer center; pre-filing (mini-game filing + ICP approval) required before formal launch, about 20 business days total; no in-app purchases without a game license; upload package and qualifications for review, about 1-3 days when compliant
- **Payout:** Developer center settlement: previous month ad revenue updated on the 28th monthly, minimum withdrawal 100 CNY, about 7 business days to arrive after applying; individuals have tax withheld per rules, companies invoice; payout account details must be completed first
- **Best for:** _unknown_
- **Notes:** 0% platform cut and 100 CNY threshold suit individuals, but H5 is rewarded-only with no IAP, size statements conflict (20 MB vs 60 MB), and pre-filing takes about 20 business days.
- **Verified:** 2026-12-17
- **Sources:**
  - developerUrl — https://developer.taptap.cn/
  - sdk H5, ads zero cut, saves overview — https://developer.taptap.cn/minigameapidoc/quick-start/guide/minigames-intro/
  - ads rewarded-only and 100%, payout, sdk — https://developer.taptap.cn/minigameapidoc/quick-start/monetization/IAA-game/
  - size 20MB, submission login and IAP license — https://developer.taptap.cn/minigameapidoc/tap-operation/operation-standards/review-standards/
  - size 60MB, submission — https://developer.taptap.cn/minigameapidoc/quick-start/guide/creation-improvement/
  - size 60MB compressed — https://developer.taptap.cn/minigameapidoc/dev/engine/unity-adaptation/guide/
  - submission pre-filing — https://developer.taptap.cn/minigameapidoc/quick-start/guide/pre-filing/
  - saves, sdk global tap — https://developer.taptap.cn/minigameapidoc/dev/tutorial/open-capabilities/cloud-save-tutorial/

### Lagged

- **Developer entry:** [https://lagged.dev/](https://lagged.dev/)
- **Size limit:** _unknown_
- **SDK:** Lagged SDK (JavaScript/Construct 3/Unity/GameMaker guides): include lagged.js and call LaggedAPI.init(devId, publisherId); interstitial/rewarded ads, achievements, high scores, user info APIs; no save API seen on the official SDK page
- **Ads & revenue share:** Interstitial ads required (natural breaks, SDK handles cooldown), rewarded recommended; 50% revenue share via your own Google AdSense account, stated on the official Lagged developer homepage (checked 2026-12-24); Lagged describes itself as an official Google AdSense partner
- **Saves:** _unknown_
- **Submission:** Invite-only per third-party guide quoting official pages: registration needs an invite code, apply by email with portfolio/game links (original, high quality), then create account at lagged.dev and upload; content must be child friendly, non-infringing, and follow Google AdSense publisher policies; review time unpublished
- **Payout:** Paid by Google through your own AdSense account with AdSense reporting; Lagged publishes no own threshold (AdSense account rules apply; threshold figure not verified here)
- **Best for:** _unknown_
- **Notes:** Re-verified 2026-12-24: official lagged.dev homepage states 'Earn 50% revenue share with Google Adsense' and links a Join Now signup, upgrading the 50% figure from secondary-guide to official source. Invite-code detail still comes from a secondary guide quoting official pages; size limit and saves unpublished (null).
- **Verified:** 2026-12-24
- **Sources:**
  - developerUrl, sdk overview, 50% AdSense revenue share (official homepage, checked 2026-12-24) — https://lagged.dev/
  - sdk, ads interstitial required — https://lagged.dev/sdk
  - ads 50% AdSense, submission invite, payout (secondary guide, checked 2026-11-11) — https://publishers.bitbite.games/guides/publish-on-lagged/
  - payout AdSense model (Google case story) — https://help.youtube.com/ads/publisher/stories/lagged

### Kongregate

- **Developer entry:** [https://blog.kongregate.com/hc/en-us/articles/44780064060429-List-of-Revenue-Share-Programs](https://blog.kongregate.com/hc/en-us/articles/44780064060429-List-of-Revenue-Share-Programs)
- **Size limit:** HTML5/WebGL; ZIP up to 1 GB (secondary guide, not confirmed on official pages)
- **SDK:** _unknown_
- **Ads & revenue share:** 2026 Welcome Back Revenue Share Program: 70% of net revenue, applicable from 2026-04-26 until further notice, all newly approved games enrolled automatically (official developer support page, updated 2026-04-01)
- **Saves:** _unknown_
- **Submission:** Submit through the Developer Portal; games approved under the 2026 program are enrolled in the 70% revenue share automatically, no opt-in (official page). Games must not contain third-party ads or sponsorship while the official ad APIs are paused (official support page, updated 2026-12-14)
- **Payout:** _unknown_
- **Best for:** _unknown_
- **Notes:** Kongregate reopened submissions with a new Developer Portal in April 2026. Official support page (updated 2026-12-14) confirms the Reward Video and Interstitial Ad APIs are temporarily unavailable, targeted to return in 2027, and third-party ads/sponsorship remain prohibited meanwhile. The two official program pages disagree on the 70% program start date (2026-04-26 vs 2026-04-06). Payout threshold reports conflict, so payout is null.
- **Verified:** 2026-12-31
- **Sources:**
  - adsAndRevenueShare, submission — https://blog.kongregate.com/hc/en-us/articles/44780064060429-List-of-Revenue-Share-Programs
  - adsAndRevenueShare, payout (official earnings FAQ) — https://blog.kongregate.com/hc/en-us/articles/44211447002509-EARNINGS-How-much-do-developers-earn-in-royalties
  - sizeLimit, ad API pause report (third-party guide) — https://publishers.bitbite.games/guides/publish-on-kongregate/
  - submission, notes ad API pause (official support page updated 2026-12-14) — https://blog.kongregate.com/hc/en-us/articles/44395849259661-SUBMISSION-How-do-I-submit-a-game-to-Kongregate-It-s-Easy

### GameMonetize

- **Developer entry:** [https://gamemonetize.co/publishers](https://gamemonetize.co/publishers)
- **Size limit:** _unknown_
- **SDK:** SDK integration required for ads/revenue tracking (secondary comparison)
- **Ads & revenue share:** Distribution network: website publishers earn 45% revenue share (official publishers page); developer share reported as 45%, or 45+45=90% when the developer is also the publisher on their own site (secondary comparison, verify in dashboard terms)
- **Saves:** _unknown_
- **Submission:** Register as developer/publisher, integrate the SDK, submit for manual review (secondary comparison)
- **Payout:** Net 30, paid within 25 days of the previous month via PayPal or bank transfer (official publishers page); reported minimum USD 30 (secondary)
- **Best for:** _unknown_
- **Notes:** Both gamemonetize.com and gamemonetize.co exist; which is the current developer entry is unknown — the .co publishers page was verified live 2026-12-17. A secondary source reports AI-generated games no longer accepted from late 2026; unconfirmed, check submission rules before applying.
- **Verified:** 2026-12-17
- **Sources:**
  - adsAndRevenueShare (publisher 45%), payout — https://gamemonetize.co/publishers
  - developer share, sdk, submission, minimum payout (third-party comparison) — https://moonetix.com/academy/monetization/monetize-html5-web-game

### Yes2Games

- **Developer entry:** [https://developer.yes2games.com/developer-agreement](https://developer.yes2games.com/developer-agreement)
- **Size limit:** Target initial load <5MB, full load <30s (official agreement game requirements)
- **SDK:** Yes2SDK required after approval: ads, IAP, saves, analytics, player auth (official agreement)
- **Ads & revenue share:** Distribution network (Poki, YouTube Playables, CrazyGames, Yandex Games, GameDistribution and partners): standard 70% of net revenue to developer; games submitted before 2026-12-31 get 100% of net revenue up to a cumulative USD 5,000 cap per developer, then 70%; revenue tiers raise share to 75%/80%/85% at USD 50K/250K/500K cumulative (official Developer Agreement v2026-09-25); the promotional submission window closes 2026-12-31, so games submitted from 2027-01-01 are on the standard 70% terms (re-checked 2026-12-31, agreement still v2026-09-25)
- **Saves:** Via Yes2SDK game-save methods (official agreement)
- **Submission:** Create developer account at dashboard.yes2games.com, upload HTML5 build (also Unity WebGL/Defold), test in QA Inspector, request review choosing target platforms; preview account limits until verified; rejection resubmission after 6 months or material changes
- **Payout:** Monthly net-30, USD 100 minimum monthly net revenue threshold, bank transfer in USD (official agreement)
- **Best for:** _unknown_
- **Notes:** Not a single portal but a distributor: non-exclusive worldwide licence, but minimum lock-in is 12 months for games submitted before 2026-12-31 and 6 months after (official FAQ); early termination forfeits unpaid revenue accrued during lock-in. Porting costs (if using their porting service) are recouped before revenue share. Singapore law/jurisdiction.
- **Verified:** 2026-12-31
- **Sources:**
  - adsAndRevenueShare, sizeLimit, sdk, saves, submission, payout, notes lock-in (official Developer Agreement v2026-09-25) — https://developer.yes2games.com/developer-agreement
  - notes lock-in terms (official FAQ) — https://developer.yes2games.com/faq

### PlayKovo

- **Developer entry:** [https://developer.playkovo.com/submission-rules](https://developer.playkovo.com/submission-rules)
- **Size limit:** _unknown_
- **SDK:** PlayKovo SDK (window.PlayKovoSDK global): ads and cloud save/storage
- **Ads & revenue share:** 70% of ad revenue on PlayKovo's own site, 60% on partner sites (launched 2026-12-01); valid traffic only, rates may change; third-party ads you bring are not counted
- **Saves:** Via SDK cloudSave/storage
- **Submission:** HTML5 ZIP (index.html at root or one folder deep) or embeddable HTTPS URL; automated scan plus manual review; non-exclusive, developer keeps ownership
- **Payout:** Monthly, USD 100 minimum, balance rolls over; finalized by the 10th of the following month, paid by month end (official submission rules)
- **Best for:** _unknown_
- **Notes:** Early-stage portal; no dedicated publisher agreement published yet, submission rules + Terms govern.
- **Verified:** 2026-12-19
- **Sources:**
  - adsAndRevenueShare, payout, submission — https://developer.playkovo.com/submission-rules
  - sdk, saves, ads — https://developer.playkovo.com/sdk/faq

### Bounty Board Arcade

- **Developer entry:** [https://www.bountyboard.gg/arcade/submit](https://www.bountyboard.gg/arcade/submit)
- **Size limit:** Single file <=64 MB, total <=250 MB, <=160 files, index.html at root; or link a self-hosted URL
- **SDK:** Optional Arcade SDK: leaderboards, cloud saves, multiplayer, rewarded ads
- **Ads & revenue share:** Eligible studios receive 90% of finalized attributed ad revenue (rewarded ads via Arcade SDK; build must be platform-hosted)
- **Saves:** Via SDK cloud save
- **Submission:** Free studio account; submit URL or zip plus 16:9 cover, controls and 100+ character description; manual review, claimed mostly within 2 business days
- **Payout:** Monthly via Stripe, USD 50 minimum
- **Best for:** _unknown_
- **Notes:** Also a creator-marketing marketplace; publishing does not require running a campaign. Traffic scale unknown.
- **Verified:** 2026-12-19
- **Sources:**
  - adsAndRevenueShare, payout, sdk, saves, sizeLimit, submission — https://www.bountyboard.gg/arcade/submit

### Funox

- **Developer entry:** [https://dev.funox.com/](https://dev.funox.com/)
- **Size limit:** Game folder with index.html at top level, 100 MB or less in total; square 1:1 logo up to 5 MB
- **SDK:** Required: Funox SDK single script loaded from funox.com (do not bundle); four required calls checked in portal preview: init, gameplayStart, gameplayStop, commercialBreak; rewarded ads via rewardedBreak
- **Ads & revenue share:** Interstitial and rewarded ads via Funox SDK; developer page states 70-90% of ad revenue on players Funox brings (90% locked for launch partners) and 100% on players the developer brings; exact rate for a game is set in the developer agreement
- **Saves:** SDK saveProgress() cloud save up to 100 KB per game for logged-in players; guests cannot cloud-save, keep a local copy
- **Submission:** Developer Portal account (Google/GitHub/Discord sign-in); upload game folder, pass SDK checklist in preview, QA review (aimed within 48 hours); non-exclusive; general-audience content only
- **Payout:** Monthly revenue share, $25 minimum; payout method not published (unknown)
- **Best for:** _unknown_
- **Notes:** Newer portal; traffic scale and payout method not published, so payout method is unknown. Developer page also advertises optional fixed license-fee deals (claimed up to $100K), which are negotiated per game.
- **Verified:** 2026-12-20
- **Sources:**
  - developerUrl, adsAndRevenueShare, payout minimum — https://dev.funox.com/
  - sdk, saves, payout, submission review time, non-exclusive — https://dev.funox.com/docs/faq/
  - submission, sizeLimit, sdk checklist — https://dev.funox.com/docs/launch-process/

### FUNTECH

- **Developer entry:** [https://funtech.kz/ru/creator](https://funtech.kz/ru/creator)
- **Size limit:** ZIP at most 30 MB, unpacked at most 60 MB, at most 2000 files. index.html and funtech.json at archive root; game-id subdomain per published game (g-<id>.funtech.kz)
- **SDK:** FUNTECH SDK v1 (JavaScript, /__funtech/sdk-v1.js served per game): init, ready, exit, lang, loadProgress/saveProgress, praise, submitResult, room API (host-authoritative multiplayer). Template ZIP at /sdk/template.zip. Only the FUNTECH SDK is loaded, external scripts are blocked by CSP
- **Ads & revenue share:** No ads of any kind; CSP blocks external scripts inside game iframes. No revenue share — FUNTECH is a free, ad-free portal (positioning on the home page). Portal publishes games under a perpetual license; the author can withdraw their game on request
- **Saves:** FUNTECH SDK: loadProgress() / saveProgress(data) up to 256 KB JSON per game, kept locally for guests and in the account for signed-in players; no raw localStorage reaches the portal
- **Submission:** Sign in with Google at funtech.kz, open Creator: submit by link (Cloudflare Workers/Pages, open GitHub repository, direct ZIP URL) or ZIP upload; portal copies the files once, runs CSP and size checks, moderation; after publishing the game gets its own g-<id>.funtech.kz subdomain. Any author can submit a game
- **Payout:** _unknown_
- **Best for:** Kazakhstan family, children and party HTML5 games in Kazakh / Russian / English
- **Notes:** Portal and all games are free for players. Multi-language KZ / RU / EN. Three devices: phone, laptop, TV with remote. Author retains copyright; the portal republishes by permission.
- **Verified:** 2026-12-21
- **Sources:**
  - developerUrl, submission — https://funtech.kz/ru/creator
  - sdk, saves — https://funtech.kz/sdk/README.md
  - size, submission, sdk — https://github.com/7601978-prog/funtech/blob/master/worker/creator.ts
  - ads, bestFor — https://funtech.kz

### Game Jolt

- **Developer entry:** [https://gamejolt.com/marketplace](https://gamejolt.com/marketplace)
- **Size limit:** _unknown_
- **SDK:** Optional Game Jolt Game API: trophies, leaderboards, cloud data storage, sessions; no SDK required to upload a browser build (third-party summary)
- **Ads & revenue share:** Marketplace sales: developer sets Game Jolt's percentage, capped at less than 10%; fixed price or pay-what-you-want per item. Charged stickers: a share of that day's platform ad revenue, converted to Gems (1 Gem = 1 cent USD)
- **Saves:** Optional Game API cloud data storage syncs saved games and other data to the player's account (or globally per game)
- **Submission:** Create a game page, add a package/release and upload a browser build (HTML platform type; one browser type per release), then publish the release; releases start hidden. No community judgment vote described
- **Payout:** Gems held 7 business days; minimum withdrawal $20 USD / 2,000 Gems, then automatic monthly payouts within first 15 days of following month via PayPal, wire transfer or ACH; Game Jolt handles taxes incl. VAT
- **Best for:** Indie browser/downloadable games that want a community page plus optional sales, similar to itch.io
- **Notes:** Browser builds are one build type inside a package release; paid packages cannot include browser uploads per third-party summary (unverified on official pages read). Size limit not published on official pages read.
- **Verified:** 2026-12-21
- **Sources:**
  - developerUrl, ads, payout — https://gamejolt.com/marketplace
  - ads, payout — https://gamejolt.com/help-docs/creators/monies
  - sdk, saves — https://gamejolt.com/game-api
  - submission (official help source) — https://raw.githubusercontent.com/gamejolt/doc-help/main/src/dev-packages/index.md
  - submission, sdk, bestFor (third-party summary) — https://manalens.dev/blog/newgrounds-vs-game-jolt

### Armor Games

- **Developer entry:** [https://developers.armorgames.com/docs/introduction/overview/](https://developers.armorgames.com/docs/introduction/overview/)
- **Size limit:** _unknown_
- **SDK:** Optional Armor Games API: accounts, saves and in-game purchases (official developer docs)
- **Ads & revenue share:** No published percentage; negotiated options include paid Armor Games branding/links in the game, in-game purchases via their API, and timed site exclusivity (described as one of the highest-paying options) (official developer docs)
- **Saves:** Via optional Armor Games API (official developer docs)
- **Submission:** No upload form: email the game and how to play it to mygame@armorgames.com; HTML5 only (iframe hosting possible for multiplayer/MMO/special cases); must disclose whether generative AI was used and for what (official developer docs)
- **Payout:** _unknown_
- **Best for:** Polished HTML5 games that fit a curated portal and can negotiate branding or timed exclusivity
- **Notes:** Curated portal; compensation is negotiated per game, so revenue share and payout threshold are null (unknown).
- **Verified:** 2026-12-22
- **Sources:**
  - sdk, adsAndRevenueShare, saves, submission, bestFor (official developer docs) — https://developers.armorgames.com/docs/introduction/overview/

### I Love Web Games

- **Developer entry:** [https://ilovewebgames.com/submit-game/](https://ilovewebgames.com/submit-game/)
- **Size limit:** _unknown_
- **SDK:** No portal SDK described; games are embedded from your own URL or via a network build (official developer guide)
- **Ads & revenue share:** Portal takes no cut: either embed your own build from your own URL so your ads keep running, or embed a Playgama/GameMonetize/GamePix version and the network pays your usual share (official developer guide)
- **Saves:** _unknown_
- **Submission:** Free submission form; a real person plays every game, usually within about two days; accepted games get their own page with credit and a link back; non-exclusive
- **Payout:** Paid by your own ads or your network; portal itself pays nothing and takes nothing
- **Best for:** Finished HTML5 games that want an extra non-exclusive listing with a human review and a link back, stacked on top of existing portal/network deals
- **Notes:** Curated portal; official pages state 1,500+ games submitted, 163 indie games published, typical review about 2 days, $0 fees and no revenue cut (checked 2026-12-23). Optional paid sponsored row exists and is stated to never affect review. Size limit and save handling not published on pages read, marked unknown.
- **Verified:** 2026-12-23
- **Sources:**
  - sdk, adsAndRevenueShare, submission, bestFor, payout (official developer guide) — https://ilovewebgames.com/publish-html5-game
  - submission, review time, fees (official submit page) — https://ilovewebgames.com/submit-game/

### heyVR

- **Developer entry:** [https://developer.heyvr.io/](https://developer.heyvr.io/)
- **Size limit:** Maximum upload size per game build 300 MB (official requirements page); index.html at ZIP root or single directory containing it; no executable file types (exe/php/py/cgi)
- **SDK:** Optional Gameplay SDK (saves, leaderboards, inventory items, multiplayer); not required to publish
- **Ads & revenue share:** Two streams (official developer page): in-game ads and IAP via heyVR Coins/Inventory SDK. Ads: developer receives ad revenue share less 30% (i.e. 70% of gross collected, minus tax/refunds/costs) per Advertisement Agreement. IAP: $0.049 per Coin earned; first $250/month per game with no revenue share taken, heyVR takes 30% on additional in-game sales earnings (Monetization API Terms section 3.5)
- **Saves:** Via SDK savegame system tied to user account, accessible across devices (official docs); capacity limit not published (unknown)
- **Submission:** Free to publish: create developer account, upload ZIP with index.html at root and relative paths in Developer Dashboard, configure leaderboards/inventory/multiplayer if used; review (playtest, SDK usage, privacy/GDPR, content policy, code review) takes 2-7 days per official FAQ. No own backend/outgoing connections allowed (GDPR)
- **Payout:** Monthly. IAP: wire transfer, one payment in Euro per month 28 calendar days after month end, payout threshold $250 (sections 3.7-3.8). Ads: paid 80 days after the calendar month in which balance reaches the $250 threshold (Advertisement Agreement)
- **Best for:** WebXR and flat HTML5 games that also want desktop/mobile/headset-browser reach from one ZIP build
- **Notes:** European provider, GDPR consent handled by platform. Entity discrepancy to flag: Monetization Terms name Player One GmbH (Karlsruhe, Germany) while Advertisement Agreement names Splendid Games AB (Lomma, Sweden) — verify contracting entity at signup. Flat-game-in-XR wrapping is on request, set up by heyVR team. Traffic scale not published (unknown).
- **Verified:** 2026-12-25
- **Sources:**
  - bestFor, developerUrl, submission, sdk optional, ads/IAP streams, review 2-7 days, no own backend — https://developer.heyvr.io/
  - adsAndRevenueShare IAP ($0.049/coin, $250/mo allowance, 30% after), payout wire/28 days/$250 threshold — https://docs.heyvr.io/en/terms-of-service/monetization
  - adsAndRevenueShare ads (less 30%), payout ads 80 days/$250 threshold — https://heyvr.io/hc/legal/heyVR-advertisement-agreement
  - sizeLimit 300MB, index.html structure, content rules — https://docs.heyvr.io/en/game-development/requirements
  - saves via SDK account-tied, developer dashboard — https://docs.heyvr.io/en/getting-started/for-developers

### SameRound

- **Developer entry:** [https://sameroundgames.com/for-creators/](https://sameroundgames.com/for-creators/)
- **Size limit:** _unknown_
- **SDK:** None required: directory links directly to the creator's hosted web game URL, no iframe wrapping or SDK lock-in
- **Ads & revenue share:** Directory takes no cut and runs no ad SDK: Play buttons link straight to the developer's official URL (never an iframe embed), so creators keep 100% of their own monetization; zero listing fees and no pay-to-rank for organic placement (official creator page)
- **Saves:** _unknown_
- **Submission:** Free web form at /for-creators/ with official game URL and friend-play mechanics (same daily challenge, spoiler-free score share, or live room); team reviews mechanics before publishing; non-exclusive
- **Payout:** No platform payout or fee; creators keep their own site traffic and monetization
- **Best for:** Indie multiplayer and daily browser games wanting a free, human-verified directory listing that sends players to their own hosted URL
- **Notes:** Human-verified directory focused on no-download multiplayer and daily browser games (61 verified games listed on the creator page at verification). One clearly labelled featured banner slot is reserved for future sponsorship; organic ordering is rule-based. Traffic scale not published (unknown).
- **Verified:** 2026-12-26
- **Sources:**
  - developerUrl, submission, sdk (none required, direct outbound links/no iframe), adsAndRevenueShare (no cut, zero fees, no pay-to-rank), payout (none), bestFor (multiplayer/daily focus), 61 verified games, labelled featured slot — https://sameroundgames.com/for-creators/

### Coolmath Games

- **Developer entry:** [https://developers.coolmathgames.com/](https://developers.coolmathgames.com/)
- **Size limit:** _unknown_
- **SDK:** Simple Coolmath SDK must be added if licensed (official developer page); SDK details not published on pages read
- **Ads & revenue share:** No revenue share: Coolmath purchases a non-exclusive license to host the game (official submission page); license fee amount not published. In-game ads (including ads for your own site/company) must be removed
- **Saves:** _unknown_
- **Submission:** Curated: submit via Google Form linked from developers.coolmathgames.com; team plays/reviews and replies if it fits. HTML5 only; 'thinking' game (logic/strategy/problem solving, math not required); no violence or foul language; no ads, no external links, no stats counters reporting back, name-entry must be disableable. Developer retains full control/IP and may release elsewhere
- **Payout:** _unknown_
- **Best for:** Polished logic/strategy/puzzle HTML5 games that fit a family-friendly curated portal and can trade ads for a flat non-exclusive license fee
- **Notes:** Official developer page claims millions of monthly players and homepage featuring for new games (portal's own claim, unverified). License fee, payout method/threshold, size limit and save handling not published, marked null.
- **Verified:** 2026-12-27
- **Sources:**
  - developerUrl, submission form, sdk, non-exclusive/IP retention, bestFor — https://developers.coolmathgames.com/
  - adsAndRevenueShare license purchase, submission requirements — https://coolmathgames.com/submit-a-game

### Famobi

- **Developer entry:** [https://famobi.com/developers](https://famobi.com/developers)
- **Size limit:** No hard cap published; official API docs prefer under 2 MB total, over 10 MB called 'worst solution', lazy loading required above 5 MB
- **SDK:** Famobi Game API (official API docs); branding options and Famobi Game Services documented at developers.famobi.com
- **Ads & revenue share:** Famobi monetizes the game across its affiliate network with a revenue share described as 'Lifetime-Cashflow' (official developer page); percentage not published
- **Saves:** _unknown_
- **Submission:** Submit via form linked from famobi.com/developers or famobi.com/#game-submission per official API docs; requirements include loading animation with percentage, no external scripts/fonts, iframe compatibility, fullscreen responsive layout, localization if text present
- **Payout:** _unknown_
- **Best for:** Small, text-light casual HTML5 games suited to wide affiliate-network syndication rather than a single destination portal
- **Notes:** Revenue-share percentage, payout threshold/method and save handling not published on official pages read, marked null. Do not cite third-party/2015 figures as current terms.
- **Verified:** 2026-12-27
- **Sources:**
  - developerUrl, adsAndRevenueShare, submission form, bestFor (affiliate-network syndication) — https://famobi.com/developers
  - sdk, developer docs entry — https://developers.famobi.com/
  - sizeLimit preference, submission requirements, sdk — https://sites.google.com/a/famobi.com/api-docs/home

### SOFTGAMES

- **Developer entry:** [https://softgames.com/html5-game-publishing](https://softgames.com/html5-game-publishing)
- **Size limit:** _unknown_
- **SDK:** _unknown_
- **Ads & revenue share:** Sponsorship options 'from instant cash to long-term revenue shares' for HTML5 games (official publishing page); no percentage published
- **Saves:** _unknown_
- **Submission:** Direct submission via the official HTML5 publishing page; SOFTGAMES provides QA, localization, legal support and a reporting dashboard, and distributes via a claimed 2,500 global partners (portal's own claim)
- **Payout:** _unknown_
- **Best for:** Finished casual HTML5 games open to a negotiated sponsorship (flat cash or revenue share) with network distribution
- **Notes:** Deal terms negotiated per game; share percentage, payout threshold/method, SDK and size limit not published on official page read, marked null. Also publishes Messenger Games.
- **Verified:** 2026-12-27
- **Sources:**
  - developerUrl, adsAndRevenueShare, submission, bestFor — https://softgames.com/html5-game-publishing

### Google GameSnacks

- **Developer entry:** [https://adsense.google.com/adsense/gamesnacks/developer](https://adsense.google.com/adsense/gamesnacks/developer)
- **Size limit:** Single file under 10 MiB, total game at most 100 MiB excluding marketing assets; relative paths, lowercase filenames; portrait/responsive best, load under 5 seconds
- **SDK:** GameSnacks Developer SDK required; loading other ad APIs (e.g. adsbygoogle) is prohibited; saves go through the SDK storage interface
- **Ads & revenue share:** Interstitial and rewarded ads via the GameSnacks SDK only (no own ads, IAP, sponsorships or outbound links); official GameSnacks for Developers Agreement sets the Revenue Share Percentage at 40% of Ad Revenues (net revenue as determined under AdSense terms)
- **Saves:** _unknown_
- **Submission:** Upload a bundle (game.json required) in the AdSense Developer Console, test, then request Publish; Google reviews technical quality, content and QA. Guide notes the program is still in development with limited early partners plus an interest form, so openness is unconfirmed
- **Payout:** Paid through an active AdSense account (required by the agreement); GameSnacks-specific threshold and cycle not separately published (unknown)
- **Best for:** Small, fast portrait casual HTML5 games aiming at Google Play Games app, gamesnacks.com and OEM partner surfaces
- **Notes:** Do not confuse the 40% developer share with the separate 60% distribution-partner agreement. Third-party claims that the percentage is unpublished are outdated.
- **Verified:** 2026-12-28
- **Sources:**
  - adsAndRevenueShare (40% of Ad Revenues), payout (AdSense account required), bestFor — https://support.google.com/adsense/answer/14115588
  - sizeLimit, sdk — https://developers.google.com/gamesnacks/developer/requirements.md.txt
  - submission (Developer Console flow) — https://support.google.com/adsense/answer/13423011
  - submission (limited early partners) — https://support.google.com/adsense/answer/13421504

### Foundplay

- **Developer entry:** [https://foundplay.io/for-developers](https://foundplay.io/for-developers)
- **Size limit:** _unknown_
- **SDK:** None required
- **Ads & revenue share:** Directory takes 0% and charges no listing fee; Play links to the developer's own URL (optional Instant Play iframe), so creators keep 100% of their own ads/sales; optional paid Boost from $7.50 per 20 plays (official page price at verification)
- **Saves:** _unknown_
- **Submission:** Free submission of a live URL (Vercel/Netlify/GitHub Pages/itch.io/own domain) at foundplay.io/submit or via Creator API; passing submission checks can go live immediately, daily picks at 6 AM PT; AI/vibe-coded games welcome; non-exclusive
- **Payout:** No platform payout; creators keep their own monetization
- **Best for:** Indie and vibe-coded browser games wanting a free directory listing that sends players to their own hosted URL
- **Notes:** Official page listed 6,895 games at verification; traffic scale not published (unknown).
- **Verified:** 2026-12-28
- **Sources:**
  - developerUrl, submission, sdk (none), adsAndRevenueShare (0% cut, no fee, Boost price), payout (none), game count, bestFor — https://foundplay.io/for-developers

### PaperFox

- **Developer entry:** [https://paperfox.studio/submit-game](https://paperfox.studio/submit-game)
- **Size limit:** _unknown_
- **SDK:** _unknown_
- **Ads & revenue share:** 50% of pre-game and between-round ad revenue (official page calls it a launch deal, changes announced in advance); non-exclusive
- **Saves:** _unknown_
- **Submission:** Free review submission; accepted games pay a one-time $50 listing fee before going live; child-safe content, no malicious/pop-up behaviour; AI games accepted with tool disclosure; also lists on unnamed partner sites
- **Payout:** Monthly after reaching a payout minimum; minimum amount and payment methods not published (unknown)
- **Best for:** Small casual games willing to pay a listing fee for a curated portal plus partner-site placement
- **Notes:** New small portal: partner sites unnamed (official page claims 20,000 monthly players, names given by email), payout minimum unpublished, and the $50 post-acceptance fee is the main risk to weigh.
- **Verified:** 2026-12-28
- **Sources:**
  - developerUrl, submission ($50 fee after acceptance), adsAndRevenueShare (50%), payout (monthly, minimum unpublished), bestFor — https://paperfox.studio/submit-game

### Arkadium

- **Developer entry:** [https://developers.arkadium.com/](https://developers.arkadium.com/)
- **Size limit:** _unknown_
- **SDK:** Dedicated Arkadium SDK mentioned on the official developer page; integration details not published on pages read
- **Ads & revenue share:** 75% revenue share to developers under Arkadium for Developers (official launch announcement dated 2024-04-24; current FAQ does not restate the percentage); launched games integrate static, video and rewarded-video ads and may include microtransactions
- **Saves:** _unknown_
- **Submission:** Curated submission via developers.arkadium.com/submitgame with a playable link; no build upload at submission stage. Developer Relations reviews design, aesthetics, retention, session time, technology and portfolio fit. Games should be responsive across desktop, mobile and tablet; HTML5 or Unity preferred. Exclusivity not stated on official pages read (unknown).
- **Payout:** _unknown_
- **Best for:** Polished adult casual HTML5 games, especially puzzle, word, card and mahjong titles suited to media-site syndication
- **Notes:** Official pages claim 18 million monthly users and 300+ media partners (portal claim, unverified). Payout threshold/method, exclusivity, size limit and save handling not published, marked null.
- **Verified:** 2026-12-29
- **Sources:**
  - developerUrl, submission, sdk, bestFor, distribution — https://developers.arkadium.com/
  - submission, adsAndRevenueShare, bestFor — https://developers.arkadium.com/faq
  - adsAndRevenueShare, submission, bestFor — https://corporate.arkadium.com/newsroom/arkadium-opens-its-vast-distribution-network-to-developers-worldwide

### Playhop

- **Developer entry:** [https://playhop.com/developers](https://playhop.com/developers)
- **Size limit:** _unknown_
- **SDK:** _unknown_
- **Ads & revenue share:** Developers publish and monetize browser games on Playhop (official developer page); revenue-share percentage not published
- **Saves:** _unknown_
- **Submission:** Publish through the official Playhop developer entry at playhop.com/developers. Review process, acceptance criteria and exclusivity are not described on the public developer page read (unknown).
- **Payout:** _unknown_
- **Best for:** Browser games seeking a large general-audience portal and international distribution
- **Notes:** Official developer page claims 28,000+ published games, 5,500+ developers and 45m+ monthly players (portal claims, unverified). Revenue share, payout, SDK, size limit, saves and exclusivity not published, marked null.
- **Verified:** 2026-12-29
- **Sources:**
  - developerUrl, submission, adsAndRevenueShare, bestFor — https://playhop.com/developers
  - submission, adsAndRevenueShare, bestFor — https://playhop.com/publishers

### BizziBeeArcade

- **Developer entry:** [https://bizzibeearcade.com/submit-game](https://bizzibeearcade.com/submit-game)
- **Size limit:** _unknown_
- **SDK:** _unknown_
- **Ads & revenue share:** 75% of net ad revenue to the developer, 25% to BizziBeeArcade; portal integrates banner, sidebar and between-level ads
- **Saves:** _unknown_
- **Submission:** Submit an original HTML5, Unity WebGL or Unreal HTML5 browser game via the official page; review target within 5 business days for quality, performance and compatibility. Family-friendly content only. Explicitly non-exclusive: games may remain on other portals.
- **Payout:** Monthly after reaching a minimum threshold; threshold amount and payment methods not published (unknown)
- **Best for:** Small family-friendly HTML5 games wanting hosting, a landing page and non-exclusive distribution
- **Notes:** New/small portal; traffic scale not published. Removal can be requested at any time with pending revenue stated to be paid out. SDK, size limit and saves not published, marked null.
- **Verified:** 2026-12-29
- **Sources:**
  - developerUrl, submission, adsAndRevenueShare, payout, bestFor — https://bizzibeearcade.com/submit-game

### GameTwiz

- **Developer entry:** [https://gametwiz.com/developers](https://gametwiz.com/developers)
- **Size limit:** Maximum file size 50 MB; loading under 10 seconds; self-contained package with no external dependencies or API calls
- **SDK:** _unknown_
- **Ads & revenue share:** 70% revenue share for approved games (official developer page)
- **Saves:** _unknown_
- **Submission:** Submit via the official developer page; team reviews quality, security and compliance, usually within 24-48 hours. HTML5/JavaScript/CSS, responsive and cross-browser; family-friendly or age-appropriate content. Exclusivity not stated (unknown).
- **Payout:** Monthly payments; $50 minimum payout. Payment methods not published on page read
- **Best for:** Small self-contained HTML5 games that can accept a small portal in exchange for published 70% terms
- **Notes:** Official page claims millions of players and hundreds of developers (portal claims, unverified). SDK, saves and exclusivity not published, marked null.
- **Verified:** 2026-12-29
- **Sources:**
  - developerUrl, submission, adsAndRevenueShare, payout, sizeLimit, bestFor — https://gametwiz.com/developers

### GamePush

- **Developer entry:** [https://docs.gamepush.com/docs/distribution](https://docs.gamepush.com/docs/distribution)
- **Size limit:** _unknown_
- **SDK:** Required after approval: GamePush SDK (JavaScript/HTML5, Construct 3, Unity, GameMaker, Godot, Defold guides)
- **Ads & revenue share:** Distribution network (CrazyGames, Yandex Games, VK Games, OK Games, Pikabu Games, GameDistribution, PlayDeck, Kongregate, GameMonetize, Coolmath Games, GamePix, WG Playground, Y8, VK Play and partner platforms). Contracts signed on/after 2026-03-01: Pikabu Games and partner platforms pay 70% of revenue to self-employed/sole proprietors/LLCs and 60% to individuals; a second tier on the same official page pays 80% / 60% respectively (its platform heading is missing in the page as fetched, confirm in contract). Contracts signed before 2026-03-01 (non-individuals) stay at 80% to developer
- **Saves:** _unknown_
- **Submission:** Register with a Google account, add the game in the control panel, open Distribution, select target platforms, send for moderation (processed within one business day); after approval integrate the SDK and upload a zip with index.html at the root plus icon 1024x1024, cover 1920x1080 and at least 4 screenshots. Game must not infringe copyright or be a primitive copy
- **Payout:** Payments start from USD 100 total across all platforms, as a single payment through a legal entity convenient for the developer (works with legal entities, individual entrepreneurs, individuals and self-employed); payment terms about 30 days, up to 60 days for OK Games. Exact payment method not published
- **Best for:** _unknown_
- **Notes:** Official page lists a second 80%/60% tier without a visible platform heading in both English and Russian versions as fetched on 2026-12-30; do not guess which platforms it covers. Free plan allows 1 game under review at once, paid plans up to 10; moderation does not depend on plan. Distribution hosting/analytics/backend requests are included in the commission; using a GamePush hosting link outside distribution platforms is billed separately
- **Verified:** 2026-12-30
- **Sources:**
  - developerUrl, submission, adsAndRevenueShare, payout, sdk, notes — https://docs.gamepush.com/docs/distribution

### Fluby

- **Developer entry:** [https://fluby.com/developer](https://fluby.com/developer)
- **Size limit:** _unknown_
- **SDK:** Fluby SDK script tag (sdk.fluby.com/v1/fluby-sdk.min.js) in the page head, API key from the developer panel, FlubySDK.init() early in startup; ads, leaderboards, achievements and cloud saves
- **Ads & revenue share:** 60% of all ad and in-app purchase revenue; top performers unlock higher shares up to 70% (official developer page). Interstitial and rewarded video ads via the Fluby SDK
- **Saves:** Cloud saves via FlubySDK.cloudSave, up to 1 MB JSON per game per player; requires a logged-in Fluby account, otherwise falls back to localStorage
- **Submission:** Free developer account and studio profile, upload game files with metadata/screenshots and configure SDK options; team reviews within 48 hours, approved games go live. HTML5 Canvas/WebGL, Unity WebGL, Godot, Construct and Phaser supported
- **Payout:** _unknown_
- **Best for:** _unknown_
- **Notes:** Portal claims 175 games (official about page, unverified). Payout threshold, method and timing are not published on the developer page, SDK docs or terms page read, so payout is null. Exclusivity not stated
- **Verified:** 2026-12-30
- **Sources:**
  - developerUrl, submission, adsAndRevenueShare — https://fluby.com/developer
  - sdk, saves, ads formats — https://fluby.com/developer/docs

### Khelogy

- **Developer entry:** [https://khelogy.com/developers](https://khelogy.com/developers)
- **Size limit:** _unknown_
- **SDK:** Optional Khelogy SDK script for high-score submissions, analytics and rewarded ads
- **Ads & revenue share:** 70% developer ad revenue split (official developer page); portal displays ads around the game container, optional in-game rewarded video via KhelogySDK.showAd('rewarded')
- **Saves:** _unknown_
- **Submission:** HTML5 Canvas/WebGL zip with index.html at root, responsive, HTTPS assets, 512x512 thumbnail; automated sandbox check then QA review within 24-48 hours for gameplay, controls, 60 FPS and family-friendly compliance
- **Payout:** _unknown_
- **Best for:** _unknown_
- **Notes:** Official pages claim millions of players and hundreds of developers (portal claims, unverified). Payout threshold/method/timing, size limit and saves are not published, marked null. Developer page describes register-and-upload while the documentation page describes submitting via the contact page; confirm the current route before submitting
- **Verified:** 2026-12-30
- **Sources:**
  - developerUrl, submission, adsAndRevenueShare — https://khelogy.com/developers
  - submission format, sdk, ads — https://khelogy.com/documentation

### GameGhost

- **Developer entry:** [https://gameghost.gg/developers](https://gameghost.gg/developers)
- **Size limit:** _unknown_
- **SDK:** None required: no ad SDK and no metering code
- **Ads & revenue share:** Ad revenue splits 70/30 in the developer's favor on every impression (banners, interstitials and rewarded ads around the game), plus a monthly engagement pool funded from portal revenue divided by validated human playtime share; the pool percentage is not published
- **Saves:** _unknown_
- **Submission:** Sign up free at SimplyStream, create a project, upload the build, add art/screenshots/description/rating in the Store Profile and publish. Any major engine; 30 FPS or better on mid-range hardware, controller and touch support recommended
- **Payout:** Monthly once the wallet clears a USD 10 minimum; payment method not published
- **Best for:** _unknown_
- **Notes:** Published through SimplyStream with usage-based pricing: the developer pays for minutes players actually stream, so this is not a zero-cost HTML5 portal. Web exports play in browser; other builds stream from cloud GPU. Exclusivity, size limit and saves not published
- **Verified:** 2026-12-30
- **Sources:**
  - developerUrl, submission, adsAndRevenueShare, payout, sdk, notes — https://gameghost.gg/developers

### California Games

- **Developer entry:** [https://californiagames.io/en/developers](https://californiagames.io/en/developers)
- **Size limit:** _unknown_
- **SDK:** Required: one-script-tag California Games SDK (loading events, gameplay start/stop, ad breaks, rewarded ads and banners); QA inspector shows SDK events before submission
- **Ads & revenue share:** 50% of net ad revenue on house/search traffic and 80% on players the developer brings via referral link; ads only through the SDK, no external ads or tracking; non-exclusive and no publishing fee
- **Saves:** _unknown_
- **Submission:** Create a developer account with Google, upload the HTML5 build as a .zip with thumbnail, covers, screenshots and a short gameplay video, integrate the SDK and pass the QA inspector, then team review (usually a few days) and a public playtest; good playtest numbers put the game on the home page. English text/images, general-audience content, fast first screen
- **Payout:** Earnings shown in real time in the developer area; payouts currently only by Pix (Brazil), international payouts on the roadmap (developers outside Brazil can publish and accumulate); payout minimum not published
- **Best for:** _unknown_
- **Notes:** Traffic scale and payout minimum are not published on the developer page; the Brazil-only payout rail is the main caveat for international developers
- **Verified:** 2026-12-31
- **Sources:**
  - developerUrl, submission, adsAndRevenueShare, payout, sdk, notes — https://californiagames.io/en/developers

### GameFunLife

- **Developer entry:** [https://developer.gamefunlife.com/](https://developer.gamefunlife.com/)
- **Size limit:** _unknown_
- **SDK:** Required: GameFunLife SDK loaded from gamefunlife.com (branded loading screen, GFL.gameReady(), interstitial and rewarded ads with pause/mute events); HTML5 engines and Unity WebGL
- **Ads & revenue share:** 70% of net ad revenue to the developer on gamefunlife.com and partner-site embeds; preroll, interstitial and rewarded ads through Google H5 Games Ads; non-exclusive, but the submitted build may use only the GameFunLife SDK and no other ad networks, and the game stays listed at least 6 months
- **Saves:** _unknown_
- **Submission:** Free developer account open to anyone; upload the game zip with the SDK integrated, then human review on desktop and mobile usually within 72 hours with reviewer notes; Game Quality Rules apply
- **Payout:** Request payout once the balance passes USD 50, by Payoneer, PayPal, USDT (TRC20 or BEP20) or bank transfer; GameFunLife covers the transfer fee for Payoneer and USDT
- **Best for:** _unknown_
- **Notes:** Developer page claims 530+ games live and an open publisher program for partner-site embeds; traffic scale beyond that claim is not published
- **Verified:** 2026-12-31
- **Sources:**
  - developerUrl, submission, adsAndRevenueShare, payout, sdk, notes — https://developer.gamefunlife.com/

### gd.games (GDevelop)

- **Developer entry:** [https://wiki.gdevelop.io/gdevelop5/monetization/](https://wiki.gdevelop.io/gdevelop5/monetization/)
- **Size limit:** _unknown_
- **SDK:** None required: no ad SDK to integrate; GDevelop shows ads on the game page and the creator can turn ad revenue sharing off in the game dashboard (Marketing & Ads tab)
- **Ads & revenue share:** Ads on the gd.games game page earn the creator GDevelop credits per play; current official monetization docs do not publish a revenue-share percentage (GDevelop's July 2024 announcement said 60% to the creator / 40% to GDevelop at rollout, not restated in the current docs, so treat the percentage as unconfirmed for 2026)
- **Saves:** _unknown_
- **Submission:** Publish directly from the GDevelop editor (logged in, Share button, choose gd.games, Publish game); visibility can be toggled in the dashboard and the official publishing guide describes no separate submission review, so this is practical only for GDevelop projects
- **Payout:** Cash out earnings from the games dashboard once the balance reaches USD 60, or exchange earnings for GDevelop credits with no minimum; current docs do not state the cash-out payment method (the 2024 announcement said PayPal initially)
- **Best for:** _unknown_
- **Notes:** Engine-locked portal: the publish flow lives in the GDevelop editor, unlike engine-agnostic portals that take a zip from any engine
- **Verified:** 2026-12-31
- **Sources:**
  - developerUrl, adsAndRevenueShare, payout, sdk — https://wiki.gdevelop.io/gdevelop5/monetization/
  - submission, notes — https://wiki.gdevelop.io/gdevelop5/publishing/web/
  - adsAndRevenueShare announced 60% in 2024, payout PayPal initially — https://forum.gdevelop.io/t/gd-games-ads-and-revenue-sharing/59398

### GameFlare

- **Developer entry:** [https://distribution.gameflare.com/developers/](https://distribution.gameflare.com/developers/)
- **Size limit:** _unknown_
- **SDK:** Optional SDK (sitelock); non-exclusive distribution
- **Ads & revenue share:** 85% to the developer for ads on GameFlare's own sites; on publisher sites 50% developer / 35% publisher / 15% GameFlare (official developer page)
- **Saves:** _unknown_
- **Submission:** Submit via the official developer/distribution page; non-exclusive
- **Payout:** Monthly, from EUR 50, via PayPal or Wise; bank transfer for European companies
- **Best for:** _unknown_
- **Notes:** Size limit and save support not published on the official developer page (null).
- **Verified:** 2027-01-01
- **Sources:**
  - adsAndRevenueShare, payout, sdk, submission — https://distribution.gameflare.com/developers/

### GameBooth

- **Developer entry:** [https://gamebooth.online/developers/](https://gamebooth.online/developers/)
- **Size limit:** Zip up to 20 MB with index.html at root, relative paths only
- **SDK:** Required: bundle the GameBooth SDK to call interstitial/rewarded ads; no own ads, no external network requests
- **Ads & revenue share:** 50% ad revenue share (official developer page)
- **Saves:** localStorage, wrapped in try/catch
- **Submission:** Submit zip via developer page; review usually within 7 days; prefers simple 2D portrait short-session games; no heavy 3D, server multiplayer, gambling or adult content
- **Payout:** Monthly via PayPal or Wise once balance exceeds USD 50
- **Best for:** Simple 2D portrait short-session games
- **Verified:** 2027-01-01
- **Sources:**
  - adsAndRevenueShare, payout, sdk, sizeLimit, saves, submission, bestFor — https://gamebooth.online/developers/

### Spielcade

- **Developer entry:** [https://spielcade.com/developers](https://spielcade.com/developers)
- **Size limit:** _unknown_
- **SDK:** Required: include the Spielcade SDK script
- **Ads & revenue share:** Up to 70% ad revenue share (official developer page)
- **Saves:** _unknown_
- **Submission:** Free account plus API key; submit HTTPS game URL, title and thumbnail; official page claims QA within 24h; non-exclusive
- **Payout:** Net-30 monthly from USD 50 via Stripe, PayPal or bank transfer
- **Best for:** _unknown_
- **Notes:** Official page only recommends an initial bundle under 15 MB, no hard size limit published (null). Player/creator counts on the page are official marketing claims, not independently verified.
- **Verified:** 2027-01-01
- **Sources:**
  - adsAndRevenueShare, payout, sdk, submission, notes — https://spielcade.com/developers

### PlayMesa

- **Developer entry:** [https://www.playmesa.com/en/for-developers](https://www.playmesa.com/en/for-developers)
- **Size limit:** Under 100 MB and 1000 files
- **SDK:** Optional Mesa SDK (leaderboards, saves)
- **Ads & revenue share:** No ads and ad-bearing games are not accepted; player donations split 80% creator / 20% platform, possibly after transaction fees (official developer page)
- **Saves:** Via optional Mesa SDK
- **Submission:** Register, then submit a GitHub link or zip; manual review for educational value, usually a few days
- **Payout:** Monthly from USD 25 via Wise
- **Best for:** Educational games
- **Verified:** 2027-01-01
- **Sources:**
  - adsAndRevenueShare, payout, sdk, sizeLimit, saves, submission, bestFor — https://www.playmesa.com/en/for-developers

### Rocket Sloth Launch

- **Developer entry:** [https://rocketsloth.ai/launch/submit](https://rocketsloth.ai/launch/submit)
- **Size limit:** _unknown_
- **SDK:** None required: listing links to the developer's public HTTPS URL, no SDK step
- **Ads & revenue share:** _unknown_
- **Saves:** _unknown_
- **Submission:** Free web form at rocketsloth.ai/launch/submit with a public HTTPS URL; every submission gets an automated review, approved listings get a profile page in the directory; non-exclusive
- **Payout:** _unknown_
- **Best for:** AI/vibe-coded browser games wanting a free directory listing that links out to their own hosted URL
- **Notes:** Directory for apps, games and tools built with AI coding agents; games category page links out via Visit links. No revenue-share, payout or saves terms found on the listing pages at verification (unknown). Traffic scale not published (unknown).
- **Verified:** 2027-01-02
- **Sources:**
  - developerUrl, submission (free listing, automated review, profile page), sdk (none, public HTTPS URL), sizeLimit unknown (5 MB cap is for the optional screenshot, not the game) — https://rocketsloth.ai/launch/submit
  - games category and outbound Visit links, bestFor (AI-built games category) — https://rocketsloth.ai/launch/c/games

<!-- portals:end -->

## How to choose

- **You want distribution with the least integration work:** Playgama's Bridge or GameDistribution's SDK distribute one build to many partner sites, but check the share (Playgama tiers up to 90% on third parties; GameDistribution publishes 33%) and who controls ads and saves.
- **You want the biggest curated web audience:** Poki and CrazyGames are selective and QA-driven. Poki is invite/curated with default web exclusivity and a 50/50 indicative split; CrazyGames has a Basic Launch test phase and does not publish its percentage.
- **You want to keep control and sell directly:** itch.io is self-service with developer-chosen revenue share (0–100% to itch.io) but no ad model and no built-in traffic guarantee. Wavedash is similar in spirit: paid content plus a playtime Creator Fund, paid via Stripe Connect.
- **You want a published 50% ad share with open submission:** GamePix, Y8 and Yandex Games all publish 50%, with different review strictness (Y8 re-reviews every update; Yandex depends on country/entity) and payout thresholds (EUR 100 / $100 PayPal / $150).
- **You are an individual in China:** TapTap Mini Games (H5) takes 0% and pays from 100 CNY, but H5 is rewarded-video only, has no IAP, and pre-filing takes about 20 business days.
- **You can get invited:** YouTube Playables has strict bundle/save specs and unpublished pilot revenue sharing; Lagged pays 50% through your own AdSense account.

Always re-check the official terms before signing: shares, thresholds and exclusivity in the final agreement govern, and several portals' public pages conflict with their own FAQs (noted per entry).

## Dataset

```bash
npm run validate   # check data/portals.json against the rules
npm run render     # regenerate the table above from the data
npm test
```

Tools can depend on `data/portals.json` directly: each portal has a stable `id`, nullable factual fields (`null` = unknown, never a guess), `verifiedDate`, and `sources` naming which fields each URL supports.

## Contributing

Corrections and new portals are welcome — with evidence. See [CONTRIBUTING.md](CONTRIBUTING.md): every factual field needs a source URL, unknown beats guessed, and `verifiedDate` must reflect when you actually checked.

## Data update log

- 2026-12-17 — Initial dataset: 12 portals verified against official developer docs and reputable secondary sources; unknown fields marked null (see per-portal notes).

## License

MIT for code and documentation; the factual dataset may be reused with attribution. See [LICENSE](LICENSE).
