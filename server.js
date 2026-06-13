const express = require("express");
const mongoose = require("mongoose");

const app = express();

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/blogDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.set("view engine", "ejs");

// Blog Schema
const BlogSchema = new mongoose.Schema({
    title: String,
    author: String,
    content: String,
    image: String,
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const Blog = mongoose.model("Blog", BlogSchema);

// ================= HOME PAGE =================
app.get("/", async (req, res) => {

    const blogs = await Blog.find().sort({ createdAt: -1 });

    res.render("home", { blogs });

});

// ================= LOGIN PAGE =================
app.get("/login", (req, res) => {

    res.render("login");

});

// ================= LOGIN CHECK =================
app.post("/login", (req, res) => {

    const username = req.body.username;
    const password = req.body.password;

    if (username === "admin" && password === "1234") {

        res.redirect("/create");

    } else {

        res.send("Invalid Login");

    }

});

// ================= CREATE PAGE =================
app.get("/create", (req, res) => {

    res.render("create");

});

// ================= SAVE BLOG =================
app.post("/create", async (req, res) => {

    await Blog.create({
        title: req.body.title,
        author: req.body.author,
        content: req.body.content,
        image: req.body.image
    });

    res.redirect("/");

});

// ================= VIEW SINGLE BLOG =================
app.get("/blog/:id", async (req, res) => {

    try {

        const blog = await Blog.findById(req.params.id);

        if (!blog) {
            return res.send("Blog not found");
        }

        res.render("blog", { blog });

    } catch (err) {

        res.send("Invalid Blog ID");

    }

});

// ================= EDIT PAGE =================
app.get("/edit/:id", async (req, res) => {

    try {

        const blog = await Blog.findById(req.params.id);

        if (!blog) {
            return res.send("Blog not found");
        }

        res.render("edit", { blog });

    } catch (err) {

        res.send("Invalid Blog ID");

    }

});

// ================= UPDATE BLOG =================
app.post("/edit/:id", async (req, res) => {

    await Blog.findByIdAndUpdate(req.params.id, {

        title: req.body.title,
        author: req.body.author,
        content: req.body.content,
        image: req.body.image

    });

    res.redirect("/");

});

// ================= DELETE BLOG =================
app.post("/delete/:id", async (req, res) => {

    await Blog.findByIdAndDelete(req.params.id);

    res.redirect("/");

});

// ================= ABOUT PAGE =================
app.get("/about", (req, res) => {

    res.send(`
        <h1>Travel Blogging Platform</h1>
        <p>A simple blogging platform where users can:</p>
        <ul>
            <li>View blog posts</li>
            <li>Create blog posts</li>
            <li>Edit blog posts</li>
            <li>Delete blog posts</li>
            <li>Store data in MongoDB</li>
        </ul>
        <a href="/">Back Home</a>
    `);

});

// ================= SERVER =================
app.listen(3000, () => {

    console.log("Server running on port 3000");

});