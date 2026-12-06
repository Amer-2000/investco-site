// Explain: Fetches and renders world news from RSS feeds in the browser.
/* World news page: fetches the latest headlines directly in the browser from live news sources. */
document.addEventListener("DOMContentLoaded", function () {
    var containers = Array.prototype.slice.call(document.querySelectorAll("[data-world-feed]"));
    if (!containers.length) {
        return;
    }

    var MAX_ITEMS = 6;
    var TWELVE_MONTHS_MS = 365 * 24 * 60 * 60 * 1000;
    var CERT_DEDUPE_CHARS = 40;
    var CERT_BLOCK_REGEX = /تحصل|يحصل|حصول|حصلت|تجدد|يجدد|تجديد|تتسلم|يتسلم|منح|تنال|ينال|تتأهل|حافظت|زيارة|تزور|لجان الاعتماد/;

    function rss2json(feedUrl) {
        return "https://api.rss2json.com/v1/api.json?rss_url=" + encodeURIComponent(feedUrl);
    }

    function googleNewsUrl(query) {
        return "https://news.google.com/rss/search?q=" + encodeURIComponent(query) + "&hl=ar&gl=JO&ceid=JO:ar";
    }

    function bingNewsUrl(query) {
        return "https://www.bing.com/news/search?q=" + encodeURIComponent(query) + "&format=rss&setlang=ar";
    }

    var GROUPS = {
        cert: {
            type: "bing",
            dedupeChars: CERT_DEDUPE_CHARS,
            blockRegex: CERT_BLOCK_REGEX,
            feeds: [
                { url: bingNewsUrl("الإصدار الجديد مواصفة ISO") },
                { url: bingNewsUrl("ISO تصدر مواصفة") },
                { url: bingNewsUrl("منظمة ISO تعلن") },
                { url: bingNewsUrl("تحديث مواصفة ISO") },
                { url: bingNewsUrl("مواصفة قياسية دولية جديدة") },
            ],
        },
        marketing: {
            type: "google",
            feeds: [{ url: googleNewsUrl('"التسويق الرقمي" OR "التجارة الإلكترونية" OR "المبيعات"') }],
        },
        technology: {
            type: "plain",
            feeds: [{ url: "https://aitnews.com/feed/" }],
        },
    };

    var SOURCE_SITES = {
        cert: [{ name: "Google News", url: "https://news.google.com/" }],
        marketing: [{ name: "Google News", url: "https://news.google.com/" }],
        technology: [{ name: "AIT News", url: "https://aitnews.com/" }],
    };

    var store = {};

    function msg(key, fallback) {
        if (window.I18N) {
            var value = window.I18N.t(key);
            if (value) {
                return value;
            }
        }
        return fallback;
    }

    function cleanText(value) {
        if (value === null || value === undefined) {
            return "";
        }
        return String(value)
            .replace(/<[^>]*>/g, " ")
            .replace(/&nbsp;/g, " ")
            .replace(/&#0*39;/g, "'")
            .replace(/&apos;/g, "'")
            .replace(/&quot;/g, '"')
            .replace(/&lt;/g, "<")
            .replace(/&gt;/g, ">")
            .replace(/&amp;/g, "&")
            .replace(/\s+/g, " ")
            .trim();
    }

    function splitPublisher(rawTitle) {
        var title = cleanText(rawTitle);
        var index = title.lastIndexOf(" - ");
        if (index > 0) {
            return {
                title: title.slice(0, index).trim(),
                source: title.slice(index + 3).trim(),
            };
        }
        return { title: title, source: "" };
    }

    function extractOriginalUrl(link) {
        if (!link) {
            return "";
        }
        var match = String(link).match(/[?&]url=([^&]+)/i);
        if (!match) {
            return "";
        }
        var raw = match[1];
        try {
            var decoded = decodeURIComponent(raw);
            if (/^https?:\/\//i.test(decoded)) {
                return decoded;
            }
        } catch (error) {
            /* value is not a decodable URI */
        }
        if (/^https?:\/\//i.test(raw)) {
            return raw;
        }
        return "";
    }

    function hostnameOf(url) {
        try {
            var host = new window.URL(url).hostname || "";
            return host.replace(/^www\./i, "");
        } catch (error) {
            return "";
        }
    }

    function toTime(value) {
        if (!value) {
            return 0;
        }
        var text = String(value).trim();
        var parsed = Date.parse(text);
        if (isNaN(parsed)) {
            parsed = Date.parse(text.replace(" ", "T"));
        }
        return isNaN(parsed) ? 0 : parsed;
    }

    function formatDate(value) {
        var stamp = toTime(value);
        if (!stamp) {
            return "";
        }
        var parsed = new Date(stamp);
        var lang = window.I18N && window.I18N.get() === "en" ? "en-GB" : "ar";
        try {
            return parsed.toLocaleDateString(lang, { year: "numeric", month: "short", day: "numeric" });
        } catch (error) {
            return parsed.toISOString().slice(0, 10);
        }
    }

    function normalizeItem(entry, type, baseSource) {
        var rawTitle = cleanText(entry.title);
        if (type === "google") {
            var parts = splitPublisher(rawTitle);
            return {
                title: parts.title,
                link: entry.link || "",
                date: entry.pubDate || "",
                source: parts.source || baseSource || "Google News",
            };
        }
        if (type === "bing") {
            var original = extractOriginalUrl(entry.link);
            var host = original ? hostnameOf(original) : "";
            return {
                title: rawTitle,
                link: original || entry.link || "",
                date: entry.pubDate || "",
                source: host || baseSource || "Bing News",
            };
        }
        return {
            title: rawTitle,
            link: entry.link || "",
            date: entry.pubDate || "",
            source: baseSource || "",
        };
    }

    function fetchFeed(feed, type) {
        var endpoint = rss2json(feed.url);
        return window
            .fetch(endpoint)
            .then(function (response) {
                if (!response.ok) {
                    throw new Error("feed_status_" + response.status);
                }
                return response.json();
            })
            .then(function (payload) {
                if (!payload || payload.status !== "ok" || !Array.isArray(payload.items)) {
                    throw new Error("feed_payload");
                }
                var baseSource = payload.feed && payload.feed.title ? cleanText(payload.feed.title) : "";
                return payload.items
                    .map(function (entry) {
                        return normalizeItem(entry, type, baseSource);
                    })
                    .filter(function (item) {
                        return item.title && item.link;
                    });
            });
    }

    function selectItems(items, options) {
        options = options || {};
        var now = Date.now();
        var maxAge = options.maxAgeMs || TWELVE_MONTHS_MS;
        var dedupeChars = options.dedupeChars || 0;
        var blockRegex = options.blockRegex || null;

        var filtered = items.filter(function (item) {
            var stamp = toTime(item.date);
            return !stamp || now - stamp <= maxAge;
        });

        if (blockRegex) {
            filtered = filtered.filter(function (item) {
                return !blockRegex.test(item.title);
            });
        }

        filtered.sort(function (a, b) {
            return toTime(b.date) - toTime(a.date);
        });

        var seen = {};
        var unique = [];
        filtered.forEach(function (item) {
            var key = dedupeChars > 0 ? item.title.slice(0, dedupeChars).toLowerCase() : item.title.toLowerCase();
            if (!seen[key]) {
                seen[key] = true;
                unique.push(item);
            }
        });
        return unique.slice(0, MAX_ITEMS);
    }

    function loadGroup(key) {
        var config = GROUPS[key];
        if (!config) {
            return Promise.resolve({ error: false, items: [] });
        }
        var type = config.type || "plain";
        var options = {
            maxAgeMs: config.maxAgeMs || TWELVE_MONTHS_MS,
            dedupeChars: config.dedupeChars || 0,
            blockRegex: config.blockRegex || null,
        };
        var requests = config.feeds.map(function (feed) {
            return fetchFeed(feed, type).catch(function () {
                return null;
            });
        });
        return Promise.all(requests).then(function (lists) {
            var collected = [];
            var successes = 0;
            lists.forEach(function (list) {
                if (list) {
                    successes += 1;
                    collected = collected.concat(list);
                }
            });
            if (successes === 0 && config.fallback) {
                return fetchFeed(config.fallback, type)
                    .then(function (list) {
                        return { error: false, items: selectItems(list, options) };
                    })
                    .catch(function () {
                        return { error: true, items: [] };
                    });
            }
            return { error: false, items: selectItems(collected, options) };
        });
    }

    function showLoading(container) {
        container.innerHTML = "";
        for (var i = 0; i < 3; i += 1) {
            var skeleton = document.createElement("div");
            skeleton.className = "world-card world-card-skeleton";
            var lines = ["world-skeleton-line--short", "", "world-skeleton-line--medium"];
            lines.forEach(function (modifier) {
                var line = document.createElement("span");
                line.className = "world-skeleton-line" + (modifier ? " " + modifier : "");
                skeleton.appendChild(line);
            });
            container.appendChild(skeleton);
        }
    }

    function showNote(container, key) {
        container.innerHTML = "";
        var note = document.createElement("div");
        note.className = "world-feed-note";
        var text = document.createElement("p");
        text.textContent = msg("world.error", "تعذّر تحميل الأخبار حاليًا. يمكنك متابعة آخر الأخبار مباشرةً من المصدر:");
        note.appendChild(text);
        var sites = SOURCE_SITES[key] || [];
        sites.forEach(function (site) {
            var link = document.createElement("a");
            link.className = "world-feed-note-link";
            link.href = site.url;
            link.target = "_blank";
            link.rel = "noopener";
            link.textContent = site.name;
            note.appendChild(link);
        });
        container.appendChild(note);
    }

    function buildCard(item) {
        var card = document.createElement("a");
        card.className = "world-card";
        card.href = item.link;
        card.target = "_blank";
        card.rel = "noopener noreferrer";

        if (item.source) {
            var source = document.createElement("span");
            source.className = "world-card-source";
            source.textContent = item.source;
            card.appendChild(source);
        }

        var title = document.createElement("h3");
        title.className = "world-card-title";
        title.textContent = item.title;
        card.appendChild(title);

        var foot = document.createElement("span");
        foot.className = "world-card-foot";
        var dateText = formatDate(item.date);
        if (dateText) {
            var time = document.createElement("time");
            time.className = "world-card-date";
            time.textContent = dateText;
            foot.appendChild(time);
        } else {
            foot.appendChild(document.createElement("span"));
        }
        var icon = document.createElement("i");
        icon.className = "fa-solid fa-arrow-up-right-from-square";
        icon.setAttribute("aria-hidden", "true");
        foot.appendChild(icon);
        card.appendChild(foot);

        return card;
    }

    function render(container) {
        var key = container.getAttribute("data-world-feed");
        var data = store[key];
        if (!data) {
            showLoading(container);
            return;
        }
        if (data.error || !data.items.length) {
            showNote(container, key);
            return;
        }
        container.innerHTML = "";
        data.items.forEach(function (item) {
            container.appendChild(buildCard(item));
        });
    }

    function load(container) {
        var key = container.getAttribute("data-world-feed");
        showLoading(container);
        loadGroup(key)
            .then(function (result) {
                store[key] = result;
                render(container);
            })
            .catch(function () {
                store[key] = { error: true, items: [] };
                render(container);
            });
    }

    containers.forEach(function (container) {
        load(container);
    });

    document.addEventListener("appbuilder:langchange", function () {
        containers.forEach(function (container) {
            render(container);
        });
    });
});
