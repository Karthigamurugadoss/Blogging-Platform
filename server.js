const express = require("express");
const mongoose = require("mongoose");

const app = express();

mongoose.connect("mongodb://127.0.0.1:27017/blogDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");

const BlogSchema = new mongoose.Schema({
    title: String,
    author: String,
    content: String
});

const Blog = mongoose.model("Blog", BlogSchema);

// Home Page
app.get("/", async (req, res) => {
    const blogs = await Blog.find();
    res.render("home", { blogs });
});

// Login Page
app.get("/login", (req, res) => {
    res.render("login");
});

// Login Check
app.post("/login", (req, res) => {
    const { username, password } = req.body;

    if (username === "admin" && password === "1234") {
        res.redirect("/create");
    } else {
        res.send("Invalid Login");
    }
});

// Create Page
app.get("/create", (req, res) => {
    res.render("create");
});

// Save Blog
app.post("/create", async (req, res) => {
    await Blog.create({
        title: req.body.title,
        author: req.body.author,
        content: req.body.content
    });

    res.redirect("/");
});

// View Single Blog
app.get("/blog/:id", async (req, res) => {
    const blog = await Blog.findById(req.params.id);
    res.render("blog", { blog });
});

// Edit Page
app.get("/edit/:id", async (req, res) => {
    const blog = await Blog.findById(req.params.id);
    res.render("edit", { blog });
});

// Update Blog
app.post("/edit/:id", async (req, res) => {
    await Blog.findByIdAndUpdate(req.params.id, {
        title: req.body.title,
        author: req.body.author,
        content: req.body.content
    });

    res.redirect("/");
});

// Delete Blog
app.post("/delete/:id", async (req, res) => {
    await Blog.findByIdAndDelete(req.params.id);
    res.redirect("/");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});