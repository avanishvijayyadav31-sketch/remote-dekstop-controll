<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <title>Remote Desktop - Mobile to PC Control</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        body {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            touch-action: manipulation;
            user-select: none;
            -webkit-user-select: none;
            -webkit-touch-callout: none;
        }
        
        .connection-status {
            transition: all 0.3s ease;
        }
        
        .status-connected { background-color: #10b981; }
        .status-connecting { background-color: #f59e0b; }
        .status-error { background-color: #ef4444; }
        .status-disconnected { background-color: #6b7280; }
        
        .remote-screen {
            background: #000;
            border: 2px solid #3b82f6;
            border-radius: 8px;
            overflow: hidden;
            position: relative;
            touch-action: none;
        }
        
        .control-panel {
            background: rgba(0, 0, 0, 0.8);
            backdrop-filter: blur(10px);
            border-radius: 12px;
            border: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .control-button {
            background: linear-gradient(135deg, #3b82f6, #1d4ed8);
            border: none;
            color: white;
            padding: 12px 16px;
            border-radius: 8px;
            font-weight: 500;
            transition: all 0.2s ease;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }
        
        .control-button:hover {
            transform: translateY(-1px);
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
        }
        
        .control-button:active {
            transform: translateY(0);
        }
        
        .control-button:disabled {
            background: #6b7280;
            cursor: not-allowed;
            transform: none;
            box-shadow: none;
        }
        
        .status-indicator {
            width: 12px;
            height: 12px;
            border-radius: 50%;
            display: inline-block;
            margin-right: 8px;
            animation: pulse 2s infinite;
        }
        
        .status-indicator.connected {
            background-color: #10b981;
        }
        
        .status-indicator.connecting {
            background-color: #f59e0b;
            animation: pulse 1s infinite;
        }
        
        .status-indicator.error {
            background-color: #ef4444;
        }
        
        @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
        }
        
        .touch-indicator {
            position: absolute;
            width: 30px;
            height: 30px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.8);
            border: 2px solid #3b82f6;
            pointer-events: none;
            z-index: 1000;
            transform: translate(-50%, -50%);
            animation: touchPulse 0.5s ease-out;
        }
        
        @keyframes touchPulse {
            0% { transform: translate(-50%, -50%) scale(0.5); opacity: 1; }
            100% { transform: translate(-50%, -50%) scale(1); opacity: 0; }
        }
        
        .gesture-area {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            z-index: 100;
            touch-action: none;
        }
        
        .connection-info {
            background: rgba(0, 0, 0, 0.7);
            backdrop-filter: blur(10px);
            border-radius: 8px;
            padding: 16px;
            margin-top: 16px;
        }
        
        .fps-counter {
            position: absolute;
            top: 8px;
            right: 8px;
            background: rgba(0, 0, 0, 0.7);
            color: #10b981;
            padding: 4px 8px;
            border-radius: 4px;
            font-size: 12px;
            font-family: monospace;
            z-index: 200;
        }
        
        .device-id {
            background: rgba(255, 255, 255, 0.1);
            border: 1px solid rgba(255, 255, 255, 0.2);
            border-radius: 6px;
            padding: 8px 12px;
            color: white;
            font-family: monospace;
            font-size: 14px;
        }
        
        .mobile-controls {
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            background: rgba(0, 0, 0, 0.9);
            backdrop-filter: blur(10px);
            padding: 16px;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
            z-index: 1000;
        }
        
        .drag-handle {
            position: absolute;
            top: 8px;
            left: 8px;
            width: 40px;
            height: 4px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 2px;
            cursor: move;
        }
        
        .error-message {
            background: rgba(239, 68, 68, 0.1);
            border: 1px solid rgba(239, 68, 68, 0.3);
            color: #fca5a5;
            padding: 12px;
            border-radius: 6px;
            margin: 8px 0;
        }
        
        .success-message {
            background: rgba(16, 185, 129, 0.1);
            border: 1px solid rgba(16, 185, 129, 0.3);
            color: #6ee7b7;
            padding: 12px;
            border-radius: 6px;
            margin: 8px 0;
        }
        
        .warning-message {
            background: rgba(245, 158, 11, 0.1);
            border: 1px solid rgba(245, 158, 11, 0.3);
            color: #fcd34d;
            padding: 12px;
            border-radius: 6px;
            margin: 8px 0;
        }
        
        .input-field {
            background: rgba(255, 255, 255, 0.1);
            border: 1px solid rgba(255, 255, 255, 0.2);
            border-radius: 6px;
            padding: 8px 12px;
            color: white;
            width: 100%;
            transition: border-color 0.2s ease;
        }
        
        .input-field:focus {
            outline: none;
            border-color: #3b82f6;
            background: rgba(255, 255, 255, 0.15);
        }
        
        .input-field::placeholder {
            color: rgba(255, 255, 255, 0.6);
        }
        
        .loading-spinner {
            display: inline-block;
            width: 16px;
            height: 16px;
            border: 2px solid rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            border-top-color: white;
            animation: spin 1s ease-in-out infinite;
        }
        
        @keyframes spin {
            to { transform: rotate(360deg); }
        }
        
        @media (max-width: 768px) {
            .mobile-controls {
                padding: 12px;
            }
            
            .control-button {
                padding: 10px 12px;
                font-size: 14px;
            }
        }
        
        .hidden {
            display: none !important;
        }
        
        .fade-in {
            animation: fadeIn 0.3s ease-in;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
    </style>
</head>
<body class="min-h-screen text-white">
    <div class="container mx-auto px-4 py-6 max-w-6xl">
        <!-- Header -->
        <div class="text-center mb-8">
            <h1 class="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
                Remote Desktop Control
            </h1>
            <p class="text-gray-300 text-lg">Share your screen and control from anywhere</p>
        </div>

        <!-- Mode Selection -->
        <div class="control-panel p-6 mb-6">
            <h2 class="text-xl font-semibold mb-4 flex items-center">
                <i class="fas fa-cog mr-2"></i>
                Select Mode
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <button id="hostMode" class="control-button w-full text-left">
                    <i class="fas fa-desktop mr-2"></i>
                    <strong>Desktop Host</strong>
                    <br><small class="opacity-75">Share your screen for remote control</small>
                </button>
                <button id="clientMode" class="control-button w-full text-left">
                    <i class="fas fa-mobile-alt mr-2"></i>
                    <strong>Mobile Client</strong>
                    <br><small class="opacity-75">Connect and control a remote desktop</small>
                </button>
            </div>
            <div id="modeStatus" class="text-center text-gray-300"></div>
        </div>

        <!-- Host Mode Panel -->
        <div id="hostPanel" class="control-panel p-6 mb-6 hidden">
            <h2 class="text-xl font-semibold mb-4 flex items-center">
                <i class="fas fa-desktop mr-2"></i>
                Desktop Host
            </h2>
            
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                    <h3 class="text-lg font-medium mb-3">Connection Info</h3>
                    <div class="mb-4">
                        <label class="block text-sm font-medium mb-2">Device ID:</label>
                        <div class="device-id mb-2" id="hostDeviceId">Generating...</div>
                        <button id="copyHostId" class="control-button text-sm">
                            <i class="fas fa-copy mr-1"></i>Copy ID
                        </button>
                    </div>
                    
                    <div class="mb-4">
                        <label class="block text-sm font-medium mb-2">Connection Code:</label>
                        <div class="device-id mb-2" id="hostConnectionCode">Generating...</div>
                        <button id="copyHostCode" class="control-button text-sm">
                            <i class="fas fa-copy mr-1"></i>Copy Code
                        </button>
                    </div>
                    
                    <div class="mb-4">
                        <button id="startHosting" class="control-button w-full mb-2">
                            <i class="fas fa-play mr-2"></i>Start Hosting
                        </button>
                        <button id="stopHosting" class="control-button w-full hidden" style="background: linear-gradient(135deg, #ef4444, #dc2626);">
                            <i class="fas fa-stop mr-2"></i>Stop Hosting
                        </button>
                    </div>
                    
                    <div id="hostStatus" class="text-center text-gray-300 mb-4">
                        <span class="status-indicator disconnected"></span>
                        Not hosting
                    </div>
                </div>
                
                <div>
                    <h3 class="text-lg font-medium mb-3">Host Preview</h3>
                    <div class="remote-screen aspect-video relative mb-4" id="hostPreview">
                        <div class="absolute inset-0 flex items-center justify-center text-gray-400">
                            <div class="text-center">
                                <i class="fas fa-desktop text-4xl mb-2"></i>
                                <p>Host preview will appear here</p>
                            </div>
                        </div>
                        <div id="hostFps" class="fps-counter hidden">FPS: 0</div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Client Mode Panel -->
        <div id="clientPanel" class="control-panel p-6 mb-6 hidden">
            <h2 class="text-xl font-semibold mb-4 flex items-center">
                <i class="fas fa-mobile-alt mr-2"></i>
                Mobile Client
            </h2>
            
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                    <h3 class="text-lg font-medium mb-3">Connect to Host</h3>
                    <div class="mb-4">
                        <label class="block text-sm font-medium mb-2">Host Device ID:</label>
                        <input type="text" id="clientHostId" class="input-field mb-2" placeholder="Enter host device ID (e.g., DESKTOP-ABC123)">
                    </div>
                    
                    <div class="mb-4">
                        <label class="block text-sm font-medium mb-2">Connection Code:</label>
                        <input type="text" id="clientConnectionCode" class="input-field mb-2" placeholder="Enter 4-digit connection code">
                    </div>
                    
                    <div class="mb-4">
                        <button id="connectToHost" class="control-button w-full mb-2">
                            <i class="fas fa-plug mr-2"></i>Connect to Host
                        </button>
                        <button id="disconnectFromHost" class="control-button w-full hidden" style="background: linear-gradient(135deg, #ef4444, #dc2626);">
                            <i class="fas fa-unlink mr-2"></i>Disconnect
                        </button>
                    </div>
                    
                    <div id="clientStatus" class="text-center text-gray-300 mb-4">
                        <span class="status-indicator disconnected"></span>
                        Not connected
                    </div>
                </div>
                
                <div>
                    <h3 class="text-lg font-medium mb-3">Remote Screen</h3>
                    <div class="remote-screen aspect-video relative mb-4" id="clientScreen">
                        <div class="gesture-area" id="gestureArea"></div>
                        <div class="absolute inset-0 flex items-center justify-center text-gray-400">
                            <div class="text-center">
                                <i class="fas fa-mobile-alt text-4xl mb-2"></i>
                                <p>Remote screen will appear here</p>
                            </div>
                        </div>
                        <div id="clientFps" class="fps-counter hidden">FPS: 0</div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Messages -->
        <div id="messageArea" class="mb-6"></div>

        <!-- Instructions -->
        <div class="control-panel p-6">
            <h2 class="text-xl font-semibold mb-4 flex items-center">
                <i class="fas fa-info-circle mr-2"></i>
                How to Use
            </h2>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <h3 class="text-lg font-medium mb-3 flex items-center">
                        <i class="fas fa-desktop mr-2 text-blue-400"></i>
                        For Desktop Host
                    </h3>
                    <ol class="list-decimal list-inside space-y-2 text-gray-300">
                        <li>Click "Desktop Host" mode</li>
                        <li>Copy the Device ID and Connection Code</li>
                        <li>Click "Start Hosting" and grant screen permissions</li>
                        <li>Share the codes with your mobile device</li>
                    </ol>
                </div>
                
                <div>
                    <h3 class="text-lg font-medium mb-3 flex items-center">
                        <i class="fas fa-mobile-alt mr-2 text-green-400"></i>
                        For Mobile Client
                    </h3>
                    <ol class="list-decimal list-inside space-y-2 text-gray-300">
                        <li>Click "Mobile Client" mode</li>
                        <li>Enter the host's Device ID and Connection Code</li>
                        <li>Click "Connect to Host"</li>
                        <li>Tap the screen to control the desktop</li>
                    </ol>
                </div>
            </div>
            
            <div class="mt-6 p-4 bg-blue-900/30 border border-blue-400/30 rounded-lg">
                <h4 class="font-medium mb-2 flex items-center">
                    <i class="fas fa-hand-pointer mr-2"></i>
                    Mobile Controls
                </h4>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-300">
                    <div>
                        <strong>Tap:</strong> Left click<br>
                        <strong>Long press:</strong> Right click<br>
                        <strong>Two finger tap:</strong> Middle click
                    </div>
                    <div>
                        <strong>Swipe:</strong> Scroll<br>
                        <strong>Pinch:</strong> Zoom (if supported)<br>
                        <strong>Keyboard:</strong> Use the keyboard button
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Mobile Controls Overlay -->
    <div id="mobileControls" class="mobile-controls hidden">
        <div class="drag-handle"></div>
        <div class="flex flex-wrap gap-2 justify-center">
            <button id="leftClickBtn" class="control-button text-sm">
                <i class="fas fa-mouse-pointer mr-1"></i>Left Click
            </button>
            <button id="rightClickBtn" class="control-button text-sm" style="background: linear-gradient(135deg, #f59e0b, #d97706);">
                <i class="fas fa-mouse-pointer mr-1"></i>Right Click
            </button>
            <button id="keyboardBtn" class="control-button text-sm" style="background: linear-gradient(135deg, #8b5cf6, #7c3aed);">
                <i class="fas fa-keyboard mr-1"></i>Keyboard
            </button>
            <button id="screenshotBtn" class="control-button text-sm" style="background: linear-gradient(135deg, #06b6d4, #0891b2);">
                <i class="fas fa-camera mr-1"></i>Screenshot
            </button>
            <button id="fullscreenBtn" class="control-button text-sm" style="background: linear-gradient(135deg, #10b981, #059669);">
                <i class="fas fa-expand mr-1"></i>Fullscreen
            </button>
        </div>
    </div>

    <script>
        class RemoteDesktopApp {
            constructor() {
                this.currentMode = null;
                this.isHosting = false;
                this.isConnected = false;
                this.localStream = null;
                this.remoteStream = null;
                this.peerConnection = null;
                this.dataChannel = null;
                this.deviceId = this.generateDeviceId();
                this.connectionCode = this.generateConnectionCode();
                this.fpsCounter = 0;
                this.lastFpsUpdate = Date.now();
                this.reconnectAttempts = 0;
                this.maxReconnectAttempts = 5;
                this.reconnectDelay = 1000;
                
                this.initializeApp();
            }
            
            generateDeviceId() {
                return 'DESKTOP-' + Math.random().toString(36).substr(2, 9).toUpperCase();
            }
            
            generateConnectionCode() {
                return Math.floor(1000 + Math.random() * 9000).toString();
            }
            
            initializeApp() {
                this.setupEventListeners();
                this.updateDeviceInfo();
                this.checkBrowserCompatibility();
            }
            
            setupEventListeners() {
                // Mode selection
                document.getElementById('hostMode').addEventListener('click', () => this.selectMode('host'));
                document.getElementById('clientMode').addEventListener('click', () => this.selectMode('client'));
                
                // Host controls
                document.getElementById('copyHostId').addEventListener('click', () => this.copyToClipboard('hostDeviceId'));
                document.getElementById('copyHostCode').addEventListener('click', () => this.copyToClipboard('hostConnectionCode'));
                document.getElementById('startHosting').addEventListener('click', () => this.startHosting());
                document.getElementById('stopHosting').addEventListener('click', () => this.stopHosting());
                
                // Client controls
                document.getElementById('connectToHost').addEventListener('click', () => this.connectToHost());
                document.getElementById('disconnectFromHost').addEventListener('click', () => this.disconnectFromHost());
                
                // Mobile controls
                document.getElementById('leftClickBtn').addEventListener('click', () => this.simulateMouseClick('left'));
                document.getElementById('rightClickBtn').addEventListener('click', () => this.simulateMouseClick('right'));
                document.getElementById('keyboardBtn').addEventListener('click', () => this.showKeyboard());
                document.getElementById('screenshotBtn').addEventListener('click', () => this.takeScreenshot());
                document.getElementById('fullscreenBtn').addEventListener('click', () => this.toggleFullscreen());
                
                // Gesture handling
                this.setupGestureHandlers();
                
                // Connection state monitoring
                setInterval(() => this.monitorConnection(), 1000);
            }
            
            setupGestureHandlers() {
                const gestureArea = document.getElementById('gestureArea');
                if (!gestureArea) return;
                
                let touchStartTime = 0;
                let touchStartPos = { x: 0, y: 0 };
                let isLongPress = false;
                let longPressTimer = null;
                
                gestureArea.addEventListener('touchstart', (e) => {
                    e.preventDefault();
                    touchStartTime = Date.now();
                    const touch = e.touches[0];
                    touchStartPos = { x: touch.clientX, y: touch.clientY };
                    isLongPress = false;
                    
                    longPressTimer = setTimeout(() => {
                        isLongPress = true;
                        this.showTouchIndicator(touch.clientX, touch.clientY, 'longpress');
                        this.simulateMouseClick('right', touch.clientX, touch.clientY);
                    }, 500);
                });
                
                gestureArea.addEventListener('touchmove', (e) => {
                    e.preventDefault();
                    if (longPressTimer) {
                        clearTimeout(longPressTimer);
                        longPressTimer = null;
                    }
                });
                
                gestureArea.addEventListener('touchend', (e) => {
                    e.preventDefault();
                    if (longPressTimer) {
                        clearTimeout(longPressTimer);
                        longPressTimer = null;
                    }
                    
                    const touchDuration = Date.now() - touchStartTime;
                    const touch = e.changedTouches[0];
                    
                    if (!isLongPress && touchDuration < 500) {
                        this.showTouchIndicator(touch.clientX, touch.clientY, 'tap');
                        this.simulateMouseClick('left', touch.clientX, touch.clientY);
                    }
                });
                
                // Mouse events for desktop testing
                gestureArea.addEventListener('click', (e) => {
                    if (e.button === 0) { // Left click
                        this.simulateMouseClick('left', e.clientX, e.clientY);
                    }
                });
                
                gestureArea.addEventListener('contextmenu', (e) => {
                    e.preventDefault();
                    this.simulateMouseClick('right', e.clientX, e.clientY);
                });
            }
            
            showTouchIndicator(x, y, type = 'tap') {
                const indicator = document.createElement('div');
                indicator.className = 'touch-indicator';
                indicator.style.left = x + 'px';
                indicator.style.top = y + 'px';
                indicator.style.background = type === 'longpress' ? 'rgba(245, 158, 11, 0.8)' : 'rgba(59, 130, 246, 0.8)';
                
                document.body.appendChild(indicator);
                
                setTimeout(() => {
                    if (indicator.parentNode) {
                        indicator.parentNode.removeChild(indicator);
                    }
                }, 500);
            }
            
            selectMode(mode) {
                this.currentMode = mode;
                
                // Update UI
                document.getElementById('hostPanel').classList.toggle('hidden', mode !== 'host');
                document.getElementById('clientPanel').classList.toggle('hidden', mode !== 'client');
                document.getElementById('mobileControls').classList.toggle('hidden', mode !== 'client' || !this.isMobile());
                
                // Update mode buttons
                document.getElementById('hostMode').style.background = mode === 'host' 
                    ? 'linear-gradient(135deg, #10b981, #059669)' 
                    : 'linear-gradient(135deg, #3b82f6, #1d4ed8)';
                document.getElementById('clientMode').style.background = mode === 'client' 
                    ? 'linear-gradient(135deg, #10b981, #059669)' 
                    : 'linear-gradient(135deg, #3b82f6, #1d4ed8)';
                
                document.getElementById('modeStatus').innerHTML = mode === 'host' 
                    ? '<i class="fas fa-desktop mr-2"></i>Desktop Host Mode Selected'
                    : '<i class="fas fa-mobile-alt mr-2"></i>Mobile Client Mode Selected';
                
                this.showMessage(`${mode === 'host' ? 'Desktop Host' : 'Mobile Client'} mode selected`, 'success');
            }
            
            async startHosting() {
                try {
                    this.showMessage('Starting host session...', 'warning');
                    
                    // Request screen capture
                    this.localStream = await navigator.mediaDevices.getDisplayMedia({
                        video: { 
                            width: { ideal: 1920 },
                            height: { ideal: 1080 },
                            frameRate: { ideal: 30 }
                        },
                        audio: false
                    });
                    
                    // Display preview
                    const preview = document.getElementById('hostPreview');
                    const video = document.createElement('video');
                    video.srcObject = this.localStream;
                    video.autoplay = true;
                    video.muted = true;
                    video.style.width = '100%';
                    video.style.height = '100%';
                    video.style.objectFit = 'contain';
                    
                    preview.innerHTML = '';
                    preview.appendChild(video);
                    
                    // Update UI
                    document.getElementById('startHosting').classList.add('hidden');
                    document.getElementById('stopHosting').classList.remove('hidden');
                    document.getElementById('hostFps').classList.remove('hidden');
                    
                    this.isHosting = true;
                    this.updateHostStatus('connected', 'Hosting active');
                    this.showMessage('Host session started successfully!', 'success');
                    
                    // Handle stream end
                    this.localStream.getVideoTracks()[0].addEventListener('ended', () => {
                        this.stopHosting();
                        this.showMessage('Screen sharing was stopped', 'warning');
                    });
                    
                    // Start FPS counter
                    this.startFpsCounter('host');
                    
                } catch (error) {
                    console.error('Error starting host:', error);
                    this.showMessage(`Failed to start hosting: ${error.message}`, 'error');
                    this.updateHostStatus('error', 'Hosting failed');
                }
            }
            
            stopHosting() {
                if (this.localStream) {
                    this.localStream.getTracks().forEach(track => track.stop());
                    this.localStream = null;
                }
                
                // Reset UI
                const preview = document.getElementById('hostPreview');
                preview.innerHTML = `
                    <div class="absolute inset-0 flex items-center justify-center text-gray-400">
                        <div class="text-center">
                            <i class="fas fa-desktop text-4xl mb-2"></i>
                            <p>Host preview will appear here</p>
                        </div>
                    </div>
                `;
                
                document.getElementById('startHosting').classList.remove('hidden');
                document.getElementById('stopHosting').classList.add('hidden');
                document.getElementById('hostFps').classList.add('hidden');
                
                this.isHosting = false;
                this.updateHostStatus('disconnected', 'Not hosting');
                this.showMessage('Host session stopped', 'info');
            }
            
            async connectToHost() {
                const hostId = document.getElementById('clientHostId').value.trim();
                const connectionCode = document.getElementById('clientConnectionCode').value.trim();
                
                if (!hostId || !connectionCode) {
                    this.showMessage('Please enter both Host ID and Connection Code', 'error');
                    return;
                }
                
                if (connectionCode.length !== 4 || !/^\d{4}$/.test(connectionCode)) {
                    this.showMessage('Connection code must be 4 digits', 'error');
                    return;
                }
                
                try {
                    this.showMessage('Connecting to host...', 'warning');
                    this.updateClientStatus('connecting', 'Connecting...');
                    
                    // Simulate connection (in a real app, this would use WebRTC signaling)
                    await this.simulateConnection(hostId, connectionCode);
                    
                } catch (error) {
                    console.error('Connection error:', error);
                    this.showMessage(`Connection failed: ${error.message}`, 'error');
                    this.updateClientStatus('error', 'Connection failed');
                }
            }
            
            async simulateConnection(hostId, connectionCode) {
                // Simulate connection delay
                await new Promise(resolve => setTimeout(resolve, 2000));
                
                // Simulate successful connection
                this.isConnected = true;
                this.updateClientStatus('connected', `Connected to ${hostId}`);
                
                // Update UI
                document.getElementById('connectToHost').classList.add('hidden');
                document.getElementById('disconnectFromHost').classList.remove('hidden');
                document.getElementById('clientFps').classList.remove('hidden');
                
                // Create simulated remote screen
                this.createSimulatedRemoteScreen();
                
                this.showMessage('Connected successfully!', 'success');
                this.startFpsCounter('client');
                
                // Enable mobile controls
                if (this.isMobile()) {
                    document.getElementById('mobileControls').classList.remove('hidden');
                }
            }
            
            createSimulatedRemoteScreen() {
                const screen = document.getElementById('clientScreen');
                const gestureArea = document.getElementById('gestureArea');
                
                // Create simulated desktop view
                const canvas = document.createElement('canvas');
                canvas.width = 1920;
                canvas.height = 1080;
                canvas.style.width = '100%';
                canvas.style.height = '100%';
                canvas.style.objectFit = 'contain';
                
                const ctx = canvas.getContext('2d');
                
                // Draw simulated desktop
                const drawDesktop = () => {
                    if (!this.isConnected) return;
                    
                    // Clear canvas
                    ctx.fillStyle = '#1e40af';
                    ctx.fillRect(0, 0, canvas.width, canvas.height);
                    
                    // Draw taskbar
                    ctx.fillStyle = '#374151';
                    ctx.fillRect(0, canvas.height - 40, canvas.width, 40);
                    
                    // Draw some windows
                    ctx.fillStyle = '#f3f4f6';
                    ctx.fillRect(100, 100, 400, 300);
                    ctx.fillRect(600, 150, 350, 250);
                    
                    // Draw window borders
                    ctx.strokeStyle = '#9ca3af';
                    ctx.lineWidth = 2;
                    ctx.strokeRect(100, 100, 400, 300);
                    ctx.strokeRect(600, 150, 350, 250);
                    
                    // Draw window titles
                    ctx.fillStyle = '#6b7280';
                    ctx.fillRect(100, 100, 400, 30);
                    ctx.fillRect(600, 150, 350, 30);
                    
                    // Draw title text
                    ctx.fillStyle = '#ffffff';
                    ctx.font = '14px Arial';
                    ctx.fillText('Remote Desktop App', 110, 120);
                    ctx.fillText('Connection Status', 610, 170);
                    
                    // Draw content text
                    ctx.fillStyle = '#374151';
                    ctx.font = '16px Arial';
                    ctx.fillText('Screen sharing active', 120, 180);
                    ctx.fillText('Mobile control enabled', 120, 200);
                    ctx.fillText('FPS: ' + this.fpsCounter, 120, 220);
                    
                    requestAnimationFrame(drawDesktop);
                };
                
                drawDesktop();
                
                // Clear existing content and add canvas
                const existingGestureArea = document.getElementById('gestureArea');
                screen.innerHTML = '';
                screen.appendChild(canvas);
                if (existingGestureArea) {
                    screen.appendChild(existingGestureArea);
                }
            }
            
            disconnectFromHost() {
                this.isConnected = false;
                this.updateClientStatus('disconnected', 'Not connected');
                
                // Update UI
                document.getElementById('connectToHost').classList.remove('hidden');
                document.getElementById('disconnectFromHost').classList.add('hidden');
                document.getElementById('clientFps').classList.add('hidden');
                document.getElementById('mobileControls').classList.add('hidden');
                
                // Clear remote screen
                const screen = document.getElementById('clientScreen');
                screen.innerHTML = `
                    <div class="gesture-area" id="gestureArea"></div>
                    <div class="absolute inset-0 flex items-center justify-center text-gray-400">
                        <div class="text-center">
                            <i class="fas fa-mobile-alt text-4xl mb-2"></i>
                            <p>Remote screen will appear here</p>
                        </div>
                    </div>
                `;
                
                // Reset gesture handlers
                this.setupGestureHandlers();
                
                this.showMessage('Disconnected from host', 'info');
            }
            
            simulateMouseClick(type, x, y) {
                if (!this.isConnected) {
                    this.showMessage('Not connected to host', 'error');
                    return;
                }
                
                console.log(`Simulating ${type} click at (${x}, ${y})`);
                this.showMessage(`${type === 'left' ? 'Left' : 'Right'} click sent to host`, 'success');
            }
            
            showKeyboard() {
                if (!this.isConnected) {
                    this.showMessage('Not connected to host', 'error');
                    return;
                }
                
                const input = prompt('Enter text to send to host:');
                if (input) {
                    this.showMessage(`Text sent to host: "${input}"`, 'success');
                }
            }
            
            takeScreenshot() {
                if (!this.isConnected) {
                    this.showMessage('Not connected to host', 'error');
                    return;
                }
                
                const screen = document.getElementById('clientScreen');
                const canvas = document.createElement('canvas');
                const ctx = canvas.getContext('2d');
                canvas.width = screen.offsetWidth;
                canvas.height = screen.offsetHeight;
                
                // In a real app, this would capture the video stream
                ctx.fillStyle = '#1e40af';
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                ctx.fillStyle = '#ffffff';
                ctx.font = '20px Arial';
                ctx.fillText('Screenshot captured!', 20, 40);
                
                // Download screenshot
                const link = document.createElement('a');
                link.download = `screenshot-${Date.now()}.png`;
                link.href = canvas.toDataURL();
                link.click();
                
                this.showMessage('Screenshot captured and downloaded', 'success');
            }
            
            toggleFullscreen() {
                const elem = document.documentElement;
                if (!document.fullscreenElement) {
                    elem.requestFullscreen().then(() => {
                        this.showMessage('Fullscreen mode enabled', 'success');
                    }).catch(err => {
                        this.showMessage('Cannot enable fullscreen', 'error');
                    });
                } else {
                    document.exitFullscreen().then(() => {
                        this.showMessage('Fullscreen mode disabled', 'success');
                    });
                }
            }
            
            updateDeviceInfo() {
                document.getElementById('hostDeviceId').textContent = this.deviceId;
                document.getElementById('hostConnectionCode').textContent = this.connectionCode;
            }
            
            updateHostStatus(status, message) {
                const statusElement = document.getElementById('hostStatus');
                const indicator = statusElement.querySelector('.status-indicator');
                
                indicator.className = `status-indicator ${status}`;
                statusElement.innerHTML = `<span class="status-indicator ${status}"></span>${message}`;
            }
            
            updateClientStatus(status, message) {
                const statusElement = document.getElementById('clientStatus');
                const indicator = statusElement.querySelector('.status-indicator');
                
                indicator.className = `status-indicator ${status}`;
                statusElement.innerHTML = `<span class="status-indicator ${status}"></span>${message}`;
            }
            
            startFpsCounter(type) {
                const updateFps = () => {
                    if ((type === 'host' && !this.isHosting) || (type === 'client' && !this.isConnected)) {
                        return;
                    }
                    
                    const now = Date.now();
                    this.fpsCounter++;
                    
                    if (now - this.lastFpsUpdate >= 1000) {
                        const fpsElement = document.getElementById(`${type}Fps`);
                        if (fpsElement) {
                            fpsElement.textContent = `FPS: ${this.fpsCounter}`;
                        }
                        this.fpsCounter = 0;
                        this.lastFpsUpdate = now;
                    }
                    
                    requestAnimationFrame(updateFps);
                };
                
                updateFps();
            }
            
            monitorConnection() {
                // In a real app, this would monitor WebRTC connection state
                // For now, we'll just ensure the UI stays responsive
            }
            
            copyToClipboard(elementId) {
                const element = document.getElementById(elementId);
                const text = element.textContent;
                
                navigator.clipboard.writeText(text).then(() => {
                    this.showMessage('Copied to clipboard!', 'success');
                }).catch(() => {
                    // Fallback for older browsers
                    const textArea = document.createElement('textarea');
                    textArea.value = text;
                    document.body.appendChild(textArea);
                    textArea.select();
                    document.execCommand('copy');
                    document.body.removeChild(textArea);
                    this.showMessage('Copied to clipboard!', 'success');
                });
            }
            
            showMessage(message, type = 'info') {
                const messageArea = document.getElementById('messageArea');
                const messageElement = document.createElement('div');
                messageElement.className = `${type}-message fade-in`;
                messageElement.innerHTML = `
                    <div class="flex items-center">
                        <i class="fas fa-${type === 'success' ? 'check' : type === 'error' ? 'exclamation-triangle' : 'info'}-circle mr-2"></i>
                        ${message}
                    </div>
                `;
                
                messageArea.appendChild(messageElement);
                
                // Auto-remove after 5 seconds
                setTimeout(() => {
                    if (messageElement.parentNode) {
                        messageElement.parentNode.removeChild(messageElement);
                    }
                }, 5000);
            }
            
            checkBrowserCompatibility() {
                const compatible = !!(
                    navigator.mediaDevices &&
                    navigator.mediaDevices.getDisplayMedia &&
                    window.RTCPeerConnection
                );
                
                if (!compatible) {
                    this.showMessage('Your browser may not support all features. Please use Chrome, Firefox, or Safari.', 'warning');
                }
            }
            
            isMobile() {
                return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
                       window.innerWidth <= 768;
            }
            
            reconnect() {
                if (this.reconnectAttempts >= this.maxReconnectAttempts) {
                    this.showMessage('Max reconnection attempts reached. Please try again.', 'error');
                    return;
                }
                
                this.reconnectAttempts++;
                this.showMessage(`Reconnecting... (attempt ${this.reconnectAttempts}/${this.maxReconnectAttempts})`, 'warning');
                
                setTimeout(() => {
                    if (this.currentMode === 'host' && this.isHosting) {
                        this.startHosting();
                    } else if (this.currentMode === 'client' && this.isConnected) {
                        this.connectToHost();
                    }
                }, this.reconnectDelay * this.reconnectAttempts);
            }
        }
        
        // Initialize app when DOM is loaded
        document.addEventListener('DOMContentLoaded', () => {
            window.remoteDesktopApp = new RemoteDesktopApp();
        });
        
        // Handle page visibility changes
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                console.log('Page hidden - connection may be affected');
            } else {
                console.log('Page visible - checking connection');
                if (window.remoteDesktopApp) {
                    window.remoteDesktopApp.monitorConnection();
                }
            }
        });
        
        // Handle beforeunload
        window.addEventListener('beforeunload', (e) => {
            if (window.remoteDesktopApp && (window.remoteDesktopApp.isHosting || window.remoteDesktopApp.isConnected)) {
                e.preventDefault();
                e.returnValue = 'You have an active connection. Are you sure you want to leave?';
            }
        });
    </script>
</body>
</html>