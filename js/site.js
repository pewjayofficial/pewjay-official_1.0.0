(() => {
  "use strict";

  // Set true to take the site offline for maintenance; set false to bring it online.
  const MAINTENANCE_MODE = false;

  const pages = [
    ["Home", "home.html"],
    ["Events", "events.html"],
    ["News", "news.html"],
    ["Theaters", "theaters.html"],
    ["Social", "social.html"],
    ["Posters", "posters.html"],
    ["Fans", "fans.html"],
    ["Fandom collaboration", "fandom-collaboration.html"],
    ["Timeline", "timeline.html"],
    ["Donation", "donation.html"] 
  ];

  // Edit the featured coming-soon movie here. mode: false = public; true = private.
  const inCinemas = {
    mode: false,
    title: "THE ANGRY BIRDS MOVIE 3",
    releaseDate: "JANUARY 20, 2027",
    venue: "Southwoods Cinemas",
    venueNote: "Megaworld Cinemas",
    poster: "assets/theaters/whats-new-release/angry-birds-movie-3.jpg",
    posterAlt: "The Angry Birds Movie 3 poster"
  };

  // Image and poster folders are grouped by movie for the gallery filters.
  const theatersGallery = [
    {
      id: "trolls",
      name: "TROLLS",
      folder: "trolls",
      images: [1, 2],
      posters: [1, 2, 3, 4, 5, 6]
    },
    {
      id: "elemental",
      name: "ELEMENTAL",
      folder: "elemental",
      images: [1, 2],
      posters: [1, 2]
    },
    {
      id: "angry-birds-movie",
      name: "THE ANGRY BIRDS MOVIE",
      folder: "angry-birds-movie",
      images: [1, 2],
      posters: [1, 2, 3, 4, 5, 6]
    }
  ];

  // Edit the Fans hero content here. mode: false = active; true = not active.
  const fansHero = {
    mode: false,
    updateLabel: "NEW UPDATE",
    subheading: "THIS THEATERS",
    title: "THE ANGRY BIRDS MOVIE 3",
    releaseDate: "DECEMBER 23, 2026",
    image: "assets/fans/bg/fans-hero.jpg",
    imageAlt: "",
    imagePosition: "center 50%",
    indexLabel: "PEWJAY FANDOMS",
    index: "01 / 03",
    button: {
      // false = show the link button; true = private/invisible.
      mode: false,
      label: "WATCH TRAILER",
      href: "https://youtu.be/l6sIINzzdGU?si=K1xjXjPNdfpGQ8vR",
      target: "_blank"
    }
  };

  // Navigation feature note: when adding or changing a film, event, or release here,
  // include a short summary of the changed title, date, links, and image in the chat handoff.
  const navigationPromo = {
    // false = active/public (show the promo); true = not active/private (hide it).
    mode: false,
    film: {
      image: "assets/new-event-navigation-top/logo-film.png",
      imageAlt: "The Angry Birds Movie 3 logo"
    },
    ticket: {
      title: "THE ANGRY BIRDS MOVIE 3",
      status: "GET YOUR TICKETS NOW",
      label: "BUY YOUR TICKETS NOW",
      providers: [
        {
          name: "Megaworld Cinemas",
          logo: "assets/new-event-navigation-top/megaworld-cinemas-logo.png",
          href: "https://tickets.megaworldcinemas.com/"
        },
        {
          name: "SM Cinema",
          logo: "assets/new-event-navigation-top/sm-cinema-logo.png",
          href: "https://www.smcinema.com/"
        }
      ]
    },
    countdownRelease: "2026-12-23T16:00:00+08:00",
    countdownOver: "NOW SHOWING"
  };

  const navigationPromoPrivateMode = navigationPromo.mode;

  const socialLinks = [
    ["YouTube", "https://youtube.com/@PewJay_Art", "fa-youtube"],
    ["Instagram", "https://www.instagram.com/PewJay_Art", "fa-instagram"],
    ["Facebook", "https://www.facebook.com/share/1BvWfZyaUS/", "fa-facebook-f"],
    ["X", "https://www.x.com/PewJay_Art", "fa-x-twitter"],
    ["TikTok", "https://www.tiktok.com/@pewjay_art", "fa-tiktok"],
    ["Tumblr", "https://www.tumblr.com/pewjayart", "fa-tumblr"],
    ["Threads", "https://www.threads.net/@pewjay_art", "fa-threads"],
    ["Bluesky", "https://bsky.app/profile/pewjayart.bsky.social", "fa-bluesky"]
  ];

  const navItems = pages.map(([label, href], index) => {
    const active = location.pathname.toLowerCase().endsWith(`/${href}`) ? " is-current" : "";
    return `<li><a class="${active.trim()}" href="${href}"${active ? ' aria-current="page"' : ""}><span>0${index + 1}</span>${label}<i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a></li>`;
  }).join("");

  const navigationPromoMarkup = `
    <div class="site-header__promo" role="group" aria-label="Movie tickets">
      <details class="site-header__promo-ticket-menu">
        <summary class="site-header__promo-ticket" aria-label="${navigationPromo.ticket.label} for ${navigationPromo.ticket.title}"><span>${navigationPromo.ticket.label}</span><i class="fa-solid fa-chevron-down" aria-hidden="true"></i></summary>
        <div class="site-header__promo-ticket-options" aria-label="Choose a cinema">
          ${navigationPromo.ticket.providers.map(provider => `<a href="${provider.href}" target="_blank" rel="noopener noreferrer"><span class="site-header__promo-ticket-option-logo"><img src="${provider.logo}" alt=""></span><span>${provider.name}</span><i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></a>`).join("")}
        </div>
      </details>
      <div class="site-header__promo-feature">
        <img src="${navigationPromo.film.image}" alt="${navigationPromo.film.imageAlt}">
        <span class="site-header__promo-copy"><small>${navigationPromo.ticket.status}</small><strong>${navigationPromo.ticket.title}</strong></span>
      </div>
      <div class="site-header__promo-countdown" data-navigation-promo-countdown data-release="${navigationPromo.countdownRelease}" aria-label="Countdown to ${navigationPromo.ticket.title}">
        <span class="site-header__promo-days"><strong data-promo-days>--</strong><small data-promo-days-label>DAYS TO GO</small></span>
        <span class="site-header__promo-clock" data-promo-clock aria-live="off"><span><strong data-promo-hours>--</strong><small>HRS</small></span><b>:</b><span><strong data-promo-minutes>--</strong><small>MIN</small></span><b>:</b><span><strong data-promo-seconds>--</strong><small>SEC</small></span></span>
        <strong class="site-header__promo-now" data-promo-now hidden>${navigationPromo.countdownOver}</strong>
      </div>
    </div>`;

  const topNavigationPromoMarkup = navigationPromoPrivateMode ? "" : navigationPromoMarkup;

  const navigationPromoStyles = `
    :root { --site-promo-height: ${navigationPromoPrivateMode ? "0px" : "64px"}; --site-nav-height: 86px; --site-header-height: calc(var(--site-promo-height) + var(--site-nav-height)); }
    .site-header { display: flex; height: var(--site-header-height); flex-direction: column; align-items: stretch; justify-content: flex-start; gap: 0; padding: 0; }
    .site-header__promo { display: ${navigationPromoPrivateMode ? "none" : "grid"}; width: 100%; height: var(--site-promo-height); min-height: 0; flex: 0 0 auto; grid-template-columns: minmax(0, 1fr) minmax(0, 1.5fr) minmax(0, 1fr); align-items: center; gap: 16px; padding: 5px var(--page-gutter); border: 0; border-bottom: 1px solid rgba(48, 30, 56, .2); border-radius: 0; color: #24172d; background: linear-gradient(90deg, #f4a900, #ffd126 50%, #f4a900); }
    .site-header__promo-feature { display: flex; min-width: 0; align-items: center; justify-content: center; gap: 12px; }
    .site-header__promo-feature > img { width: min(34%, 130px); max-height: 46px; object-fit: contain; }
    .site-header__promo-copy { display: flex; min-width: 0; flex-direction: column; align-items: flex-start; gap: 2px; line-height: 1.2; text-align: left; }
    .site-header__promo-copy small { color: #57375f; font-size: 8px; font-weight: 700; letter-spacing: .12em; }
    .site-header__promo-copy strong { overflow: hidden; color: #24172d; font-size: 12px; font-weight: 800; letter-spacing: .06em; text-overflow: ellipsis; white-space: nowrap; }
    .site-header__promo-ticket-menu { position: relative; z-index: 5; width: max-content; max-width: 100%; justify-self: start; }
    .site-header__promo-ticket { display: inline-flex; width: max-content; max-width: 100%; min-height: 34px; align-items: center; justify-content: center; gap: 6px; padding: 0 10px; border: 1px solid rgba(48, 30, 56, .48); border-radius: 999px; color: #24172d; background: #ffd65a; box-shadow: 0 2px 0 rgba(48, 30, 56, .12); cursor: pointer; font-size: 8px; font-weight: 800; letter-spacing: .045em; list-style: none; white-space: nowrap; transition: transform .2s ease, background .2s ease; }
    .site-header__promo-ticket::-webkit-details-marker { display: none; }
    .site-header__promo-ticket::marker { content: ""; }
    .site-header__promo-ticket:hover, .site-header__promo-ticket-menu[open] .site-header__promo-ticket { transform: translateY(-1px); background: #ffe18a; }
    .site-header__promo-ticket:focus-visible, .site-header__promo-ticket-options a:focus-visible { outline: 2px solid #24172d; outline-offset: 3px; }
    .site-header__promo-ticket > i { font-size: 7px; }
    .site-header__promo-ticket > i { transition: transform .2s ease; }
    .site-header__promo-ticket-menu[open] .site-header__promo-ticket > i { transform: rotate(180deg); }
    .site-header__promo-ticket-menu.is-closing .site-header__promo-ticket > i { transform: rotate(0); }
    .site-header__promo-ticket-options { position: absolute; top: calc(100% + 8px); left: 0; display: grid; width: max-content; min-width: 215px; gap: 4px; padding: 6px; border: 1px solid rgba(48, 30, 56, .18); border-radius: 9px; background: #fffaf0; box-shadow: 0 12px 30px rgba(36, 23, 45, .22); transform-origin: top left; }
    .site-header__promo-ticket-menu[open] .site-header__promo-ticket-options { animation: site-promo-ticket-dropdown-in .2s cubic-bezier(.2, .8, .2, 1) both; }
    .site-header__promo-ticket-menu[open].is-closing .site-header__promo-ticket-options { animation: site-promo-ticket-dropdown-out .14s ease-in both; }
    .site-header__promo-ticket-menu[open] .site-header__promo-ticket-options a { animation: site-promo-ticket-option-in .24s ease-out both; }
    .site-header__promo-ticket-menu[open] .site-header__promo-ticket-options a:nth-child(2) { animation-delay: 35ms; }
    @keyframes site-promo-ticket-dropdown-in { from { opacity: 0; transform: translateY(-6px) scale(.98); } to { opacity: 1; transform: translateY(0) scale(1); } }
    @keyframes site-promo-ticket-dropdown-out { from { opacity: 1; transform: translateY(0) scale(1); } to { opacity: 0; transform: translateY(-4px) scale(.98); } }
    @keyframes site-promo-ticket-option-in { from { opacity: 0; transform: translateY(-3px); } to { opacity: 1; transform: translateY(0); } }
    .site-header__promo-ticket-options a { display: flex; min-height: 42px; align-items: center; gap: 9px; padding: 5px 8px; border-radius: 5px; color: #24172d; font-size: 10px; font-weight: 800; text-decoration: none; white-space: nowrap; }
    .site-header__promo-ticket-options a:hover { background: #ffedbd; }
    .site-header__promo-ticket-option-logo { display: grid; width: 62px; height: 30px; flex: 0 0 auto; place-items: center; }
    .site-header__promo-ticket-option-logo img { width: 100%; height: 100%; object-fit: contain; }
    .site-header__promo-ticket-options a > i { margin-left: auto; font-size: 9px; opacity: .65; }
    .site-header__promo-countdown { display: flex; min-width: 0; align-items: center; justify-content: flex-end; gap: 12px; line-height: 1; }
    .site-header__promo-days { display: flex; flex: 0 0 auto; flex-direction: column; align-items: center; gap: 3px; }
    .site-header__promo-days strong { width: 3ch; font-size: 20px; font-variant-numeric: tabular-nums; font-weight: 900; text-align: center; }
    .site-header__promo-days small, .site-header__promo-clock small { font-size: 6px; font-weight: 800; letter-spacing: .1em; }
    .site-header__promo-countdown.is-one-day-left .site-header__promo-days small { font-size: 10px; }
    .site-header__promo-clock { display: flex; align-items: center; gap: 4px; font-variant-numeric: tabular-nums; }
    .site-header__promo-clock > span { display: flex; flex-direction: column; align-items: center; gap: 3px; }
    .site-header__promo-clock strong { width: 2ch; font-size: 14px; font-variant-numeric: tabular-nums; font-weight: 900; text-align: center; }
    .site-header__promo-clock b { padding-bottom: 8px; font-size: 12px; }
    .site-header__promo-now { color: #24172d; font-size: 14px; font-weight: 900; letter-spacing: .12em; white-space: nowrap; }
    .site-header__promo [hidden] { display: none; }
    .site-header__row { display: flex; width: 100%; height: var(--site-nav-height); flex: 0 0 auto; align-items: center; justify-content: space-between; gap: 24px; padding: 0 var(--page-gutter); }
    .nav-overlay { padding-top: calc(var(--site-header-height) + 16px); }
    .subpage-main { padding-top: var(--site-header-height); }
    .story-panel { padding-top: calc(112px + var(--site-promo-height)); }
    @media (max-width: 760px) {
      :root { --site-promo-height: ${navigationPromoPrivateMode ? "0px" : "58px"}; --site-nav-height: 75px; }
      .site-header__row { gap: 11px; }
      .site-header__promo { gap: 8px; }
      .site-header__promo-feature { gap: 6px; }
      .site-header__promo-feature > img { width: 28%; max-height: 36px; }
      .site-header__promo-copy small { font-size: 6px; }
      .site-header__promo-copy strong { font-size: 9px; }
      .site-header__promo-ticket { min-height: 30px; gap: 4px; padding: 0 7px; font-size: 7px; }
      .site-header__promo-countdown { gap: 7px; }
      .site-header__promo-days strong { font-size: 16px; }
      .site-header__promo-clock { gap: 3px; }
      .site-header__promo-clock strong { font-size: 11px; }
      .site-header__promo-clock small, .site-header__promo-days small { font-size: 5px; }
      .site-header__promo-countdown.is-one-day-left .site-header__promo-days small { font-size: 8px; }
      .site-header__promo-now { font-size: 11px; }
      .story-panel { padding-top: calc(103px + var(--site-promo-height)); }
    }
    @media (max-width: 480px) {
      .site-header__promo { grid-template-columns: minmax(0, .9fr) minmax(0, 1.2fr) minmax(0, 1fr); gap: 5px; padding-right: 10px; padding-left: 10px; }
      .site-header__promo-feature { gap: 4px; }
      .site-header__promo-feature > img { width: 26%; max-height: 28px; }
      .site-header__promo-copy small { font-size: 5px; letter-spacing: .06em; }
      .site-header__promo-copy strong { font-size: 7px; letter-spacing: .01em; }
      .site-header__promo-ticket { min-height: 27px; gap: 3px; padding: 0 5px; font-size: 5px; letter-spacing: 0; }
      .site-header__promo-ticket > i { font-size: 5px; }
      .site-header__promo-ticket-options { min-width: 195px; }
      .site-header__promo-countdown { gap: 5px; }
      .site-header__promo-days strong { font-size: 13px; }
      .site-header__promo-clock { gap: 2px; }
      .site-header__promo-clock strong { font-size: 9px; }
      .site-header__promo-clock small, .site-header__promo-days small { font-size: 4px; }
      .site-header__promo-countdown.is-one-day-left .site-header__promo-days small { font-size: 6px; }
      .site-header__promo-clock b { font-size: 9px; }
      .site-header__promo-now { font-size: 9px; letter-spacing: .05em; }
    }
    @media (max-width: 360px) {
      :root { --page-gutter: 14px; }
      .site-header__row { gap: 7px; }
      .site-header__promo { grid-template-columns: minmax(0, .85fr) minmax(0, 1.1fr) minmax(0, 1fr); gap: 3px; }
      .site-header__promo-copy strong { font-size: 6px; }
      .site-header__promo-ticket { gap: 2px; padding: 0 3px; font-size: 4px; }
      .site-header__promo-ticket-brands img { width: 13px; height: 11px; }
      .site-header__promo-countdown { gap: 3px; }
      .site-header__promo-days strong { font-size: 11px; }
      .site-header__promo-clock strong { font-size: 8px; }
      .site-header__promo-clock small, .site-header__promo-days small { font-size: 3px; }
      .site-header__promo-countdown.is-one-day-left .site-header__promo-days small { font-size: 5px; }
      .site-header__promo-now { font-size: 8px; }
    }
    @media (prefers-reduced-motion: reduce) {
      .site-header__promo-ticket-menu[open] .site-header__promo-ticket-options,
      .site-header__promo-ticket-menu[open] .site-header__promo-ticket-options a { animation: none; }
    }
  `;

  const headerMarkup = `
    <header class="site-header">
      ${topNavigationPromoMarkup}
      <div class="site-header__row">
      <div class="site-header__left">
        <a class="brand-lockup" href="home.html" aria-label="PewJay home"><img src="assets/logo-name.png" alt="PewJay"></a>
        <div class="header-date"><span class="header-date__label">TODAY, YOUR TIME</span><span class="header-date__value" data-local-date>Loading date</span></div>
      </div>
      <div class="site-header__right">
        <div class="header-time" aria-label="Local time">
          <span class="header-time__icon" data-day-icon><i class="fa-solid fa-sun" aria-hidden="true"></i></span>
          <span class="header-time__readout"><span class="header-time__weekday" data-local-weekday>Loading day</span><span class="header-time__clock"><time data-local-clock>--:--:-- --</time><span class="header-time__zone" data-local-zone></span></span></span>
        </div>
        <button class="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="fullNavigation" data-menu-toggle><span class="menu-toggle__lines" aria-hidden="true"><span></span><span></span></span></span></button>
      </div>
      </div>
    </header>
    <nav class="nav-overlay" id="fullNavigation" aria-label="Main navigation" aria-hidden="true">
      <button class="nav-overlay__close" type="button" data-menu-close><span>CLOSE MENU</span><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>
      <div class="nav-overlay__inner"><div class="nav-overlay__aside"><img class="nav-overlay__logo" src="assets/logo-name.png" alt="PewJay"><p>A little world of art, animation, and joy — made with a buong pusong Pinoy spirit.</p><span>CHOOSE YOUR NEXT STOP <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></span></div><ul class="nav-overlay__list">${navItems}</ul></div>
    </nav>`;

  const footerMarkup = `
    <footer class="site-footer">
      <div class="site-footer__grid">
        <section class="footer-about" aria-labelledby="footerAboutHeading">
          <a class="footer-brand" href="home.html" aria-label="PewJay home"><img src="assets/logo-name.png" alt="PewJay"></a>
          <h2 class="footer-heading" id="footerAboutHeading">About PewJay</h2>
          <p>PewJay is a Filipino creative project focused on digital arts, sketching, animation, editing, and multimedia entertainment. Since 2022, PewJay has continued creating artistic content, original ideas, and creative experiences inspired by the creativity, music, friendship, and storytelling themes from Trolls and Elemental.</p>
          <div class="footer-socials" aria-label="PewJay on social media">${socialLinks.map(([name, href, icon]) => `<a href="${href}" target="_blank" rel="noopener noreferrer" aria-label="${name}"><i class="fa-brands ${icon}" aria-hidden="true"></i></a>`).join("")}</div>
        </section>
        <section aria-labelledby="footerContactHeading"><h2 class="footer-heading" id="footerContactHeading">Come say hello</h2><ul class="footer-contact-list"><li><i class="fa-solid fa-location-dot" aria-hidden="true"></i><span>Block 3B, Lot 47 | Greg. De Jesus, Gen. Mariano Alverez | Cavite, Philippines</span></li><li><i class="fa-regular fa-envelope" aria-hidden="true"></i><a href="mailto:justinjayhernando900@gmail.com">justinjayhernando900@gmail.com</a></li></ul></section>
        <section aria-labelledby="footerExploreHeading"><h2 class="footer-heading" id="footerExploreHeading">Explore the world</h2><ul class="footer-contact-list footer-explore"><li><i class="fa-solid fa-arrow-right" aria-hidden="true"></i><a href="terms-of-service.html">Terms of Service</a></li><li><i class="fa-solid fa-arrow-right" aria-hidden="true"></i><a href="timeline.html">Follow the creative journey</a></li><li><i class="fa-solid fa-arrow-right" aria-hidden="true"></i><a href="donation.html">Support PewJay</a></li></ul></section>
      </div>
      <div class="site-footer__bottom"><span>© <span data-current-year></span> PEWJAY OFFICIAL · MADE WITH HEART IN THE PHILIPPINES</span><span>ART • ANIMATION • JOY</span></div>
    </footer>`;

  const cookieMarkup = `
    <aside class="cookie-notice" data-cookie-notice role="dialog" aria-label="Cookie preferences" aria-live="polite">
      <button class="cookie-close" type="button" data-cookie-choice="essential" aria-label="Close cookie notice"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>
      <span class="cookie-icon"><i class="fa-solid fa-cookie-bite" aria-hidden="true"></i></span>
      <div class="cookie-copy"><strong>A little note about cookies</strong><p>This site stores your preference in your browser so it remembers your choice.</p></div>
      <div class="cookie-actions"><button class="button button--primary button--small" type="button" data-cookie-choice="all">Sounds good</button><button class="cookie-essential" type="button" data-cookie-choice="essential">Only essential</button></div>
    </aside>`;

  const contentSets = {
    "digital-art": {
      title: "Digital art", label: "THE ARTWORK", copy: "Digital Art is where creativity and imagination come to life through colorful illustrations and fan-inspired artwork. Created using ibisPaint, each piece reflects passion, originality, and artistic expression. Explore PewJay's digital creations inspired by favorite movies, characters, and creative journeys.", action: "MORE TIMELAPSE", href: "https://www.youtube.com/playlist?list=PLz_IJ1Y2qDjf3nwlN-9SB6114hs3--nUu", folder: "digital-art", total: 15,
      alt: "Colorful digital character artwork"
    },
    sketching: {
      title: "Sketching", label: "FROM THE SKETCHBOOK", copy: "Sketching features hand-drawn pencil sketches, acrylic pen artwork, and creative illustrations inspired by favorite movies, characters, and original ideas. Every drawing reflects passion, creativity, and the journey of bringing imagination to life through traditional art.", folder: "sketching", total: 10,
      alt: "A hand-drawn PewJay sketch"
    },
    animation: {
      title: "Animation", label: "A LITTLE MOVEMENT", copy: "Animation by PewJamination features original animated stories, creative characters, and exciting adventures brought to life through digital animation. Explore imaginative worlds, engaging storytelling, and unique productions created with passion, creativity, and dedication.", folder: "animation", total: 3,
      alt: "A colorful animated character illustration"
    },
    livestream: {
      title: "Livestream", label: "MAKE IT TOGETHER", copy: "Livestream by PewJay Live features live gaming, digital art sessions, travel adventures, special events, and interactive broadcasts. Join the community and experience exciting moments, creativity, and entertainment streamed live.", action: "MORE LIVE", href: "https://www.youtube.com/playlist?list=PLDMJUsZRHpm4", folder: "livestream", total: 5,
      alt: "Artwork from a PewJay livestream"
    },
    "world-tour": {
      title: "World tour", label: "A WORLD TO EXPLORE", copy: "World Tour by PewJay Live features travel adventures, field trips, cinemas, and memorable experiences across the Philippines and beyond. Explore destinations such as Batangas, Cavite, Laguna, and many more through videos, photos, and livestreams. Join every journey and discover new places, local attractions, and unforgettable moments.", folder: "world-tour", total: 15,
      alt: "Characters from the PewJay world"
    }
  };

  // Edit this list to change the What's New slides, photos, release details, or optional buttons.
  const whatsNew = {
    // false = active/public (show the panel); true = not active/private (hide it).
    mode: false,
    items: [{
      subheading: "NOW SHOWING!!!",
      releaseDate: "DECEMBER 23, 2026",
      description: "The Angry Birds Movie 3 is now showing in theaters! Catch the latest adventure of Red, Chuck, Bomb, and the rest of the flock as they face new challenges and hilarious situations. Don't miss out on the fun and excitement!",
      image: "assets/home/what's-new/now-showing.jpg",
      imagePosition: "center 38%"
    },
    {
      subheading: "OUT NOW TICKETS AVAILABLE",
      releaseDate: "DECEMBER 4, 2026",
      description: "Get ready for another exciting adventure with The Angry Birds Movie 3! Buy your tickets or book your seats now and experience the fun, laughter, and action on the big screen. Don't miss out!",
      image: "assets/home/what's-new/book-tickets-now.jpg",
      imagePosition: "center 38%",
      link: "https://www.fandango.com/the-angry-birds-movie-3-2026-242404/movie-overview",
      linkLabel: "BOOK TICKETS NOW",
      linkTarget: "_blank"
    },
    {
      subheading: "COMES TO THE THEATERS",
      releaseDate: "NOVEMBER 25, 2026",
      description: "Catch The Angry Birds Movie 3 ONLY IN THEATERS on December 23, also available in REALD 3D for an unforgettable big-screen experience!",
      image: "assets/home/what's-new/this-theaters.jpg",
      imagePosition: "center 38%",
      link: "https://youtu.be/l6sIINzzdGU?si=K1xjXjPNdfpGQ8vR",
      linkLabel: "WATCH TRAILER",
      linkTarget: "_blank"
    },
    {
      subheading: 'JISOO — SUN SHOWERS',
      releaseDate: "NOVEMBER 20, 2026",
      description: 'JISOO’s new single, “Sun Showers,” is out now. Listen to the latest release and enjoy the new music.',
      image: "assets/home/what's-new/jisoo-sun-showers.jpg",
      imagePosition: "center 38%",
      link: "https://jisoo.lnk.to/SunShowers",
      linkLabel: "LISTEN NOW",
      linkTarget: "_blank"
    },
    {
      subheading: "GRAND THEFT AUTO VI",
      releaseDate: "NOVEMBER 19, 2026",
      description: "Explore the next chapter of the Grand Theft Auto series in Grand Theft Auto VI. Discover the world of Leonida, follow the story of Jason and Lucia, and experience an exciting new era of crime, adventure, and open-world action.",
      image: "assets/home/what's-new/grand-theft-auto-vi.jpg",
      imagePosition: "center 38%",
      link: "https://youtu.be/rz1B4B2yBZY?si=KX47yq_KBNDI5wGy",
      linkLabel: "WATCH TRAILER",
      linkTarget: "_blank"
    },
    ]
  };

  const whatsNewPrivateMode = whatsNew.mode;

  // Add or edit event objects here. Give each event a unique id. Set countdownRelease
  // to an ISO 8601 date with timezone offset, or null if the exact date is TBA. Use
  // countdownLabel for an approximate schedule such as "THIS DECEMBER 2027" and
  // countdownOver for the label shown after the countdown ends.
  const eventCountdowns = [    
    {
      id: "new-movie-release",
      eyebrow: "THIS THEATER",
      title: "THE ANGRY BIRDS MOVIE 3",
      countdownRelease: "2026-12-23T16:00:00+08:00",
      countdownOver: "NOW SHOWING",
      image: "assets/event/the-angry-birds-movie-3.jpg",
      imageAlt: "Colorful PewJay artwork for an upcoming creative event",
      link: "https://pewjayofficial.github.io/event-countdown",
      linkLabel: "WATCH TRAILER"
    },
    {
      id: "new-movie-release-2",
      eyebrow: "THIS SOUTHWOODS CINEMAS",
      title: "THE ANGRY BIRDS MOVIE 3",
      countdownRelease: "2027-01-20T12:00:00+08:00",
      countdownOver: "NOW BIG-SCREENING",
      image: "assets/event/the-angry-birds-movie-3.jpg",
      imageAlt: "Colorful PewJay artwork for an upcoming creative event",
      link: "https://pewjayofficial.github.io/event-countdown",
      linkLabel: "WATCH TRAILER"
    },
    {
      id: "birthday-event",
      eyebrow: "BIRTHDAY",
      title: "LIFE N' PERSON",
      countdownRelease: "2027-02-25T00:00:00+08:00",
      countdownOver: "HBD JUSTIN JAY HERNANDO"
    },
    {
      id: "pewjay-anniversary",
      eyebrow: "ANNIVERSARY",
      title: "PEWJAY'S REBIRTH",
      countdownRelease: "2027-06-08T12:00:00+08:00",
      countdownOver: "HAPPY 5TH ANNIVERSARY"
    },
    {
      id: "new-movie-release-3",
      eyebrow: "THIS THEATER",
      title: "THE BLUEY MOVIE",
      countdownRelease: "2027-08-06T12:00:00+08:00",
      countdownOver: "NOW SHOWING",
      image: "assets/event/the-bluey-movie.jpg",
      imageAlt: "Colorful PewJay artwork for an upcoming creative event",
      link: "https://pewjayofficial.github.io/event-countdown",
      linkLabel: "WATCH TEASER"
    },
    {
      id: "broppy-day",
      eyebrow: "HOLIDAY EVENT",
      title: "BROPPY DAY",
      countdownRelease: "2027-09-21T12:00:00+08:00",
      countdownOver: "HAPPY BROPPY DAY",
      image: "assets/event/broppy-day.jpg",
      imageAlt: "Colorful PewJay artwork for an upcoming creative event",
    },
    {
      id: "new-movie-release-4",
      eyebrow: "THIS SOUTHWOODS CINEMAS",
      title: "THE BLUEY MOVIE",
      countdownLabel: null,
      countdownRelease: null,
      countdownOver: "NOW BIG-SCREENING",
      image: "assets/event/the-bluey-movie.jpg",
      imageAlt: "Colorful PewJay artwork for an upcoming creative event",
      link: "https://pewjayofficial.github.io/event-countdown",
      linkLabel: "WATCH TEASER"
    },
  ];

  // Edit these fields to update the featured illustration and the three latest rows.
  // Dates use YYYY-MM-DD; leave one empty to show DATE TO BE ANNOUNCED.
  const posterShowcase = {
    featured: {
      image: "assets/posters/new-illustration/1.jpg",
      imageAlt: "New PewJay illustration",
      badge: "NEW ILLUSTRATION",
      heading: "😤 RED’S ANGER MOMENT 🔥🐦",
      releaseDate: "AUGUST 17. 2026",
      paragraph: "Red looks really angry and frustrated, staring straight ahead with his eyebrows lowered and an intense expression.",
      buttonText: "TIME LAPSE",
      buttonLink: "https://youtu.be/kwYohppI-pg"
    },
    latest: [
      {
        image: "assets/posters/latest/1.jpg",
        imageAlt: "Latest PewJay poster with a pink-haired character",
        heading: "MEET SILVER – BRIGHT, BOLD, AND READY TO SHINE! ✨",
        releaseDate: "JULY 31. 2026",
        paragraph: "Silver is here with a cheerful smile and endless energy! 🩶✨",
      },
      {
        image: "assets/posters/latest/2.jpg",
        imageAlt: "Latest PewJay poster artwork",
        heading: "🌼 MEET JUNE 🌼",
        releaseDate: "JULY 26, 2026",
        paragraph: "A Get ready to meet June, bursting with energy, confidence, and a cheerful personality, June is ready to bring new adventures, unforgettable moments, and plenty of fun to the flock.",
      },
      {
        image: "assets/posters/latest/3.jpg",
        imageAlt: "Latest PewJay poster artwork",
        heading: "A LITTLE CRUSH, A BIG SMILE",
        releaseDate: "JULY 22, 2026",
        paragraph: "Sometimes, the smallest moments can say the biggest things. ❤️ A sweet glance, a shy smile, and a heart full of feelings make every moment unforgettable.",
      }
    ]
  };

  // Add or edit each fandom's users array here. Duplicate a profile object to add
  // another user; set photo to an image path and socialLink to one or more profiles.
  // Example:
  // socialLink: [
  //   { name: "Instagram", url: "https://www.instagram.com/your-name", icon: "fa-instagram" },
  //   { name: "YouTube", url: "https://youtube.com/@your-name", icon: "fa-youtube" }
  // ]
  const fandomCollaborators = [
    {
      fandom: "DreamWorks Trolls",
      shortName: "TROLLS",
      background: "assets/fandom-collaboration/bg/trolls-bg.jpg",
      backgroundPosition: "50% 45%",
      filmLogo: "assets/fandom-collaboration/logo-name/trolls-name.png",
      accent: "#ff93ca",
      users: [{
        name: "Jinelys Cosme",
        username: "@Jinelys_art",
        photo: "assets/fandom-collaboration/user-photo/jinelys-art.jpg",
        socialLink: [{ name: "Facebook", url: "https://www.facebook.com/JinelysArt/directory_intro", icon: "fa-facebook" },
                     { name: "Instagram", url: "https://www.instagram.com/jinelys_art?utm_source=ig_web_button_share_sheet&srtk=ZDNlZDc0MzIxNw==", icon: "fa-instagram" },
                     { name: "TikTok", url: "https://www.tiktok.com/@jinelys_art?is_from_webapp=1&sender_device=pc", icon: "fa-tiktok" },
                     { name: "X", url: "https://x.com/Jinelys_art?s=20", icon: "fa-x-twitter" },
                     { name: "Bluesky", url: "https://bsky.app/profile/jinelysart.bsky.social", icon: "fa-bluesky" }
                    ],
        paragraph: "Jinelys Cosme is a creative space featuring beautiful artwork, character illustrations, and fan art inspired by the Trolls fandom! A place where creativity, imagination, and love for Trolls come together."
      },
      {
        name: "Illustrious Darnell ",
        username: "@illustrious_darnell",
        photo: "assets/fandom-collaboration/user-photo/Illustrious-Darnell.jpg",
        socialLink: [{ name: "Instagram", url: "https://www.instagram.com/illustrious_darnell?utm_source=ig_web_button_share_sheet&cplk=ZDNlZDc0MzIxNw==", icon: "fa-instagram" },
                     { name: "X", url: "https://x.com/IllustriousD01?s=20", icon: "fa-x-twitter" },
                     { name: "Bluesky", url: "https://bsky.app/profile/illustriousd01.bsky.social", icon: "fa-bluesky" },
                     { name: "YouTube", url: "https://youtube.com/@illustriousdarnellofficial?si=22WLE4xMmkqYbA1w", icon: "fa-youtube" },
                     { name: "Wattpad", url: "https://www.wattpad.com/user/IllustriousDarnell", icon: "fa-wattpad" },
                     { name: "Facebook", url: "https://www.facebook.com/natthakorn.srikhote.2024/", icon: "fa-facebook" },
                     { name: "Discord", url: "https://discord.com/invite/6qfTCwvWk8", icon: "fa-discord" }
                    ],
        paragraph: "Add a short introduction for this Trolls fandom collaborator."
      }]
      
    },
    {
      fandom: "Pixar Elemental",
      shortName: "ELEMENTAL",
      background: "assets/fandom-collaboration/bg/elemental-bg.jpg",
      backgroundPosition: "43% 43%",
      filmLogo: "assets/fandom-collaboration/logo-name/elemental-name.png",
      accent: "#9de9ff",
      users: [{
        name: "🔥💧 Daily Elemental 🔥💧",
        username: "@elemental_daily",
        photo: "assets/fandom-collaboration/user-photo/🔥💧Daily Elemental🔥💧.jpg",
        socialLink: [{ name: "Instagram", url: "https://www.instagram.com/elemental_daily/?utm_source=ig_web_button_share_sheet", icon: "fa-instagram" },
                     { name: "X", url: "https://x.com/elemental_daily", icon: "fa-x-twitter" }
                    ],
        paragraph: "Elemental Daily is a fan account dedicated to Pixar's *Elemental*, sharing updates, fan art, memorable moments, and content featuring Ember, Wade, and the world of Element City. A place for Elemental fans to celebrate the movie and its characters!"
      }]
    },
    {
      fandom: "Angry Birds",
      shortName: "ANGRY BIRDS",
      background: "assets/fandom-collaboration/bg/angry-birds-bg.jpg",
      backgroundPosition: "54% 39%",
      filmLogo: "assets/fandom-collaboration/logo-name/angry-birds-name.png",
      accent: "#ffb65f",
      users: [{
        name: "_Redxsilver_",
        username: "@Redilver_Silvered_forever",
        photo: "assets/fandom-collaboration/user-photo/redilver-silvered-forever.jpg",
        socialLink: [{ name: "YouTube", url: "https://youtube.com/@redilver_silvered_forever?si=UHuLSpllqu5Remfn", icon: "fa-youtube" },
                     { name: "Pinterest", url: "https://ph.pinterest.com/Redilver_silvered_forever/_created/", icon: "fa-pinterest" },
                     { name: "DeviantArt", url: "https://www.deviantart.com/sonicmoviecute", icon: "fa-deviantart" },
                     { name: "TikTok", url: "https://www.tiktok.com/@_redxsilver_?_t=8pW0kPENIPg&_r=1", icon: "fa-tiktok" }
                    ],
        paragraph: "_Redxsilver_ is a creative fan page dedicated to the Angry Birds fandom, featuring fan art, favorite characters, and content inspired by the colorful world of Angry Birds! A place for fans to celebrate creativity, fun, and their love for the franchise."
      }]
    }
  ];

  // Add or edit timeline entries here. Set year and releaseDate (YYYY-MM-DD)
  // to place each memory in the year selector; blank dates display as TBA.
  const timelineMemories = [
    {
      year: "2016",
      releaseDate: "APRIL 17, 2016",
      category: "FANDOM",
      title: "SMURFS",
      subheading: "FIRST FANDOM",
      image: "assets/timeline/smurfs.jpg",
      imageAlt: "A PewJay sketchbook drawing"
    },
    {
      year: "2019",
      releaseDate: "SEPTEMBER 3, 2019",
      category: "FANDOM",
      title: "SMURFS",
      subheading: "END FANDOM",
      image: "assets/timeline/smurfs-end.jpg",
      imageAlt: "Colorful PewJay digital artwork"
    },
    {
      year: "2021",
      releaseDate: "AUGUST 3, 2021",
      category: "FANDOM",
      title: "DREAMWORKS TROLLS",
      subheading: "FIRST BEGIN FANDOM",
      image: "assets/timeline/trolls.jpg",
      imageAlt: "Colorful characters from the PewJay world"
    },
    {
      year: "2021",
      releaseDate: "JUNE 5, 2021",
      category: "FIRST CONTENT",
      title: "MOVIEFULLCLIPS",
      subheading: "FIRST YOUTUBE CHANNEL",
      image: "assets/timeline/mfc.jpg",
      imageAlt: "Colorful characters from the PewJay world"
    },
    {
      year: "2022",
      releaseDate: "MARCH 31, 2022",
      category: "END CONTENT",
      title: "MOVIEFULLCLIPS",
      subheading: "END OF CHANNEL — COPYRIGHTED VIDEOS WERE UPLOADED, RESULTING IN THE CHANNEL BEING BLOCKED.",
      image: "assets/timeline/mfc-end.jpg",
      imageAlt: "Colorful characters from the PewJay world"
    },
    {
      year: "2022",
      releaseDate: "JUNE 8, 2022",
      category: "2ND CONTENT",
      title: "PEWJAY OFFICIAL",
      subheading: "OFFIALLY BEGINS",
      image: "assets/timeline/pewjay.jpg",
      imageAlt: "Colorful characters from the PewJay world"
    },
    {
      year: "2022",
      releaseDate: "SEPTEMBER 21, 2022",
      category: "FIRST GAMER",
      title: "ANGRY BIRDS 2",
      subheading: "AS GAMER",
      image: "assets/timeline/angry-birds-2-2022.jpg",
      imageAlt: "Colorful characters from the PewJay world"
    },
    {
      year: "2023",
      releaseDate: "JANUARY 7, 2023",
      category: "STOP OFFICIAL",
      title: "PEWJAY OFFICIAL",
      subheading: "OFFICIAL BREAK TILL MARCH 2024",
      image: "assets/timeline/pewjay-end.jpg",
      imageAlt: "Colorful characters from the PewJay world"
    },
    {
      year: "2024",
      releaseDate: "MARCH 20, 2024",
      category: "OFFICIAL RETURNS",
      title: "PEWJAY OFFICIAL",
      subheading: "RESUME",
      image: "assets/timeline/pewjay-2024.jpg",
      imageAlt: "Colorful characters from the PewJay world"
    },
    {
      year: "2024",
      releaseDate: "APRIL 28, 2024",
      category: "MORE SKILLS",
      title: "FIRST DIGITAL ARTIST",
      subheading: "FIRST DIGITAL ARTWORK ERA",
      image: "assets/timeline/first-digital.jpg",
      imageAlt: "Colorful characters from the PewJay world"
    },
    {
      year: "2024",
      releaseDate: "SEPTEMBER 28, 2024",
      category: "SEASON 1 | EPISODE 1",
      title: "BOTTLE",
      subheading: "FIRST ANIMATED SERIES / EPISODE 1",
      image: "assets/timeline/bottle.jpg",
      imageAlt: "Colorful characters from the PewJay world"
    },
    {
      year: "2024",
      releaseDate: "DECEMBER 31, 2024",
      category: "NEW YEAR 2025 EVENT",
      title: "NEW YEAR 2025",
      subheading: "FIRST TIME LIVVESTREAM",
      image: "assets/timeline/ny2025.jpg",
      imageAlt: "Colorful characters from the PewJay world"
    },
    {
      year: "2025",
      releaseDate: "FEBRUARY 14, 2025",
      category: "SEASON 1 | EPISODE 2",
      title: "FOREVER TO BE LOVED",
      subheading: "ANIMATED SERIES / EPISODE 2",
      image: "assets/timeline/forever-to-be-loved.jpg",
      imageAlt: "Colorful characters from the PewJay world"
    },
    {
      year: "2025",
      releaseDate: "FEBRUARY 25, 2025",
      category: "BIRTHDAY EVENT",
      title: "17TH BIRTHDAY",
      subheading: "TURNS 17 Y.O.",
      image: "assets/timeline/17th.jpg",
      imageAlt: "Colorful characters from the PewJay world"
    },
    {
      year: "2025",
      releaseDate: "MARCH 11, 2025",
      category: "LIVE WORKING",
      title: "DIGITAL ART STREAMERS",
      subheading: "DIGITAL ART STREAMERS",
      image: "assets/timeline/digital-art-streamers.jpg",
      imageAlt: "Colorful characters from the PewJay world"
    },
    {
      year: "2025",
      releaseDate: "MARCH 21, 2025",
      category: "WORLD PLACES",
      title: "METRO TOUR",
      subheading: "FIRST TIME AT METRO TOUR — FIELD TRIP 2025",
      image: "assets/timeline/metro-tour.jpg",
      imageAlt: "Colorful characters from the PewJay world"
    },
    {
      year: "2025",
      releaseDate: "JUNE 8, 2025",
      category: "PEWJAY'S REBIRTH",
      title: "PEWJAY ANNIVERSARY",
      subheading: "3RD ANNIVERSARY",
      image: "assets/timeline/3rd-anniversary.jpg",
      imageAlt: "Colorful characters from the PewJay world"
    },
    {
      year: "2025",
      releaseDate: "OCTOBER 31 – NOVEMBER 1, 2025",
      category: "HALLOWEEN GAMEPLAY EDITION",
      title: "SLENDRINA HAUNTED CONNECTION",
      subheading: "LIVE GAMER",
      image: "assets/timeline/slendrina-haunted-connection.jpg",
      imageAlt: "Colorful characters from the PewJay world"
    },
    {
      year: "2025",
      releaseDate: "NOVEMBER 18, 2025",
      category: "SEASON 1 | EPISODE 3",
      title: "FOREVER TO BE LOVED 2",
      subheading: "ANIMATED SERIES / EPISODE 3",
      image: "assets/timeline/forever-to-be-loved-2.jpg",
      imageAlt: "Colorful characters from the PewJay world"
    },
    {
      year: "2026",
      releaseDate: "JANUARY 17, 2026",
      category: "WORLD PLACES",
      title: "MALVAR TO AGILA TOUR",
      subheading: "LIVE / FIELD TRIP 2026",
      image: "assets/timeline/malvar-to-agila.jpeg",
      imageAlt: "Colorful characters from the PewJay world"
    },
    {
      year: "2026",
      releaseDate: "FEBRUARY 25, 2026",
      category: "BIRTHDAY & FANDOM",
      title: "18TH BIRTHDAY",
      subheading: "TURNS 18TH / NEW PIXAR ELEMENTAL FANDOM",
      image: "assets/timeline/18th.jpg",
      imageAlt: "Colorful characters from the PewJay world"
    },
    {
      year: "2026",
      releaseDate: "MARCH 28, 2026",
      category: "END OF SENIOR HIGH SCHOOL",
      title: "GRADUATION",
      subheading: "GRADUATION IN SAN JOSE COMMUNITY SENIOR HIGH SCHOOL",
      image: "assets/timeline/graduation.jpg",
      imageAlt: "Colorful characters from the PewJay world"
    },
    {
      year: "2026",
      releaseDate: "JUNE 1, 2026",
      category: "REACHED ANALYTICS MILESTONE",
      title: "1K SUBSCRIBERS",
      subheading: "PEWJAY CHANNEL",
      image: "assets/timeline/1000-subscribers.jpg",
      imageAlt: "Colorful characters from the PewJay world"
    },
    {
      year: "2026",
      releaseDate: "JUNE 8, 2026",
      category: "LEGEND RETURNS",
      title: "ANGRY BIRDS 2",
      subheading: "GAMER RETURNS",
      image: "assets/timeline/angry-birds-2-2026.jpg",
      imageAlt: "Colorful characters from the PewJay world"
    },
    {
      year: "2026",
      releaseDate: "JULY 13, 2026",
      category: "PUBLIC WEBSITE LAUNCH",
      title: "PEWJAY WEBSITE",
      subheading: "FIRST CREATED PEWJAY WEBSITES",
      image: "assets/timeline/first-websites.jpg",
      imageAlt: "Colorful characters from the PewJay world"
    },
    {
      year: "2026",
      releaseDate: "NOVEMBER 17, 2026",
      category: "FANDOM",
      title: "ANGRY BIRDS",
      subheading: "NEW SPECILIZATION ANGER FANDOM",
      image: "assets/timeline/angry-birds.jpg",
      imageAlt: "Colorful characters from the PewJay world"
    }
  ];

  function setupInCinemas() {
    const page = document.querySelector("[data-theaters-page]");
    if (!page) return;
    const view = page.querySelector('[data-theaters-view="in-cinemas"]');
    const isPrivate = inCinemas.mode === true;
    if (view) {
      view.hidden = isPrivate;
      view.setAttribute("aria-hidden", String(isPrivate));
    }
    const navLink = page.querySelector('[data-theaters-page-link="in-cinemas"]');
    if (navLink) navLink.hidden = isPrivate;
    if (isPrivate) return;

    const title = page.querySelector("[data-in-cinemas-title]");
    const date = page.querySelector("[data-in-cinemas-date]");
    const venue = page.querySelector("[data-in-cinemas-venue]");
    const venueNote = page.querySelector("[data-in-cinemas-venue-note]");
    const poster = page.querySelector("[data-in-cinemas-poster]");
    const backdrop = page.querySelector("[data-in-cinemas-backdrop]");
    if (title) title.textContent = inCinemas.title;
    if (date) date.textContent = inCinemas.releaseDate;
    if (venue) venue.textContent = inCinemas.venue;
    if (venueNote) venueNote.textContent = inCinemas.venueNote;
    if (poster) {
      poster.src = inCinemas.poster;
      poster.alt = inCinemas.posterAlt;
    }
    if (backdrop) backdrop.src = inCinemas.poster;
  }

  function setupTheaters() {
    const page = document.querySelector("[data-theaters-page]");
    if (!page) return;
    const pageNav = page.querySelector(".theaters-section-nav__links");
    const pageLinks = [...(pageNav?.querySelectorAll("[data-theaters-page-link]") || [])];
    const views = new Map([...page.querySelectorAll("[data-theaters-view]")].map((view) => [view.dataset.theatersView, view]));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let activeViewName = "";
    let viewTransitionTimer;
    const normalizeViewName = (name) => views.has(name) && !(inCinemas.mode === true && name === "in-cinemas") ? name : "about";
    const setCurrentView = (name) => {
      pageLinks.forEach((link) => {
        if (link.dataset.theatersPageLink === name) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
      document.title = name === "in-cinemas" ? "IN CINEMAS - PEWJAY OFFICIAL" : "ABOUT THEATERS - PEWJAY OFFICIAL";
    };
    const showView = (requestedName, { pushHistory = false, animate = true } = {}) => {
      const name = normalizeViewName(requestedName);
      const incoming = views.get(name);
      if (!incoming) return;
      const hash = `#${name}`;
      if (pushHistory && location.hash !== hash) history.pushState(null, "", hash);
      if (activeViewName === name && incoming.classList.contains("is-active")) {
        setCurrentView(name);
        if (pushHistory) window.scrollTo(0, 0);
        return;
      }

      window.clearTimeout(viewTransitionTimer);
      const outgoing = views.get(activeViewName);
      views.forEach((view) => {
        if (view !== incoming && view !== outgoing) {
          view.hidden = true;
          view.setAttribute("aria-hidden", "true");
          view.classList.remove("is-active", "is-leaving");
        }
      });
      if (outgoing) {
        outgoing.hidden = false;
        outgoing.setAttribute("aria-hidden", "true");
        outgoing.classList.remove("is-active");
        outgoing.classList.add("is-leaving");
      }
      incoming.hidden = false;
      incoming.setAttribute("aria-hidden", "false");
      incoming.classList.remove("is-leaving");
      if (animate && !reducedMotion) {
        incoming.classList.remove("is-active");
        void incoming.offsetWidth;
      }
      incoming.classList.add("is-active");
      activeViewName = name;
      setCurrentView(name);
      window.scrollTo(0, 0);

      if (outgoing) {
        if (!animate || reducedMotion) {
          outgoing.hidden = true;
          outgoing.classList.remove("is-leaving");
        } else {
          viewTransitionTimer = window.setTimeout(() => {
            outgoing.hidden = true;
            outgoing.classList.remove("is-leaving");
          }, 380);
        }
      }
    };
    const viewFromHash = () => {
      const requestedName = location.hash.slice(1);
      const name = normalizeViewName(requestedName);
      if (location.hash !== `#${name}`) history.replaceState(null, "", `#${name}`);
      showView(name, { animate: true });
    };

    const initialName = normalizeViewName(location.hash.slice(1) || "about");
    views.forEach((view, name) => {
      const isInitial = name === initialName;
      view.hidden = !isInitial;
      view.setAttribute("aria-hidden", String(!isInitial));
      view.classList.toggle("is-active", isInitial);
      view.classList.remove("is-leaving");
    });
    activeViewName = initialName;
    if (location.hash !== `#${initialName}`) history.replaceState(null, "", `#${initialName}`);
    setCurrentView(initialName);
    pageNav?.addEventListener("click", (event) => {
      const link = event.target.closest("[data-theaters-page-link]");
      if (!link || link.hidden) return;
      event.preventDefault();
      showView(link.dataset.theatersPageLink, { pushHistory: true, animate: true });
    });
    window.addEventListener("popstate", viewFromHash);
    window.addEventListener("hashchange", viewFromHash);

    const heroWord = page.querySelector("[data-theaters-rotating-word]");
    if (heroWord && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const words = ["ANOTHER WORLD", "A SHARED MOMENT", "PURE MOVIE MAGIC"];
      let wordIndex = 0;
      window.setInterval(() => {
        heroWord.classList.remove("is-in");
        heroWord.classList.add("is-out");
        window.setTimeout(() => {
          wordIndex = (wordIndex + 1) % words.length;
          heroWord.textContent = words[wordIndex];
          heroWord.classList.remove("is-out");
          heroWord.classList.add("is-in");
        }, 380);
      }, 3200);
    }

    const filters = page.querySelector("[data-theater-gallery-filters]");
    const gallery = page.querySelector("[data-theater-gallery]");
    if (filters && gallery) {
      let selectedCollection = "all";
      const currentIndices = { images: 0, posters: 0 };
      const collections = [{ id: "all", name: "ALL COLLECTIONS" }, ...theatersGallery.map(({ id, name }) => ({ id, name }))];
      collections.forEach((collection, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "theaters-gallery__filter";
        button.dataset.theaterCollection = collection.id;
        button.setAttribute("aria-pressed", String(index === 0));
        button.textContent = collection.name;
        filters.append(button);
      });

      const getEntries = (type) => {
        const active = selectedCollection === "all"
          ? theatersGallery
          : theatersGallery.filter((collection) => collection.id === selectedCollection);
        return active.flatMap((collection) => collection[type].map((number) => ({
          collection: collection.name,
          src: `assets/theaters/${type === "images" ? "image" : "posters"}/${collection.folder}/${number}.jpg`,
          alt: `${collection.name} ${type === "images" ? "image" : "poster"} ${number}`,
          number
        })));
      };
      const getVisibleCount = (type) => {
        if (window.innerWidth <= 520) return type === "images" ? 1 : 2;
        if (window.innerWidth <= 760) return type === "images" ? 2 : 3;
        if (window.innerWidth <= 1000 && type === "posters") return 4;
        return type === "images" ? 3 : 5;
      };
      const updateCarousel = (type) => {
        const track = gallery.querySelector(`[data-theater-gallery-track="${type}"]`);
        const count = gallery.querySelector(`[data-theater-gallery-count="${type}"]`);
        if (!track || !count) return;
        const entries = getEntries(type);
        const visibleCount = getVisibleCount(type);
        const maxIndex = Math.max(0, entries.length - visibleCount);
        currentIndices[type] = Math.max(0, Math.min(currentIndices[type], maxIndex));
        const firstCard = track.firstElementChild;
        const gap = Number.parseFloat(window.getComputedStyle(track).gap) || 0;
        const cardWidth = firstCard?.getBoundingClientRect().width || 0;
        track.style.transform = `translateX(-${currentIndices[type] * (cardWidth + gap)}px)`;
        const start = entries.length ? currentIndices[type] + 1 : 0;
        const end = Math.min(entries.length, currentIndices[type] + visibleCount);
        count.textContent = entries.length
          ? `SHOWING ${String(start).padStart(2, "0")}–${String(end).padStart(2, "0")} OF ${String(entries.length).padStart(2, "0")}`
          : "NO IMAGES IN THIS COLLECTION YET";
        gallery.querySelectorAll(`[data-theater-gallery-type="${type}"]`).forEach((button) => {
          button.disabled = entries.length <= visibleCount;
        });
      };
      const renderGallery = () => {
        ["images", "posters"].forEach((type) => {
          const track = gallery.querySelector(`[data-theater-gallery-track="${type}"]`);
          if (!track) return;
          track.replaceChildren();
          getEntries(type).forEach((entry) => {
            const card = document.createElement("figure");
            card.className = `theaters-gallery-card${type === "posters" ? " theaters-gallery-card--poster" : ""}`;
            const image = document.createElement("img");
            image.src = entry.src;
            image.alt = entry.alt;
            image.loading = "lazy";
            const caption = document.createElement("figcaption");
            caption.textContent = `${entry.collection.toUpperCase()} · ${type === "images" ? "IMAGE" : "POSTER"} ${String(entry.number).padStart(2, "0")}`;
            card.append(image, caption);
            track.append(card);
          });
          currentIndices[type] = 0;
        });
        requestAnimationFrame(() => {
          updateCarousel("images");
          updateCarousel("posters");
        });
      };

      filters.addEventListener("click", (event) => {
        const button = event.target.closest("[data-theater-collection]");
        if (!button || button.dataset.theaterCollection === selectedCollection) return;
        selectedCollection = button.dataset.theaterCollection;
        filters.querySelectorAll("[data-theater-collection]").forEach((filter) => {
          filter.setAttribute("aria-pressed", String(filter === button));
        });
        renderGallery();
      });
      gallery.addEventListener("click", (event) => {
        const button = event.target.closest("[data-theater-gallery-step]");
        if (!button || button.disabled) return;
        const type = button.dataset.theaterGalleryType;
        const entries = getEntries(type);
        const maxIndex = Math.max(0, entries.length - getVisibleCount(type));
        currentIndices[type] = Math.max(0, Math.min(maxIndex, currentIndices[type] + Number(button.dataset.theaterGalleryStep)));
        updateCarousel(type);
      });
      let resizeTimer;
      window.addEventListener("resize", () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => {
          updateCarousel("images");
          updateCarousel("posters");
        }, 120);
      }, { passive: true });
      renderGallery();
    }

  }

  function setupFansHero() {
    const hero = document.querySelector("[data-fans-hero]");
    if (!hero) return;
    const isInactive = fansHero.mode === true;
    hero.hidden = isInactive;
    hero.style.display = isInactive ? "none" : "";
    hero.setAttribute("aria-hidden", String(isInactive));
    if (isInactive) return;

    const image = hero.querySelector("[data-fans-hero-image]");
    const update = hero.querySelector("[data-fans-hero-update]");
    const eyebrow = hero.querySelector("[data-fans-hero-subheading]");
    const title = hero.querySelector("[data-fans-hero-title]");
    const releaseDate = hero.querySelector("[data-fans-hero-release-date]");
    const index = hero.querySelector("[data-fans-hero-index]");
    const button = hero.querySelector("[data-fans-hero-button]");

    if (image) {
      image.src = fansHero.image;
      image.alt = fansHero.imageAlt;
      image.style.objectPosition = fansHero.imagePosition;
    }
    if (update) update.replaceChildren(update.querySelector("span"), document.createTextNode(fansHero.updateLabel));
    if (eyebrow) eyebrow.replaceChildren(eyebrow.querySelector(".eyebrow-line"), document.createTextNode(fansHero.subheading));
    if (title) title.textContent = fansHero.title;
    if (releaseDate) releaseDate.replaceChildren(releaseDate.querySelector("i"), document.createTextNode(fansHero.releaseDate));
    if (index) {
      const marker = index.querySelector("i");
      index.replaceChildren(document.createTextNode(`${fansHero.indexLabel} `), marker, document.createTextNode(` ${fansHero.index}`));
    }
    if (button) {
      const buttonConfig = fansHero.button;
      const hasButton = buttonConfig
        && buttonConfig.mode !== true
        && typeof buttonConfig.href === "string"
        && buttonConfig.href.trim()
        && typeof buttonConfig.label === "string"
        && buttonConfig.label.trim();
      button.hidden = !hasButton;
      button.style.display = hasButton ? "" : "none";
      button.setAttribute("aria-hidden", String(!hasButton));
      button.replaceChildren();
      button.removeAttribute("href");
      button.removeAttribute("target");
      button.removeAttribute("rel");
      if (hasButton) {
        button.href = buttonConfig.href.trim();
        button.append(document.createTextNode(buttonConfig.label.trim()));
        const icon = document.createElement("i");
        icon.className = "fa-solid fa-arrow-right";
        icon.setAttribute("aria-hidden", "true");
        button.append(icon);
        if (buttonConfig.target === "_blank") {
          button.target = "_blank";
          button.rel = "noopener noreferrer";
        }
      }
    }
  }

  function mountSharedRegions() {
    if (!document.querySelector("[data-navigation-promo-styles]")) {
      const style = document.createElement("style");
      style.dataset.navigationPromoStyles = "";
      style.textContent = navigationPromoStyles;
      document.head.append(style);
    }
    document.querySelectorAll("[data-site-header]").forEach((slot) => { slot.innerHTML = headerMarkup; });
    document.querySelectorAll("[data-site-footer]").forEach((slot) => { slot.innerHTML = footerMarkup; });
    if (!document.querySelector("[data-cookie-notice]") && !document.body.classList.contains("intro-page")) {
      document.body.insertAdjacentHTML("beforeend", cookieMarkup);
    }
    document.querySelectorAll("[data-current-year]").forEach((node) => { node.textContent = String(new Date().getFullYear()); });
  }

  function setupLocalClock() {
    const dateNode = document.querySelector("[data-local-date]");
    if (!dateNode) return;
    const weekdayNode = document.querySelector("[data-local-weekday]");
    const clockNode = document.querySelector("[data-local-clock]");
    const zoneNode = document.querySelector("[data-local-zone]");
    const iconNode = document.querySelector("[data-day-icon]");
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const zoneFormatter = new Intl.DateTimeFormat(undefined, { timeZoneName: "short" });
    const dateFormatter = new Intl.DateTimeFormat(undefined, { month: "long", day: "numeric" });
    const weekdayFormatter = new Intl.DateTimeFormat(undefined, { weekday: "long" });
    const clockFormatter = new Intl.DateTimeFormat(undefined, { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true });

    const tick = () => {
      const now = new Date();
      dateNode.textContent = dateFormatter.format(now);
      weekdayNode.textContent = weekdayFormatter.format(now);
      clockNode.textContent = clockFormatter.format(now).replace(/\u202f/g, " ");
      const parts = zoneFormatter.formatToParts(now);
      const zone = parts.find((part) => part.type === "timeZoneName")?.value || timeZone;
      zoneNode.textContent = zone;
      const hour = Number(new Intl.DateTimeFormat("en", { hour: "numeric", hour12: false }).format(now));
      const isNight = hour < 6 || hour >= 18;
      iconNode.classList.toggle("is-night", isNight);
      iconNode.innerHTML = `<i class="fa-solid ${isNight ? "fa-moon" : "fa-sun"}" aria-hidden="true"></i>`;
    };
    tick();
    window.setInterval(tick, 1000);
  }

  function setupNavigationPromoCountdown() {
    const countdown = document.querySelector("[data-navigation-promo-countdown]");
    if (!countdown) return;
    const target = new Date(countdown.dataset.release).getTime();
    const daysNode = countdown.querySelector("[data-promo-days]");
    const daysLabelNode = countdown.querySelector("[data-promo-days-label]");
    const hoursNode = countdown.querySelector("[data-promo-hours]");
    const minutesNode = countdown.querySelector("[data-promo-minutes]");
    const secondsNode = countdown.querySelector("[data-promo-seconds]");
    const clockNode = countdown.querySelector("[data-promo-clock]");
    const daysGroup = countdown.querySelector(".site-header__promo-days");
    const nowNode = countdown.querySelector("[data-promo-now]");
    if (!Number.isFinite(target) || !daysNode || !daysLabelNode || !hoursNode || !minutesNode || !secondsNode || !clockNode || !daysGroup || !nowNode) return;
    const formatValue = (value) => String(value).padStart(2, "0");

    const tick = () => {
      const millisecondsLeft = target - Date.now();
      const isCountingDown = millisecondsLeft > 0;
      const remaining = isCountingDown ? Math.ceil(millisecondsLeft / 1000) : 0;
      const daysLeft = Math.ceil(remaining / 86400);
      countdown.setAttribute("aria-label", isCountingDown
        ? `${daysLeft === 1 ? "Tomorrow" : `${daysLeft} days to go`} until ${navigationPromo.ticket.title} is now showing`
        : `${navigationPromo.ticket.title}: ${navigationPromo.countdownOver}`);
      daysNode.textContent = String(daysLeft);
      daysNode.hidden = false;
      daysLabelNode.textContent = daysLeft === 1 ? "DAY LEFT" : "DAYS TO GO";
      countdown.classList.toggle("is-one-day-left", isCountingDown && daysLeft === 1);
      hoursNode.textContent = formatValue(Math.floor((remaining % 86400) / 3600));
      minutesNode.textContent = formatValue(Math.floor((remaining % 3600) / 60));
      secondsNode.textContent = formatValue(remaining % 60);
      clockNode.hidden = !isCountingDown;
      daysGroup.hidden = !isCountingDown;
      nowNode.hidden = isCountingDown;
    };

    tick();
    window.setInterval(tick, 1000);
  }

  function setupNavigationPromoDropdown() {
    document.querySelectorAll(".site-header__promo-ticket-menu").forEach((menu) => {
      const summary = menu.querySelector(".site-header__promo-ticket");
      if (!summary || menu.dataset.dropdownReady === "true") return;
      menu.dataset.dropdownReady = "true";
      let closeTimer = 0;

      const closeMenu = () => {
        if (!menu.open || menu.classList.contains("is-closing")) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          menu.open = false;
          return;
        }
        menu.classList.add("is-closing");
        closeTimer = window.setTimeout(() => {
          menu.open = false;
          menu.classList.remove("is-closing");
          closeTimer = 0;
        }, 140);
      };

      summary.addEventListener("click", (event) => {
        event.preventDefault();
        if (!menu.open) {
          window.clearTimeout(closeTimer);
          menu.classList.remove("is-closing");
          menu.open = true;
          return;
        }
        if (menu.classList.contains("is-closing")) {
          window.clearTimeout(closeTimer);
          closeTimer = 0;
          menu.classList.remove("is-closing");
          return;
        }
        closeMenu();
      });

      menu.querySelectorAll(".site-header__promo-ticket-options a").forEach((link) => link.addEventListener("click", closeMenu));
      document.addEventListener("pointerdown", (event) => {
        if (!menu.contains(event.target)) closeMenu();
      });
      document.addEventListener("keydown", (event) => {
        if (event.key !== "Escape" || !menu.open) return;
        closeMenu();
        summary.focus();
      });
    });
  }

  function setupNavigation() {
    const toggle = document.querySelector("[data-menu-toggle]");
    const nav = document.querySelector(".nav-overlay");
    if (!toggle || !nav) return;
    const closeButton = nav.querySelector("[data-menu-close]");

    const close = () => {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation");
      nav.setAttribute("aria-hidden", "true");
      nav.classList.remove("is-open");
      document.body.classList.remove("menu-open");
      toggle.focus({ preventScroll: true });
    };
    const open = () => {
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Close navigation");
      nav.setAttribute("aria-hidden", "false");
      nav.classList.add("is-open");
      document.body.classList.add("menu-open");
      const firstLink = nav.querySelector(".nav-overlay__list a") || nav.querySelector("a");
      window.setTimeout(() => firstLink?.focus({ preventScroll: true }), 150);
    };

    toggle.addEventListener("click", () => toggle.getAttribute("aria-expanded") === "true" ? close() : open());
    closeButton?.addEventListener("click", close);
    nav.addEventListener("click", (event) => { if (event.target === nav) close(); });
    nav.addEventListener("keydown", (event) => {
      if (event.key === "Escape") { event.preventDefault(); close(); return; }
      if (event.key !== "Tab") return;
      const focusable = [...nav.querySelectorAll("a, button")].filter((node) => !node.disabled);
      if (!focusable.length) return;
      if (event.shiftKey && document.activeElement === focusable[0]) { event.preventDefault(); focusable.at(-1).focus(); }
      else if (!event.shiftKey && document.activeElement === focusable.at(-1)) { event.preventDefault(); focusable[0].focus(); }
    });
  }

  function setupPageTransition() {
    const transition = document.querySelector("#pageTransition");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (transition) window.setTimeout(() => transition.classList.add("is-done"), reducedMotion ? 80 : 760);

    document.addEventListener("click", (event) => {
      const link = event.target.closest("a[href]");
      if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target === "_blank" || !transition) return;
      let destination;
      try { destination = new URL(link.href, location.href); } catch { return; }
      const isLocalHtml = destination.origin === location.origin && destination.pathname.toLowerCase().endsWith(".html");
      if (!isLocalHtml || destination.pathname === location.pathname) return;
      event.preventDefault();
      transition.classList.remove("is-done");
      window.setTimeout(() => { location.href = destination.href; }, reducedMotion ? 90 : 420);
    });
  }

  function setupIntro() {
    if (!document.body.classList.contains("intro-page")) return;
    const duration = 10_000;
    const start = performance.now();
    const percent = document.querySelector("[data-intro-percent]");
    const progress = document.querySelector("[data-intro-progress]");
    const countdown = document.querySelector("[data-intro-countdown]");
    const animate = (now) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / duration);
      if (percent) percent.textContent = `${String(Math.floor(ratio * 100)).padStart(2, "0")}%`;
      if (progress) progress.style.width = `${ratio * 100}%`;
      if (countdown) countdown.textContent = `00:${String(Math.ceil(Math.max(0, duration - elapsed) / 1_000)).padStart(2, "0")}`;
      if (ratio < 1) requestAnimationFrame(animate);
      else location.replace("home.html");
    };
    requestAnimationFrame(animate);
  }

  function setupCookieNotice() {
    const notice = document.querySelector("[data-cookie-notice]");
    if (!notice || document.body.classList.contains("intro-page") || document.body.classList.contains("page-maintenance")) return;
    let hasChoice = false;
    try { hasChoice = Boolean(localStorage.getItem("pewjay-cookie-choice")); } catch { /* Storage may be disabled. */ }
    if (hasChoice) return;
    window.setTimeout(() => {
      notice.classList.add("is-visible");
      document.body.classList.add("cookie-open");
    }, 2_750);
    notice.querySelectorAll("[data-cookie-choice]").forEach((button) => {
      button.addEventListener("click", () => {
        try { localStorage.setItem("pewjay-cookie-choice", button.dataset.cookieChoice); } catch { /* The notice can still be dismissed. */ }
        notice.classList.remove("is-visible");
        document.body.classList.remove("cookie-open");
        window.setTimeout(() => notice.remove(), 400);
      });
    });
  }

  function setupBackToTop() {
    const button = document.querySelector("[data-back-to-top]");
    if (!button) return;
    const update = () => button.classList.toggle("is-visible", window.scrollY > 520);
    window.addEventListener("scroll", update, { passive: true });
    update();
    button.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  function setupStoryDeck() {
    const deck = document.querySelector("[data-story-deck]");
    if (!deck) return;
    const whatsNewPanel = deck.querySelector("[data-whats-new-panel]");
    const whatsNewDot = deck.querySelector('[data-story-dot="1"]');
    if (whatsNewPrivateMode) {
      if (whatsNewPanel) whatsNewPanel.hidden = true;
      if (whatsNewDot) whatsNewDot.hidden = true;
    }
    const panels = [...deck.querySelectorAll("[data-story-panel]")].filter((panel) => !(whatsNewPrivateMode && panel === whatsNewPanel));
    const dots = [...deck.querySelectorAll("[data-story-dot]")].filter((dot) => !dot.hidden);
    dots.forEach((dot, index) => { dot.dataset.storyDot = String(index); });
    const progress = deck.querySelector("[data-story-progress]");
    const compactLandscape = window.matchMedia("(max-height: 600px) and (orientation: landscape)");
    let current = 0;
    let switching = false;
    dots.forEach((dot, index) => dot.setAttribute("aria-current", index === current ? "step" : "false"));
    if (progress) progress.style.width = `${((current + 1) / panels.length) * 100}%`;

    const goTo = (index) => {
      if (index < 0 || index >= panels.length || index === current || switching) return;
      switching = true;
      panels[current].classList.remove("is-active");
      panels[current].setAttribute("aria-hidden", "true");
      current = index;
      panels[current].classList.add("is-active");
      panels[current].setAttribute("aria-hidden", "false");
      dots.forEach((dot, dotIndex) => {
        dot.classList.toggle("is-active", dotIndex === current);
        dot.setAttribute("aria-current", dotIndex === current ? "step" : "false");
      });
      if (progress) progress.style.width = `${((current + 1) / panels.length) * 100}%`;
      window.setTimeout(() => { switching = false; }, 780);
    };

    dots.forEach((dot) => dot.addEventListener("click", () => goTo(Number(dot.dataset.storyDot))));
    deck.querySelectorAll("[data-story-next]").forEach((button) => button.addEventListener("click", () => goTo(Math.min(current + 1, panels.length - 1))));
    const canScrollActivePanel = (direction) => {
      if (!compactLandscape.matches) return false;
      const panel = panels[current];
      const maxScroll = panel.scrollHeight - panel.clientHeight;
      if (maxScroll <= 1) return false;
      return direction > 0 ? panel.scrollTop < maxScroll - 1 : panel.scrollTop > 1;
    };
    let lastWheel = 0;
    deck.addEventListener("wheel", (event) => {
      const direction = Math.sign(event.deltaY);
      if (!direction || canScrollActivePanel(direction)) return;
      const canAdvance = direction > 0 && current < panels.length - 1;
      const canReverse = direction < 0 && current > 0;
      if (!canAdvance && !canReverse) return;
      event.preventDefault();
      const now = Date.now();
      if (Math.abs(event.deltaY) < 15 || now - lastWheel < 900) return;
      lastWheel = now;
      goTo(current + direction);
    }, { passive: false });

    let touchStart = null;
    let touchStartX = null;
    let touchMovedPanel = false;
    deck.addEventListener("touchstart", (event) => {
      const touch = event.changedTouches[0];
      touchStart = touch?.clientY ?? null;
      touchStartX = touch?.clientX ?? null;
      touchMovedPanel = false;
    }, { passive: true });
    deck.addEventListener("touchmove", (event) => {
      if (touchStart === null) return;
      const currentY = event.changedTouches[0]?.clientY ?? touchStart;
      const movement = touchStart - currentY;
      if (Math.abs(movement) > 2 && canScrollActivePanel(Math.sign(movement))) {
        touchMovedPanel = true;
        return;
      }
      const canAdvance = movement > 8 && current < panels.length - 1;
      const canReverse = movement < -8 && current > 0;
      if (canAdvance || canReverse) event.preventDefault();
    }, { passive: false });
    deck.addEventListener("touchend", (event) => {
      if (touchStart === null) return;
      const touch = event.changedTouches[0];
      const difference = touchStart - (touch?.clientY ?? touchStart);
      const horizontalDifference = touchStartX === null ? 0 : touchStartX - (touch?.clientX ?? touchStartX);
      const movedPanel = touchMovedPanel;
      touchStart = null;
      touchStartX = null;
      touchMovedPanel = false;
      if (movedPanel) return;
      if (Math.abs(horizontalDifference) > Math.abs(difference) * 1.15) return;
      if (Math.abs(difference) > 52) goTo(current + (difference > 0 ? 1 : -1));
    }, { passive: true });
    deck.addEventListener("touchcancel", () => { touchStart = null; touchStartX = null; touchMovedPanel = false; }, { passive: true });
    document.addEventListener("keydown", (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.target.closest("button, a, input, textarea, select")) return;
      if (event.key === "ArrowDown" || event.key === "PageDown") {
        if (canScrollActivePanel(1)) {
          event.preventDefault();
          panels[current].scrollBy({ top: event.key === "PageDown" ? panels[current].clientHeight * .8 : 42, behavior: "smooth" });
          return;
        }
        if (current < panels.length - 1) { event.preventDefault(); goTo(current + 1); }
      } else if (event.key === "ArrowUp" || event.key === "PageUp") {
        if (canScrollActivePanel(-1)) {
          event.preventDefault();
          panels[current].scrollBy({ top: event.key === "PageUp" ? -panels[current].clientHeight * .8 : -42, behavior: "smooth" });
          return;
        }
        if (current > 0) { event.preventDefault(); goTo(current - 1); }
      }
    });
    document.querySelector("[data-back-to-top]")?.addEventListener("click", () => goTo(0));
  }

  function setupWhatsNew() {
    const panel = document.querySelector("[data-whats-new-panel]");
    if (!panel || whatsNewPrivateMode || !whatsNew.items.length) return;

    const image = panel.querySelector("[data-whats-new-image]");
    const subheading = panel.querySelector("[data-whats-new-subheading]");
    const release = panel.querySelector("[data-whats-new-release]");
    const description = panel.querySelector("[data-whats-new-description]");
    const link = panel.querySelector("[data-whats-new-link]");
    const dots = panel.querySelector("[data-whats-new-dots]");
    const controls = panel.querySelector("[data-whats-new-controls]");
    const stepButtons = [...panel.querySelectorAll("[data-whats-new-step]")];
    let activeIndex = 0;
    let pendingIndex = null;
    let transitionTimer = 0;

    const updateDots = (index) => {
      if (!dots) return;
      [...dots.children].forEach((dot, dotIndex) => {
        dot.classList.toggle("is-active", dotIndex === index);
        dot.setAttribute("aria-pressed", dotIndex === index ? "true" : "false");
      });
    };

    const paint = (index) => {
      const item = whatsNew.items[index];
      if (!item) return;
      if (image) {
        image.src = item.image;
        image.style.objectPosition = item.imagePosition || "center";
      }
      if (subheading) subheading.textContent = item.subheading;
      if (release) release.textContent = item.releaseDate;
      if (description) description.textContent = item.description;
      if (link) {
        const hasAction = typeof item.link === "string" && item.link.trim() && typeof item.linkLabel === "string" && item.linkLabel.trim();
        link.hidden = !hasAction;
        if (hasAction) {
          link.href = item.link;
          link.textContent = item.linkLabel;
          if (item.linkTarget === "_blank") {
            link.target = "_blank";
            link.rel = "noopener noreferrer";
          } else {
            link.removeAttribute("target");
            link.removeAttribute("rel");
          }
        } else {
          link.removeAttribute("href");
          link.removeAttribute("target");
          link.removeAttribute("rel");
          link.replaceChildren();
        }
      }
    };

    const render = (index, animate = false) => {
      if (!whatsNew.items[index]) return;
      if (!animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        window.clearTimeout(transitionTimer);
        pendingIndex = null;
        activeIndex = index;
        paint(index);
        updateDots(index);
        panel.classList.remove("is-changing");
        return;
      }

      if (index === activeIndex && pendingIndex === null) return;
      pendingIndex = index;
      updateDots(index);
      panel.classList.add("is-changing");
      window.clearTimeout(transitionTimer);
      transitionTimer = window.setTimeout(() => {
        activeIndex = pendingIndex;
        pendingIndex = null;
        paint(activeIndex);
        window.requestAnimationFrame(() => panel.classList.remove("is-changing"));
      }, 240);
    };

    if (dots) {
      dots.replaceChildren(...whatsNew.items.map((item, index) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "whats-new__dot";
        dot.setAttribute("aria-label", `Show update ${index + 1}: ${item.subheading}`);
        dot.setAttribute("aria-pressed", index === activeIndex ? "true" : "false");
        dot.addEventListener("click", () => render(index, true));
        return dot;
      }));
      dots.hidden = whatsNew.items.length < 2;
    }
    if (controls) controls.hidden = whatsNew.items.length < 2;
    stepButtons.forEach((button) => button.addEventListener("click", () => {
      const direction = Number(button.dataset.whatsNewStep);
      const currentIndex = pendingIndex ?? activeIndex;
      render((currentIndex + direction + whatsNew.items.length) % whatsNew.items.length, true);
    }));

    document.addEventListener("keydown", (event) => {
      if (!panel.classList.contains("is-active") || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;
      if (event.target.closest("input, textarea, select, [contenteditable='true']")) return;
      const direction = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0;
      if (!direction) return;
      event.preventDefault();
      const currentIndex = pendingIndex ?? activeIndex;
      render((currentIndex + direction + whatsNew.items.length) % whatsNew.items.length, true);
    });

    let swipeStart = null;
    panel.addEventListener("touchstart", (event) => {
      const touch = event.changedTouches[0];
      swipeStart = touch ? { x: touch.clientX, y: touch.clientY } : null;
    }, { passive: true });
    panel.addEventListener("touchend", (event) => {
      if (!swipeStart) return;
      const touch = event.changedTouches[0];
      const deltaX = (touch?.clientX ?? swipeStart.x) - swipeStart.x;
      const deltaY = (touch?.clientY ?? swipeStart.y) - swipeStart.y;
      swipeStart = null;
      if (Math.abs(deltaX) < 52 || Math.abs(deltaX) <= Math.abs(deltaY) * 1.15) return;
      const currentIndex = pendingIndex ?? activeIndex;
      const direction = deltaX < 0 ? 1 : -1;
      render((currentIndex + direction + whatsNew.items.length) % whatsNew.items.length, true);
    }, { passive: true });
    panel.addEventListener("touchcancel", () => { swipeStart = null; }, { passive: true });

    render(activeIndex);
  }

  function setupRotatingHeading() {
    const node = document.querySelector("[data-rotating-word]");
    if (!node) return;
    const words = ["DIGITAL", "TRADITIONAL", "ANIMATION", "CONTENT", "JOY", "BUONG PUSONG PINOY"];
    let index = 0;
    window.setInterval(() => {
      node.classList.remove("is-in");
      node.classList.add("is-out");
      window.setTimeout(() => {
        index = (index + 1) % words.length;
        node.textContent = words[index];
        node.classList.remove("is-out");
        node.classList.add("is-in");
      }, 380);
    }, 2600);
  }

  function setupContentShowcase() {
    const carousel = document.querySelector("[data-content-carousel]");
    const stage = carousel?.querySelector("[data-content-stage]");
    const track = carousel?.querySelector("[data-content-track]");
    const dots = carousel?.querySelector("[data-content-dots]");
    if (!carousel || !stage || !track || !dots) return;

    const categories = Object.entries(contentSets);
    const imageIndices = Object.fromEntries(categories.map(([key]) => [key, 1]));
    const cards = new Map();
    let currentIndex = 0;
    let swipeStart = null;

    const imagePath = (set, index) => {
      const extension = set.folder === "digital-art" && index === 14 ? "png" : "jpg";
      return `assets/home/${set.folder}/${index}.${extension}`;
    };
    const makeIcon = (iconName) => {
      const icon = document.createElement("i");
      icon.className = `fa-solid ${iconName}`;
      icon.setAttribute("aria-hidden", "true");
      return icon;
    };
    const makePhotoButton = (direction, title) => {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.contentPhotoStep = String(direction);
      button.setAttribute("aria-label", `${direction < 0 ? "Previous" : "Next"} ${title.toLowerCase()} image`);
      button.append(makeIcon(direction < 0 ? "fa-arrow-left" : "fa-arrow-right"));
      return button;
    };
    const makeCard = (key, set, index) => {
      const card = document.createElement("article");
      card.className = "content-card";
      card.dataset.contentCard = key;
      card.setAttribute("role", "group");
      card.setAttribute("aria-roledescription", "slide");
      card.setAttribute("aria-label", `${set.title}, ${index + 1} of ${categories.length}`);
      card.setAttribute("aria-hidden", "true");
      card.inert = true;

      const image = document.createElement("img");
      image.className = "content-card__image";
      image.src = imagePath(set, 1);
      image.alt = set.alt;
      image.dataset.contentCardImage = "";
      card.append(image);

      const shade = document.createElement("div");
      shade.className = "content-card__shade";
      shade.setAttribute("aria-hidden", "true");
      card.append(shade);

      const copy = document.createElement("div");
      copy.className = "content-card__copy";
      const label = document.createElement("p");
      label.className = "content-card__label";
      label.textContent = set.label;
      const titleNode = document.createElement("h3");
      titleNode.textContent = set.title;
      const description = document.createElement("p");
      description.textContent = set.copy;
      copy.append(label, titleNode, description);

      if (set.action && set.href) {
        const link = document.createElement("a");
        link.className = "button button--glass content-card__link";
        link.href = set.href;
        link.append(document.createTextNode(set.action), makeIcon("fa-arrow-up-right-from-square"));
        copy.append(link);
      }
      card.append(copy);

      const counter = document.createElement("div");
      counter.className = "content-card__meta";
      const imageCount = document.createElement("span");
      imageCount.dataset.contentImageCounter = "";
      imageCount.textContent = `01 / ${String(set.total).padStart(2, "0")}`;
      const archive = document.createElement("span");
      archive.textContent = "PEWJAY CREATIVE ARCHIVE";
      counter.append(imageCount, archive);
      card.append(counter);

      const photoControls = document.createElement("div");
      photoControls.className = "content-card__photo-controls";
      photoControls.setAttribute("role", "group");
      photoControls.setAttribute("aria-label", `${set.title} artwork controls`);
      photoControls.append(makePhotoButton(-1, set.title), makePhotoButton(1, set.title));
      card.append(photoControls);
      return card;
    };

    categories.forEach(([key, set], index) => {
      const card = makeCard(key, set, index);
      cards.set(key, card);
      track.append(card);

      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "content-carousel__dot";
      dot.dataset.contentCategoryIndex = String(index);
      dot.setAttribute("aria-label", `Show ${set.title} category`);
      dot.setAttribute("aria-current", index === currentIndex ? "true" : "false");
      dots.append(dot);

      card.querySelectorAll("[data-content-photo-step]").forEach((button) => {
        button.addEventListener("click", () => changeImage(key, Number(button.dataset.contentPhotoStep)));
      });
    });

    const updateCards = () => {
      const total = categories.length;
      categories.forEach(([key, set], index) => {
        const card = cards.get(key);
        const rawOffset = (index - currentIndex + total) % total;
        const offset = rawOffset > total / 2 ? rawOffset - total : rawOffset;
        const distance = Math.abs(offset);
        const scales = [1, .84, .68];
        const opacities = [1, .56, .22];
        const active = index === currentIndex;
        card.style.setProperty("--card-x", `${offset * 23}%`);
        card.style.setProperty("--card-scale", String(scales[distance] ?? .62));
        card.style.setProperty("--card-opacity", String(opacities[distance] ?? .12));
        card.style.zIndex = String(total - distance);
        card.classList.toggle("is-active", active);
        card.setAttribute("aria-hidden", String(!active));
        card.setAttribute("aria-label", `${set.title}, ${index + 1} of ${total}`);
        card.inert = !active;

        const dot = dots.querySelector(`[data-content-category-index="${index}"]`);
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-current", String(active));
        dot.setAttribute("aria-pressed", String(active));
      });
      const [key, set] = categories[currentIndex];
      const categoryCount = carousel.querySelector("[data-content-category-count]");
      const categoryName = carousel.querySelector("[data-content-category-name]");
      if (categoryCount) categoryCount.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
      if (categoryName) categoryName.textContent = set.title;
      carousel.dataset.activeCategory = key;
    };

    function changeImage(key, direction) {
      const set = contentSets[key];
      const card = cards.get(key);
      if (!set || !card) return;
      const nextIndex = ((imageIndices[key] - 1 + direction + set.total) % set.total) + 1;
      imageIndices[key] = nextIndex;
      const image = card.querySelector("[data-content-card-image]");
      const counter = card.querySelector("[data-content-image-counter]");
      const path = imagePath(set, nextIndex);
      const requestId = Number(card.dataset.imageRequest || 0) + 1;
      card.dataset.imageRequest = String(requestId);
      card.classList.add("is-photo-changing");
      if (counter) counter.textContent = `${String(nextIndex).padStart(2, "0")} / ${String(set.total).padStart(2, "0")}`;

      const preload = new Image();
      preload.onload = () => {
        if (Number(card.dataset.imageRequest) !== requestId) return;
        image.src = path;
        window.setTimeout(() => card.classList.remove("is-photo-changing"), 120);
      };
      preload.onerror = () => {
        if (Number(card.dataset.imageRequest) === requestId) card.classList.remove("is-photo-changing");
      };
      preload.src = path;
    }

    const selectCategory = (index) => {
      currentIndex = (index + categories.length) % categories.length;
      updateCards();
    };
    carousel.querySelectorAll("[data-content-category-step]").forEach((button) => {
      button.addEventListener("click", () => selectCategory(currentIndex + Number(button.dataset.contentCategoryStep)));
    });
    dots.addEventListener("click", (event) => {
      const dot = event.target.closest("[data-content-category-index]");
      if (dot) selectCategory(Number(dot.dataset.contentCategoryIndex));
    });
    carousel.addEventListener("keydown", (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.target.closest("a, [data-content-photo-step]")) return;
      const direction = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0;
      if (!direction) return;
      event.preventDefault();
      if (event.target.matches("[data-content-category-index]")) {
        const nextDot = (currentIndex + direction + categories.length) % categories.length;
        dots.querySelector(`[data-content-category-index="${nextDot}"]`)?.focus();
      }
      selectCategory(currentIndex + direction);
    });

    stage.addEventListener("pointerdown", (event) => {
      if (!event.isPrimary || event.button !== 0 || event.target.closest("button, a")) return;
      swipeStart = { id: event.pointerId, x: event.clientX, y: event.clientY };
      stage.setPointerCapture(event.pointerId);
    });
    stage.addEventListener("pointerup", (event) => {
      if (!swipeStart || swipeStart.id !== event.pointerId) return;
      const deltaX = event.clientX - swipeStart.x;
      const deltaY = event.clientY - swipeStart.y;
      swipeStart = null;
      if (Math.abs(deltaX) < 45 || Math.abs(deltaX) <= Math.abs(deltaY) * 1.15) return;
      selectCategory(currentIndex + (deltaX < 0 ? 1 : -1));
    });
    stage.addEventListener("pointercancel", () => { swipeStart = null; });

    updateCards();
    window.setInterval(() => {
      if (document.hidden || !carousel.closest("[data-story-panel]")?.classList.contains("is-active") || carousel.matches(":hover") || carousel.contains(document.activeElement)) return;
      changeImage(categories[currentIndex][0], 1);
    }, 6_500);
  }

  function setupContactForm() {
    const form = document.querySelector("#contactForm");
    if (!form) return;
    const note = form.querySelector("[data-form-note]");
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const subject = encodeURIComponent("A note for PewJay");
      const body = encodeURIComponent(`From: ${data.get("email")}\n\n${data.get("message")}`);
      if (note) note.textContent = "Opening your email app with your message…";
      window.location.href = `mailto:justinjayhernando900@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  function setupSocialHub() {
    const filterGroup = document.querySelector("[data-social-filter]")?.closest("[role='group']");
    if (!filterGroup) return;
    const filters = [...filterGroup.querySelectorAll("[data-social-filter]")];
    const cards = [...document.querySelectorAll("[data-social-card]")];
    const status = document.querySelector("[data-social-filter-status]");
    const update = (category) => {
      let visibleCount = 0;
      cards.forEach((card) => {
        const visible = category === "all" || card.dataset.socialCategory === category;
        card.hidden = !visible;
        if (visible) visibleCount += 1;
      });
      filters.forEach((filter) => filter.setAttribute("aria-pressed", String(filter.dataset.socialFilter === category)));
      if (status) status.textContent = category === "all" ? `Showing all ${visibleCount} platforms` : `Showing ${visibleCount} ${category === "watch" ? "watch & create" : category === "art" ? "art & updates" : "community"} platforms`;
    };
    filterGroup.addEventListener("click", (event) => {
      const filter = event.target.closest("[data-social-filter]");
      if (filter) update(filter.dataset.socialFilter);
    });
  }

  function setupPosterLightbox() {
    const dialog = document.querySelector("[data-lightbox-dialog]");
    const image = document.querySelector("[data-lightbox-image]");
    if (!dialog || !image) return;
    document.querySelectorAll("[data-lightbox]").forEach((button) => button.addEventListener("click", () => {
      image.src = button.dataset.lightbox;
      image.alt = button.getAttribute("aria-label") || "Expanded PewJay artwork";
      dialog.showModal();
      document.body.classList.add("lightbox-open");
    }));
    document.querySelector("[data-lightbox-close]")?.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener("close", () => { document.body.classList.remove("lightbox-open"); image.removeAttribute("src"); });
  }

  function setupEventsCountdown() {
    const list = document.querySelector("[data-event-list]");
    const template = document.querySelector("#eventCardTemplate");
    const dialog = document.querySelector("#eventFullscreen");
    if (!list || !template || !dialog) return;

    const releaseFormatter = new Intl.DateTimeFormat(undefined, {
      weekday: "long", month: "long", day: "numeric", year: "numeric",
      hour: "numeric", minute: "2-digit", timeZoneName: "short"
    });
    const formatValue = (value) => String(value).padStart(2, "0");

    eventCountdowns.forEach((event, index) => {
      const card = template.content.firstElementChild.cloneNode(true);
      card.dataset.eventIndex = String(index);
      card.querySelector("[data-event-number]").textContent = String(index + 1).padStart(2, "0");
      card.querySelector("[data-event-eyebrow]").textContent = event.eyebrow;
      card.querySelector("[data-event-title]").textContent = event.title;
      card.querySelector("[data-event-image]").src = event.image || "assets/event/bg.jpg";
      card.querySelector("[data-event-image]").alt = event.imageAlt || "PewJay event background";
      card.querySelector("[data-card-release]").dataset.eventRelease = event.id;
      card.querySelector("[data-event-timer]").dataset.eventTimer = event.id;
      card.querySelector("[data-event-countdown-heading]").dataset.eventCountdownHeading = event.id;
      card.querySelector("[data-card-announcement]").dataset.eventAnnouncement = event.id;
      card.querySelector("[data-open-event]").dataset.openEvent = String(index);
      list.append(card);
    });

    const updateValue = (node, value) => {
      if (!node || node.textContent === value) return;
      node.textContent = value;
      node.classList.remove("is-ticking");
      void node.offsetWidth;
      node.classList.add("is-ticking");
      window.setTimeout(() => node.classList.remove("is-ticking"), 480);
    };

    const updateCountdowns = () => {
      const now = Date.now();
      eventCountdowns.forEach((event) => {
        const target = event.countdownRelease ? new Date(event.countdownRelease).getTime() : Number.NaN;
        const hasDate = Number.isFinite(target);
        const remaining = hasDate ? Math.max(0, Math.floor((target - now) / 1000)) : 0;
        const isCountingDown = hasDate && remaining > 0;
        const values = isCountingDown ? {
          days: formatValue(Math.floor(remaining / 86400)),
          hours: formatValue(Math.floor((remaining % 86400) / 3600)),
          minutes: formatValue(Math.floor((remaining % 3600) / 60)),
          seconds: formatValue(remaining % 60)
        } : { days: "TBA", hours: "TBA", minutes: "TBA", seconds: "TBA" };
        const dateText = hasDate ? releaseFormatter.format(new Date(target)) : (event.countdownLabel || "TO BE ANNOUNCED");
        const announcementHeading = !hasDate ? "T B A" : (event.countdownOver || "NOW SHOWING");
        document.querySelectorAll("[data-event-timer]").forEach((group) => {
          if (group.dataset.eventTimer !== event.id) return;
          group.hidden = !isCountingDown;
          group.classList.toggle("is-tba", !hasDate);
          Object.entries(values).forEach(([unit, value]) => updateValue(group.querySelector(`[data-countdown-value="${unit}"]`), value));
        });
        document.querySelectorAll(`[data-event-countdown-heading="${event.id}"]`).forEach((node) => {
          node.textContent = "COUNTDOWNS";
          node.closest(".event-countdown-card__timer, .event-fullscreen__timer")?.classList.toggle("is-tba", !hasDate);
        });
        document.querySelectorAll(`[data-event-announcement="${event.id}"]`).forEach((node) => {
          node.querySelector("[data-event-announcement-heading]").textContent = announcementHeading;
          const subheading = node.querySelector("[data-event-announcement-text]");
          subheading.textContent = !hasDate ? "TO BE ANNOUNCED" : "";
          subheading.hidden = hasDate;
          node.hidden = isCountingDown;
        });
        document.querySelectorAll(`[data-event-release="${event.id}"]`).forEach((node) => { node.textContent = dateText; });
      });
    };

    const fullscreenImage = dialog.querySelector("[data-fullscreen-image]");
    const fullscreenTimer = dialog.querySelector("[data-fullscreen-timer]");
    const openFullscreen = (index, trigger) => {
      const event = eventCountdowns[index];
      if (!event) return;
      const rect = trigger.getBoundingClientRect();
      dialog.style.setProperty("--event-origin-x", `${rect.left + rect.width / 2}px`);
      dialog.style.setProperty("--event-origin-y", `${rect.top + rect.height / 2}px`);
      fullscreenImage.src = event.image || "assets/event/bg.jpg";
      fullscreenImage.alt = event.imageAlt || "PewJay event background";
      dialog.querySelector("[data-fullscreen-eyebrow]").textContent = event.eyebrow;
      dialog.querySelector("[data-fullscreen-title]").textContent = event.title;
      dialog.querySelector("[data-fullscreen-description]").textContent = event.description || "";
      dialog.querySelector("[data-fullscreen-release]").dataset.eventRelease = event.id;
      dialog.querySelector("[data-fullscreen-countdown-heading]").dataset.eventCountdownHeading = event.id;
      dialog.querySelector("[data-fullscreen-announcement]").dataset.eventAnnouncement = event.id;
      fullscreenTimer.dataset.eventTimer = event.id;
      const link = dialog.querySelector("[data-fullscreen-link]");
      link.href = event.link || "#";
      link.textContent = event.linkLabel || "Follow for updates";
      link.hidden = !event.link;
      dialog.classList.remove("is-closing", "is-opening");
      dialog.showModal();
      dialog.classList.add("is-opening");
      updateCountdowns();
    };

    list.addEventListener("click", (event) => {
      const button = event.target.closest("[data-open-event]");
      if (button) openFullscreen(Number(button.dataset.openEvent), button);
    });
    const finishClose = () => {
      if (!dialog.open || dialog.classList.contains("is-closing")) return;
      dialog.classList.remove("is-opening");
      dialog.classList.add("is-closing");
      window.setTimeout(() => {
        if (dialog.open) dialog.close();
        dialog.classList.remove("is-closing");
      }, 520);
    };
    dialog.querySelector("[data-close-event]").addEventListener("click", finishClose);
    dialog.addEventListener("cancel", (event) => { event.preventDefault(); finishClose(); });
    dialog.addEventListener("click", (event) => { if (event.target === dialog) finishClose(); });
    dialog.addEventListener("close", () => {
      dialog.classList.remove("is-opening", "is-closing");
      fullscreenImage.removeAttribute("src");
    });

    updateCountdowns();
    window.setInterval(updateCountdowns, 1000);
  }

  function setupPosters() {
    const feature = document.querySelector("[data-poster-feature]");
    const latestList = document.querySelector("[data-poster-latest-list]");
    const latestTemplate = document.querySelector("#posterLatestTemplate");
    if (!feature || !latestList || !latestTemplate) return;

    const formatReleaseDate = (value) => {
      if (!value) return "DATE TO BE ANNOUNCED";
      const date = new Date(`${value}T00:00:00`);
      if (Number.isNaN(date.getTime())) return value;
      return new Intl.DateTimeFormat(undefined, { month: "long", day: "numeric", year: "numeric" }).format(date);
    };
    const setLink = (link, label, href) => {
      link.querySelector("[data-poster-link-label]").textContent = label;
      link.href = href || "#";
      if (/^(https?:|assets\/)/i.test(href || "")) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      } else {
        link.removeAttribute("target");
        link.removeAttribute("rel");
      }
    };

    const featured = posterShowcase.featured;
    feature.querySelector("[data-poster-feature-image]").src = featured.image;
    feature.querySelector("[data-poster-feature-image]").alt = featured.imageAlt;
    feature.querySelector("[data-poster-feature-badge]").textContent = featured.badge;
    feature.querySelector("[data-poster-feature-heading]").textContent = featured.heading;
    feature.querySelector("[data-poster-feature-release]").textContent = formatReleaseDate(featured.releaseDate);
    feature.querySelector("[data-poster-feature-paragraph]").textContent = featured.paragraph;
    setLink(feature.querySelector("[data-poster-feature-link]"), featured.buttonText, featured.buttonLink);

    posterShowcase.latest.forEach((poster) => {
      const card = latestTemplate.content.firstElementChild.cloneNode(true);
      card.querySelector("[data-poster-latest-image]").src = poster.image;
      card.querySelector("[data-poster-latest-image]").alt = poster.imageAlt;
      card.querySelector("[data-poster-latest-heading]").textContent = poster.heading;
      card.querySelector("[data-poster-latest-release]").textContent = formatReleaseDate(poster.releaseDate);
      card.querySelector("[data-poster-latest-paragraph]").textContent = poster.paragraph;
      latestList.append(card);
    });
  }

  function setupTimeline() {
    const stage = document.querySelector("[data-timeline-stage]");
    if (!stage || !timelineMemories.length) return;
    const background = stage.querySelector("[data-timeline-background]");
    const backgroundNext = stage.querySelector("[data-timeline-background-next]");
    const memoryPanel = stage.querySelector("[data-timeline-memory]");
    const yearsHost = stage.querySelector("[data-timeline-years]");
    const indexNode = stage.querySelector("[data-memory-index]");
    const progress = stage.querySelector("[data-timeline-progress]");
    const yearNames = [...new Set(timelineMemories.map((memory) => memory.year || "TBA"))].sort((a, b) => {
      if (a === "TBA") return 1;
      if (b === "TBA") return -1;
      return b.localeCompare(a, undefined, { numeric: true });
    });
    const filters = ["ALL", ...yearNames];
    let selectedYear = "ALL";
    let visibleMemories = timelineMemories;
    let currentIndex = 0;
    let textTimer;
    let backgroundRequest = 0;
    let activeBackground = background;

    yearsHost.innerHTML = filters.map((year) => `<button type="button" data-year="${year}" aria-pressed="${year === selectedYear}" class="${year === selectedYear ? "is-selected" : ""}">${year}</button>`).join("");

    const formatReleaseDate = (value) => {
      if (!value) return "DATE TO BE ANNOUNCED";
      const date = new Date(`${value}T00:00:00`);
      if (Number.isNaN(date.getTime())) return value;
      return new Intl.DateTimeFormat(undefined, { month: "long", day: "numeric", year: "numeric" }).format(date);
    };
    const paintText = (memory) => {
      stage.querySelector("[data-memory-category]").textContent = memory.category;
      stage.querySelector("[data-memory-year]").textContent = memory.year || "TBA";
      stage.querySelector("[data-memory-release]").textContent = formatReleaseDate(memory.releaseDate);
      stage.querySelector("[data-memory-title]").textContent = memory.title;
      stage.querySelector("[data-memory-subheading]").textContent = memory.subheading;
      stage.querySelector("[data-memory-description]").textContent = memory.description;
    };
    const paintBackground = (memory, animate) => {
      const request = ++backgroundRequest;
      if (!animate) {
        background.classList.remove("is-changing", "is-ready");
        backgroundNext.classList.remove("is-changing", "is-ready");
        activeBackground = background;
        if (background.getAttribute("src") !== memory.image) background.src = memory.image;
        background.alt = memory.imageAlt;
        const showImage = () => {
          if (request === backgroundRequest) background.classList.add("is-ready");
        };
        if (background.complete && background.naturalWidth > 0) showImage();
        else {
          background.addEventListener("load", showImage, { once: true });
          background.addEventListener("error", showImage, { once: true });
        }
        return;
      }
      const outgoing = activeBackground;
      const incoming = outgoing === background ? backgroundNext : background;
      incoming.classList.remove("is-ready", "is-changing");
      const preload = new Image();
      preload.onload = () => {
        if (request !== backgroundRequest) return;
        incoming.src = memory.image;
        incoming.alt = memory.imageAlt;
        incoming.classList.add("is-ready");
        outgoing.classList.remove("is-ready");
        outgoing.classList.add("is-changing");
        activeBackground = incoming;
      };
      preload.onerror = () => {
        if (request !== backgroundRequest) return;
        incoming.src = memory.image;
        incoming.alt = memory.imageAlt;
        incoming.classList.add("is-ready");
        outgoing.classList.remove("is-ready");
        outgoing.classList.add("is-changing");
        activeBackground = incoming;
      };
      preload.src = memory.image;
    };
    const render = (animate = true) => {
      if (!visibleMemories.length) return;
      currentIndex = (currentIndex + visibleMemories.length) % visibleMemories.length;
      const memory = visibleMemories[currentIndex];
      if (indexNode) indexNode.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(visibleMemories.length).padStart(2, "0")}`;
      if (progress) progress.style.width = `${((currentIndex + 1) / visibleMemories.length) * 100}%`;
      paintBackground(memory, animate);
      window.clearTimeout(textTimer);
      if (!animate) {
        paintText(memory);
        return;
      }
      memoryPanel.classList.remove("is-entering", "is-leaving");
      void memoryPanel.offsetWidth;
      memoryPanel.classList.add("is-leaving");
      textTimer = window.setTimeout(() => {
        paintText(memory);
        memoryPanel.classList.remove("is-leaving");
        memoryPanel.classList.add("is-entering");
        textTimer = window.setTimeout(() => memoryPanel.classList.remove("is-entering"), 650);
      }, 160);
    };
    const selectYear = (year) => {
      selectedYear = year;
      visibleMemories = year === "ALL" ? timelineMemories : timelineMemories.filter((memory) => (memory.year || "TBA") === year);
      currentIndex = 0;
      yearsHost.querySelectorAll("[data-year]").forEach((button) => {
        const selected = button.dataset.year === selectedYear;
        button.classList.toggle("is-selected", selected);
        button.setAttribute("aria-pressed", String(selected));
      });
      render();
    };

    yearsHost.addEventListener("click", (event) => {
      const button = event.target.closest("[data-year]");
      if (button && button.dataset.year !== selectedYear) selectYear(button.dataset.year);
    });
    stage.querySelector("[data-timeline-prev]").addEventListener("click", () => { currentIndex -= 1; render(); });
    stage.querySelector("[data-timeline-next]").addEventListener("click", () => { currentIndex += 1; render(); });
    let wheelAmount = 0;
    let wheelTimer;
    stage.addEventListener("wheel", (event) => {
      const delta = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
      if (delta === 0) return;
      event.preventDefault();
      wheelAmount += delta;
      window.clearTimeout(wheelTimer);
      wheelTimer = window.setTimeout(() => {
        const amount = wheelAmount;
        wheelAmount = 0;
        if (Math.abs(amount) < 28) return;
        const direction = Math.sign(amount);
        if (direction !== 0) {
          currentIndex += direction;
          render();
        }
      }, 140);
    }, { passive: false });
    document.addEventListener("keydown", (event) => {
      if (!stage.contains(event.target) || event.altKey || event.ctrlKey || event.metaKey || event.target.closest("button, a, input, select, textarea")) return;
      if (event.key === "ArrowLeft") { event.preventDefault(); currentIndex -= 1; render(); }
      if (event.key === "ArrowRight") { event.preventDefault(); currentIndex += 1; render(); }
    });

    let touchStart = null;
    stage.addEventListener("touchstart", (event) => {
      touchStart = event.target.closest("button") ? null : [event.changedTouches[0].clientX, event.changedTouches[0].clientY];
    }, { passive: true });
    stage.addEventListener("touchmove", (event) => {
      if (!touchStart) return;
      const touch = event.changedTouches[0];
      if (Math.abs(touch.clientX - touchStart[0]) > 12) event.preventDefault();
    }, { passive: false });
    stage.addEventListener("touchend", (event) => {
      if (!touchStart) return;
      const touch = event.changedTouches[0];
      const deltaX = touchStart[0] - touch.clientX;
      const deltaY = touchStart[1] - touch.clientY;
      if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY)) {
        currentIndex += deltaX > 0 ? 1 : -1;
        render();
      }
      touchStart = null;
    }, { passive: true });

    render(false);
  }

  function setupFandomCollaboration() {
    const list = document.querySelector("[data-fandom-collab-list]");
    const template = document.querySelector("#fandomCollabCardTemplate");
    const dialog = document.querySelector("#fandomProfileDialog");
    if (!list || !template || !dialog) return;

    const cardNodes = [];
    const cardUserIndices = fandomCollaborators.map(() => 0);
    const getUsers = (collaborator) => Array.isArray(collaborator.users) ? collaborator.users : [];
    const setAvatar = (image, placeholder, photo, name) => {
      if (!photo) {
        image.removeAttribute("src");
        image.alt = "";
        image.hidden = true;
        placeholder.hidden = false;
        return;
      }
      image.alt = `${name} profile photo`;
      image.onload = () => { image.hidden = false; placeholder.hidden = true; };
      image.onerror = () => { image.hidden = true; placeholder.hidden = false; };
      image.src = photo;
    };
    const renderCardAvatars = (card, users, selectedIndex) => {
      const avatarList = card.querySelector("[data-fandom-avatar-list]");
      avatarList.replaceChildren();
      avatarList.classList.toggle("has-multiple", users.length > 1);
      avatarList.dataset.userCount = String(users.length);
      const commonPositions = {
        1: [[50, 62]],
        2: [[25, 45], [75, 70]],
        3: [[20, 72], [50, 32], [80, 72]],
        4: [[24, 38], [76, 38], [24, 75], [76, 75]],
        5: [[16, 48], [38, 28], [62, 28], [84, 48], [50, 76]],
        6: [[17, 32], [50, 28], [83, 32], [17, 70], [50, 76], [83, 70]]
      };
      users.forEach((user, userIndex) => {
        const avatar = document.createElement("button");
        avatar.type = "button";
        avatar.className = `fandom-avatar-option${userIndex === selectedIndex ? " is-selected" : ""}`;
        const positions = commonPositions[users.length];
        const rows = Math.ceil(users.length / 3);
        const row = Math.floor(userIndex / 3);
        const position = positions?.[userIndex] || [20 + (userIndex % 3) * 30, rows < 2 ? 50 : 20 + (row / (rows - 1)) * 60];
        avatar.style.setProperty("--avatar-x", `${position[0]}%`);
        avatar.style.setProperty("--avatar-y", `${position[1]}%`);
        avatar.dataset.cardAvatarIndex = String(userIndex);
        avatar.setAttribute("aria-label", `Select ${user.name} profile`);
        avatar.setAttribute("aria-pressed", String(userIndex === selectedIndex));
        if (user.photo) {
          const image = document.createElement("img");
          image.src = user.photo;
          image.alt = "";
          image.loading = "lazy";
          image.onerror = () => {
            const placeholder = document.createElement("i");
            placeholder.className = "fa-regular fa-user";
            placeholder.setAttribute("aria-hidden", "true");
            avatar.replaceChildren(placeholder);
          };
          avatar.append(image);
        } else {
          const placeholder = document.createElement("i");
          placeholder.className = "fa-regular fa-user";
          placeholder.setAttribute("aria-hidden", "true");
          avatar.append(placeholder);
        }
        avatarList.append(avatar);
      });
    };

    const renderCardProfile = (fandomIndex, animate = false) => {
      const collaborator = fandomCollaborators[fandomIndex];
      const users = getUsers(collaborator);
      const user = users[cardUserIndices[fandomIndex]];
      const card = cardNodes[fandomIndex];
      if (!user || !card) return;
      const update = () => {
        card.querySelector("[data-fandom-user-name]").textContent = user.name;
        card.querySelector("[data-fandom-username]").textContent = user.username;
        card.querySelector("[data-card-user-index]").textContent = `${String(cardUserIndices[fandomIndex] + 1).padStart(2, "0")} / ${String(users.length).padStart(2, "0")}`;
        const openButton = card.querySelector("[data-open-fandom-profile]");
        openButton.dataset.fandomIndex = String(fandomIndex);
        openButton.dataset.userIndex = String(cardUserIndices[fandomIndex]);
        renderCardAvatars(card, users, cardUserIndices[fandomIndex]);
      };
      card.querySelector("[data-fandom-profile-controls]").hidden = users.length < 2;
      if (!animate) { update(); return; }
      card.classList.remove("is-user-entering", "is-user-switching");
      void card.offsetWidth;
      card.classList.add("is-user-switching");
      window.setTimeout(() => {
        update();
        card.classList.remove("is-user-switching");
        card.classList.add("is-user-entering");
        window.setTimeout(() => card.classList.remove("is-user-entering"), 520);
      }, 130);
    };

    fandomCollaborators.forEach((collaborator, index) => {
      const card = template.content.firstElementChild.cloneNode(true);
      card.dataset.fandomIndex = String(index);
      card.dataset.fandomTheme = collaborator.shortName.toLowerCase().replace(/\s+/g, "-");
      card.style.setProperty("--fandom-accent", collaborator.accent || "#8bdfff");
      card.querySelector("[data-fandom-background]").src = collaborator.background;
      card.querySelector("[data-fandom-background]").style.objectPosition = collaborator.backgroundPosition || "center 45%";
      card.querySelector("[data-fandom-background]").alt = "";
      card.querySelector("[data-fandom-name]").textContent = collaborator.fandom;
      card.querySelector("[data-fandom-logo]").src = collaborator.filmLogo;
      card.querySelector("[data-fandom-logo]").alt = collaborator.fandom;
      card.querySelector("[data-fandom-index]").textContent = `0${index + 1} / 03`;
      cardNodes[index] = card;
      renderCardProfile(index);
      list.append(card);
    });

    const closeButton = dialog.querySelector("[data-close-fandom-profile]");
    const fullscreenPhoto = dialog.querySelector("[data-profile-photo-fullscreen]");
    const fullscreenGrid = dialog.querySelector(".fandom-profile-dialog__grid");
    let activeFandomIndex = 0;
    let activeUserIndex = 0;
    let fullscreenTimer;
    const paintFullscreenUser = () => {
      const collaborator = fandomCollaborators[activeFandomIndex];
      const users = getUsers(collaborator);
      const user = users[activeUserIndex];
      if (!user) return;
      dialog.querySelector("[data-profile-name]").textContent = user.name;
      dialog.querySelector("[data-profile-username]").textContent = user.username;
      dialog.querySelector("[data-profile-paragraph]").textContent = user.paragraph;
      setAvatar(fullscreenPhoto, dialog.querySelector("[data-profile-avatar-placeholder-fullscreen]"), user.photo, user.name);
      const socialList = dialog.querySelector("[data-profile-social-links]");
      const socialNote = dialog.querySelector("[data-profile-social-note]");
      const socialLinks = Array.isArray(user.socialLink)
        ? user.socialLink
        : typeof user.socialLink === "string" && user.socialLink.trim()
          ? [{ name: "Social profile", url: user.socialLink, icon: "fa-arrow-up-right-from-square", iconStyle: "solid" }]
          : [];
      socialList.replaceChildren();
      socialLinks.forEach((profile) => {
        const href = typeof profile?.url === "string" ? profile.url.trim() : "";
        if (!/^https?:\/\//i.test(href)) return;
        const platform = typeof profile.name === "string" && profile.name.trim() ? profile.name.trim() : "Social profile";
        const iconName = typeof profile.icon === "string" && /^fa-[a-z0-9-]+$/i.test(profile.icon) ? profile.icon : "fa-arrow-up-right-from-square";
        const iconStyle = profile.iconStyle === "solid" || iconName === "fa-arrow-up-right-from-square" ? "fa-solid" : "fa-brands";
        const link = document.createElement("a");
        link.className = "fandom-profile-dialog__social-link";
        link.href = href;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.setAttribute("aria-label", `Visit ${platform} profile for ${user.name}`);
        const icon = document.createElement("i");
        icon.classList.add(iconStyle, iconName);
        icon.setAttribute("aria-hidden", "true");
        const label = document.createElement("span");
        label.textContent = platform;
        link.append(icon, label);
        socialList.append(link);
      });
      socialList.hidden = socialList.childElementCount === 0;
      socialNote.hidden = !socialList.hidden;
      const controls = dialog.querySelector("[data-dialog-profile-controls]");
      controls.hidden = users.length < 2;
      dialog.querySelector("[data-dialog-user-index]").textContent = `${String(activeUserIndex + 1).padStart(2, "0")} / ${String(users.length).padStart(2, "0")}`;
    };
    const switchFullscreenUser = (direction) => {
      const users = getUsers(fandomCollaborators[activeFandomIndex]);
      if (users.length < 2) return;
      activeUserIndex = (activeUserIndex + direction + users.length) % users.length;
      window.clearTimeout(fullscreenTimer);
      fullscreenGrid.classList.remove("is-user-entering", "is-user-switching");
      void fullscreenGrid.offsetWidth;
      fullscreenGrid.classList.add("is-user-switching");
      fullscreenTimer = window.setTimeout(() => {
        paintFullscreenUser();
        fullscreenGrid.classList.remove("is-user-switching");
        fullscreenGrid.classList.add("is-user-entering");
        fullscreenTimer = window.setTimeout(() => fullscreenGrid.classList.remove("is-user-entering"), 520);
      }, 140);
    };
    const openProfile = (fandomIndex, userIndex, trigger) => {
      const collaborator = fandomCollaborators[fandomIndex];
      const user = getUsers(collaborator)[userIndex];
      if (!collaborator || !user) return;
      const rect = trigger.getBoundingClientRect();
      dialog.style.setProperty("--profile-origin-x", `${rect.left + rect.width / 2}px`);
      dialog.style.setProperty("--profile-origin-y", `${rect.top + rect.height / 2}px`);
      const profileBackground = dialog.querySelector("[data-profile-background]");
      profileBackground.src = collaborator.background;
      profileBackground.style.objectPosition = collaborator.backgroundPosition || "center 45%";
      dialog.querySelector("[data-profile-fandom]").textContent = collaborator.fandom;
      activeFandomIndex = fandomIndex;
      activeUserIndex = userIndex;
      paintFullscreenUser();
      dialog.classList.remove("is-opening", "is-closing");
      dialog.showModal();
      dialog.classList.add("is-opening");
    };

    list.addEventListener("click", (event) => {
      const avatar = event.target.closest("[data-card-avatar-index]");
      if (avatar) {
        const fandomIndex = Number(avatar.closest("[data-fandom-index]").dataset.fandomIndex);
        cardUserIndices[fandomIndex] = Number(avatar.dataset.cardAvatarIndex);
        renderCardProfile(fandomIndex, true);
        return;
      }
      const stepButton = event.target.closest("[data-card-user-step]");
      if (stepButton) {
        const fandomIndex = Number(stepButton.closest("[data-fandom-index]").dataset.fandomIndex);
        const users = getUsers(fandomCollaborators[fandomIndex]);
        cardUserIndices[fandomIndex] = (cardUserIndices[fandomIndex] + Number(stepButton.dataset.cardUserStep) + users.length) % users.length;
        renderCardProfile(fandomIndex, true);
        return;
      }
      const button = event.target.closest("[data-open-fandom-profile]");
      if (button) openProfile(Number(button.dataset.fandomIndex), Number(button.dataset.userIndex), button);
    });
    const finishClose = () => {
      if (!dialog.open || dialog.classList.contains("is-closing")) return;
      dialog.classList.remove("is-opening");
      dialog.classList.add("is-closing");
      window.setTimeout(() => {
        if (dialog.open) dialog.close();
        dialog.classList.remove("is-closing");
      }, 520);
    };
    closeButton.addEventListener("click", finishClose);
    dialog.querySelectorAll("[data-dialog-user-step]").forEach((button) => button.addEventListener("click", () => switchFullscreenUser(Number(button.dataset.dialogUserStep))));
    dialog.addEventListener("cancel", (event) => { event.preventDefault(); finishClose(); });
    dialog.addEventListener("click", (event) => { if (event.target === dialog) finishClose(); });
    dialog.addEventListener("close", () => dialog.classList.remove("is-opening", "is-closing"));
  }

  function setup() {
    const isMaintenancePage = document.body.classList.contains("page-maintenance") || location.pathname.toLowerCase().endsWith("/maintenance.html");
    if (MAINTENANCE_MODE && !isMaintenancePage) {
      location.replace("maintenance.html");
      return;
    }
    setupImageProtection();
    mountSharedRegions();
    setupImageLoaders();
    setupNavigationPromoCountdown();
    setupNavigationPromoDropdown();
    setupLocalClock();
    setupNavigation();
    setupPageTransition();
    setupIntro();
    setupCookieNotice();
    setupBackToTop();
    setupInCinemas();
    setupTheaters();
    setupFansHero();
    setupStoryDeck();
    setupWhatsNew();
    setupRotatingHeading();
    setupContentShowcase();
    setupContactForm();
    setupSocialHub();
    setupPosterLightbox();
    setupEventsCountdown();
    setupPosters();
    setupTimeline();
    setupFandomCollaboration();
  }

  function setupImageProtection() {
    const isImageTarget = (target) => target instanceof Element && target.closest("img");

    document.addEventListener("contextmenu", (event) => {
      if (isImageTarget(event.target)) event.preventDefault();
    }, true);

    document.addEventListener("dragstart", (event) => {
      if (isImageTarget(event.target)) event.preventDefault();
    }, true);
  }

  function setupImageLoaders() {
    const loaderLogos = {
      trolls: "assets/trolls-logo-load.png",
      elemental: "assets/elemental-logo-load.png",
      angryBirds: "assets/angry-birds-logo-load.png",
      default: "assets/logo-name.png"
    };
    const isDecorativeImage = (source) => /(?:logo|favicon|icon)(?:[-_.\/]|$)/i.test(source);
    const getLoaderLogo = (image, source) => {
      const details = `${source} ${image.alt || ""} ${typeof image.className === "string" ? image.className : ""}`.toLowerCase();
      if (/trolls|broppy/.test(details)) return loaderLogos.trolls;
      if (/elemental|ember|wade/.test(details)) return loaderLogos.elemental;
      if (/angry[-_\s]?birds|angrybirds|\babm(?:\d|\W|$)/.test(details)) return loaderLogos.angryBirds;
      return loaderLogos.default;
    };
    const clearLoadingState = (image) => {
      image.classList.remove("site-image-loader", "site-image-loader--loading", "site-image-loader--failed");
      image.style.removeProperty("--site-image-loader-logo");
    };
    const prepareImage = (image) => {
      if (!(image instanceof HTMLImageElement)) return;
      const source = image.getAttribute("src") || image.getAttribute("srcset") || "";
      if (!source.trim() || image.hasAttribute("data-skip-image-loader")) {
        clearLoadingState(image);
        return;
      }
      if (isDecorativeImage(source)) {
        clearLoadingState(image);
        return;
      }

      const logoPath = getLoaderLogo(image, source);
      image.style.setProperty("--site-image-loader-logo", `url("${new URL(logoPath, document.baseURI).href}")`);
      image.classList.add("site-image-loader");
      if (image.complete) {
        image.classList.remove("site-image-loader--loading");
        image.classList.toggle("site-image-loader--failed", image.naturalWidth === 0);
        if (image.naturalWidth > 0) clearLoadingState(image);
      } else {
        image.classList.remove("site-image-loader--failed");
        image.classList.add("site-image-loader--loading");
      }
    };
    const finishImage = (image, failed = false) => {
      if (!(image instanceof HTMLImageElement) || !image.classList.contains("site-image-loader")) return;
      image.classList.remove("site-image-loader--loading");
      if (failed) image.classList.add("site-image-loader--failed");
      else clearLoadingState(image);
    };
    const scanNode = (node) => {
      if (!(node instanceof Element)) return;
      if (node.matches("img")) prepareImage(node);
      node.querySelectorAll("img").forEach(prepareImage);
    };

    document.addEventListener("load", (event) => finishImage(event.target), true);
    document.addEventListener("error", (event) => finishImage(event.target, true), true);
    document.querySelectorAll("img").forEach(prepareImage);

    const observer = new MutationObserver((records) => {
      records.forEach((record) => {
        if (record.type === "attributes") prepareImage(record.target);
        else record.addedNodes.forEach(scanNode);
      });
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["src", "srcset"],
      childList: true,
      subtree: true
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", setup, { once: true });
  else setup();
})();
