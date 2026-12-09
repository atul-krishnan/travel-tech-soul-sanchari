# Google Trends: relative interest and seasonality

Pulled 9 December 2026 from Google Trends, India, web search, the last 5 years (weekly points). We decided not to use Keyword Planner (it needs a payment method on a Google Ads account), so Trends, Search Console and autocomplete are the volume signals for the keyword map.

## How to read the index

Trends gives relative numbers, not searches. To compare terms across separate Trends queries, every group shared one anchor and was rescaled so that **"theyyam" = 100** (its 5-year average weekly interest in India). The rescaling was checked with an overlap term: "srinagar to pahalgam distance" scored 44 and 45 in two separate queries.

- An index of 50 means about half as many searches as "theyyam".
- Trends rounds small terms down to 0. A 0 here means "too small for Trends to show", not "nobody searches". Search Console still shows impressions for some of them, for example "mysore style" (152 impressions in 90 days).
- These are averages over 5 years. Festival terms are far higher in their season than this average suggests.

## Index (theyyam = 100)

| Cluster | Term | Index | Peak or note |
| --- | --- | ---: | --- |
| Theyyam | theyyam | 100 | Jan–Feb (see seasonality) |
| Theyyam | muthappan | 58 | Flat all year |
| Theyyam | parassinikadavu | 53 | Flat all year, slight rise Apr–May |
| Theyyam | kannur theyyam | 5.3 | Feb |
| Theyyam | theyyam calendar | 1.6 | Nov, then Feb |
| Theyyam | theyyam festival | 1.3 | Feb–Mar |
| Theyyam | gulikan theyyam | 0.5 | |
| Theyyam | gulikan | 5.3 | Added 9 Dec 2026; the bare name is searched far more than "gulikan theyyam" |
| Theyyam | muchilottu bhagavathi | 0.4 | |
| Theyyam | pottan theyyam | 0.4 | |
| Theyyam | kathivanoor veeran | 0.3 | |
| Theyyam | theyyam today, theyyam near me, kasaragod theyyam, payyanur theyyam, theyyam december/january, what is theyyam, theyyam photography, theyyam tour, vishnumoorthi theyyam, perumkaliyattam | under 0.2 | Too small for Trends; autocomplete shows they are searched |
| Kerala | kerala temple | 287 | |
| Kerala | kannur tourist places | 20 | |
| Kerala | kannur beach | 52.5 | Added 9 Dec 2026 |
| Kerala | muzhappilangad beach | 14.3 | Added 9 Dec 2026 |
| Kerala | payyambalam beach | 12 | Added 9 Dec 2026 |
| Kerala | thalassery biryani | 9.1 | Added 9 Dec 2026 |
| Kerala | st angelo fort, dharmadam island | under 1 | Added 9 Dec 2026 |
| Kerala | kerala temple dress code | 0 | Too small for Trends |
| Inner journeys | vipassana | 325 | December |
| Inner journeys | pranayama | 253 | January |
| Inner journeys | ashtanga yoga | 52 | |
| Inner journeys | ashram stay | 45 | |
| Inner journeys | yoga retreat | 36 | February |
| Inner journeys | vipassana course | 23 | |
| Inner journeys | mysore yoga | 16 | |
| Inner journeys | types of meditation | 9 | |
| Inner journeys | transcendental meditation | 9 | |
| Inner journeys | silent retreat | 1.2 | |
| Inner journeys | yoga styles, mysore style yoga | under 1 | |
| Varanasi | dev diwali | 144 | Mid-November spike only |
| Varanasi | dev deepawali | 37 | Mid-November spike only |
| Varanasi | ganga aarti varanasi | 37 | Late January |
| Varanasi | varanasi itinerary | 3 | |
| Varanasi | varanasi boat ride | 0 | Too small for Trends |
| Travel | sri lanka from india | 94 | July–August |
| Travel | hornbill festival | 72 | Early December |
| Travel | visa free countries for indians | 46 | November–December |
| Travel | srinagar to pahalgam distance | 45 | April |
| Travel | baori | 25 | |
| Travel | nepal without passport | 3 | March |
| Travel | first international trip, cheapest international trip from india | under 1 | |

## Theyyam seasonality

Average interest by calendar month for "theyyam" (5 years, India; the peak month is about 67):

| Jan | Feb | Mar | Apr | May | Jun | Jul | Aug | Sep | Oct | Nov | Dec |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 59 | 67 | 57 | 41 | 28 | 20 | 22 | 33 | 31 | 48 | 50 | 42 |

"theyyam calendar" follows the same pattern, but rises earlier, in November, as people plan. "parassinikadavu" and "muthappan" stay flat all year, because Theyyam is performed there every day.

**What this means:** the calendar pages need to be indexed by late October, and January and February are the busiest months. Publish and refresh Theyyam content in September and October, not December.

## What changes in the plan

1. **Parassinikadavu / Muthappan is the biggest Theyyam opportunity.** Together they get about as many searches as "theyyam" itself, all year round. The timings page (P1, done) is the right page. A second page on the Muthappan temple (history, prasadam, the Puthari festival, staying nearby) is worth considering.
2. **Head terms beat long tails.** "theyyam" and "kannur theyyam" are far bigger than "theyyam today", the month names or "theyyam near me". The new pages still earn their place: those long tails are less competitive, and the autocomplete list shows real demand. The calendar index, though, should rank for "theyyam" and "kannur theyyam" themselves.
3. **Deity pages are small** (under 1 each). Keep them as P2. They are worth writing for depth and AI answers, not for volume.
4. **Inner journeys is the biggest cluster overall:** vipassana (325), pranayama (253), ashtanga yoga (52), ashram stay (45), yoga retreat (36). We have no pranayama-led page beyond the beginners' guide, and no ashram-stay page beyond the etiquette and packing list. Both are candidates.
5. **"sri lanka from india" (94) and "srinagar to pahalgam distance" (45) are larger than they looked** in Search Console. The P1 Sri Lanka rewrite (done) and the Srinagar–Pahalgam answer box (P2) matter more than expected.
6. **"kerala temple" (287) is big;** the dress-code long tail is too small for Trends but appears in autocomplete. The Kerala temples guide and the etiquette resource should both answer the dress code.

## 9 December 2026: three new stories

A second pull, same anchor and method, picked three topics:

- **Kannur beaches** ("kannur beach" 52.5, "muzhappilangad beach" 14.3, "payyambalam beach" 12): [kannur-beaches-guide](/blog/kannur-beaches-guide). We had no Kannur page that was not about Theyyam.
- **Theyyam forms** ("gulikan" 5.3): [theyyam-forms-you-will-see-this-season](/blog/theyyam-forms-you-will-see-this-season), built on a count of the forms named in our own calendar listings.
- **Thalassery biryani** (9.1): [thalassery-biryani-guide](/blog/thalassery-biryani-guide), the Kerala topic. "kerala food" (5,225) and "onam" (33,525) are far bigger but too broad, and Onam is an August–September search.
