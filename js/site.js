/* ==========================================================================
   Shared site behaviour: placeholders, car cards, filters, gallery, WhatsApp.
   No frameworks, no network requests beyond the compressed car photos.
   ========================================================================== */

(function () {
  "use strict";

  // Enables scroll-reveal styles only when JS is running (no-JS fallback stays visible)
  document.documentElement.classList.add("js");

  /* Small WhatsApp icon used in buttons on every page. */
  const WA_ICON =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.96L0 24l6.3-1.65a11.87 11.87 0 0 0 5.76 1.47h.01c6.56 0 11.9-5.34 11.9-11.9a11.83 11.83 0 0 0-3.45-8.44ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.64-.24-.37a9.86 9.86 0 0 1-1.51-5.28c0-5.46 4.44-9.9 9.9-9.9a9.84 9.84 0 0 1 7 2.9 9.83 9.83 0 0 1 2.9 7c0 5.46-4.44 9.9-9.9 9.9Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z"/></svg>';

  /* Price ranges used by both the Home search and the Cars filters. */
  const PRICE_RANGES = [
    { value: "", label: "Any price", min: 0, max: Infinity },
    { value: "0-10000", label: "Under $10,000", min: 0, max: 10000 },
    { value: "10000-15000", label: "$10,000 – $15,000", min: 10000, max: 15000 },
    { value: "15000-20000", label: "$15,000 – $20,000", min: 15000, max: 20000 },
    { value: "20000-25000", label: "$20,000 – $25,000", min: 20000, max: 25000 },
    { value: "25000-999999", label: "$25,000 and above", min: 25000, max: Infinity }
  ];

  const YEAR_OPTIONS = [
    { value: "", label: "Any year" },
    { value: "2019", label: "2019 or newer" },
    { value: "2017", label: "2017 or newer" },
    { value: "2015", label: "2015 or newer" },
    { value: "old", label: "2014 or older" }
  ];

  /* Escape text inserted into HTML templates. */
  function esc(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* Turn an Unsplash photo ID into a small, compressed image URL.
     Local file paths (e.g. "images/hilux-1.jpg") are used as-is. */
  function photoUrl(id, width) {
    if (String(id).indexOf("photo-") !== 0) return id;
    return "https://images.unsplash.com/" + id +
      "?auto=format&fit=crop&w=" + width + "&q=65";
  }

  /* Responsive image attributes: the browser picks the smallest suitable file. */
  function photoAttrs(id, alt, eager, sizes) {
    const safeAlt = esc(alt);
    const loading = eager ? ' loading="eager"' : ' loading="lazy"';
    if (String(id).indexOf("photo-") !== 0) {
      return 'src="' + esc(id) + '" alt="' + safeAlt + '"' + loading +
        ' decoding="async" width="800" height="533"';
    }
    const srcset = [480, 800, 1200]
      .map(function (w) { return photoUrl(id, w) + " " + w + "w"; })
      .join(", ");
    const widthHints = sizes || "(max-width: 639px) 92vw, (max-width: 959px) 45vw, 360px";
    return 'src="' + photoUrl(id, 800) + '"' +
      ' srcset="' + srcset + '"' +
      ' sizes="' + widthHints + '"' +
      ' alt="' + safeAlt + '"' + loading + ' decoding="async" width="800" height="533"';
  }

  /* Unique sorted values from the car data for a given field. */
  function uniqueValues(field) {
    return CARS.map(function (car) { return car[field]; })
      .filter(function (v, i, arr) { return arr.indexOf(v) === i; })
      .sort();
  }

  /* Fill a <select> with {value, label} options. */
  function setOptions(select, options) {
    if (!select) return;
    select.innerHTML = options.map(function (opt) {
      return '<option value="' + esc(opt.value) + '">' + esc(opt.label) + "</option>";
    }).join("");
  }

  function simpleOptions(field, label) {
    return [{ value: "", label: "Any " + (label || field.toLowerCase()) }].concat(
      uniqueValues(field).map(function (v) { return { value: v, label: v }; })
    );
  }

  /* Replace every [data-site] placeholder from js/config.js. */
  function fillPlaceholders() {
    const values = {
      name: DEALERSHIP.name,
      town: DEALERSHIP.town,
      "phone-display": DEALERSHIP.phoneDisplay,
      "whatsapp-display": DEALERSHIP.whatsappDisplay,
      address: DEALERSHIP.address,
      email: DEALERSHIP.email
    };

    Object.keys(values).forEach(function (key) {
      document.querySelectorAll('[data-site="' + key + '"]').forEach(function (el) {
        el.textContent = values[key];
      });
    });

    document.querySelectorAll('[data-site="phone-link"]').forEach(function (el) {
      el.setAttribute("href", phoneUrl());
    });

    const generalMessage = "Hi " + DEALERSHIP.name +
      ", I would like to enquire about a car.";
    document.querySelectorAll("[data-wa-general]").forEach(function (el) {
      el.setAttribute("href", whatsappUrl(generalMessage));
    });

    document.title = DEALERSHIP.name + " | " +
      (document.body.dataset.pageTitle || "Cars");

    // Floating WhatsApp button, present on every page
    const floatBtn = document.createElement("a");
    floatBtn.className = "wa-float";
    floatBtn.setAttribute("href", whatsappUrl(generalMessage));
    floatBtn.setAttribute("aria-label", "Chat with us on WhatsApp");
    floatBtn.setAttribute("target", "_blank");
    floatBtn.setAttribute("rel", "noopener noreferrer");
    floatBtn.innerHTML = WA_ICON;
    document.body.appendChild(floatBtn);
  }

  /* HTML for one car card (used on Home and Cars). */
  function carCardHtml(car, headingTag) {
    const tag = headingTag || "h3";
    const name = carName(car);
    const href = "car.html?id=" + encodeURIComponent(car.id);
    return (
      '<article class="car-card reveal' + (car.sold ? " car-card--sold" : "") + '">' +
        '<a class="car-card__media" href="' + href + '">' +
          '<img ' + photoAttrs(car.photos[0], name) + ">" +
          (car.sold ? '<span class="badge badge--sold">Sold</span>' : "") +
        "</a>" +
        '<div class="car-card__body">' +
          '<' + tag + ' class="car-card__title"><a href="' + href + '">' + esc(name) + "</a></" + tag + ">" +
          '<p class="car-card__price">' + formatPrice(car.price) + "</p>" +
          '<p class="car-card__specs">' +
            "<span>" + car.year + "</span>" +
            "<span>" + formatMileage(car.mileage) + "</span>" +
            "<span>" + esc(car.fuel) + "</span>" +
            "<span>" + esc(car.transmission) + "</span>" +
          "</p>" +
          '<div class="car-card__footer"><a href="' + href + '">View details &rarr;</a></div>' +
        "</div>" +
      "</article>"
    );
  }

  /* Scroll-reveal: lightweight IntersectionObserver (transform + opacity only). */
  let revealObserver = null;
  function observeReveals() {
    const items = document.querySelectorAll(".reveal:not(.is-visible)");

    // Gentle stagger for cards and reason blocks
    document.querySelectorAll(".car-grid, .reasons").forEach(function (group) {
      group.querySelectorAll(".reveal").forEach(function (el, i) {
        el.style.setProperty("--d", Math.min(i * 0.06, 0.36) + "s");
      });
    });

    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { rootMargin: "0px 0px -24px 0px", threshold: 0.04 });
    }
    items.forEach(function (el) { revealObserver.observe(el); });
  }

  /* Compact header shadow once the visitor scrolls. */
  function initHeaderScroll() {
    if (!document.getElementById("site-header")) return;
    const sync = function () {
      document.body.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", sync, { passive: true });
    sync();
  }

  /* -------------------------------------------------------------------- */
  /* Home page                                                             */
  /* -------------------------------------------------------------------- */
  function initHome() {
    const makeValues = [{ value: "", label: "Any make" }].concat(
      uniqueValues("make").map(function (v) { return { value: v, label: v }; })
    );
    setOptions(document.getElementById("home-make"), makeValues);
    setOptions(document.getElementById("home-price"), PRICE_RANGES.map(function (r) {
      return { value: r.value, label: r.label };
    }));
    setOptions(document.getElementById("home-body"), simpleOptions("bodyType", "body type"));

    // 6 featured available cars from js/cars.js
    const featured = CARS.filter(function (car) { return car.featured && !car.sold; })
      .slice(0, 6);
    if (featured.length < 6) {
      CARS.forEach(function (car) {
        if (featured.length < 6 && !car.sold && featured.indexOf(car) === -1) {
          featured.push(car);
        }
      });
    }
    document.getElementById("featured-cars").innerHTML =
      featured.map(carCardHtml).join("");

    // Send the quick search to the Cars page with the chosen filters
    document.getElementById("home-search").addEventListener("submit", function (e) {
      e.preventDefault();
      const params = new URLSearchParams();
      const make = document.getElementById("home-make").value;
      const price = document.getElementById("home-price").value;
      const body = document.getElementById("home-body").value;
      if (make) params.set("make", make);
      if (price) params.set("price", price);
      if (body) params.set("body", body);
      const query = params.toString();
      window.location.href = "cars.html" + (query ? "?" + query : "");
    });
  }

  /* -------------------------------------------------------------------- */
  /* Cars page: all cars + five core filters (plus body type)              */
  /* -------------------------------------------------------------------- */
  function initCars() {
    setOptions(document.getElementById("f-make"), simpleOptions("make"));
    setOptions(document.getElementById("f-price"), PRICE_RANGES);
    setOptions(document.getElementById("f-year"), YEAR_OPTIONS);
    setOptions(document.getElementById("f-fuel"), simpleOptions("fuel"));
    setOptions(document.getElementById("f-transmission"), simpleOptions("transmission"));
    setOptions(document.getElementById("f-body"), simpleOptions("bodyType", "body type"));

    const form = document.getElementById("car-filters");
    const fields = ["make", "price", "year", "fuel", "transmission", "body"];
    const urlParams = new URLSearchParams(window.location.search);

    fields.forEach(function (name) {
      const el = form.elements[name];
      if (el && urlParams.has(name)) el.value = urlParams.get(name);
    });

    function render() {
      const values = {};
      fields.forEach(function (name) { values[name] = form.elements[name].value; });
      const range = PRICE_RANGES.find(function (r) { return r.value === values.price; }) ||
        PRICE_RANGES[0];

      const matches = CARS.filter(function (car) {
        if (values.make && car.make !== values.make) return false;
        if (values.body && car.bodyType !== values.body) return false;
        if (values.fuel && car.fuel !== values.fuel) return false;
        if (values.transmission && car.transmission !== values.transmission) return false;
        if (car.price < range.min || car.price >= range.max) return false;
        if (values.year === "old") {
          if (car.year > 2014) return false;
        } else if (values.year && car.year < Number(values.year)) {
          return false;
        }
        return true;
      });

      document.getElementById("all-cars").innerHTML = matches.length
        ? matches.map(function (car) { return carCardHtml(car, "h2"); }).join("")
        : '<div class="empty-state"><p>No cars match those filters.</p>' +
          '<button class="btn btn--outline" type="button" id="empty-clear">Clear filters</button></div>';

      const count = document.getElementById("result-count");
      count.textContent = matches.length + " of " + CARS.length + " cars shown";

      const emptyClear = document.getElementById("empty-clear");
      if (emptyClear) emptyClear.addEventListener("click", clearFilters);
      observeReveals();

      // Keep the URL in sync so a filtered view can be shared or bookmarked
      const params = new URLSearchParams();
      fields.forEach(function (name) { if (values[name]) params.set(name, values[name]); });
      const query = params.toString();
      history.replaceState(null, "", "cars.html" + (query ? "?" + query : ""));
    }

    function clearFilters() {
      fields.forEach(function (name) { form.elements[name].value = ""; });
      render();
    }

    form.addEventListener("change", render);
    document.getElementById("clear-filters").addEventListener("click", clearFilters);
    render();
  }

  /* -------------------------------------------------------------------- */
  /* Car details page                                                      */
  /* -------------------------------------------------------------------- */
  function initCarDetail() {
    const id = new URLSearchParams(window.location.search).get("id");
    const car = findCar(id);
    const root = document.getElementById("detail-root");

    if (!car) {
      document.getElementById("crumb-name").textContent = "Not found";
      root.innerHTML =
        '<div class="empty-state empty-state--wide">' +
          "<p>We could not find that car. It may have been removed.</p>" +
          '<a class="btn btn--primary" href="cars.html">See all cars</a>' +
        "</div>";
      return;
    }

    const name = carName(car);
    document.title = name + " | " + DEALERSHIP.name;
    document.getElementById("crumb-name").textContent = name;

    // Photo gallery: large main photo + clickable thumbnails
    const thumbs = car.photos.map(function (photo, index) {
      return '<button class="gallery__thumb" type="button" data-photo="' + esc(photo) + '"' +
        ' aria-label="Show photo ' + (index + 1) + '" aria-pressed="' + (index === 0) + '">' +
          '<img ' + photoAttrs(photo, name + " photo " + (index + 1), false) + ">" +
        "</button>";
    }).join("");

    const message = "Hi " + DEALERSHIP.name + ", I am interested in the " +
      name + " (" + formatPrice(car.price) + "). Is it still available?";
    const contactMessage = "Hi " + DEALERSHIP.name +
      ", the " + name + " is listed as sold. Do you have something similar?";

    const actions = car.sold
      ? '<a class="btn btn--outline btn--block" href="' + whatsappUrl(contactMessage) +
        '" target="_blank" rel="noopener noreferrer">Ask about similar cars</a>'
      : '<a class="btn btn--primary btn--block" href="' + whatsappUrl(message) +
        '" target="_blank" rel="noopener noreferrer">' + WA_ICON +
        "WhatsApp us about this car</a>" +
        '<a class="btn btn--outline btn--block" href="' + phoneUrl() + '">Call us</a>';

    const mainSizes = "(max-width: 639px) 92vw, 60vw";
    root.innerHTML =
      '<div class="gallery">' +
        '<div class="gallery__main"><img id="gallery-main" ' +
          photoAttrs(car.photos[0], name, true, mainSizes) + "></div>" +
        '<div class="gallery__thumbs">' + thumbs + "</div>" +
      "</div>" +
      "<div>" +
        (car.sold ? '<span class="detail-status">Sold</span>' : "") +
        '<h1 class="detail-title">' + esc(name) + "</h1>" +
        '<p class="detail-price">' + DEALERSHIP.currency + " " + formatPrice(car.price) + "</p>" +
        '<p class="detail-desc">' + esc(car.description) + "</p>" +
        '<dl class="specs">' +
          "<div><dt>Year</dt><dd>" + car.year + "</dd></div>" +
          "<div><dt>Mileage</dt><dd>" + formatMileage(car.mileage) + "</dd></div>" +
          "<div><dt>Engine</dt><dd>" + esc(car.engine) + "</dd></div>" +
          "<div><dt>Fuel</dt><dd>" + esc(car.fuel) + "</dd></div>" +
          "<div><dt>Transmission</dt><dd>" + esc(car.transmission) + "</dd></div>" +
          "<div><dt>Condition</dt><dd>" + esc(car.condition) + "</dd></div>" +
          "<div><dt>Body type</dt><dd>" + esc(car.bodyType) + "</dd></div>" +
          "<div><dt>Make</dt><dd>" + esc(car.make) + "</dd></div>" +
        "</dl>" +
        '<div class="detail-actions">' + actions + "</div>" +
        '<p class="detail-note">Price in ' + DEALERSHIP.currency +
          ". Viewing in <span data-site=\"town\"></span> — message us to arrange a time.</p>" +
      "</div>";

    // Replace the town placeholder injected in the note above
    root.querySelector('[data-site="town"]').textContent = DEALERSHIP.town;

    // Swap the main gallery photo on thumbnail click with a short crossfade
    const mainImg = document.getElementById("gallery-main");
    const mainWrap = root.querySelector(".gallery__main");
    const thumbButtons = root.querySelectorAll(".gallery__thumb");
    let swapTimer = null;
    let onLoad = null;
    thumbButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const photo = btn.dataset.photo;
        clearTimeout(swapTimer);
        if (onLoad) mainImg.removeEventListener("load", onLoad);
        mainWrap.classList.add("is-swapping");
        const finish = function () {
          mainWrap.classList.remove("is-swapping");
          onLoad = null;
        };
        onLoad = finish;
        mainImg.addEventListener("load", finish, { once: true });
        swapTimer = setTimeout(finish, 400);

        mainImg.removeAttribute("srcset");
        mainImg.removeAttribute("sizes");
        mainImg.setAttribute("src", photoUrl(photo, 1200));
        mainImg.setAttribute("alt", name);
        mainImg.setAttribute("loading", "eager");
        mainImg.setAttribute("decoding", "async");
        if (String(photo).indexOf("photo-") === 0) {
          mainImg.setAttribute("srcset", [480, 800, 1200]
            .map(function (w) { return photoUrl(photo, w) + " " + w + "w"; })
            .join(", "));
          mainImg.setAttribute("sizes", mainSizes);
        }
        thumbButtons.forEach(function (other) {
          other.setAttribute("aria-pressed", String(other === btn));
        });
      });
    });
  }

  /* -------------------------------------------------------------------- */
  /* Contact page                                                          */
  /* -------------------------------------------------------------------- */
  function initContact() {
    document.querySelector("[data-hours]").innerHTML = DEALERSHIP.hours.map(function (row) {
      return "<div><dt>" + esc(row.days) + "</dt><dd>" + esc(row.time) + "</dd></div>";
    }).join("");

    const mapBox = document.getElementById("map-box");
    if (DEALERSHIP.mapEmbedUrl) {
      mapBox.innerHTML = '<iframe src="' + esc(DEALERSHIP.mapEmbedUrl) +
        '" title="Map to ' + esc(DEALERSHIP.name) +
        '" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>';
    } else {
      const query = encodeURIComponent(DEALERSHIP.address + ", " + DEALERSHIP.town);
      mapBox.innerHTML =
        "<strong>" + esc(DEALERSHIP.town) + " map placeholder</strong>" +
        "<span>Set <code>DEALERSHIP.mapEmbedUrl</code> in <code>js/config.js</code> to show your map.</span>" +
        '<a class="text-link" target="_blank" rel="noopener noreferrer" href="' +
        "https://www.google.com/maps/search/?api=1&query=" + query + '">Open in Google Maps &rarr;</a>';
    }

    // Pre-fill the car name when arriving from a link like contact.html?car=...
    const carQuery = new URLSearchParams(window.location.search).get("car");
    if (carQuery) document.getElementById("enquiry-car").value = carQuery;

    // Short enquiry form opens WhatsApp with all details ready to send
    document.getElementById("enquiry-form").addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("enquiry-name").value.trim();
      const phone = document.getElementById("enquiry-phone").value.trim();
      const msg = document.getElementById("enquiry-message").value.trim();
      const car = document.getElementById("enquiry-car").value.trim();

      const lines = [
        "Hi " + DEALERSHIP.name + ", I would like to enquire about a car.",
        "Name: " + name,
        "Phone: " + phone
      ];
      if (car) lines.push("Car: " + car);
      lines.push("Message: " + msg);

      window.location.href = whatsappUrl(lines.join("\n"));
    });
  }

  /* Run the right page setup once the HTML is parsed. */
  document.addEventListener("DOMContentLoaded", function () {
    fillPlaceholders();
    initHeaderScroll();
    const page = document.body.dataset.page;
    if (page === "home") initHome();
    if (page === "cars") initCars();
    if (page === "car") initCarDetail();
    if (page === "contact") initContact();
    observeReveals();
  });
})();
