# CXone WebCam App

A realistic webcam application that can be embedded within an iframe, designed for CXone integration and GitHub Pages deployment.

## Features

- **Real WebCam Access**: Uses getUserMedia API to access user's camera and microphone
- **Professional Interface**: Modern video calling app design with status indicators
- **Camera Controls**: Mute/unmute, camera on/off, call end functionality
- **Device Management**: Camera and microphone selection with quality settings
- **Responsive Design**: Works on desktop and mobile devices
- **iframe Ready**: Perfect for embedding in CXone contact panels
- **Real-time Status**: Connection indicators and participant information
- **Mirror Effect**: Camera video appears mirrored like a real webcam app

## Project Structure

```
Video-iframe/
├── .github/
│   └── copilot-instructions.md
├── index.html          # Main HTML file
├── styles.css          # CSS styling
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## Local Development

### Option 1: VS Code Live Server (Recommended)
1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html` and select "Open with Live Server"
3. The project will open in your browser at `http://localhost:5500`

### Option 2: Python Server
1. Open terminal in the project directory
2. Run: `python -m http.server 8000`
3. Open `http://localhost:8000` in your browser

### Option 3: Node.js Server
1. Install http-server globally: `npm install -g http-server`
2. Run: `http-server`
3. Open the provided local URL in your browser

## GitHub Pages Deployment

1. Push this project to a GitHub repository
2. Go to your repository settings
3. Navigate to "Pages" section
4. Select "Deploy from a branch"
5. Choose "main" branch and "/ (root)" folder
6. Click "Save"
7. Your site will be available at `https://yourusername.github.io/your-repo-name`

## Usage

### Browser Permissions
When you first open the app, your browser will request permission to access your camera and microphone. Click "Allow" to enable the webcam functionality.

### Controls
- **Mute Button**: Toggle microphone on/off (starts muted by default)
- **Camera Button**: Turn camera on/off
- **End Call Button**: Terminate the session (red button)
- **Settings Button**: Access device and quality settings
- **Fullscreen Button**: Toggle fullscreen mode

### Settings Panel
- **Camera Selection**: Choose from available cameras
- **Microphone Selection**: Choose from available microphones  
- **Video Quality**: Select resolution (720p, 480p, 360p)

### CXone Integration
The app is designed to work within CXone iframe environments with appropriate Content Security Policy headers. It simulates a real video calling experience for contact center use cases.

## Customization

### Camera Configuration
The app automatically detects available cameras and microphones. You can customize default settings in the JavaScript:

```javascript
// Default video constraints
const constraints = {
    video: {
        width: { ideal: 1280 },
        height: { ideal: 720 },
        frameRate: { ideal: 30 }
    },
    audio: true
};
```

### Styling
- Modify `styles.css` to change the app's appearance
- The design uses a modern dark theme with blur effects
- Fully responsive with mobile optimizations

### Integration
For CXone integration, the app includes the required CSP headers:
```html
<meta http-equiv="Content-Security-Policy" content="frame-ancestors 'self' *.niceincontact.com *.nicecxone.com;">
```

## Browser Compatibility

- **Modern browsers** with WebRTC support (Chrome, Firefox, Safari, Edge)
- **Camera access** requires HTTPS in production (GitHub Pages provides this)
- **Mobile support** with responsive touch controls
- **Graceful fallback** when camera/microphone access is denied

## Security & Privacy

- Camera and microphone access requires explicit user permission
- No data is transmitted or stored - everything runs locally
- Suitable for demonstration and testing purposes
- Ready for integration with real video calling services

## License

This project is open source and available under the MIT License.