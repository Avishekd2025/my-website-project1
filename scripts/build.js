const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, '../public');
const distDir = path.join(__dirname, '../dist');

// Recursively copy directory
function copyDirSync(src, dest) {
    if (!fs.existsSync(dest)) {
        fs.mkdirSync(dest, { recursive: true });
    }
    
    const entries = fs.readdirSync(src, { withFileTypes: true });

    for (let entry of entries) {
        const srcPath = path.join(src, entry.name);
        const destPath = path.join(dest, entry.name);

        if (entry.isDirectory()) {
            copyDirSync(srcPath, destPath);
        } else {
            fs.copyFileSync(srcPath, destPath);
        }
    }
}

console.log('Building frontend...');

// Clean dist dir if exists
if (fs.existsSync(distDir)) {
    fs.rmSync(distDir, { recursive: true, force: true });
}

// Copy public to dist
copyDirSync(publicDir, distDir);

// Inject environment variable into api.js
const apiJsPath = path.join(distDir, 'js', 'api.js');
if (fs.existsSync(apiJsPath)) {
    let apiJsContent = fs.readFileSync(apiJsPath, 'utf8');
    
    // Replace the base URL with environment variable or keep default
    const envApiUrl = process.env.REACT_APP_API_URL || '';
    
    if (envApiUrl) {
        // Find const API_BASE_URL = '/api'; and replace it
        apiJsContent = apiJsContent.replace(
            /const API_BASE_URL = ['"`]\/api['"`];/, 
            `const API_BASE_URL = '${envApiUrl}/api';`
        );
        fs.writeFileSync(apiJsPath, apiJsContent, 'utf8');
        console.log(`Injected REACT_APP_API_URL: ${envApiUrl}`);
    } else {
        console.log('No REACT_APP_API_URL provided, keeping default /api');
    }
}

console.log('Build completed successfully. Output in /dist');
