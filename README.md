# Auto Blog Generator - Setup Instructions

## Installation

1. **Install Node.js** (if not already installed)
   - Download from: https://nodejs.org/
   - Choose LTS version

2. **Install Dependencies**
   ```bash
   npm install
   ```

## Usage

### Manual Generation
Run the script manually to generate a new blog post:
```bash
npm run generate
```
or
```bash
node generate-post.js
```

### Automatic Daily Generation (Windows Task Scheduler)

1. **Open Task Scheduler**
   - Press `Win + R`, type `taskschd.msc`, press Enter

2. **Create Basic Task**
   - Click "Create Basic Task" in the right panel
   - Name: "Daily Blog Post Generator"
   - Description: "Automatically generates a blog post daily using Gemini AI"

3. **Set Trigger**
   - Choose "Daily"
   - Set time (e.g., 9:00 AM)
   - Start date: Today

4. **Set Action**
   - Choose "Start a program"
   - Program/script: `node`
   - Add arguments: `generate-post.js`
   - Start in: `C:\Users\DEII\Desktop\New folder (3)`

5. **Finish**
   - Review settings and click "Finish"

## How It Works

1. Script connects to Gemini API
2. Generates a blog post on a random category (Tech, Design, Coding, Lifestyle, etc.)
3. Creates a new HTML file in `posts/` directory
4. Updates `data/posts.json` with post metadata
5. You can manually refresh `index.html` to see new posts (or use the dynamic loader)

## Files Generated

- `posts/post-YYYY-MM-DD.html` - Individual blog post pages
- `data/posts.json` - Metadata for all posts

## Troubleshooting

- **API Error**: Check if API key is valid
- **File Permission Error**: Run as administrator
- **Module Not Found**: Run `npm install` again

## Security Note

⚠️ The API key is currently hardcoded in `generate-post.js`. For production:
- Move to environment variables
- Use `.env` file with `dotenv` package
- Never commit API keys to public repositories
