// WebCam App JavaScript

class WebCamApp {
    constructor() {
        this.localVideo = document.getElementById('localVideo');
        this.statusDot = document.getElementById('statusDot');
        this.statusText = document.getElementById('statusText');
        this.connectionMessage = document.getElementById('connectionMessage');
        this.cameraOffMessage = document.getElementById('cameraOffMessage');
        this.settingsPanel = document.getElementById('settingsPanel');
        
        this.stream = null;
        this.isMuted = false;
        this.isCameraOn = true;
        this.isConnected = false;
        this.devices = { cameras: [], microphones: [] };
        
        this.init();
    }
    
    async init() {
        console.log('WebCam App initializing...');
        await this.requestPermissions();
        await this.enumerateDevices();
        await this.startCamera();
        this.updateStatus('connected', 'Connected');
        this.hideConnectionMessage();
    }
    
    async requestPermissions() {
        try {
            // Request camera and microphone permissions
            const stream = await navigator.mediaDevices.getUserMedia({
                video: true,
                audio: true
            });
            // Stop the temporary stream
            stream.getTracks().forEach(track => track.stop());
        } catch (err) {
            console.error('Permission denied:', err);
            this.updateStatus('disconnected', 'Permission denied');
        }
    }
    
    async enumerateDevices() {
        try {
            const devices = await navigator.mediaDevices.enumerateDevices();
            this.devices.cameras = devices.filter(device => device.kind === 'videoinput');
            this.devices.microphones = devices.filter(device => device.kind === 'audioinput');
            
            this.populateDeviceSelects();
        } catch (err) {
            console.error('Error enumerating devices:', err);
        }
    }
    
    populateDeviceSelects() {
        const cameraSelect = document.getElementById('cameraSelect');
        const micSelect = document.getElementById('micSelect');
        
        // Populate camera select
        cameraSelect.innerHTML = '';
        this.devices.cameras.forEach((camera, index) => {
            const option = document.createElement('option');
            option.value = camera.deviceId;
            option.textContent = camera.label || `Camera ${index + 1}`;
            cameraSelect.appendChild(option);
        });
        
        // Populate microphone select
        micSelect.innerHTML = '';
        this.devices.microphones.forEach((mic, index) => {
            const option = document.createElement('option');
            option.value = mic.deviceId;
            option.textContent = mic.label || `Microphone ${index + 1}`;
            micSelect.appendChild(option);
        });
    }
    
    async startCamera() {
        try {
            const constraints = {
                video: {
                    width: { ideal: 1280 },
                    height: { ideal: 720 },
                    frameRate: { ideal: 30 }
                },
                audio: true
            };
            
            this.stream = await navigator.mediaDevices.getUserMedia(constraints);
            this.localVideo.srcObject = this.stream;
            
            // Mute audio by default
            this.stream.getAudioTracks().forEach(track => {
                track.enabled = false;
            });
            this.isMuted = true;
            this.updateMuteButton();
            
        } catch (err) {
            console.error('Error starting camera:', err);
            this.showCameraOffMessage();
            this.updateStatus('disconnected', 'Camera unavailable');
        }
    }
    
    updateStatus(status, text) {
        this.statusDot.className = `status-dot ${status}`;
        this.statusText.textContent = text;
        this.isConnected = status === 'connected';
    }
    
    hideConnectionMessage() {
        this.connectionMessage.style.display = 'none';
    }
    
    showCameraOffMessage() {
        this.cameraOffMessage.style.display = 'flex';
        this.connectionMessage.style.display = 'none';
    }
    
    hideCameraOffMessage() {
        this.cameraOffMessage.style.display = 'none';
    }
    
    updateMuteButton() {
        const muteBtn = document.getElementById('muteBtn');
        const icon = muteBtn.querySelector('.btn-icon');
        const label = muteBtn.querySelector('.btn-label');
        
        if (this.isMuted) {
            muteBtn.classList.add('active');
            icon.textContent = '🎤';
            label.textContent = 'Unmute';
        } else {
            muteBtn.classList.remove('active');
            icon.textContent = '🎤';
            label.textContent = 'Mute';
        }
    }
    
    updateCameraButton() {
        const cameraBtn = document.getElementById('cameraBtn');
        const icon = cameraBtn.querySelector('.btn-icon');
        const label = cameraBtn.querySelector('.btn-label');
        
        if (this.isCameraOn) {
            cameraBtn.classList.remove('active');
            icon.textContent = '📹';
            label.textContent = 'Camera';
            this.hideCameraOffMessage();
        } else {
            cameraBtn.classList.add('active');
            icon.textContent = '📹';
            label.textContent = 'Camera';
            this.showCameraOffMessage();
        }
    }
}

// Global app instance
let webcamApp;

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    webcamApp = new WebCamApp();
});

// Control functions
function toggleMute() {
    if (!webcamApp.stream) return;
    
    webcamApp.isMuted = !webcamApp.isMuted;
    webcamApp.stream.getAudioTracks().forEach(track => {
        track.enabled = !webcamApp.isMuted;
    });
    webcamApp.updateMuteButton();
}

function toggleCamera() {
    if (!webcamApp.stream) return;
    
    webcamApp.isCameraOn = !webcamApp.isCameraOn;
    webcamApp.stream.getVideoTracks().forEach(track => {
        track.enabled = webcamApp.isCameraOn;
    });
    webcamApp.updateCameraButton();
}

function endCall() {
    if (webcamApp.stream) {
        webcamApp.stream.getTracks().forEach(track => track.stop());
        webcamApp.stream = null;
    }
    
    webcamApp.updateStatus('disconnected', 'Call ended');
    webcamApp.showCameraOffMessage();
    
    // Simulate call ending
    setTimeout(() => {
        if (confirm('Call ended. Reconnect?')) {
            location.reload();
        }
    }, 1000);
}

function toggleSettings() {
    const panel = webcamApp.settingsPanel;
    panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
}

function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => {
            console.log('Fullscreen not supported:', err);
        });
    } else {
        document.exitFullscreen();
    }
}

async function switchCamera() {
    const cameraSelect = document.getElementById('cameraSelect');
    const selectedDeviceId = cameraSelect.value;
    
    if (!selectedDeviceId || !webcamApp.stream) return;
    
    try {
        // Stop current video track
        webcamApp.stream.getVideoTracks().forEach(track => track.stop());
        
        // Get new video stream with selected camera
        const newStream = await navigator.mediaDevices.getUserMedia({
            video: { deviceId: selectedDeviceId },
            audio: false
        });
        
        // Replace video track in existing stream
        const videoTrack = newStream.getVideoTracks()[0];
        const audioTracks = webcamApp.stream.getAudioTracks();
        
        webcamApp.stream = new MediaStream([videoTrack, ...audioTracks]);
        webcamApp.localVideo.srcObject = webcamApp.stream;
        
    } catch (err) {
        console.error('Error switching camera:', err);
    }
}

async function switchMicrophone() {
    const micSelect = document.getElementById('micSelect');
    const selectedDeviceId = micSelect.value;
    
    if (!selectedDeviceId || !webcamApp.stream) return;
    
    try {
        // Stop current audio track
        webcamApp.stream.getAudioTracks().forEach(track => track.stop());
        
        // Get new audio stream with selected microphone
        const newStream = await navigator.mediaDevices.getUserMedia({
            video: false,
            audio: { deviceId: selectedDeviceId }
        });
        
        // Replace audio track in existing stream
        const audioTrack = newStream.getAudioTracks()[0];
        const videoTracks = webcamApp.stream.getVideoTracks();
        
        webcamApp.stream = new MediaStream([...videoTracks, audioTrack]);
        
        // Apply current mute state
        audioTrack.enabled = !webcamApp.isMuted;
        
    } catch (err) {
        console.error('Error switching microphone:', err);
    }
}

function changeQuality() {
    const qualitySelect = document.getElementById('qualitySelect');
    const quality = qualitySelect.value;
    
    // Quality change would require restarting the camera with new constraints
    console.log('Quality changed to:', quality);
    // In a real app, you would restart the camera with new resolution constraints
}

// Handle page visibility changes
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        // Pause camera when tab is not visible
        if (webcamApp.stream) {
            webcamApp.stream.getVideoTracks().forEach(track => {
                track.enabled = false;
            });
        }
    } else {
        // Resume camera when tab becomes visible
        if (webcamApp.stream && webcamApp.isCameraOn) {
            webcamApp.stream.getVideoTracks().forEach(track => {
                track.enabled = true;
            });
        }
    }
});