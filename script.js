const coordinates = {
  Leh: {
    lat: 34.1526,
    lng: 77.5771
  },
  "Port Blair": {
    lat: 11.6234,
    lng: 92.7265
  },
  Jaisalmer: {
    lat: 26.9157,
    lng: 70.9083
  }
};

const destinations = [
  {
    place: "Ladakh",
    category: "mountain",
    tag: "High altitude",
    season: "June to September",
    thrill: "Extreme",
    image: "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?q=80&w=1200&auto=format&fit=crop",
    copy: "The land of high passes, cold deserts, monasteries, biking routes, and dramatic trekking trails.",
    keywords: "leh himalayas bike biking monastery trek trekking snow cold desert pangong nubra"
  },
  {
    place: "Rajasthan",
    category: "heritage",
    tag: "Desert heritage",
    season: "November to February",
    thrill: "Moderate",
    image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80",
    copy: "Golden dunes, royal forts, camel trails, desert camping, and sunset safaris across the Thar.",
    keywords: "jaipur jaisalmer udaipur desert camel safari forts palace culture royal dunes"
  },
  {
    place: "Kerala",
    category: "water",
    tag: "Backwaters",
    season: "September to March",
    thrill: "Easy to Moderate",
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80",
    copy: "Kayaking, beaches, misty hills, spice trails, and quiet houseboat journeys through green canals.",
    keywords: "kochi alleppey munnar backwater beach houseboat kayak ayurveda monsoon"
  },
  {
    place: "Uttarakhand",
    category: "mountain water",
    tag: "Rafting and peaks",
    season: "March to June",
    thrill: "High",
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1200&auto=format&fit=crop",
    copy: "Rishikesh rapids, bungee jumps, alpine meadows, spiritual towns, and Himalayan trekking routes.",
    keywords: "rishikesh rafting bungee river yoga kedarnath valley flowers trek camping"
  },
  {
    place: "Meghalaya",
    category: "water wildlife",
    tag: "Rainforest",
    season: "October to April",
    thrill: "High",
    image: "https://travelochat.com/wp-content/uploads/2025/09/WhatsApp-Image-2025-09-26-at-9.32.08-PM.jpeg",
    copy: "Living root bridges, limestone caves, clean villages, waterfalls, and misty forest walks.",
    keywords: "shillong cherrapunji caves root bridge waterfall rainforest clean village"
  },
  {
    place: "Sikkim",
    category: "mountain",
    tag: "Glaciers",
    season: "March to May",
    thrill: "High",
    image: "https://peakvisor.com/photo/sikkim.jpg",
    copy: "Kanchenjunga views, high lakes, monasteries, yak trails, and peaceful mountain culture.",
    keywords: "gangtok kanchenjunga glacier lake monastery yak mountain snow"
  },
  {
    place: "Madhya Pradesh",
    category: "wildlife",
    tag: "Jungle safari",
    season: "October to June",
    thrill: "Moderate",
    image: "https://www.godigit.com/content/dam/godigit/directportal/en/contenthm/mp-famous-for.jpg",
    copy: "Tiger reserves, ancient caves, forest lodges, river valleys, and central India's wild heart.",
    keywords: "kanha bandhavgarh pench tiger safari forest jungle wildlife caves"
  },
  {
    place: "Karnataka",
    category: "heritage mountain",
    tag: "Ghats and ruins",
    season: "October to March",
    thrill: "Moderate",
    image: "https://karnatakatourism.org/wp-content/uploads/2020/06/P14-gallery.jpg",
    copy: "Hampi boulders, coffee hills, forest treks, hidden waterfalls, and coastal escapes.",
    keywords: "hampi coorg gokarna bouldering coffee western ghats ruins beach trek"
  }
];

const seasonData = {
  winter: {
    image: "https://images.unsplash.com/photo-1483347756197-71ef80e95f73?q=80&w=1400&auto=format&fit=crop",
    months: "October to February",
    title: "Winter Adventures",
    description: "Snow-laden Himalayan views, comfortable desert safaris, clear skies, and cozy travel weather.",
    picks: "Himachal Pradesh, Kashmir, Rajasthan",
    best: "Snow views, desert camping, family trips"
  },
  summer: {
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1400&auto=format&fit=crop",
    months: "March to June",
    title: "Summer Escapes",
    description: "Move away from hot plains into crisp hills, high lakes, breezy valleys, and cool trekking routes.",
    picks: "Ladakh, Sikkim, Uttarakhand",
    best: "High-altitude treks, biking, mountain culture"
  },
  monsoon: {
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=1400&auto=format&fit=crop",
    months: "July to September",
    title: "Monsoon Trails",
    description: "India turns emerald with roaring waterfalls, dramatic clouds, rainforest walks, and fresh landscapes.",
    picks: "Kerala, Meghalaya, Western Ghats",
    best: "Waterfalls, forest stays, photography"
  }
};

const recommendations = {
  "cold-trek": [
    "Ladakh",
    "Cold air, big landscapes, and iconic high-altitude trekking routes."
  ],
  "cold-water": [
    "Uttarakhand",
    "Cool mountain rivers make Rishikesh a strong rafting choice."
  ],
  "cold-culture": [
    "Sikkim",
    "A peaceful mix of monasteries, mountains, lakes, and local culture."
  ],
  "warm-trek": [
    "Rajasthan",
    "Try desert walks, fort climbs, and sunset dune camps in winter."
  ],
  "warm-water": [
    "Andaman Islands",
    "Warm beaches, coral reefs, scuba diving, and kayaking."
  ],
  "warm-culture": [
    "Karnataka",
    "Hampi, coffee hills, ancient ruins, and relaxed coastal routes."
  ],
  "green-trek": [
    "Meghalaya",
    "Root bridges, caves, forest trails, and waterfall routes."
  ],
  "green-water": [
    "Kerala",
    "Backwaters, beaches, kayaking, and refreshing monsoon scenery."
  ],
  "green-culture": [
    "Madhya Pradesh",
    "Wildlife, heritage caves, forest lodges, and central Indian history."
  ]
};

document.addEventListener("DOMContentLoaded", function () {
  initMenu();
  initReveal();
  initCounters();
  initBackTop();
  initTheme();
  initVideoModal();
  initAdvisoryModal();
  initAdventureCards();
  initPlanner();
  initStatesPage();
  initSeasonsPage();
  initChecklist();
  initBudget();
  initWeather();
});

function initMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const links = document.querySelector(".nav-links");

  if (!toggle || !links) return;

  toggle.addEventListener("click", function () {
    links.classList.toggle("open");
  });
}

function initReveal() {
  const elements = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  elements.forEach(function (element) {
    observer.observe(element);
  });
}

function initCounters() {
  const counters = document.querySelectorAll("[data-counter]");

  if (!counters.length) return;

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach(function (counter) {
    observer.observe(counter);
  });
}

function animateCounter(element) {
  const target = Number(element.dataset.counter);
  const duration = 1100;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);

    element.textContent = Math.round(target * eased);

    if (progress < 1) {
      requestAnimationFrame(tick);
    }
  }

  requestAnimationFrame(tick);
}

function initBackTop() {
  const button = document.querySelector("[data-back-top]");

  if (!button) return;

  function update() {
    button.classList.toggle("show", window.scrollY > 420);
  }

  update();

  window.addEventListener("scroll", update);

  button.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

function initTheme() {
  const button = document.querySelector("[data-theme-toggle]");

  if (!button) return;

  if (localStorage.getItem("vibrant-theme") === "light") {
    document.body.classList.add("light");
  }

  button.addEventListener("click", function () {
    document.body.classList.toggle("light");

    localStorage.setItem(
      "vibrant-theme",
      document.body.classList.contains("light") ? "light" : "dark"
    );
  });
}

function initVideoModal() {
  const trigger = document.querySelector("[data-video]");
  const modal = document.querySelector("[data-video-modal]");
  const frame = document.querySelector("[data-video-frame]");
  const close = document.querySelector("[data-close-video]");

  if (!trigger || !modal || !frame || !close) return;

  trigger.addEventListener("click", function () {
    frame.src = trigger.dataset.video + "?autoplay=1&rel=0";
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
  });

  function closeModal() {
    modal.classList.remove("active");
    frame.src = "";
    document.body.style.overflow = "";
  }

  close.addEventListener("click", closeModal);

  modal.addEventListener("click", function (event) {
    if (event.target === modal) {
      closeModal();
    }
  });
}

function initAdvisoryModal() {
  const modal = document.querySelector("[data-advisory-modal]");
  const close = document.querySelector("[data-close-advisory]");

  if (!modal || !close) return;

  function closeModal() {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }

  close.addEventListener("click", closeModal);

  modal.addEventListener("click", function (event) {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeModal();
    }
  });
}

function initAdventureCards() {
  const cards = document.querySelectorAll(".adventure-card");

  if (!cards.length) return;

  cards.forEach(function (card) {
    card.addEventListener("click", async function () {
      const location = card.dataset.location;
      const type = card.dataset.type;
      const title = card.dataset.title;

      openAdvisory({
        title: title,
        label: location,
        temperature: "Checking",
        status: "Loading",
        copy: "Fetching current travel weather and preparing a destination advisory."
      });

      try {
        const coord = coordinates[location];
        const response = await fetch(
          "https://api.open-meteo.com/v1/forecast?latitude=" +
            coord.lat +
            "&longitude=" +
            coord.lng +
            "&current_weather=true"
        );

        if (!response.ok) {
          throw new Error("Weather unavailable");
        }

        const data = await response.json();
        const temp = Math.round(data.current_weather.temperature);

        openAdvisory({
          title: title,
          label: location,
          temperature: temp + " C",
          status: "Suitable",
          copy: getAdventureTip(type, temp)
        });
      } catch (error) {
        openAdvisory({
          title: title,
          label: location,
          temperature: "Offline",
          status: "Plan ahead",
          copy: "Live weather is unavailable right now. Carry layers, water, ID proof, and confirm local updates before travel."
        });
      }
    });
  });
}

function openAdvisory(details) {
  const modal = document.querySelector("[data-advisory-modal]");

  if (!modal) return;

  modal.querySelector("[data-advisory-label]").textContent = details.label;
  modal.querySelector("[data-advisory-title]").textContent = details.title;
  modal.querySelector("[data-advisory-temp]").textContent = details.temperature;
  modal.querySelector("[data-advisory-status]").textContent = details.status;
  modal.querySelector("[data-advisory-copy]").textContent = details.copy;

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function getAdventureTip(type, temp) {
  if (type === "trekking") {
    return temp < 15
      ? "Carry thermal layers and acclimatize slowly."
      : "Great trekking window, but sunscreen is important.";
  }

  if (type === "desert") {
    return temp > 30
      ? "Avoid noon activity and choose sunset safaris."
      : "Pleasant desert weather for camping.";
  }

  return "Good for water activities. Check tide, visibility, and instructor safety rules.";
}

function initPlanner() {
  const form = document.getElementById("plannerForm");
  const result = document.getElementById("plannerResult");

  if (!form || !result) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const data = new FormData(form);
    const key = data.get("climate") + "-" + data.get("activity");
    const selected = recommendations[key] || recommendations["cold-trek"];

    result.innerHTML =
      "<strong>" + selected[0] + "</strong><p>" + selected[1] + "</p>";

    showToast("Planner recommends " + selected[0] + ".");
  });
}

function initStatesPage() {
  const grid = document.getElementById("statesGrid");

  if (!grid) return;

  grid.innerHTML = destinations
    .map(function (item, index) {
      return (
        '<article class="state-card reveal" data-index="' +
        index +
        '" data-category="' +
        item.category +
        '">' +
        '<img src="' +
        item.image +
        '" alt="' +
        item.place +
        '">' +
        '<div class="card-content">' +
        '<span class="tag">' +
        item.tag +
        "</span>" +
        "<h2>" +
        item.place +
        "</h2>" +
        "<p>" +
        item.copy +
        "</p>" +
        '<button class="small-btn open-details" type="button" data-index="' +
        index +
        '">Open Details</button>' +
        "</div>" +
        "</article>"
      );
    })
    .join("");

  initReveal();
  initStateFilters();
  initStateModal();
}

function initStateFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".state-card");
  const search = document.getElementById("stateSearch");
  const resultCount = document.getElementById("resultCount");

  if (!buttons.length || !cards.length || !search || !resultCount) return;

  let activeFilter = "all";

  function update() {
    const query = search.value.trim().toLowerCase();
    let visible = 0;

    cards.forEach(function (card) {
      const item = destinations[Number(card.dataset.index)];

      const categoryMatch =
        activeFilter === "all" || item.category.split(" ").includes(activeFilter);

      const text = [
        item.place,
        item.tag,
        item.copy,
        item.category,
        item.season,
        item.thrill,
        item.keywords
      ]
        .join(" ")
        .toLowerCase();

      const searchMatch = !query || text.includes(query);
      const shouldShow = categoryMatch && searchMatch;

      card.classList.toggle("hidden", !shouldShow);

      if (shouldShow) {
        visible += 1;
      }
    });

    resultCount.textContent =
      "Showing " + visible + " destination" + (visible === 1 ? "" : "s");
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      activeFilter = button.dataset.filter;

      buttons.forEach(function (item) {
        item.classList.remove("active");
      });

      button.classList.add("active");
      update();
    });
  });

  search.addEventListener("input", update);
  update();
}

function initStateModal() {
  const modal = document.querySelector("[data-detail-modal]");
  const close = document.querySelector("[data-close-detail]");

  if (!modal || !close) return;

  document.addEventListener("click", function (event) {
    const button = event.target.closest(".open-details");

    if (!button) return;

    const item = destinations[Number(button.dataset.index)];

    document.getElementById("modalTag").textContent = item.tag;
    document.getElementById("modalTitle").textContent = item.place;
    document.getElementById("modalCopy").textContent = item.copy;
    document.getElementById("modalSeason").textContent = item.season;
    document.getElementById("modalThrill").textContent = item.thrill;

    modal.classList.add("active");
    document.body.style.overflow = "hidden";
  });

  function closeModal() {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }

  close.addEventListener("click", closeModal);

  modal.addEventListener("click", function (event) {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeModal();
    }
  });
}

function initSeasonsPage() {
  const buttons = document.querySelectorAll(".season-tab");

  if (!buttons.length) return;

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      const selected = seasonData[button.dataset.season];

      buttons.forEach(function (item) {
        item.classList.remove("active");
      });

      button.classList.add("active");

      document.getElementById("seasonImage").src = selected.image;
      document.getElementById("seasonMonths").textContent = selected.months;
      document.getElementById("seasonTitle").textContent = selected.title;
      document.getElementById("seasonDescription").textContent = selected.description;
      document.getElementById("seasonPicks").textContent = selected.picks;
      document.getElementById("seasonBest").textContent = selected.best;
    });
  });
}

function initChecklist() {
  const checklist = document.getElementById("checklist");
  const fill = document.getElementById("progressFill");
  const text = document.getElementById("progressText");
  const reset = document.getElementById("resetChecklist");

  if (!checklist || !fill || !text || !reset) return;

  const inputs = Array.from(checklist.querySelectorAll("input"));

  let saved = [];

  try {
    saved = JSON.parse(localStorage.getItem("travel-checklist") || "[]");
  } catch (error) {
    saved = [];
  }

  inputs.forEach(function (input, index) {
    input.checked = Boolean(saved[index]);
  });

  function update() {
    const checked = inputs.filter(function (input) {
      return input.checked;
    }).length;

    const percent = Math.round((checked / inputs.length) * 100);

    fill.style.width = percent + "%";
    text.textContent = percent + "% ready";

    inputs.forEach(function (input) {
      input.parentElement.classList.toggle("done", input.checked);
    });

    localStorage.setItem(
      "travel-checklist",
      JSON.stringify(
        inputs.map(function (input) {
          return input.checked;
        })
      )
    );
  }

  inputs.forEach(function (input) {
    input.addEventListener("change", update);
  });

  reset.addEventListener("click", function () {
    inputs.forEach(function (input) {
      input.checked = false;
    });

    update();
  });

  update();
}

function initBudget() {
  const form = document.getElementById("budgetForm");
  const result = document.getElementById("budgetResult");

  if (!form || !result) return;

  const formatter = new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0
  });

  function update() {
    const data = new FormData(form);

    const total =
      Number(data.get("style")) *
      Number(data.get("days")) *
      Number(data.get("travellers"));

    result.innerHTML =
      "<strong>Rs " + formatter.format(total) + "</strong><p>Estimated budget</p>";
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    update();
    showToast("Budget estimate updated.");
  });

  form.addEventListener("input", update);
  update();
}

function initWeather() {
  const form = document.getElementById("weatherForm");
  const result = document.getElementById("weatherResult");

  if (!form || !result) return;

  form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const city = new FormData(form).get("city").trim();

    if (!city) return;

    result.textContent = "Finding live weather for " + city + "...";

    try {
      const geoUrl =
        "https://geocoding-api.open-meteo.com/v1/search?name=" +
        encodeURIComponent(city) +
        "&count=1&language=en&format=json";

      const geoResponse = await fetch(geoUrl);

      if (!geoResponse.ok) {
        throw new Error("Could not find destination");
      }

      const geoData = await geoResponse.json();
      const place = geoData.results && geoData.results[0];

      if (!place) {
        throw new Error("No matching city found");
      }

      const weatherUrl =
        "https://api.open-meteo.com/v1/forecast?latitude=" +
        place.latitude +
        "&longitude=" +
        place.longitude +
        "&current_weather=true";

      const weatherResponse = await fetch(weatherUrl);

      if (!weatherResponse.ok) {
        throw new Error("Weather unavailable");
      }

      const weatherData = await weatherResponse.json();
      const current = weatherData.current_weather;
      const temp = Math.round(current.temperature);
      const wind = Math.round(current.windspeed);
      const advice = getTravelWeatherAdvice(temp, wind);

      result.innerHTML =
        "<strong>" +
        place.name +
        ", " +
        place.country +
        "</strong><p>Temperature: " +
        temp +
        " degrees C</p><p>Wind speed: " +
        wind +
        " km/h</p><p>Travel advice: " +
        advice +
        "</p>";
    } catch (error) {
      result.textContent =
        "Live weather could not be loaded. Check spelling or internet connection, then try again.";
    }
  });
}

function getTravelWeatherAdvice(temp, wind) {
  if (wind > 35) {
    return "Windy conditions. Avoid risky water sports and high ridge activities.";
  }

  if (temp >= 34) {
    return "Very warm. Prefer morning or evening travel and carry extra water.";
  }

  if (temp <= 8) {
    return "Cold conditions. Pack thermal layers and protect hands and ears.";
  }

  return "Comfortable travel window. Still confirm local conditions before departure.";
}

function showToast(message) {
  const toast = document.querySelector("[data-toast]");

  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timeoutId);

  showToast.timeoutId = setTimeout(function () {
    toast.classList.remove("show");
  }, 4200);
}