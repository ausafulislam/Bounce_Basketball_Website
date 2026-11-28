# BOUNCE Image Assets

Read-only audit of the existing BOUNCE design source. This report is for manual downloading only; no image files were downloaded or placed by the audit.

## Scope

Scanned every file in the project root:

- `web 2.pdf`
- `design-source/bounce_design_system.md`
- 10 page files at `design-source/<page>/code.html`

## Summary

| Metric | Count |
| --- | ---: |
| HTML pages scanned | 10 |
| `<img>` tags | 79 |
| JavaScript-loaded image assignments | 21 |
| Remote image URL occurrences | 100 |
| Distinct remote image URLs | 39 |
| Hidden relative image path occurrences | 21 |
| Distinct hidden relative image paths | 16 |
| CSS `background` / `background-image` image references | 0 |
| `<picture>` / `<source srcset>` / `srcset` | 0 |
| Data URI / base64 images | 0 |
| SVG `<image>` references | 0 |

All live images are hosted on `https://lh3.googleusercontent.com` and are extensionless CDN URLs. No Unsplash, Pexels, Cloudinary, local image files, or favicon image references were found.

The PDF contains no embedded images or visual mockups. It is a 2-page assignment brief.

## Per-page usage

| Page source | Remote occurrences | Distinct URLs | `<img>` tags | Hidden paths |
| --- | ---: | ---: | ---: | ---: |
| `bounce_about_us` | 4 | 4 | 4 | 0 |
| `bounce_article_details` | 28 | 16 | 7 | 21 |
| `bounce_basketball_tournament_sports_experience` | 17 | 13 | 17 | 0 |
| `bounce_blog` | 10 | 10 | 10 | 0 |
| `bounce_contact` | 2 | 2 | 2 | 0 |
| `bounce_event_details` | 3 | 3 | 3 | 0 |
| `bounce_events_tournaments` | 8 | 8 | 8 | 0 |
| `bounce_portfolio` | 10 | 10 | 10 | 0 |
| `bounce_services` | 4 | 4 | 4 | 0 |
| `bounce_shop` | 14 | 14 | 14 | 0 |

## How to use this report

1. Download each URL below.
2. Save the downloaded file to the listed destination, e.g. `assets/images/about_hero_huddle.jpg`.
3. If your browser saves an extensionless file, rename it to the listed `.jpg` filename.
4. The “Source name” field says whether the filename came from hidden source metadata or was derived from the visible `alt`/product text.

---

## U01 — `about_hero_huddle.jpg`

- Destination: `assets/images/about_hero_huddle.jpg`
- Source name: hidden metadata `../../images/about_hero_huddle.jpg`
- Locations:
  - `design-source/bounce_about_us/code.html:217` — `<img src>`
  - `design-source/bounce_article_details/code.html:552` — JS `articles['rooftop-to-finals'].inlineImg`
  - `design-source/bounce_article_details/code.html:620` — JS `articles['pacific-rim-5v5'].inlineImg`
  - `design-source/bounce_portfolio/code.html:361` — `<img src>`
- URL:

```text
https://lh3.googleusercontent.com/aida/ALJJyrCA5gQsB9xV5IdidMGzpIMWH1gGj1eTYjwlm40s-mS7Z8qpalbjBbGtKhtyJh36XhqkFqzbhWL_Z5rp07CZRTOfBxJrz_bTl8tMjBCtaXtPlQJ6fGY35dKXWTAUea2PaBXzXjLbXCrIc7tL2e5lMsW_yESUJFTPFaC_V7ax84OpTlM87bCJxepag_acXeyCyQo6RjVvYvQwKxtA9S80IevtmBAGCqRMNOqOT2NKYSd3DnH7_6HC-IcQ4KmV
```

## U02 — `about_community_court.jpg`

- Destination: `assets/images/about_community_court.jpg`
- Source name: hidden metadata `../../images/about_community_court.jpg`
- Locations:
  - `design-source/bounce_about_us/code.html:274` — `<img src>`
  - `design-source/bounce_article_details/code.html:581` — JS `articles['rebuilding-city-courts'].cover`
  - `design-source/bounce_blog/code.html:388` — `<img src>`
  - `design-source/bounce_events_tournaments/code.html:386` — `<img src>`
  - `design-source/bounce_portfolio/code.html:335` — `<img src>`
- URL:

```text
https://lh3.googleusercontent.com/aida/ALJJyrApCGwsbauQyQjkOtldLMDTRGUGyr97GANx_1gJplRXu_KOoUo-o28_RsCANiwBpe1_8TvIC4Hl27gNsliq9gcU5JgMS2mfjRb9Bx-P48_BSPRL5kfAHm6DjOxu5uZAynsym5mlS39kNE6diPe59rJTEusi81oOuCvuxOHDunvHHJU0X3G8HSPxxyWXenmLCjtkAB2clY9pIUZWQA0TLdRYxVSUv3UZs-LG3AIu_TCaYt6vbJKN05i2C2dXEL7Mrg
```

## U03 — `showcase_basketball_sky.jpg`

- Destination: `assets/images/showcase_basketball_sky.jpg`
- Source name: hidden metadata `../../images/showcase_basketball_sky.jpg`
- Locations:
  - `design-source/bounce_about_us/code.html:321` — `<img src>`
  - `design-source/bounce_article_details/code.html:598` — JS `articles['two-balls-one-rhythm'].cover`
  - `design-source/bounce_basketball_tournament_sports_experience/code.html:494` — `<img src>`
  - `design-source/bounce_blog/code.html:416` — `<img src>`
- URL:

```text
https://lh3.googleusercontent.com/aida/ALJJyrBq4_F3-pFcqgcGm-RiO-K3iEWxJpG6ny6mnJtDYqVxg0as6qEwvVkk-Nk_aSq0sMQ3OmBq2C8B-FyPAzwiOhxwugALxkdhHsDmX-mGNsOPQh8RnAe7ibypvKBjij9iFCCoYIqkMf1RY3_ODNt_7QjsbLiCrJX3s-Gz-vDFrbuy17UHy3v9_dFUz1ydTEK4hMiPz886Iivg-IXB6QPBnqJ6YTikn_5crFQV4nTJZ001_T7MCjYJ52VLV2OKRSgItRnQ
```

## U04 — `footer_hoop_city.jpg`

- Destination: `assets/images/footer_hoop_city.jpg`
- Source name: hidden metadata `../../images/footer_hoop_city.jpg`
- Locations:
  - `design-source/bounce_about_us/code.html:418` — `<img src>`
  - `design-source/bounce_article_details/code.html:467` — `<img src>`
  - `design-source/bounce_article_details/code.html:586` — JS `articles['rebuilding-city-courts'].inlineImg`
  - `design-source/bounce_basketball_tournament_sports_experience/code.html:729` — `<img src>`
  - `design-source/bounce_blog/code.html:565` — `<img src>`
  - `design-source/bounce_contact/code.html:507` — `<img src>`
  - `design-source/bounce_event_details/code.html:450` — `<img src>`
  - `design-source/bounce_events_tournaments/code.html:485` — `<img src>`
  - `design-source/bounce_portfolio/code.html:493` — `<img src>`
  - `design-source/bounce_services/code.html:506` — `<img src>`
  - `design-source/bounce_shop/code.html:595` — `<img src>`
- URL:

```text
https://lh3.googleusercontent.com/aida/ALJJyrCzgDXxxybjk3SZHIJqKgZumlYnj15_b92PTur2R1xzT78XG7hXNwooVtPXRvGDg1bQ4wEowTmii3Qh5kbpeaKexYDNKbJLhJODpc7ghikBT_XLOMiD4B6wpegVSJf34FUPUJgTRzMRCDfi3mIAYGt-zduXGwOZBiF9w_J7KhT7QfEephwlPZDa0Q81UUa5A8L6jqdzqD7Gp7ut7Wc2_bz2opQo5R2u67c9JKmCRerU8Fij_K18KA9VKyI
```

## U05 — `avatar_player_1.jpg`

- Destination: `assets/images/avatar_player_1.jpg`
- Source name: hidden metadata `../../images/avatar_player_1.jpg`
- Locations:
  - `design-source/bounce_article_details/code.html:224` — `<img id="article-avatar" src>`
  - `design-source/bounce_article_details/code.html:512` — JS `articles['under-the-floodlights'].avatar`
  - `design-source/bounce_article_details/code.html:563` — JS `articles['downtown-dunk-preview'].avatar`
  - `design-source/bounce_article_details/code.html:614` — JS `articles['pacific-rim-5v5'].avatar`
  - `design-source/bounce_basketball_tournament_sports_experience/code.html:306` — `<img src>`
  - `design-source/bounce_basketball_tournament_sports_experience/code.html:628` — `<img src>`
  - `design-source/bounce_blog/code.html:252` — `<img src>`
- URL:

```text
https://lh3.googleusercontent.com/aida/ALJJyrCpjANRt4Z364U6WFAj6ygV_5q2FGb0WwVqGYDyYiwHWz7D135bgnjdsywm0A9dDOIlMSFHBGfWIYZfE0G0lho2TzdJx7HkIWVCENrMoqiiJ-Q-y4STFeS0rZIb4sX94hnZeRqb2CjPQPCbT1vv-ZUvTnDWXfB2mGVCx8P72zjq0epcE-uuRwiM7LSULXPolGzvSEYIz1bf7qgVw1x5kVCD_oK1mTta-EOR5YDVbC9rT3ddIMixdb0FXg
```

## U06 — `blog_featured_culture.jpg`

- Destination: `assets/images/blog_featured_culture.jpg`
- Source name: hidden metadata `../../images/blog_featured_culture.jpg`
- Locations:
  - `design-source/bounce_article_details/code.html:234` — `<img id="article-cover" src>`
  - `design-source/bounce_article_details/code.html:513` — JS `articles['under-the-floodlights'].cover`
  - `design-source/bounce_blog/code.html:230` — `<img src>`
- URL:

```text
https://lh3.googleusercontent.com/aida/ALJJyrBbWqgq9VPt3wl2oQX1Y_H6x7cZC5ioEM3E__WNHv6Qo_1uiLIIdYEjL7pZqqNehGWx9TAr2EUH_yvksggZfaJN-9PyhlgY0jJCFLzaVoEPbhfCEqWABDR_AAKkUuFj8uSr6u3ZVXgsk_dX7j2ZIjSVOaHoMkDw0D_RYvErc1AzNhR6gQ3KLfoqJfJE0fI5ypMkBPApJXqU_ZdNgMjimZVgB6Aicq72Ub0o3cbChuxn4pPu-Z3M1HJPXjH49DtkdA
```

## U07 — `event_3v3_street.jpg`

- Destination: `assets/images/event_3v3_street.jpg`
- Source name: hidden metadata `../../images/event_3v3_street.jpg`
- Locations:
  - `design-source/bounce_article_details/code.html:270` — `<img id="article-inline-img" src>`
  - `design-source/bounce_article_details/code.html:518` — JS `articles['under-the-floodlights'].inlineImg`
  - `design-source/bounce_events_tournaments/code.html:298` — `<img src>`
  - `design-source/bounce_portfolio/code.html:286` — `<img src>`
- URL:

```text
https://lh3.googleusercontent.com/aida/ALJJyrDSWOjreCYUIlyNpqVUbGFM1_-Ohc4IvKeT5PmyYIvCc0jUGA-GUjq-E1WIeYDY-pzO0eiVo3S3EqB_MpDJ_9Xg58BBPZY4Cmb_zX30muJBa076Q2tBsi8oEHAof9qMLXn2HhEL-cbc5Gf4t-DbCODj0MnTwYl1L1uh_i28zlpH4X9WEq8DMrcBAOki3moDH61LqN2o_iGHzg3Oiy1B6p75eHUicg-pu8mELUjLQJ3anDS_QLaR2UD2bA
```

## U08 — `blog_training_drills.jpg`

- Destination: `assets/images/blog_training_drills.jpg`
- Source name: hidden metadata `../../images/blog_training_drills.jpg`
- Locations:
  - `design-source/bounce_article_details/code.html:350` — `<img src>`
  - `design-source/bounce_article_details/code.html:530` — JS `articles['first-step-blueprint'].cover`
  - `design-source/bounce_blog/code.html:304` — `<img src>`
- URL:

```text
https://lh3.googleusercontent.com/aida/ALJJyrACFXEaCWVz9URMz43E4kGr6yv2Y8j-rSyjKpKv6N9_FG6wjZJdppjGmdyl583KnXm4i7VE1i9qNkuJSIC7JAWZmpge6OKqD3jUQ4cOV_LIFLJ45fMhEg600MDE4WoPxTiqe5xmjISl313BJVCvmDUw04am62mLIj0Rf5Bog1qTcfeoYyBXLJ_1TIHo07O7LKpir-s-aGsCINxS1U5EIBmbRLWC3kVgiaSA70ehb-9AUWn9WoR9GikuNCFDu7hD
```

## U09 — `blog_player_portrait.jpg`

- Destination: `assets/images/blog_player_portrait.jpg`
- Source name: hidden metadata `../../images/blog_player_portrait.jpg`
- Locations:
  - `design-source/bounce_article_details/code.html:368` — `<img src>`
  - `design-source/bounce_article_details/code.html:547` — JS `articles['rooftop-to-finals'].cover`
  - `design-source/bounce_blog/code.html:332` — `<img src>`
- URL:

```text
https://lh3.googleusercontent.com/aida/ALJJyrAnDJNLGTr3EIt8ifMPXAT45_OOyDz2cpZM2w5PGbDf1eQi2_C94dPJQ0pqWkFBDIwhQ_xO6naMc4pKYVCD0rp2xcCoZBgTZcAwzBtcTWP9uKpWIl2i8RBhVt1mseP5C5urIUpscAWMcJLCUwHVgAyOHENLWhNCejR250C4wW9TBIGm6gExbZ7Pxruo_iHyQLWIWbqCmIwAtAWpvaFM2KODFq_DHuffGemIbpDJFg_4BzQaj2IAvyzPzfoajMUs
```

## U10 — `featured_event_dunk.jpg`

- Destination: `assets/images/featured_event_dunk.jpg`
- Source name: hidden metadata `../../images/featured_event_dunk.jpg`
- Locations:
  - `design-source/bounce_article_details/code.html:386` — `<img src>`
  - `design-source/bounce_article_details/code.html:564` — JS `articles['downtown-dunk-preview'].cover`
  - `design-source/bounce_basketball_tournament_sports_experience/code.html:370` — `<img src>`
  - `design-source/bounce_blog/code.html:360` — `<img src>`
  - `design-source/bounce_event_details/code.html:225` — `<img src>`
  - `design-source/bounce_events_tournaments/code.html:276` — `<img src>`
  - `design-source/bounce_portfolio/code.html:348` — `<img src>`
- URL:

```text
https://lh3.googleusercontent.com/aida/ALJJyrCzC5gK4oT5xKOMckW92_YxfutOriW3LC814sHq-BDN_KtA15wVEhRQ5OnswAfKvwYC7351rVfQXZ0jI8E920UMTc1ujoLwG7ocwtwZRuwP04TUsDwOnnmcNm_TpoaH6z-qnXdq2mxLtZsRRW3fL5saVAks9PCtWeKhHY5XzA0J57peWn9AnX0JBEmXSzTPZTCEUQk4m0o4OdJzRIDdQjn2hIlS6VBgLazltJL67fNqDXA4muapKWoEUYDt5A
```

## U11 — `avatar_player_2.jpg`

- Destination: `assets/images/avatar_player_2.jpg`
- Source name: hidden metadata `../../images/avatar_player_2.jpg`
- Locations:
  - `design-source/bounce_article_details/code.html:529` — JS `articles['first-step-blueprint'].avatar`
  - `design-source/bounce_article_details/code.html:597` — JS `articles['two-balls-one-rhythm'].avatar`
  - `design-source/bounce_basketball_tournament_sports_experience/code.html:307` — `<img src>`
  - `design-source/bounce_basketball_tournament_sports_experience/code.html:629` — `<img src>`
- URL:

```text
https://lh3.googleusercontent.com/aida/ALJJyrAQaLBRnOtHpT4_kRv4V453qnS_ceoqaq3FNhBkYdiV_jPlygC5Bo_D2V7l3x6KmwhafsHAYGSXC3x6UxTQxkrnlGZFamlv0J5_JT3ozZ9rGUtzRDvlnblEy4s4SzCV_QGI4iYvPGgMFn0vPCoN7KB29AhVtVXHiVE94YzeVRc34HjfytzxMcpHB9GAbJgjvHgPbwLZ2DAOHmIxOTNdTj56xB5xroqaNKaYNLQ9G8qatefnAcKqCf6yJw
```

## U12 — `adventure_court_training.jpg`

- Destination: `assets/images/adventure_court_training.jpg`
- Source name: hidden metadata `../../images/adventure_court_training.jpg`
- Locations:
  - `design-source/bounce_article_details/code.html:535` — JS `articles['first-step-blueprint'].inlineImg`
  - `design-source/bounce_basketball_tournament_sports_experience/code.html:461` — `<img src>`
  - `design-source/bounce_events_tournaments/code.html:342` — `<img src>`
  - `design-source/bounce_portfolio/code.html:305` — `<img src>`
- URL:

```text
https://lh3.googleusercontent.com/aida/ALJJyrDiBtkWWiJtvgrvzHOq5N8PnoyMeyBAN906Z_XxeljSUgvZ2bqgtfxh70WioNSfmZwKWayv6tf77mD8rSd8e4nmZF-StUxu6plHcfjt_iNR9sxT4r3rOzikJ75FO_7lBKM1UW5woKqLyiU4OI49bIxdfoATo8G6spcZ-qRUpAIBaVTLdiyNzjj8eqJraKrFjE5IMj6C5YP8ptyxeCGTIr7pJyPo8KgOc-sEfae9IGCkxg-GWyooznDnsv41FLJRNC22YQ
```

## U13 — `avatar_player_3.jpg`

- Destination: `assets/images/avatar_player_3.jpg`
- Source name: hidden metadata `../../images/avatar_player_3.jpg`
- Locations:
  - `design-source/bounce_article_details/code.html:546` — JS `articles['rooftop-to-finals'].avatar`
  - `design-source/bounce_article_details/code.html:580` — JS `articles['rebuilding-city-courts'].avatar`
  - `design-source/bounce_basketball_tournament_sports_experience/code.html:308` — `<img src>`
  - `design-source/bounce_basketball_tournament_sports_experience/code.html:630` — `<img src>`
- URL:

```text
https://lh3.googleusercontent.com/aida/ALJJyrCDn_oIC87WNUVcqzqnaKrwhOKiildo6wPC1RWBup4v6ILEViNlEWtk6BC0Z2k5gur5kGX2llKl8OnTgbtwj3C3aaPGJNz9y3cNQfMAkoKg6JSjPQVPFKiW7bRhppQRc9pZTZelukIyZlWlkhbR2W9xGTPJeHP2zeCMPgb-1C__xm-h2pHd5jBDBghlfirOIYEp4G7nCh7u-bIbPnYn47hft7QO4UNE66cj8-S4CKUlPlqXz1QMku3_KA
```

## U14 — `events_hero_arena.jpg`

- Destination: `assets/images/events_hero_arena.jpg`
- Source name: hidden metadata `../../images/events_hero_arena.jpg`
- Locations:
  - `design-source/bounce_article_details/code.html:569` — JS `articles['downtown-dunk-preview'].inlineImg`
  - `design-source/bounce_events_tournaments/code.html:219` — `<img src>`
  - `design-source/bounce_portfolio/code.html:231` — `<img src>`
- URL:

```text
https://lh3.googleusercontent.com/aida/ALJJyrB9g5V40GTp-iZZyHEoL3wgj0yCdRQm6uxB6x443xLudTD3vtY7RoxIASY4kP96YCU_qsWYHFdNDqj-qfJ6h1eRXO5T5DhzyL7IA1ozmC-JVs_j3sv0Y5P4RWHu1mXB3EH_9CHl-CzpVNMqeAeDWGTyy8QLo5ohmCif81cf5lDeXM19j2n7PQOvP5o4JDLPun5Yt7zwZ5rijg8xMGON8mTHc4DvHb7HHBXArxogjxIXNGXZfDv73Rtmrhs
```

## U15 — `shop_hero_lifestyle.jpg`

- Destination: `assets/images/shop_hero_lifestyle.jpg`
- Source name: hidden metadata `../../images/shop_hero_lifestyle.jpg`
- Locations:
  - `design-source/bounce_article_details/code.html:603` — JS `articles['two-balls-one-rhythm'].inlineImg`
- URL:

```text
https://lh3.googleusercontent.com/aida/ALJJyrD6lY0hh3RIJSmQGhvEHkirXgRfQptE7Dd6XLPvcFhdqYFtI7eY3aRIYB1yxuDNbTDcXQ4bTIXEB1_RDOdcJBIzYbDQ0rXgt1hRXLly9P61K8hi_PlxgMo9UQYlLAtcVFrL5YZLdRbcaCQriPS0z5W86zu58c76tbwTHwtnGMTXYheeLP5NQRZk5VcdieAYuCLd5rzi5FkHWomU7wlQ7Mhqj55V7DSIKUINxdbTTh4p3BhfueQFbN2ueFQw6Jk
```

## U16 — `event_5v5_indoor.jpg`

- Destination: `assets/images/event_5v5_indoor.jpg`
- Source name: hidden metadata `../../images/event_5v5_indoor.jpg`
- Locations:
  - `design-source/bounce_article_details/code.html:615` — JS `articles['pacific-rim-5v5'].cover`
  - `design-source/bounce_blog/code.html:444` — `<img src>`
  - `design-source/bounce_events_tournaments/code.html:320` — `<img src>`
  - `design-source/bounce_portfolio/code.html:322` — `<img src>`
  - `design-source/bounce_services/code.html:233` — `<img src>`
- URL:

```text
https://lh3.googleusercontent.com/aida/ALJJyrDagCwvm0_ULhVFT4-Plf14_r7zWyaqp7nek1Prz-8wnu12sDSkmhj1zgsWfk1qdCepRc9j_cm1B0HH2qc0NafLjH46qUf53WjInljfthzQ-zCr6b6c1O7OHgZKgDwO_KSiQovmjaojFMyR_k4RXWfTYGZV_MCysmOblgBXJUPxjx9RWUUBfXw5v9yG5S2YuitqKJdFKFzu1jOvislvcuBRysvbFbNk_fcxH3Gk_pEZbZderrw_g8tnH-M
```

## U17 — `tournament_taped_fingers_ball.jpg`

- Destination: `assets/images/tournament_taped_fingers_ball.jpg`
- Source name: derived from visible alt text
- Locations:
  - `design-source/bounce_basketball_tournament_sports_experience/code.html:222` — `<img src>`
- URL:

```text
https://lh3.googleusercontent.com/aida/ALJJyrBAwoDzekIRCkXPV-jH4shKiYyiOnAqNgDlOFmFy2QyJrypdVjc2sbpIuvdm1zp1VuDObv-axHX5EbhbvN8HTk5QfQ1hKTPjvOGnbtjzmsn1RQ0rIUIKX8BTk8UFJuNzReJRFGe0ydm6l2eEL6_9KjUs1YfaJ27FFm8df9PO-MFHI1C51WbeJRN8F_dac2ztVCRgkzPMWsQay_jSIx1NB8sntIiEDKdJaKwbcISiHT11pe21QQPKcq27HZ2vhNW
```

## U18 — `tournament_two_balls_sky.jpg`

- Destination: `assets/images/tournament_two_balls_sky.jpg`
- Source name: derived from visible alt text
- Locations:
  - `design-source/bounce_basketball_tournament_sports_experience/code.html:228` — `<img src>`
  - `design-source/bounce_basketball_tournament_sports_experience/code.html:767` — `<img src>`
- URL:

```text
https://lh3.googleusercontent.com/aida/ALJJyrAgdlUzXfEEeCM9APjLG1yEnX14TB_8d1M97JbRlhhVh-v_BToehv-Ovo9L5TIWETBiSYIYv3vd5LAVyormMT1EiCTNtmBM1tviK0osanOSI_GIpUkK7AgIwjMVJmdRL5PwdO8f1HEVP3l5pv0Pes9UFNUc_BxADmzy_flil6upjur9hs6sLq0VpU9JbP4o6egjvI3VN_UkYk0JJvgQaar7rcBzroYK3JNYdbkZeuY3rdVpUTAb7j2LvoM
```

## U19 — `tournament_ribbed_glass_ball.jpg`

- Destination: `assets/images/tournament_ribbed_glass_ball.jpg`
- Source name: derived from visible alt text
- Locations:
  - `design-source/bounce_basketball_tournament_sports_experience/code.html:251` — `<img src>`
- URL:

```text
https://lh3.googleusercontent.com/aida/ALJJyrCruFRipdZr7kTdApBOZphWoBOKs7J5wkfb3uRQiikb3Cf-qq0SRBgfAV148uG7YsT1560CfHTV1KBx6atFsdW8vU3xHWCA1iNM0zRzbypWFF8Z2xbYnQV0xLG2Zu8dnDcazpnTJcT5oSTdJiW8XrnCkmtSPzA1ha6L9PG47tGSHWYqIkA7trrEO5NV9oKrY8mZLywxAE9xuf7_a4Vy6fenJBCpvb9INoUIxc5P5PRA6AZRPkdWtClxB9uf4C4-
```

## U20 — `court_terracotta_ball.jpg`

- Destination: `assets/images/court_terracotta_ball.jpg`
- Source name: derived from visible alt text
- Locations:
  - `design-source/bounce_basketball_tournament_sports_experience/code.html:413` — `<img src>`
  - `design-source/bounce_event_details/code.html:326` — `<img src>`
  - `design-source/bounce_events_tournaments/code.html:364` — `<img src>`
- URL:

```text
https://lh3.googleusercontent.com/aida/ALJJyrByvGysaA1AGoGTYRfVztJw0o9vsfQAFiMAcRkiTkxTZobaGgr_hh2N1YLMFJkng4KL06LhUI1wuvkCK68XrXBqBKpSQskz63Nj0zKgG14mJgsWcBo2McCD2TwG2S9xBB_ecLRDbhCOVlO1y5SF9gCK5NTUwv8ugI2EFcV2zSxafT8zH5IYewsbUZ0vZl9BRonAfqDVobPV3xEKzYKXc_72Ywk-Xnvfxo-UWizSSw85YHGeNe7oie-WyCNdz6YulJJL
```

## U21 — `football_turf.jpg`

- Destination: `assets/images/football_turf.jpg`
- Source name: derived from visible alt text
- Locations:
  - `design-source/bounce_basketball_tournament_sports_experience/code.html:454` — `<img src>`
- URL:

```text
https://lh3.googleusercontent.com/aida/ALJJyrAAQbiww7nh0l2rWki-QoGwGHKGSL2pUKX-3WcNh5fPc-33PfCqRH_S0biyfPVGMHehoNAAHWhHS8e8thkuVy5FG0esFt7HSz9eGdofZcvowwvsTEgi-dHTqz7N9MfiBzAXrGQ8fPoKl73-8TC726zCAm55fACJou8q8r9ctS6C3B84Rb8BweeKZTCFYgnFp1KM8swP9SteMg931xMlhryg4zXj60DZ0w9F-OTBAFdCCx1oWNJDyn1xPRBws4gLdJc
```

## U22 — `minimal_backboard_court.jpg`

- Destination: `assets/images/minimal_backboard_court.jpg`
- Source name: derived from visible alt text
- Locations:
  - `design-source/bounce_basketball_tournament_sports_experience/code.html:623` — `<img src>`
- URL:

```text
https://lh3.googleusercontent.com/aida/ALJJyrAg0_G55Hi_IwgNqYDjyjLl1FirR-JnJX0IyOpAd0bxs2OYuvGOPeZ8tAaTtM2bvuxMEhpG6ygQbg3KDo1TUGDk3drU3mz2vkdJk5kd8Se8J2i8s6BANmtYL7oYtXUOxiJ28fIWys2j2X522sa4kcl48jb5GSd6YdDUeSTKdlkEvnd_3H4w0nRIHYKJJYNC_D1zdteMg8xSmzxGPLnhu8y9qrGP0j4PD_C5EEpgAhyOyG-Kk6rSNS_o
```

## U23 — `blog_lacing_sneakers.jpg`

- Destination: `assets/images/blog_lacing_sneakers.jpg`
- Source name: derived from visible alt text
- Locations:
  - `design-source/bounce_blog/code.html:217` — `<img src>`
- URL:

```text
https://lh3.googleusercontent.com/aida/ALJJyrBGKHolxvSVwGjqNed45LL4EaeFcvV6JGZaAScgxZLR1PUvdyN3nkYAOndeF72DYa0Y2y0Fy3DWs6LO5ZTcM7BHU41iRIC77AWbjb7lObpdRkvc7UvwVCsHDPJIndrn9HBQExOvKtU30DbAywQ4p5-LuG8PKDhZaKRF-d2OyhVGwfjWIrExreKESyYwz51ANmLPPewdgMVDCgGC0-gJFdoB5fhc7QiWJ8RaFFxty_c7jezmN1ueU_VtaZBk
```

## U24 — `contact_aerial_court.jpg`

- Destination: `assets/images/contact_aerial_court.jpg`
- Source name: derived from visible alt text
- Locations:
  - `design-source/bounce_contact/code.html:282` — `<img src>`
- URL:

```text
https://lh3.googleusercontent.com/aida/ALJJyrCcWRIbgL9Hd-IQOyITKiPHrW8R7OjztVWMLhcQxzjqnnTP9tbz0TSomUuYwaav0g5ezOB7gCK35Ok6DQE7IOijFuJLo2MZFbwEK6oJTs3olWPSDyKdUl62mxtGM-5NWlUvz-xSZlx-Mdxn_9lH9TkE9FTZFKussELkcK8B0EY_dtwN7s4mjPIJzJMrfExE-8RTZkHCR_5jCE-iAXdKLvYkl9vWyzxGH2PjZx6o5oFi8kKjRk_i1Wt3WkBX4GtA
```

## U25 — `portfolio_dusk_streetball.jpg`

- Destination: `assets/images/portfolio_dusk_streetball.jpg`
- Source name: derived from visible alt text
- Locations:
  - `design-source/bounce_portfolio/code.html:218` — `<img src>`
- URL:

```text
https://lh3.googleusercontent.com/aida/ALJJyrBus0hYX91IZZ7urIIj4uxa68sr-C3tIZcM-fk3385RO0YrubKr_J3XXVJvqxDlnBz7o0LxEpFsvDUOS8Y725zmV8h5F_pR-qLPiEpBJ0GuaI_FQOiOASdx9oJ5bpYJWk3WHUlrt9SgXCe4d7MYAE-aG6WmcIOETOmjlf4yo34MMauiyfyGCMo01LXDHnHgpTFQY1KYRQnUIjOVdu_xV8ezXXVu30lCXQyV1ClC7Z-PmIrI2JaokPh82-GICmGOhNwyIKc6gg
```

## U26 — `team_uniforms.jpg`

- Destination: `assets/images/team_uniforms.jpg`
- Source name: derived from visible alt text
- Locations:
  - `design-source/bounce_portfolio/code.html:380` — `<img src>`
  - `design-source/bounce_services/code.html:276` — `<img src>`
  - `design-source/bounce_shop/code.html:527` — `<img src>`
- URL:

```text
https://lh3.googleusercontent.com/aida/ALJJyrBjzShCt67-JfCtIUMSHiVtAH4j-lMpGL7DXAnA0lAKgmZIw8amgY21y1h7NlsdVLn9vaP19aOs_QZeHKS3C_R6ctS_QqdWb9WtP874Ko8TYRgLrGWvvdcC5MEZoVpYeabMnoi9Bl6xpf0xokmQtlCVygEqBtVY3XEctN15XhQr7-p9X3S5jCiAyVGy1DPZ1L1WzUbu0Pv-TtYlVdlZaK8kSeqbhf42ydfBZFV_949vIURjLHuFM_yBs6D2QWvP
```

## U27 — `services_tournament_warmup.jpg`

- Destination: `assets/images/services_tournament_warmup.jpg`
- Source name: derived from visible alt text
- Locations:
  - `design-source/bounce_services/code.html:218` — `<img src>`
- URL:

```text
https://lh3.googleusercontent.com/aida/ALJJyrCYWHpnRSGfw3RzyCmsLuglyQSD7Kws0xTyzFAi3ihw9AoF5p-g-RkiGemw-O6nfOEbCHR4s-Lc9uWGr9lCEAJV3NYiRAGLOQA5p8V_W4djw6ksfqSiyL4QbOzfGNwk5AbeRA4uEheLhxlXKRVIJWoJAEDoL2ilGGX8uH3bNwCq9bkHTm6hYVd1f5KuGUNA5FzZLe9IuCK2jPoZ-5IWL8dAv7Yp33I7fUHeMRkrHzWwucHD3wabsTljYuT3hxc-y52G
```

## U28 — `product_mesh_jersey.jpg`

- Destination: `assets/images/product_mesh_jersey.jpg`
- Source name: derived from product alt text (`BOUNCE Reversible Mesh Jersey`)
- Locations:
  - `design-source/bounce_shop/code.html:251` — `<img src>`
- URL:

```text
https://lh3.googleusercontent.com/aida/ALJJyrCDgKp9jYTBr-3xCdqMl-seb4Z7DUm8NGkAzeBCPE9U0Cob3HfPhfolThEuwpPK5C3gVF1Jy9KAgfvabi38R12JXaRcncWx1ngPLN-ilRmOaYJltCvdW7uS8Y5-SnWiTyxPYoKm0BQQEZq0cfBkE3fXjIMmPbVJewPgD_D1J4IluzfumE13zqv40gNmhBvA6lqpCCwgUi_p_S3kvRaIrzogSGVv0uYL_LlexcprEl9gvFS_lImxBUhfGOHkzDdwCw
```

## U29 — `product_game_ball.jpg`

- Destination: `assets/images/product_game_ball.jpg`
- Source name: derived from product alt text (`BOUNCE Pro Leather Game Ball`)
- Locations:
  - `design-source/bounce_shop/code.html:272` — `<img src>`
- URL:

```text
https://lh3.googleusercontent.com/aida/ALJJyrA79WXeaieFPn2SQqQ2mat3G5ndp6H_WaDQPAJHG0aWQewkv-2LFdMSOOw0AkQ-jJEBiMUTmyeSIsEegyzRjcWKVEJ7Z3YDy3EPVE4clVV5GX5u_NwGB1h_wzUVk_UWoOu-TpA-KtE3x-wPOORr2uvS7b21Y9X4RbTuOmXmo4ziOxNBER215qk52Vw5g-4fIlwKGI7yp8Xkidig0Um5_R2dQb4X7PHZ8Y8euTS2nuuBfR6BqzZJS1gg-g
```

## U30 — `product_hoodie.jpg`

- Destination: `assets/images/product_hoodie.jpg`
- Source name: derived from product alt text (`BOUNCE Heavyweight Court Hoodie`)
- Locations:
  - `design-source/bounce_shop/code.html:293` — `<img src>`
- URL:

```text
https://lh3.googleusercontent.com/aida/ALJJyrAu3CeaIOKAWy9MgOpnfdJI-yLUi4AHZRf5Kc6p5Vpjj5yskzyrspHM4sebp__UWUqitRJJzppSl_4H0wVzh6Wbb4ht_XhmIwjRPHzB4yMyS0Ya0ACxz-z88_FjKdEBcxgmdPHCytd8DcvC-fKdpYDmnwqVnduTNYI3q4JTNHtFhbZLZUoZyD8bY0tKYxlOqcm17k8u32F2TJOn5dpWA629ng08QAabaXrXy9NyALKMMUv5x78lPl5NQ7D8DYSeMeol
```

## U31 — `product_duffel_bag.jpg`

- Destination: `assets/images/product_duffel_bag.jpg`
- Source name: derived from product alt text (`BOUNCE Ballistic Court Duffel Bag`)
- Locations:
  - `design-source/bounce_shop/code.html:314` — `<img src>`
- URL:

```text
https://lh3.googleusercontent.com/aida/ALJJyrDYjFcqPgac-qSbCxaw_64wVnkvIFTWJHi12GLjptoVMpcheUWhiILQOXa2Lm1P_im4LPdD9xAH4RNl_RBJ3fJMiQ61XFExkjeCV99q19n7T72JGS6RRAUopRNxn9xW0CwdI1hBoOD0YC4dITliUKqRgka_RoaQPtextGPvGA6pyvdOjqPVi6Xye6MkTnW2UTPlHZqHW8l6iBs7lquasKiUTJV9daKqSy64WLMb9gC4NMb5pBNRlbNvUharrw
```

## U32 — `product_team_uniform_kit.jpg`

- Destination: `assets/images/product_team_uniform_kit.jpg`
- Source name: derived from product alt text (`BOUNCE 5v5 Team Uniform Kit`)
- Locations:
  - `design-source/bounce_shop/code.html:335` — `<img src>`
- URL:

```text
https://lh3.googleusercontent.com/aida/ALJJyrBhabK3uTUX1R_jpNtVIOr-bYZAKtSj5iy9BHmYyoR4ZcE9wr3AIKpX6GPrRSE7THSPFQLpN1ZeTtSkix-c3H2L9p7ti1mOi9cywrnDELu6tHwWMqIyNzrzzU6-aEPKMmKXSO0OH0ueGa4Q1W-svVvcpcCUP5MlCRjZqd89Qc2-1p0ca_8xFCkLwmzVqoxVMgNPqjep77K_rkiTSBESJsdONqvPhREj371tUm6L-6JBN0mBeE6ie9Mt9ERwE3w
```

## U33 — `product_away_jersey.jpg`

- Destination: `assets/images/product_away_jersey.jpg`
- Source name: derived from product alt text (`BOUNCE Away Mesh Jersey`)
- Locations:
  - `design-source/bounce_shop/code.html:356` — `<img src>`
- URL:

```text
https://lh3.googleusercontent.com/aida/ALJJyrB1nbyBImqbox1bssb-R0SeIA24hp-E8f04BZsGHmsPSgQMHNWjzTMTuPxbJ7ur_CYsf6Uc47Mk7q7HKy4IZWErMGUNmrIjgx4SmlNBLtbelVjVF5PT_S-Ttnf33uwa3NkKw-Rc1Xj6wfzIZ9ptQuPeKBHRPFlFA-oD2QNT7pKp88kufmjdo4fS8uXWioLLvv-f9VAPKU9A9QutvRbt_g5nYJM3mjwfFVXKrVLOMyQYBQvSSDb6dBo6oYqi2ucI
```

## U34 — `product_mesh_shorts.jpg`

- Destination: `assets/images/product_mesh_shorts.jpg`
- Source name: derived from product alt text (`BOUNCE Pro Court Mesh Shorts`)
- Locations:
  - `design-source/bounce_shop/code.html:377` — `<img src>`
- URL:

```text
https://lh3.googleusercontent.com/aida/ALJJyrAnXMxCdW6hc8XNX1QV7bM0VcdFXxFIZrdV-zKnFkTNI3NfwcyZGF9un5UYq7MQzMA2vP4yHNHmgyrGAg--nw5pYVKuLCicGZWtM8_I0HUF6vXm5kE5-HdQulCZllQDbSIJWaqV_qApZ4vUmqA4cLrh9oeK-brlhz_DldXz0nPBUVCtzGkfLC94xSFnyAyxxM_frWB-CodSb7mtr_kH1bD69WR8RBHkfj0b_OiolnCRpsjhAyPZ20zbVpWkSQ
```

## U35 — `product_shooting_tee.jpg`

- Destination: `assets/images/product_shooting_tee.jpg`
- Source name: derived from product alt text (`BOUNCE Warm-Up Shooting Tee`)
- Locations:
  - `design-source/bounce_shop/code.html:398` — `<img src>`
- URL:

```text
https://lh3.googleusercontent.com/aida/ALJJyrAQK98kYv-5mlW9KYA620KmInPtZMFLoJ-fkA6BFfG3Wk0aJ1u_n4ZGXvVZnEWWpk_tkgfb1_tgJXbitcpdBDwtvS9KutBx6U5ae5qXm4JqxqONE71RBZqZJkmfyliu70lSumfhnB8MH99U6hI9x4ga5Y4f5Weg6PpmrJ3GxuCxyP8-falNiIvA6uejpeG47Q5J9fEKVYdO6pjLq2sKDDOMO6AuZTdHsnIe6YeKvTufzdcbx4M1BbklDZabTaKC
```

## U36 — `product_crewneck.jpg`

- Destination: `assets/images/product_crewneck.jpg`
- Source name: derived from product alt text (`BOUNCE Fleece Court Crewneck`)
- Locations:
  - `design-source/bounce_shop/code.html:419` — `<img src>`
- URL:

```text
https://lh3.googleusercontent.com/aida/ALJJyrDVzKcdWZFGzK6Knw0Z7lue5xwoOcsmMeIizMeJzyoDb_IcJAFzudy_q82WxffSgRXkUgW_2jXF4c3QWf4dwqmexV9iij0SFZm4q5lz-BPZsD_9wbplGW-7Pcg8LrcEbPPImP7EtKEi7oLE00DULb-CVxcFmDpH1HxTAjP1DCsZpuxTau8qaVlicxXVxBuAcBt-PdGGac00LIdTy-8Kq-BYRsNo5NKDHDKi7vz9oqgJDLmaxOFciMjE0oAKQhQ
```

## U37 — `product_crew_socks.jpg`

- Destination: `assets/images/product_crew_socks.jpg`
- Source name: derived from product alt text (`BOUNCE Cushioned Crew Socks`)
- Locations:
  - `design-source/bounce_shop/code.html:440` — `<img src>`
- URL:

```text
https://lh3.googleusercontent.com/aida/ALJJyrAUSq0D-mfdcZNs9le8fLB48vBBgWNXsNY4Lb69kn46KWNl5kT2btTVMeVirqRA-kiKM9J8GiPD50asNaz_CK_GsYeadt64ILdGDTkFjdzJDVfGCdKgxPkE_qy9AmdZ3MpBwbJA3uM_5dP_D0hzYourXgRYpxB15RmKuiprVb9Q1oh1RiaeJ9ixkVb8qeGsAHXpqbtHVO710OzysqYJQFxPQbib0dXzS3aszeHi1C0qZV3vFY9WO474fQhN
```

## U38 — `product_backpack.jpg`

- Destination: `assets/images/product_backpack.jpg`
- Source name: derived from product alt text (`BOUNCE Court Gear Backpack`)
- Locations:
  - `design-source/bounce_shop/code.html:461` — `<img src>`
- URL:

```text
https://lh3.googleusercontent.com/aida/ALJJyrCZXiy-Vv0G0l_uWH2ZLIv37SIm2la4P6Alk_3QTQrbKTINQ5TImuMXZrBTWC36vsXciskeWO7xe9HX2w_gDJd0JxXL8SnDt_QemGG8SXDoXhNSksGY0hCvd4vB5yo-NweS1Iz5dHUBL5XWMOB8Ou1SaFJww6akYGKhEjIRD8LLnmSV1DVn9PUxyVVJwcwIU4KYQdCHyF8nMJ1bSZfrabS7flzDXxv71HraKuY1alw8N9EXdJOoj9zbx4sl6tUzb4Q
```

## U39 — `product_shooter_kit.jpg`

- Destination: `assets/images/product_shooter_kit.jpg`
- Source name: derived from product alt text (`BOUNCE Shooter Sleeve and Headband Kit`)
- Locations:
  - `design-source/bounce_shop/code.html:482` — `<img src>`
- URL:

```text
https://lh3.googleusercontent.com/aida/ALJJyrAJruFGIh8VEdsgg-P_Ff1ctbdc7X3hUANXySI3CaaMG8XWgj-cSHdNRIBpjPn2dWD9VGSb5hTEe2c-fWxcUAA1QS1DjArw32PFa_rgwBsGFxqJ72rN62oobKDa_Uf1-bqxZn0kAHl9X0GTGwlntSWImZsttpDC3wQyxtARwSbzcArE7sdC25YvhIZKn1zhRC7HmK8c_7V-xiRS9G61h37AByl6pkR0y3AgkUX2vDSGzsZqWQvU3wS9WUzy
```

---

## Hidden original paths from `bounce_article_details/code.html:493`

These are stored in a hidden `data-stitch-original-script` attribute as `hash===path` pairs. They are not fetched by the browser.

| Path | Filename | Occurrences | Hashes |
| --- | --- | ---: | --- |
| `../../images/about_community_court.jpg` | `about_community_court.jpg` | 1 | `c5174404f6073444` |
| `../../images/about_hero_huddle.jpg` | `about_hero_huddle.jpg` | 2 | `b40e7f3743f2e470` |
| `../../images/adventure_court_training.jpg` | `adventure_court_training.jpg` | 1 | `bb6d06d74116fba2` |
| `../../images/avatar_player_1.jpg` | `avatar_player_1.jpg` | 3 | `b3409972dd6d2472` |
| `../../images/avatar_player_2.jpg` | `avatar_player_2.jpg` | 2 | `121d2068936683c3` |
| `../../images/avatar_player_3.jpg` | `avatar_player_3.jpg` | 2 | `c73a0effbf1d7268` |
| `../../images/blog_featured_culture.jpg` | `blog_featured_culture.jpg` | 1 | `4ad82bf4da149388` |
| `../../images/blog_player_portrait.jpg` | `blog_player_portrait.jpg` | 1 | `bcb479d9d93de252` |
| `../../images/blog_training_drills.jpg` | `blog_training_drills.jpg` | 1 | `2c0b287c4c04b55e` |
| `../../images/event_3v3_street.jpg` | `event_3v3_street.jpg` | 1 | `3615e8acc08e8789` |
| `../../images/event_5v5_indoor.jpg` | `event_5v5_indoor.jpg` | 1 | `4c1e88d734a802d1` |
| `../../images/events_hero_arena.jpg` | `events_hero_arena.jpg` | 1 | `41fb09cc4875b416` |
| `../../images/featured_event_dunk.jpg` | `featured_event_dunk.jpg` | 1 | `3196810b5b044c8f` |
| `../../images/footer_hoop_city.jpg` | `footer_hoop_city.jpg` | 1 | `430b8e4c4cf8f86a` |
| `../../images/shop_hero_lifestyle.jpg` | `shop_hero_lifestyle.jpg` | 1 | `4518b53c91161784` |
| `../../images/showcase_basketball_sky.jpg` | `showcase_basketball_sky.jpg` | 1 | `0297c714ed58a5a8` |

## Non-image remote resources found

These are not images and are not part of the manual download list:

- `https://cdn.tailwindcss.com?plugins=forms,container-queries` — Tailwind runtime script.
- `https://fonts.googleapis.com/css2?family=Lexend...Oswald...Red+Hat+Mono...` — font stylesheet.
- `https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined...` — icon-font stylesheet, replaced by Lucide SVGs in the clean structure.
