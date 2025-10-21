# EDS Crosswalk Site - AEM Edge Delivery Services

This is an AEM Edge Delivery Services (EDS) project for the Educational Data Standards Crosswalk website.

## Project Structure

```
eds-crosswalk-site/
├── blocks/                 # EDS blocks (components)
│   ├── header/            # Header navigation block
│   ├── footer/            # Footer block
│   ├── hero/              # Hero section block
│   ├── cards/             # Cards component block
│   └── standards/         # Standards showcase block
├── scripts/               # JavaScript files
│   ├── scripts.js         # Main EDS script loader
│   └── aem.js            # Core AEM EDS library
├── styles/                # CSS files
│   └── styles.css        # Main stylesheet
├── fstab.yaml            # Content mounting configuration
└── index.html            # Main HTML file
```

## How to Deploy and Run

### Option 1: Local Development Server

1. **Install a local web server** (choose one):
   ```bash
   # Using Python (if installed)
   python3 -m http.server 8000
   
   # Using Node.js live-server (install first: npm install -g live-server)
   live-server --port=8000
   
   # Using PHP (if installed)
   php -S localhost:8000
   ```

2. **Navigate to the project directory**:
   ```bash
   cd /Users/drathi/Desktop/eds-crosswalk-site
   ```

3. **Start the server**:
   ```bash
   python3 -m http.server 8000
   ```

4. **Open in browser**:
   - Go to `http://localhost:8000`

### Option 2: GitHub Pages Deployment

1. **Create a GitHub repository**:
   - Go to GitHub and create a new repository
   - Name it something like `eds-crosswalk-site`

2. **Push your code**:
   ```bash
   cd /Users/drathi/Desktop/eds-crosswalk-site
   git init
   git add .
   git commit -m "Initial commit - AEM EDS site"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/eds-crosswalk-site.git
   git push -u origin main
   ```

3. **Enable GitHub Pages**:
   - Go to repository Settings > Pages
   - Select "Deploy from a branch"
   - Choose "main" branch and "/ (root)" folder
   - Click Save

4. **Access your site**:
   - Your site will be available at: `https://YOUR_USERNAME.github.io/eds-crosswalk-site`

### Option 3: AEM Edge Delivery Services (Full EDS)

For full AEM EDS deployment with content management:

1. **Set up AEM EDS project**:
   - Follow the [AEM EDS Developer Tutorial](https://www.aem.live/developer/tutorial)
   - Use the AEM CLI: `npm install -g @adobe/aem-cli`

2. **Initialize EDS project**:
   ```bash
   aem up
   ```

3. **Configure content source**:
   - Update `fstab.yaml` with your Google Drive or SharePoint folder
   - Set up your content authoring environment

4. **Deploy to AEM EDS**:
   - Push to GitHub
   - Configure your domain in AEM EDS admin
   - Your site will be available at your custom domain

### Option 4: Netlify/Vercel Deployment

1. **Netlify**:
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `eds-crosswalk-site` folder
   - Your site will be deployed instantly

2. **Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Deploy with default settings

## Development Notes

- **Blocks**: Each component is a self-contained block with its own JS and CSS
- **Styling**: Uses CSS custom properties for theming
- **Scripts**: EDS automatically loads block scripts when needed
- **Content**: Currently uses static content, but can be connected to Google Docs/SharePoint

## Customization

- **Add new blocks**: Create new folders in `/blocks/` with JS and CSS files
- **Modify styling**: Edit `/styles/styles.css` or individual block CSS files
- **Update content**: Modify the HTML structure in `index.html` or connect to a CMS

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- ES6+ JavaScript features used
- CSS Grid and Flexbox for layouts
