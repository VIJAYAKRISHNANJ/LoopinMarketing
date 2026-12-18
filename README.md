# Loopin Marketing website

A custom WordPress block theme I built for **Loopin Marketing**, a digital marketing agency in Chennai.

**Live site:** https://loopinmarketing.com

The client runs the whole site from WordPress with no coding: he writes and publishes blog posts, edits page text and images, and reads enquiries, and every change shows on the live site straight away.

## My role

I built this project end to end as the developer:

- Wrote the requirements document (FRD) and a 15-phase build plan with the client
- Designed and coded the custom "Loopin" block theme (no page builder)
- Set up WordPress, hosting, the domain, SSL, email, SEO, security and backups
- Tested on desktop, tablet and phone, and wrote a step-by-step guide for the client

## Pages

- **Home:** hero, services, why choose us, latest blogs, call to action
- **Services:** numbered list of 10 services, each with its own detail page
- **Blogs:** featured newest post, category filter buttons, 3-column grid, page numbers
- **Blog post:** read time, related posts, reading progress bar, table of contents on long posts
- **Contact:** enquiry form, contact details, WhatsApp, Google Maps link
- **Privacy Policy, Terms of Use, 404 page**

## Features

- Dark and gold design with global styles the client can change in the Site Editor
- Every section is a block pattern the client can add, move or remove
- Built-in contact form: saves each enquiry in WordPress, emails it, and blocks spam with a hidden trap field, a time check and a rate limit (no plugin, no puzzle)
- Private "Enquiries" section in wp-admin with an unread count
- First-visit offer popup the client edits in WordPress
- Floating WhatsApp button
- Scroll and hover animations that switch off for "reduce motion" users
- Sticky header, mobile menu, current page shown in gold
- Uploaded images converted to WebP; LiteSpeed Cache; XML-RPC off
- SEO with Rank Math: titles, descriptions, sitemap and business schema on every page

## Tech

| Area | Used |
|---|---|
| CMS | WordPress (block theme, `theme.json`, templates, parts, patterns) |
| Code | PHP, HTML, CSS, vanilla JavaScript |
| Hosting | Hostinger (LiteSpeed), deployed with Git over SSH and WP-CLI |
| Plugins | Rank Math, LiteSpeed Cache, Wordfence, UpdraftPlus, WP Mail SMTP, Table of Contents Plus |

## Folder structure

```
style.css        theme header
theme.json       colours, fonts, sizes, spacing
functions.php    loads everything below
inc/             services, contact form, enquiries, blog helpers, popup, WhatsApp button, performance
patterns/        every page section as a block pattern
templates/       front page, pages, blog list, archive, single post, 404
parts/           header and footer
assets/          CSS and JavaScript
tools/           one-time setup scripts run with WP-CLI on the server
```

## Note

The site content and brand belong to Loopin Marketing. This copy of the theme code is shared with the client's permission as part of my portfolio.

Built by **Vijaya Krishnan J** · [GitHub](https://github.com/VIJAYAKRISHNANJ)
