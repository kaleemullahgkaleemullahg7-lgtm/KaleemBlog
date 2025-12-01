const { GoogleGenerativeAI } = require('@google/generative-ai');
const fs = require('fs');
const path = require('path');

// Configuration
const API_KEY = 'AIzaSyD_w4A5eXRRwFhlXYyexte3IZmbxYWYMjM';
const genAI = new GoogleGenerativeAI(API_KEY);

// Categories for random selection
const CATEGORIES = ['Technology', 'Design', 'Coding', 'Lifestyle', 'AI & ML', 'Web Development'];

// Function to generate blog post content using Gemini
async function generateBlogPost() {
    try {
        const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

        // Random category
        const category = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];

        const prompt = `Write a comprehensive blog post about ${category}. 
        
        Requirements:
        - Title should be catchy and SEO-friendly (max 60 characters)
        - Write a brief excerpt/summary (max 150 characters)
        - Main content should be 500-800 words
        - Include 3-4 subheadings (H2)
        - Write in an engaging, informative tone
        - Include a conclusion
        - Make it relevant to current trends in ${category}
        
        Format the response as JSON with this structure:
        {
            "title": "Post title here",
            "excerpt": "Brief summary here",
            "content": "Full HTML content with <h2>, <p>, <blockquote> tags"
        }`;

        console.log(`Generating post for category: ${category}...`);
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Extract JSON from response (handle markdown code blocks)
        let jsonText = text.trim();
        if (jsonText.startsWith('```json')) {
            jsonText = jsonText.replace(/```json\n?/g, '').replace(/```\n?/g, '');
        } else if (jsonText.startsWith('```')) {
            jsonText = jsonText.replace(/```\n?/g, '');
        }

        const postData = JSON.parse(jsonText);
        postData.category = category;
        postData.date = new Date().toISOString().split('T')[0];
        postData.author = 'Kaleem';

        return postData;
    } catch (error) {
        console.error('Error generating post:', error);
        throw error;
    }
}

// Function to create HTML file for the post
function createPostHTML(postData, filename) {
    const template = `<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${postData.title} - KaleemBlog</title>
    <meta name="description" content="${postData.excerpt}">
    <link rel="stylesheet" href="../css/style.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
</head>
<body>

    <!-- Header -->
    <header>
        <div class="container nav-container">
            <a href="../index.html" class="logo">Kaleem<span style="color: var(--text-color);">Blog</span></a>
            
            <button class="mobile-menu-btn" aria-label="Toggle Menu">
                <i class="fas fa-bars"></i>
            </button>

            <nav>
                <ul class="nav-links">
                    <li><a href="../index.html">Home</a></li>
                    <li><a href="../category.html">Tech</a></li>
                    <li><a href="../category.html">Lifestyle</a></li>
                    <li><a href="../about.html">About</a></li>
                    <li><a href="../contact.html">Contact</a></li>
                    <li>
                        <button class="theme-toggle" aria-label="Toggle Dark Mode">
                            <i class="fas fa-moon"></i>
                        </button>
                    </li>
                </ul>
            </nav>
        </div>
    </header>

    <!-- Main Content -->
    <main class="container main-content" style="margin-top: 2rem;">
        
        <!-- Article Content -->
        <div class="post-column">
            <article class="single-post">
                <div class="post-header" style="margin-bottom: 2rem;">
                    <span class="post-category">${postData.category}</span>
                    <h1 style="font-size: 2.5rem; margin: 0.5rem 0 1rem; line-height: 1.2;">${postData.title}</h1>
                    <div class="post-meta" style="color: var(--text-light); font-size: 0.9rem; display: flex; gap: 1rem; align-items: center;">
                        <span><i class="far fa-calendar"></i> ${new Date(postData.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: '2-digit' })}</span>
                        <span><i class="far fa-user"></i> ${postData.author}</span>
                        <span><i class="far fa-clock"></i> 5 min read</span>
                    </div>
                </div>

                <div class="post-featured-image" style="margin-bottom: 2rem; border-radius: 16px; overflow: hidden;">
                    <img src="https://picsum.photos/seed/${filename}/800/400" alt="${postData.title}" style="width: 100%;">
                </div>

                <div class="post-body" style="font-size: 1.1rem; line-height: 1.8; color: var(--text-color);">
                    ${postData.content}
                    
                    <!-- In-Article Ad Placeholder -->
                    <div class="ad-placeholder" style="margin: 2rem 0;">
                        <p>Adsterra In-Article Ad</p>
                    </div>
                </div>

                <!-- Share Buttons -->
                <div class="share-buttons" style="margin: 3rem 0; padding-top: 2rem; border-top: 1px solid var(--border-color);">
                    <h3 style="margin-bottom: 1rem;">Share this post:</h3>
                    <div style="display: flex; gap: 1rem;">
                        <button style="padding: 0.5rem 1rem; background: #3b5998; color: white; border: none; border-radius: 5px; cursor: pointer;"><i class="fab fa-facebook-f"></i> Facebook</button>
                        <button style="padding: 0.5rem 1rem; background: #1da1f2; color: white; border: none; border-radius: 5px; cursor: pointer;"><i class="fab fa-twitter"></i> Twitter</button>
                        <button style="padding: 0.5rem 1rem; background: #0077b5; color: white; border: none; border-radius: 5px; cursor: pointer;"><i class="fab fa-linkedin-in"></i> LinkedIn</button>
                    </div>
                </div>

            </article>
        </div>

        <!-- Sidebar -->
        <aside class="sidebar">
            <!-- Search Widget -->
            <div class="sidebar-widget">
                <h3 class="widget-title">Search</h3>
                <div style="display: flex; gap: 0.5rem;">
                    <input type="text" placeholder="Search..." style="width: 100%; padding: 0.5rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-color); color: var(--text-color);">
                    <button style="padding: 0.5rem 1rem; background: var(--primary-color); color: white; border: none; border-radius: 8px; cursor: pointer;"><i class="fas fa-search"></i></button>
                </div>
            </div>

            <!-- Categories Widget -->
            <div class="sidebar-widget">
                <h3 class="widget-title">Categories</h3>
                <ul class="category-list">
                    <li><a href="../category.html">Technology <span class="category-count">12</span></a></li>
                    <li><a href="../category.html">Design <span class="category-count">8</span></a></li>
                    <li><a href="../category.html">Coding <span class="category-count">15</span></a></li>
                    <li><a href="../category.html">Lifestyle <span class="category-count">5</span></a></li>
                </ul>
            </div>

            <!-- Adsterra Sidebar Ad -->
            <div class="sidebar-widget">
                <h3 class="widget-title">Sponsored</h3>
                <div class="ad-placeholder">
                    <p>Adsterra 300x250 Ad Here</p>
                </div>
            </div>
        </aside>

    </main>

    <!-- Footer -->
    <footer>
        <div class="container">
            <div class="footer-content">
                <div class="footer-section">
                    <h3>KaleemBlog</h3>
                    <p style="margin-top: 1rem; color: var(--text-light);">A modern blog sharing insights on technology, design, and coding. Built for the future.</p>
                </div>
                <div class="footer-section">
                    <h3>Quick Links</h3>
                    <ul style="margin-top: 1rem;">
                        <li><a href="../about.html" style="color: var(--text-light);">About Us</a></li>
                        <li><a href="../contact.html" style="color: var(--text-light);">Contact</a></li>
                        <li><a href="#" style="color: var(--text-light);">Privacy Policy</a></li>
                        <li><a href="#" style="color: var(--text-light);">Terms of Service</a></li>
                    </ul>
                </div>
                <div class="footer-section">
                    <h3>Follow Us</h3>
                    <div style="display: flex; gap: 1rem; margin-top: 1rem;">
                        <a href="#" style="color: var(--text-color); font-size: 1.2rem;"><i class="fab fa-facebook"></i></a>
                        <a href="#" style="color: var(--text-color); font-size: 1.2rem;"><i class="fab fa-twitter"></i></a>
                        <a href="#" style="color: var(--text-color); font-size: 1.2rem;"><i class="fab fa-instagram"></i></a>
                        <a href="#" style="color: var(--text-color); font-size: 1.2rem;"><i class="fab fa-linkedin"></i></a>
                    </div>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2025 KaleemBlog. All rights reserved.</p>
            </div>
        </div>
    </footer>

    <script src="../js/script.js"></script>
</body>
</html>`;

    const postsDir = path.join(__dirname, 'posts');
    const filePath = path.join(postsDir, filename);

    fs.writeFileSync(filePath, template);
    console.log(`Created post HTML: ${filename}`);
}

// Function to update posts.json
function updatePostsJSON(postData, filename) {
    const dataPath = path.join(__dirname, 'data', 'posts.json');
    let posts = [];

    if (fs.existsSync(dataPath)) {
        const data = fs.readFileSync(dataPath, 'utf8');
        posts = JSON.parse(data);
    }

    // Add new post at the beginning
    posts.unshift({
        title: postData.title,
        excerpt: postData.excerpt,
        category: postData.category,
        date: postData.date,
        author: postData.author,
        url: `posts/${filename}`,
        image: `https://picsum.photos/seed/${filename}/600/400`
    });

    // Keep only last 50 posts
    if (posts.length > 50) {
        posts = posts.slice(0, 50);
    }

    fs.writeFileSync(dataPath, JSON.stringify(posts, null, 2));
    console.log('Updated posts.json');
}

// Main execution
async function main() {
    try {
        console.log('Starting blog post generation...');

        // Generate post content
        const postData = await generateBlogPost();

        // Create filename based on date
        const filename = `post-${postData.date}.html`;

        // Create HTML file
        createPostHTML(postData, filename);

        // Update posts.json
        updatePostsJSON(postData, filename);

        console.log('\n✅ Blog post generated successfully!');
        console.log(`Title: ${postData.title}`);
        console.log(`Category: ${postData.category}`);
        console.log(`File: posts/${filename}`);

    } catch (error) {
        console.error('❌ Error:', error.message);
        process.exit(1);
    }
}

// Run the script
main();
