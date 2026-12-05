// Initialize Express application
const express = require("express");
const app = express();
const port = 8080;
const path = require("path");
const { v4: uuidv4 } = require("uuid"); // Import UUID for generating unique IDs
const methodOverride = require("method-override");

// Middleware to override HTTP methods (e.g., for PATCH and DELETE)
app.use(methodOverride("_method"));
// Middleware to parse incoming request bodies
app.use(express.urlencoded({ extended: true }));

// Set up EJS as the view engine
app.set("view engine", "ejs");
// Set the views directory
app.set("views", path.join(__dirname, "views"));

// Serve static files from the "public" directory
app.use(express.static(path.join(__dirname, "public")));

// Helper: escape HTML and highlight @mentions and #hashtags in Threads blue
app.locals.formatContent = function (text) {
    if (!text) return "";
    const escaped = String(text)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");

    return escaped.replace(
        /(^|\s)([@#][a-zA-Z0-9_.]+)/g,
        (_, prefix, token) => {
            const cls = token.startsWith("@") ? "mention" : "hashtag";
            return `${prefix}<span class="${cls}">${token}</span>`;
        }
    );
};

// Helper: generate deterministic clean SVG avatar data URI for any username without a custom image
app.locals.avatarFor = function (username, customAvatar) {
    if (customAvatar) return customAvatar;
    const clean = String(username || "u").trim();
    const initial = clean.charAt(0).toUpperCase() || "T";
    const palettes = [
        ["#18181b", "#3f3f46"],
        ["#0f172a", "#334155"],
        ["#27272a", "#52525b"],
        ["#1e293b", "#475569"],
        ["#312e81", "#4338ca"],
        ["#831843", "#be185d"]
    ];
    let hash = 0;
    for (let i = 0; i < clean.length; i++) {
        hash = clean.charCodeAt(i) + ((hash << 5) - hash);
    }
    const [c1, c2] = palettes[Math.abs(hash) % palettes.length];
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><rect width="80" height="80" rx="40" fill="url(#g)"/><text x="40" y="49" text-anchor="middle" fill="#ffffff" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif" font-size="30" font-weight="600">${initial}</text></svg>`;
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

// Helper: format compact counts like Threads (e.g. 9800 -> "9.8K", 1000 -> "1K")
app.locals.formatCount = function (num) {
    const n = Number(num) || 0;
    if (n >= 1000000) {
        const val = (n / 1000000).toFixed(1);
        return (val.endsWith(".0") ? val.slice(0, -2) : val) + "M";
    }
    if (n >= 1000) {
        const val = (n / 1000).toFixed(1);
        return (val.endsWith(".0") ? val.slice(0, -2) : val) + "K";
    }
    return String(n);
};

// Follow suggestions for the right sidebar (matching official Threads UI)
const followSuggestions = [
    {
        username: "akrammalik8888",
        name: "Akram Meeran Malik IN",
        verified: true,
        bio: "Pisces ♓\nSnapchat - akki8888\n📍TIRUNELVELI",
        followers: "39.7K followers",
        avatar: "/images/avatar-harman.jpg"
    },
    {
        username: "karanveermehra",
        name: "KaranVeerMehra",
        verified: true,
        bio: "Re - Actor",
        followers: "63.6K followers",
        avatar: "/images/avatar-karan.jpg"
    },
    {
        username: "shahdaisy",
        name: "Daisy Shah",
        verified: true,
        bio: "Actor, Dreamer, Believer 🧿",
        followers: "494K followers",
        avatar: "/images/avatar-daisy.jpg"
    },
    {
        username: "maltichahar",
        name: "Malti Chahar",
        verified: true,
        bio: "Actor",
        followers: "166K followers",
        avatar: "/images/avatar-user.jpg"
    }
];

// Sample Posts data for Threads (Array acts as an in-memory database)
let posts = [
    {
        id: uuidv4(),
        username: "mai5_",
        verified: false,
        timeAgo: "19h",
        avatar: "/images/post-moon-1.jpg",
        content: "The moon 🌕✨",
        sublabel: "",
        images: [
            "/images/post-moon-1.jpg",
            "/images/post-moon-2.jpg",
            "/images/post-moon-3.jpg"
        ],
        likes: 9800,
        repliesCount: 45,
        reposts: 1000,
        shares: 49,
        replyAvatars: ["/images/avatar-user.jpg", "/images/avatar-harman.jpg"],
        replies: [
            {
                username: "alpine.nature",
                verified: true,
                timeAgo: "12h",
                avatar: "/images/post-mountains.jpg",
                content: "That warm golden glow through the palms is unreal ✨"
            },
            {
                username: "harmandesai",
                verified: true,
                timeAgo: "7h",
                avatar: "/images/avatar-harman.jpg",
                content: "Best moonrise shot on the feed tonight 🌕"
            }
        ]
    },
    {
        id: uuidv4(),
        username: "porschemotorsport",
        verified: true,
        timeAgo: "4h",
        avatar: "/images/post-porsche.jpg",
        content: "911 GT3 RS on an empty alpine pass at golden hour. Nothing beats a naturally aspirated flat-six echoing off the cliffs. #Porsche #Motorsports",
        sublabel: "",
        images: ["/images/post-porsche.jpg"],
        likes: 4200,
        repliesCount: 68,
        reposts: 312,
        shares: 94,
        replyAvatars: ["/images/avatar-harman.jpg"],
        replies: [
            {
                username: "harmandesai",
                verified: true,
                timeAgo: "3h",
                avatar: "/images/avatar-harman.jpg",
                content: "9,000 RPM on a mountain pass is pure therapy 🏁🔥"
            }
        ]
    },
    {
        id: uuidv4(),
        username: "harmandesai",
        verified: true,
        timeAgo: "6h",
        avatar: "/images/avatar-harman.jpg",
        content: "Pit lane prep before qualifying. Every tenth of a second starts in the garage with the crew. 🏁 @porschemotorsport #Motorsport #HarmanDesai",
        sublabel: "",
        images: ["/images/post-motorsport.jpg"],
        likes: 1850,
        repliesCount: 34,
        reposts: 89,
        shares: 27,
        replyAvatars: ["/images/avatar-karan.jpg"],
        replies: [
            {
                username: "karanveermehra",
                verified: true,
                timeAgo: "4h",
                avatar: "/images/avatar-karan.jpg",
                content: "Good luck out there on qualifying day! 🙌"
            }
        ]
    },
    {
        id: uuidv4(),
        username: "flowers.and.linen",
        verified: false,
        timeAgo: "2h",
        avatar: "/images/post-flowers.jpg",
        content: "Slow mornings, fresh blush peonies, and a warm oat latte before the city wakes up. 🌸☕ #Flowers #Lifestyle",
        sublabel: "",
        images: ["/images/post-flowers.jpg"],
        likes: 642,
        repliesCount: 19,
        reposts: 41,
        shares: 18,
        replyAvatars: ["/images/avatar-daisy.jpg"],
        replies: [
            {
                username: "shahdaisy",
                verified: true,
                timeAgo: "1h",
                avatar: "/images/avatar-daisy.jpg",
                content: "Peonies are always my favorite spring ritual 🌷"
            }
        ]
    },
    {
        id: uuidv4(),
        username: "alpine.nature",
        verified: true,
        timeAgo: "9h",
        avatar: "/images/post-mountains.jpg",
        content: "First light hitting the ridge above the cloud line. The mountains always put everything into perspective. 🏔️🌲 #Mountains #Nature",
        sublabel: "",
        images: ["/images/post-mountains.jpg"],
        likes: 3100,
        repliesCount: 52,
        reposts: 215,
        shares: 76,
        replyAvatars: [],
        replies: []
    },
    {
        id: uuidv4(),
        username: "harmandesai",
        verified: true,
        timeAgo: "1d",
        avatar: "/images/avatar-harman.jpg",
        content: "Weekend reset: crisp mountain air, zero traffic, and an open road ahead. Grateful for days like this. ✨ #Lifestyle #Porsche #Nature",
        sublabel: "",
        images: [],
        likes: 530,
        repliesCount: 14,
        reposts: 22,
        shares: 9,
        replyAvatars: [],
        replies: []
    }
];

// Root redirect to /posts
app.get("/", (req, res) => {
    res.redirect("/posts");
});

// INDEX: GET /posts - Render the Threads home feed
app.get("/posts", (req, res) => {
    res.render("index.ejs", {
        posts,
        followSuggestions,
        currentUserAvatar: "/images/avatar-user.jpg"
    });
});

// NEW: GET /posts/new - Render form to create a new post
app.get("/posts/new", (req, res) => {
    res.render("new.ejs", {
        error: null,
        formData: { username: "", content: "", imageUrl: "" },
        currentUserAvatar: "/images/avatar-user.jpg"
    });
});

// CREATE: POST /posts - Add a new post and redirect to feed
app.post("/posts", (req, res) => {
    let username = (req.body.username || "").trim().replace(/^@+/, "");
    let content = (req.body.content || "").trim();
    let imageUrl = (req.body.imageUrl || "").trim();

    if (!username || !content) {
        return res.status(400).render("new.ejs", {
            error: "Both username and thread content are required.",
            formData: { username, content, imageUrl },
            currentUserAvatar: "/images/avatar-user.jpg"
        });
    }

    let newPost = {
        id: uuidv4(),
        username,
        verified: false,
        timeAgo: "Just now",
        avatar: "",
        content,
        sublabel: "",
        images: imageUrl ? [imageUrl] : [],
        likes: 0,
        repliesCount: 0,
        reposts: 0,
        shares: 0,
        replyAvatars: [],
        replies: []
    };

    posts.unshift(newPost);
    res.redirect("/posts");
});

// SHOW: GET /posts/:id - Render a single post in detail
app.get("/posts/:id", (req, res) => {
    let { id } = req.params;
    let post = posts.find(p => p.id === id);
    if (post) {
        res.render("show.ejs", {
            post,
            currentUserAvatar: "/images/avatar-user.jpg"
        });
    } else {
        res.status(404).send("Post not found");
    }
});

// EDIT: GET /posts/:id/edit - Render form to edit a specific post
app.get("/posts/:id/edit", (req, res) => {
    let { id } = req.params;
    let post = posts.find(p => p.id === id);
    if (post) {
        res.render("edit.ejs", {
            post,
            error: null,
            currentUserAvatar: "/images/avatar-user.jpg"
        });
    } else {
        res.status(404).send("Post not found");
    }
});

// UPDATE: PATCH /posts/:id - Update a specific post
app.patch("/posts/:id", (req, res) => {
    let { id } = req.params;
    let post = posts.find(p => p.id === id);
    if (!post) {
        return res.status(404).send("Post not found");
    }

    let rawUsername = req.body.username;
    let content = (req.body.content || "").trim();
    let imageUrl = req.body.imageUrl;

    if (!content) {
        return res.status(400).render("edit.ejs", {
            post,
            error: "Thread content cannot be empty.",
            currentUserAvatar: "/images/avatar-user.jpg"
        });
    }

    if (typeof rawUsername === "string" && rawUsername.trim()) {
        post.username = rawUsername.trim().replace(/^@+/, "");
    }
    post.content = content;
    if (typeof imageUrl === "string") {
        const cleanUrl = imageUrl.trim();
        if (cleanUrl) {
            post.images = cleanUrl.split(",").map(u => u.trim()).filter(Boolean);
        } else {
            post.images = [];
        }
    }

    res.redirect("/posts");
});

// DELETE: DELETE /posts/:id - Remove a specific post
app.delete("/posts/:id", (req, res) => {
    let { id } = req.params;
    posts = posts.filter(p => p.id !== id);
    res.redirect("/posts");
});

// Start the server
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
