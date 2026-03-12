/* Remote Desktop System - Additional Styles */

/* Mobile Responsive Design */
@media (max-width: 768px) {
    .desktop-view {
        padding: 1rem;
    }
    
    .mobile-view {
        max-width: 100%;
        margin: 0;
        border-radius: 0;
    }
    
    .glass {
        backdrop-filter: blur(5px);
        margin: 0.5rem;
    }
}

/* Screen Capture Animation */
@keyframes screen-capture {
    0% { opacity: 0.5; transform: scale(0.95); }
    50% { opacity: 0.8; transform: scale(1.02); }
    100% { opacity: 1; transform: scale(1); }
}

.capture-active {
    animation: screen-capture 0.3s ease-in-out;
}

/* Connection Status Animation */
@keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
}

.status-indicator {
    animation: pulse 2s infinite;
}

/* Touch Feedback */
.touch-feedback {
    position: absolute;
    width: 20px;
    height: 20px;
    background: rgba(59, 130, 246, 0.8);
    border-radius: 50%;
    pointer-events: none;
    transform: translate(-50%, -50%);
    animation: touch-feedback 0.5s ease-out forwards;
}

@keyframes touch-feedback {
    0% {
        transform: translate(-50%, -50%) scale(0);
        opacity: 1;
    }
    100% {
        transform: translate(-50%, -50%) scale(3);
        opacity: 0;
    }
}

/* Button Hover Effects */
.btn-hover-effect {
    transition: all 0.3s ease;
    position: relative;
    overflow: hidden;
}

.btn-hover-effect:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
}

.btn-hover-effect:active {
    transform: translateY(0);
}

/* Chat Message Animation */
@keyframes slideInUp {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.chat-message {
    animation: slideInUp 0.3s ease-out;
}

/* File Transfer Progress */
.file-progress {
    height: 4px;
    background: linear-gradient(90deg, #10b981 0%, #059669 100%);
    border-radius: 2px;
    transition: width 0.3s ease;
}

/* Screen Quality Indicators */
.quality-indicator {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 0.75rem;
    padding: 2px 8px;
    border-radius: 12px;
    font-weight: 500;
}

.quality-high {
    background-color: #dcfce7;
    color: #166534;
}

.quality-medium {
    background-color: #fef3c7;
    color: #92400e;
}

.quality-low {
    background-color: #fecaca;
    color: #991b1b;
}

/* Remote Screen Grid */
.remote-screen-grid {
    position: relative;
    background-image: 
        linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
        linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px);
    background-size: 20px 20px;
}

/* System Control Buttons */
.system-control-btn {
    position: relative;
    overflow: hidden;
    transition: all 0.3s ease;
}

.system-control-btn::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
    transition: left 0.5s;
}

.system-control-btn:hover::before {
    left: 100%;
}

/* Mobile Touch Areas */
.touch-area {
    min-height: 44px;
    touch-action: manipulation;
    user-select: none;
    -webkit-user-select: none;
    -webkit-touch-callout: none;
}

/* Network Status Icons */
.network-status {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 0.75rem;
    color: #6b7280;
}

.network-excellent::before {
    content: '●';
    color: #10b981;
}

.network-good::before {
    content: '●';
    color: #f59e0b;
}

.network-poor::before {
    content: '●';
    color: #ef4444;
}

/* Responsive Typography */
@media (max-width: 640px) {
    h1 {
        font-size: 1.875rem !important;
    }
    
    h2 {
        font-size: 1.5rem !important;
    }
    
    h3 {
        font-size: 1.25rem !important;
    }
    
    .device-id {
        font-size: 0.875rem !important;
    }
}

/* Dark Mode Support */
@media (prefers-color-scheme: dark) {
    .chat-container {
        background-color: #1f2937;
        border-color: #374151;
        color: #f9fafb;
    }
    
    .file-list {
        background-color: #1f2937;
        border-color: #374151;
    }
    
    .system-control-btn {
        background-color: #374151;
        color: #f9fafb;
    }
    
    .system-control-btn:hover {
        background-color: #4b5563;
    }
}

/* Accessibility Improvements */
.sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
}

/* Focus Styles */
button:focus-visible,
input:focus-visible {
    outline: 2px solid #3b82f6;
    outline-offset: 2px;
}

/* Loading States */
.loading {
    position: relative;
    pointer-events: none;
}

.loading::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 20px;
    height: 20px;
    margin: -10px 0 0 -10px;
    border: 2px solid #ffffff;
    border-top-color: transparent;
    border-radius: 50%;
    animation: spin 1s linear infinite;
}

@keyframes spin {
    to {
        transform: rotate(360deg);
    }
}

/* Custom Scrollbar */
.chat-container::-webkit-scrollbar {
    width: 6px;
}

.chat-container::-webkit-scrollbar-track {
    background: #f1f5f9;
    border-radius: 3px;
}

.chat-container::-webkit-scrollbar-thumb {
    background: #cbd5e1;
    border-radius: 3px;
}

.chat-container::-webkit-scrollbar-thumb:hover {
    background: #94a3b8;
}