// macOS-like Window Management System with Full Functionality
class MacOSWindowManager {
  constructor() {
    this.windows = new Map();
    this.zIndexCounter = 100;
    this.activeWindow = null;
    this.notifications = [];
    this.searchableApps = [
      { name: 'Finder', icon: '😊', keyword: 'files folders documents' },
      { name: 'Safari', icon: '🧭', keyword: 'browser web internet' },
      { name: 'Mail', icon: '✉️', keyword: 'email messages inbox' },
      { name: 'Messages', icon: '💬', keyword: 'chat imessage text' },
      { name: 'Music', icon: '🎵', keyword: 'songs playlist audio' },
      { name: 'Notes', icon: '📝', keyword: 'write memo text' },
      { name: 'Calculator', icon: '🔢', keyword: 'math calculate numbers' },
      { name: 'Settings', icon: '⚙️', keyword: 'preferences system configuration' },
      { name: 'About', icon: 'ℹ️', keyword: 'info information version' },
    ];
    this.currentFolder = 'Documents';
    this.musicPlaying = false;
    this.init();
  }

  init() {
    // Initialize clock
    this.updateClock();
    setInterval(() => this.updateClock(), 1000);

    // Setup dock apps
    document.querySelectorAll('.dock-app').forEach(app => {
      app.addEventListener('click', () => {
        const appName = app.getAttribute('data-app');
        this.openApp(appName);
      });
    });

    // Setup desktop icons
    document.querySelectorAll('.desktop-icon').forEach(icon => {
      icon.addEventListener('dblclick', () => {
        const appName = icon.getAttribute('data-app');
        this.openApp(appName);
      });
    });

    // Setup Spotlight Search
    this.setupSpotlight();

    // Setup Notifications
    this.setupNotifications();

    // Setup Context Menu
    this.setupContextMenu();

    // Setup Keyboard Shortcuts
    this.setupKeyboardShortcuts();

    // Send welcome notification
    setTimeout(() => {
      this.addNotification(
        'Welcome',
        'Welcome to macOS Web! Explore all the apps and features.',
        'System'
      );
    }, 1000);
  }

  updateClock() {
    const now = new Date();
    const options = {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    };
    const timeString = now.toLocaleString('en-US', options);
    document.getElementById('menu-clock').textContent = timeString;
  }

  setupSpotlight() {
    const spotlight = document.getElementById('spotlight');
    const input = document.getElementById('spotlight-input');
    const results = document.getElementById('spotlight-results');
    const trigger = document.getElementById('spotlight-trigger');

    trigger.addEventListener('click', () => {
      this.toggleSpotlight();
    });

    input.addEventListener('input', e => {
      this.searchSpotlight(e.target.value, results);
    });

    input.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        this.toggleSpotlight();
      }
    });

    // Close spotlight when clicking outside
    document.addEventListener('click', e => {
      if (!spotlight.contains(e.target) && e.target !== trigger) {
        spotlight.classList.add('spotlight-hidden');
      }
    });
  }

  toggleSpotlight() {
    const spotlight = document.getElementById('spotlight');
    const input = document.getElementById('spotlight-input');

    if (spotlight.classList.contains('spotlight-hidden')) {
      spotlight.classList.remove('spotlight-hidden');
      input.focus();
      input.value = '';
      document.getElementById('spotlight-results').innerHTML = '';
    } else {
      spotlight.classList.add('spotlight-hidden');
    }
  }

  searchSpotlight(query, resultsContainer) {
    if (!query.trim()) {
      resultsContainer.innerHTML = '';
      return;
    }

    const matches = this.searchableApps.filter(
      app =>
        app.name.toLowerCase().includes(query.toLowerCase()) ||
        app.keyword.includes(query.toLowerCase())
    );

    resultsContainer.innerHTML = matches
      .map(
        app => `
            <div class="spotlight-result-item" onclick="window.macOSManager.openApp('${app.name.toLowerCase()}'); window.macOSManager.toggleSpotlight();">
                <div class="spotlight-result-icon">${app.icon}</div>
                <div class="spotlight-result-text">
                    <div class="spotlight-result-title">${app.name}</div>
                    <div class="spotlight-result-subtitle">Application</div>
                </div>
            </div>
        `
      )
      .join('');

    if (matches.length === 0) {
      resultsContainer.innerHTML =
        '<div style="padding: 20px; text-align: center; color: #999;">No results found</div>';
    }
  }

  setupNotifications() {
    const trigger = document.getElementById('notification-trigger');
    const center = document.getElementById('notification-center');
    const clearBtn = document.getElementById('clear-notifications');

    trigger.addEventListener('click', () => {
      center.classList.toggle('notification-hidden');
    });

    clearBtn.addEventListener('click', () => {
      this.notifications = [];
      this.updateNotificationsList();
    });

    // Close when clicking outside
    document.addEventListener('click', e => {
      if (!center.contains(e.target) && e.target !== trigger) {
        center.classList.add('notification-hidden');
      }
    });
  }

  addNotification(title, message, source) {
    const notification = {
      id: Date.now(),
      title,
      message,
      source,
      time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
    };
    this.notifications.unshift(notification);
    this.updateNotificationsList();
  }

  updateNotificationsList() {
    const list = document.getElementById('notifications-list');

    if (this.notifications.length === 0) {
      list.innerHTML = '<div class="notification-empty">No new notifications</div>';
      return;
    }

    list.innerHTML = this.notifications
      .map(
        notif => `
            <div class="notification-item">
                <div class="notification-title">${notif.title}</div>
                <div class="notification-message">${notif.message}</div>
                <div class="notification-time">${notif.time} - ${notif.source}</div>
            </div>
        `
      )
      .join('');
  }

  setupContextMenu() {
    const contextMenu = document.getElementById('context-menu');
    const desktop = document.getElementById('desktop');

    desktop.addEventListener('contextmenu', e => {
      e.preventDefault();
      contextMenu.style.left = e.pageX + 'px';
      contextMenu.style.top = e.pageY + 'px';
      contextMenu.classList.remove('context-menu-hidden');
    });

    document.addEventListener('click', () => {
      contextMenu.classList.add('context-menu-hidden');
    });

    document.querySelectorAll('.context-item').forEach(item => {
      item.addEventListener('click', () => {
        const action = item.getAttribute('data-action');
        this.handleContextAction(action);
      });
    });
  }

  handleContextAction(action) {
    switch (action) {
      case 'new-folder':
        this.addNotification('Folder Created', 'New folder created on desktop', 'Finder');
        break;
      case 'get-info':
        this.addNotification('Get Info', 'Desktop information displayed', 'Finder');
        break;
      case 'change-wallpaper':
        this.changeWallpaper();
        break;
    }
  }

  changeWallpaper() {
    const colors = [
      ['#3b82f6', '#8b5cf6'],
      ['#ec4899', '#f59e0b'],
      ['#10b981', '#3b82f6'],
      ['#8b5cf6', '#ec4899'],
      ['#f59e0b', '#ef4444'],
    ];
    const randomColors = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.background = `linear-gradient(135deg, ${randomColors[0]} 0%, ${randomColors[1]} 100%)`;
    this.addNotification('Wallpaper Changed', 'Your desktop wallpaper has been updated', 'System');
  }

  setupKeyboardShortcuts() {
    document.addEventListener('keydown', e => {
      // Cmd + Space for Spotlight
      if ((e.metaKey || e.ctrlKey) && e.code === 'Space') {
        e.preventDefault();
        this.toggleSpotlight();
      }
    });
  }

  openApp(appName) {
    // Check if window already exists
    if (this.windows.has(appName)) {
      const existingWindow = this.windows.get(appName);
      existingWindow.classList.remove('minimized');
      this.bringToFront(existingWindow);
      this.updateDockIcon(appName, true);
      return;
    }

    // Create new window
    const windowData = this.getAppData(appName);
    const windowElement = this.createWindow(windowData);

    this.windows.set(appName, windowElement);
    document.getElementById('desktop').appendChild(windowElement);
    this.bringToFront(windowElement);
    this.updateDockIcon(appName, true);
  }

  getAppData(appName) {
    const apps = {
      finder: {
        title: 'Finder',
        icon: '😊',
        content: this.getFinderContent(),
      },
      safari: {
        title: 'Safari',
        icon: '🧭',
        content: this.getSafariContent(),
      },
      mail: {
        title: 'Mail',
        icon: '✉️',
        content: this.getMailContent(),
      },
      messages: {
        title: 'Messages',
        icon: '💬',
        content: this.getMessagesContent(),
      },
      music: {
        title: 'Music',
        icon: '🎵',
        content: this.getMusicContent(),
      },
      notes: {
        title: 'Notes',
        icon: '📝',
        content: this.getNotesContent(),
      },
      calculator: {
        title: 'Calculator',
        icon: '🔢',
        content: this.getCalculatorContent(),
      },
      settings: {
        title: 'System Preferences',
        icon: '⚙️',
        content: this.getSettingsContent(),
      },
      about: {
        title: 'About This Mac',
        icon: 'ℹ️',
        content: this.getAboutContent(),
      },
      documents: {
        title: 'Documents',
        icon: '📄',
        content: this.getFinderContent(),
      },
    };
    return { ...apps[appName], name: appName };
  }

  getFinderContent() {
    return `
            <div class="finder-container">
                <div class="finder-sidebar">
                    <div class="finder-nav-section">
                        <div class="finder-nav-title">Favorites</div>
                        <div class="finder-nav-item active" onclick="window.macOSManager.changeFolderContent('Documents')">📁 Documents</div>
                        <div class="finder-nav-item" onclick="window.macOSManager.changeFolderContent('Downloads')">📥 Downloads</div>
                        <div class="finder-nav-item" onclick="window.macOSManager.changeFolderContent('Pictures')">🖼️ Pictures</div>
                        <div class="finder-nav-item" onclick="window.macOSManager.changeFolderContent('Music')">🎵 Music</div>
                        <div class="finder-nav-item" onclick="window.macOSManager.changeFolderContent('Movies')">🎬 Movies</div>
                    </div>
                    <div class="finder-nav-section">
                        <div class="finder-nav-title">Devices</div>
                        <div class="finder-nav-item" onclick="window.macOSManager.changeFolderContent('Macintosh HD')">💾 Macintosh HD</div>
                        <div class="finder-nav-item" onclick="window.macOSManager.changeFolderContent('iCloud Drive')">☁️ iCloud Drive</div>
                    </div>
                </div>
                <div class="finder-main">
                    <div class="finder-toolbar">
                        <button onclick="window.macOSManager.addNotification('Finder', 'New folder created', 'Finder')">➕ New Folder</button>
                        <button onclick="window.macOSManager.addNotification('Finder', 'View changed to list', 'Finder')">📋 View</button>
                        <button onclick="window.macOSManager.addNotification('Finder', 'Items sorted by name', 'Finder')">🔤 Sort</button>
                    </div>
                    <div class="file-grid" id="finder-files">
                        ${this.getFilesForFolder('Documents')}
                    </div>
                </div>
            </div>
        `;
  }

  getFilesForFolder(folder) {
    const files = {
      Documents: [
        { icon: '📁', name: 'Work' },
        { icon: '📁', name: 'Personal' },
        { icon: '📄', name: 'Resume.pdf' },
        { icon: '📄', name: 'Report.docx' },
        { icon: '🖼️', name: 'Vacation.jpg' },
        { icon: '📊', name: 'Budget.xlsx' },
      ],
      Downloads: [
        { icon: '📦', name: 'App.dmg' },
        { icon: '🗜️', name: 'Archive.zip' },
        { icon: '📄', name: 'Invoice.pdf' },
        { icon: '🖼️', name: 'Screenshot.png' },
      ],
      Pictures: [
        { icon: '🖼️', name: 'Photo1.jpg' },
        { icon: '🖼️', name: 'Photo2.jpg' },
        { icon: '📁', name: 'Vacation 2024' },
        { icon: '🎨', name: 'Design.psd' },
      ],
      Music: [
        { icon: '🎵', name: 'Song1.mp3' },
        { icon: '🎵', name: 'Song2.mp3' },
        { icon: '📁', name: 'Albums' },
        { icon: '🎸', name: 'Playlist.m3u' },
      ],
      Movies: [
        { icon: '🎬', name: 'Movie1.mp4' },
        { icon: '🎬', name: 'Movie2.mov' },
        { icon: '📁', name: 'TV Shows' },
      ],
      'Macintosh HD': [
        { icon: '📁', name: 'Applications' },
        { icon: '📁', name: 'System' },
        { icon: '📁', name: 'Users' },
        { icon: '📁', name: 'Library' },
      ],
      'iCloud Drive': [
        { icon: '☁️', name: 'Synced Files' },
        { icon: '📁', name: 'Desktop' },
        { icon: '📁', name: 'Documents' },
      ],
    };

    const folderFiles = files[folder] || files['Documents'];
    return folderFiles
      .map(
        file => `
            <div class="file-item" onclick="window.macOSManager.openFile('${file.name}')">
                <div class="file-icon">${file.icon}</div>
                <div class="file-name">${file.name}</div>
            </div>
        `
      )
      .join('');
  }

  changeFolderContent(folder) {
    const filesContainer = document.getElementById('finder-files');
    if (filesContainer) {
      filesContainer.innerHTML = this.getFilesForFolder(folder);

      // Update active nav item
      document.querySelectorAll('.finder-nav-item').forEach(item => {
        item.classList.remove('active');
      });
      event.target.classList.add('active');
    }
  }

  openFile(filename) {
    this.addNotification('File Opened', `Opening ${filename}...`, 'Finder');
  }

  getSafariContent() {
    return `
            <div class="safari-container">
                <div class="safari-toolbar">
                    <button class="safari-btn" onclick="window.macOSManager.safariBack()">◀</button>
                    <button class="safari-btn" onclick="window.macOSManager.safariForward()">▶</button>
                    <input type="text" class="safari-address-bar" id="safari-url" value="https://www.apple.com" 
                           onkeypress="if(event.key==='Enter') window.macOSManager.safariNavigate(this.value)">
                    <button class="safari-btn" onclick="window.macOSManager.safariReload()">🔄</button>
                    <button class="safari-btn" onclick="window.macOSManager.safariHome()">🏠</button>
                </div>
                <div class="safari-content" id="safari-content">
                    ${this.getSafariHome()}
                </div>
            </div>
        `;
  }

  getSafariHome() {
    return `
            <div class="safari-home">
                <h1>🧭 Safari</h1>
                <p style="color: #666; margin-top: 10px;">Fast. Private. Energy-efficient.</p>
                <div class="safari-shortcuts">
                    <div class="safari-shortcut" onclick="window.macOSManager.safariNavigate('https://www.apple.com')">
                        <div class="safari-shortcut-icon">🍎</div>
                        <div class="safari-shortcut-name">Apple</div>
                    </div>
                    <div class="safari-shortcut" onclick="window.macOSManager.safariNavigate('https://www.google.com')">
                        <div class="safari-shortcut-icon">🔍</div>
                        <div class="safari-shortcut-name">Google</div>
                    </div>
                    <div class="safari-shortcut" onclick="window.macOSManager.safariNavigate('https://www.github.com')">
                        <div class="safari-shortcut-icon">💻</div>
                        <div class="safari-shortcut-name">GitHub</div>
                    </div>
                    <div class="safari-shortcut" onclick="window.macOSManager.safariNavigate('https://www.youtube.com')">
                        <div class="safari-shortcut-icon">▶️</div>
                        <div class="safari-shortcut-name">YouTube</div>
                    </div>
                </div>
            </div>
        `;
  }

  safariNavigate(url) {
    const content = document.getElementById('safari-content');
    const urlInput = document.getElementById('safari-url');

    if (url && !url.startsWith('http')) {
      url = 'https://' + url;
    }

    urlInput.value = url;

    // Create a simulated browser page with option to open in new tab
    content.innerHTML = `
            <div class="safari-page">
                <div class="safari-page-header">
                    <h1>🧭 Website Preview</h1>
                    <p class="safari-url-display">${url}</p>
                </div>
                <div class="safari-page-content">
                    <div class="safari-info-box">
                        <h2>📱 Unable to Display in Embedded View</h2>
                        <p>Most modern websites prevent embedding for security reasons (X-Frame-Options, CSP policies).</p>
                        <p style="margin-top: 20px;"><strong>Options:</strong></p>
                        <button class="safari-action-btn" onclick="window.open('${url}', '_blank')">
                            🔗 Open in New Tab
                        </button>
                        <button class="safari-action-btn" onclick="window.macOSManager.safariHome()">
                            🏠 Back to Home
                        </button>
                    </div>
                    <div class="safari-site-info">
                        <h3>📊 Site Information</h3>
                        <p><strong>URL:</strong> ${url}</p>
                        <p><strong>Protocol:</strong> ${url.startsWith('https') ? '🔒 Secure (HTTPS)' : '⚠️ Not Secure (HTTP)'}</p>
                        <p><strong>Domain:</strong> ${new URL(url).hostname}</p>
                    </div>
                    ${this.getSafariDemoContent(url)}
                </div>
            </div>
        `;

    this.addNotification('Safari', `Navigating to ${url}`, 'Safari');
  }

  getSafariDemoContent(url) {
    const domain = new URL(url).hostname;

    // Provide simulated content for common sites
    if (domain.includes('apple.com')) {
      return `
                <div class="safari-demo-content">
                    <h3>🍎 Apple</h3>
                    <p>Welcome to Apple's website - Home of innovative technology.</p>
                    <div class="safari-demo-links">
                        <div class="demo-link">📱 iPhone</div>
                        <div class="demo-link">💻 Mac</div>
                        <div class="demo-link">⌚ Watch</div>
                        <div class="demo-link">🎧 AirPods</div>
                    </div>
                </div>
            `;
    } else if (domain.includes('google.com')) {
      return `
                <div class="safari-demo-content">
                    <h3>🔍 Google</h3>
                    <p>The world's most popular search engine.</p>
                    <div class="safari-search-demo">
                        <input type="text" placeholder="Search Google..." class="demo-search-input">
                        <button class="demo-search-btn">Search</button>
                    </div>
                </div>
            `;
    } else if (domain.includes('github.com')) {
      return `
                <div class="safari-demo-content">
                    <h3>💻 GitHub</h3>
                    <p>Where the world builds software.</p>
                    <div class="safari-demo-links">
                        <div class="demo-link">📂 Repositories</div>
                        <div class="demo-link">👥 Explore</div>
                        <div class="demo-link">⭐ Stars</div>
                    </div>
                </div>
            `;
    } else if (domain.includes('youtube.com')) {
      return `
                <div class="safari-demo-content">
                    <h3>▶️ YouTube</h3>
                    <p>Video sharing platform with billions of users.</p>
                    <div class="safari-demo-links">
                        <div class="demo-link">🎬 Videos</div>
                        <div class="demo-link">📺 Channels</div>
                        <div class="demo-link">🔴 Live</div>
                    </div>
                </div>
            `;
    }

    return `
            <div class="safari-demo-content">
                <h3>🌐 Website</h3>
                <p>This is a simulated browser view. Click "Open in New Tab" to view the actual website.</p>
            </div>
        `;
  }

  safariHome() {
    const content = document.getElementById('safari-content');
    const urlInput = document.getElementById('safari-url');
    urlInput.value = 'https://www.apple.com';
    content.innerHTML = this.getSafariHome();
  }

  safariBack() {
    this.addNotification('Safari', 'Going back...', 'Safari');
  }

  safariForward() {
    this.addNotification('Safari', 'Going forward...', 'Safari');
  }

  safariReload() {
    const iframe = document.querySelector('.safari-iframe');
    if (iframe) {
      iframe.src = iframe.src;
    }
    this.addNotification('Safari', 'Page reloaded', 'Safari');
  }

  getMailContent() {
    return `
            <div class="mail-container">
                <div class="mail-sidebar">
                    <button class="mail-compose-btn" onclick="window.macOSManager.composeEmail()">✉️ Compose</button>
                    <div class="mail-folder active" onclick="window.macOSManager.showMailFolder('inbox')">📥 Inbox (3)</div>
                    <div class="mail-folder" onclick="window.macOSManager.showMailFolder('sent')">📤 Sent</div>
                    <div class="mail-folder" onclick="window.macOSManager.showMailFolder('drafts')">📝 Drafts</div>
                    <div class="mail-folder" onclick="window.macOSManager.showMailFolder('important')">⭐ Important</div>
                    <div class="mail-folder" onclick="window.macOSManager.showMailFolder('trash')">🗑️ Trash</div>
                </div>
                <div class="mail-main" id="mail-main">
                    <ul class="mail-list">
                        <li class="mail-item unread" onclick="window.macOSManager.readEmail('Apple', 'Welcome to macOS')">
                            <div class="mail-sender">Apple</div>
                            <div class="mail-subject">Welcome to macOS</div>
                            <div class="mail-preview">Thank you for choosing macOS. We're excited to have you...</div>
                        </li>
                        <li class="mail-item" onclick="window.macOSManager.readEmail('Team', 'Project Update')">
                            <div class="mail-sender">Team</div>
                            <div class="mail-subject">Project Update</div>
                            <div class="mail-preview">Here's the latest update on our project timeline...</div>
                        </li>
                        <li class="mail-item" onclick="window.macOSManager.readEmail('Newsletter', 'Weekly Digest')">
                            <div class="mail-sender">Newsletter</div>
                            <div class="mail-subject">Weekly Digest</div>
                            <div class="mail-preview">Your weekly summary of the top stories...</div>
                        </li>
                    </ul>
                </div>
            </div>
        `;
  }

  composeEmail() {
    const mailMain = document.getElementById('mail-main');
    mailMain.innerHTML = `
            <div class="mail-compose-form">
                <h3 style="margin-bottom: 15px;">New Message</h3>
                <input type="email" placeholder="To:" id="mail-to">
                <input type="text" placeholder="Subject:" id="mail-subject">
                <textarea placeholder="Message..." id="mail-body"></textarea>
                <div class="mail-compose-actions">
                    <button class="mail-send-btn" onclick="window.macOSManager.sendEmail()">Send</button>
                    <button class="mail-cancel-btn" onclick="window.macOSManager.openApp('mail')">Cancel</button>
                </div>
            </div>
        `;
  }

  sendEmail() {
    const to = document.getElementById('mail-to').value;
    const subject = document.getElementById('mail-subject').value;

    if (to && subject) {
      this.addNotification('Mail Sent', `Email sent to ${to}`, 'Mail');
      setTimeout(() => this.openApp('mail'), 500);
    } else {
      this.addNotification('Mail Error', 'Please fill in all fields', 'Mail');
    }
  }

  readEmail(sender, subject) {
    this.addNotification('Mail', `Reading email from ${sender}`, 'Mail');
  }

  showMailFolder(folder) {
    document.querySelectorAll('.mail-folder').forEach(f => f.classList.remove('active'));
    event.target.classList.add('active');
    this.addNotification('Mail', `Showing ${folder}`, 'Mail');
  }

  getMessagesContent() {
    return `
            <div class="messages-container">
                <div class="messages-sidebar">
                    <div class="messages-conversation active" onclick="window.macOSManager.openConversation('Sarah')">
                        <div class="messages-contact">👩 Sarah</div>
                        <div class="messages-last">Hey! How are you doing?</div>
                    </div>
                    <div class="messages-conversation" onclick="window.macOSManager.openConversation('John')">
                        <div class="messages-contact">👨 John</div>
                        <div class="messages-last">See you tomorrow!</div>
                    </div>
                    <div class="messages-conversation" onclick="window.macOSManager.openConversation('Team')">
                        <div class="messages-contact">👥 Team</div>
                        <div class="messages-last">Meeting at 3 PM</div>
                    </div>
                </div>
                <div class="messages-main">
                    <div class="messages-chat" id="messages-chat">
                        <div class="message-bubble message-received">Hey! How are you doing?</div>
                        <div class="message-bubble message-sent">I'm great! How about you?</div>
                        <div class="message-bubble message-received">Doing well, thanks for asking!</div>
                    </div>
                    <div class="messages-input-container">
                        <input type="text" class="messages-input" id="message-input" placeholder="iMessage" 
                               onkeypress="if(event.key==='Enter') window.macOSManager.sendMessage()">
                        <button class="messages-send-btn" onclick="window.macOSManager.sendMessage()">Send</button>
                    </div>
                </div>
            </div>
        `;
  }

  sendMessage() {
    const input = document.getElementById('message-input');
    const chat = document.getElementById('messages-chat');

    if (input.value.trim()) {
      const bubble = document.createElement('div');
      bubble.className = 'message-bubble message-sent';
      bubble.textContent = input.value;
      chat.appendChild(bubble);
      chat.scrollTop = chat.scrollHeight;
      input.value = '';

      // Simulate response
      setTimeout(() => {
        const response = document.createElement('div');
        response.className = 'message-bubble message-received';
        response.textContent = 'Got it! 👍';
        chat.appendChild(response);
        chat.scrollTop = chat.scrollHeight;
      }, 1000);
    }
  }

  openConversation(name) {
    document.querySelectorAll('.messages-conversation').forEach(c => c.classList.remove('active'));
    event.target.closest('.messages-conversation').classList.add('active');
    this.addNotification('Messages', `Opening conversation with ${name}`, 'Messages');
  }

  getMusicContent() {
    return `
            <div class="music-container">
                <div class="music-header">
                    <h1>🎵 Music</h1>
                    <p>Your personal music library</p>
                </div>
                <div class="music-playlists">
                    <div class="playlist-item" onclick="window.macOSManager.playPlaylist('Favorites')">
                        <div class="playlist-icon">⭐</div>
                        <div class="playlist-info">
                            <div class="playlist-name">Favorites</div>
                            <div class="playlist-count">24 songs</div>
                        </div>
                    </div>
                    <div class="playlist-item" onclick="window.macOSManager.playPlaylist('Chill Vibes')">
                        <div class="playlist-icon">🎸</div>
                        <div class="playlist-info">
                            <div class="playlist-name">Chill Vibes</div>
                            <div class="playlist-count">18 songs</div>
                        </div>
                    </div>
                    <div class="playlist-item" onclick="window.macOSManager.playPlaylist('Workout')">
                        <div class="playlist-icon">💪</div>
                        <div class="playlist-info">
                            <div class="playlist-name">Workout Mix</div>
                            <div class="playlist-count">32 songs</div>
                        </div>
                    </div>
                    <div class="playlist-item" onclick="window.macOSManager.playPlaylist('Classical')">
                        <div class="playlist-icon">🎹</div>
                        <div class="playlist-info">
                            <div class="playlist-name">Classical</div>
                            <div class="playlist-count">15 songs</div>
                        </div>
                    </div>
                </div>
                <div class="music-player">
                    <div class="music-controls">
                        <button class="music-btn" onclick="window.macOSManager.musicPrev()">⏮</button>
                        <button class="music-btn play-btn" id="music-play-btn" onclick="window.macOSManager.musicTogglePlay()">▶️</button>
                        <button class="music-btn" onclick="window.macOSManager.musicNext()">⏭</button>
                    </div>
                    <div class="music-progress">
                        <div class="music-progress-bar" id="music-progress"></div>
                    </div>
                </div>
            </div>
        `;
  }

  playPlaylist(name) {
    this.addNotification('Music', `Playing ${name} playlist`, 'Music');
    this.musicPlaying = true;
    const playBtn = document.getElementById('music-play-btn');
    if (playBtn) playBtn.textContent = '⏸';
  }

  musicTogglePlay() {
    this.musicPlaying = !this.musicPlaying;
    const playBtn = document.getElementById('music-play-btn');
    playBtn.textContent = this.musicPlaying ? '⏸' : '▶️';
    this.addNotification('Music', this.musicPlaying ? 'Playing' : 'Paused', 'Music');
  }

  musicPrev() {
    this.addNotification('Music', 'Previous track', 'Music');
  }

  musicNext() {
    this.addNotification('Music', 'Next track', 'Music');
  }

  getNotesContent() {
    return `
            <div class="notes-container">
                <div class="notes-toolbar">
                    <button class="notes-btn" onclick="window.macOSManager.notesFormat('bold')"><strong>B</strong></button>
                    <button class="notes-btn" onclick="window.macOSManager.notesFormat('italic')"><em>I</em></button>
                    <button class="notes-btn" onclick="window.macOSManager.notesFormat('underline')"><u>U</u></button>
                    <button class="notes-btn" onclick="window.macOSManager.notesClear()">Clear</button>
                    <button class="notes-btn" onclick="window.macOSManager.notesSave()">💾 Save</button>
                </div>
                <textarea class="notes-textarea" id="notes-text" placeholder="Start typing your note...">Welcome to Notes! 📝

This is your personal note-taking app.

You can write anything here:
• Meeting notes
• Ideas
• To-do lists
• Whatever you need to remember

Try the toolbar buttons above for formatting!

Enjoy your macOS experience!</textarea>
            </div>
        `;
  }

  notesFormat(type) {
    this.addNotification('Notes', `Applied ${type} formatting`, 'Notes');
  }

  notesClear() {
    const textarea = document.getElementById('notes-text');
    if (confirm('Clear all notes?')) {
      textarea.value = '';
      this.addNotification('Notes', 'Notes cleared', 'Notes');
    }
  }

  notesSave() {
    const content = document.getElementById('notes-text').value;
    this.addNotification('Notes Saved', `Saved ${content.length} characters`, 'Notes');
  }

  getCalculatorContent() {
    return `
            <div class="calculator">
                <input type="text" class="calculator-display" id="calc-display" readonly value="0">
                <div class="calculator-buttons">
                    <button class="calc-btn" data-value="7">7</button>
                    <button class="calc-btn" data-value="8">8</button>
                    <button class="calc-btn" data-value="9">9</button>
                    <button class="calc-btn operator" data-value="/">÷</button>
                    <button class="calc-btn" data-value="4">4</button>
                    <button class="calc-btn" data-value="5">5</button>
                    <button class="calc-btn" data-value="6">6</button>
                    <button class="calc-btn operator" data-value="*">×</button>
                    <button class="calc-btn" data-value="1">1</button>
                    <button class="calc-btn" data-value="2">2</button>
                    <button class="calc-btn" data-value="3">3</button>
                    <button class="calc-btn operator" data-value="-">−</button>
                    <button class="calc-btn" data-value="0">0</button>
                    <button class="calc-btn" data-value=".">.</button>
                    <button class="calc-btn operator" data-value="clear">C</button>
                    <button class="calc-btn operator" data-value="+">+</button>
                    <button class="calc-btn equals" data-value="=">=</button>
                </div>
            </div>
        `;
  }

  getSettingsContent() {
    return `
            <div class="settings-container">
                <h2 style="margin-bottom: 20px;">System Preferences</h2>
                <div class="settings-grid">
                    <div class="settings-item" onclick="window.macOSManager.openSettings('General')">
                        <div class="settings-icon">🔷</div>
                        <div class="settings-label">General</div>
                    </div>
                    <div class="settings-item" onclick="window.macOSManager.openSettings('Desktop & Dock')">
                        <div class="settings-icon">🖥️</div>
                        <div class="settings-label">Desktop & Dock</div>
                    </div>
                    <div class="settings-item" onclick="window.macOSManager.openSettings('Appearance')">
                        <div class="settings-icon">🎨</div>
                        <div class="settings-label">Appearance</div>
                    </div>
                    <div class="settings-item" onclick="window.macOSManager.openSettings('Security')">
                        <div class="settings-icon">🔐</div>
                        <div class="settings-label">Security</div>
                    </div>
                    <div class="settings-item" onclick="window.macOSManager.openSettings('Network')">
                        <div class="settings-icon">🌐</div>
                        <div class="settings-label">Network</div>
                    </div>
                    <div class="settings-item" onclick="window.macOSManager.openSettings('Notifications')">
                        <div class="settings-icon">🔔</div>
                        <div class="settings-label">Notifications</div>
                    </div>
                    <div class="settings-item" onclick="window.macOSManager.openSettings('Sound')">
                        <div class="settings-icon">🔊</div>
                        <div class="settings-label">Sound</div>
                    </div>
                    <div class="settings-item" onclick="window.macOSManager.openSettings('Users')">
                        <div class="settings-icon">👤</div>
                        <div class="settings-label">Users</div>
                    </div>
                </div>
            </div>
        `;
  }

  openSettings(section) {
    this.addNotification('Settings', `Opening ${section} preferences`, 'System Preferences');
  }

  getAboutContent() {
    return `
            <div class="about-content">
                <div class="about-logo">🍎</div>
                <h2>macOS Web</h2>
                <p><strong>Version:</strong> 14.0 (Web Edition)</p>
                <p style="margin-top: 30px;">A beautiful macOS-inspired desktop experience<br>built entirely with web technologies.</p>
                <div class="about-features">
                    <p><strong>✨ Features:</strong></p>
                    <p>
                        • Draggable windows with macOS controls<br>
                        • Functional Dock with hover effects<br>
                        • Spotlight Search (⌘ Space)<br>
                        • Notification Center<br>
                        • Context Menus<br>
                        • Working Safari browser<br>
                        • Mail with compose functionality<br>
                        • Messages with real-time chat<br>
                        • Music player with controls<br>
                        • Notes with toolbar<br>
                        • Functional Calculator<br>
                        • System Preferences<br>
                        • Finder with multiple folders<br>
                        • Menu bar with live clock
                    </p>
                </div>
                <p class="about-version">
                    Built with HTML, CSS & JavaScript<br>
                    Designed with ❤️ for macOS enthusiasts<br>
                    © 2024 macOS Web Project
                </p>
            </div>
        `;
  }

  createWindow(data) {
    const template = document.getElementById('window-template');
    const windowElement = template.content.cloneNode(true).querySelector('.window');

    // Set initial position (cascading effect)
    const offset = this.windows.size * 30;
    windowElement.style.left = `${150 + offset}px`;
    windowElement.style.top = `${80 + offset}px`;
    windowElement.style.width = '700px';
    windowElement.style.height = '500px';
    windowElement.dataset.appName = data.name;

    // Set title
    windowElement.querySelector('.window-title').textContent = data.title;

    // Set content
    windowElement.querySelector('.window-content').innerHTML = data.content;

    // Setup window controls
    this.setupWindowControls(windowElement, data.name);

    // Setup dragging
    this.setupDragging(windowElement);

    // Initialize app-specific functionality
    if (data.name === 'calculator') {
      setTimeout(() => this.initCalculator(windowElement), 0);
    }

    return windowElement;
  }

  setupWindowControls(windowElement, appName) {
    const closeBtn = windowElement.querySelector('.close-btn');
    const minimizeBtn = windowElement.querySelector('.minimize-btn');
    const maximizeBtn = windowElement.querySelector('.maximize-btn');

    closeBtn.addEventListener('click', e => {
      e.stopPropagation();
      windowElement.remove();
      this.windows.delete(appName);
      this.updateDockIcon(appName, false);
    });

    minimizeBtn.addEventListener('click', e => {
      e.stopPropagation();
      windowElement.classList.add('minimized');
      this.updateDockIcon(appName, false);
    });

    maximizeBtn.addEventListener('click', e => {
      e.stopPropagation();
      windowElement.classList.toggle('maximized');
    });

    // Bring window to front on click
    windowElement.addEventListener('mousedown', () => {
      this.bringToFront(windowElement);
    });
  }

  setupDragging(windowElement) {
    const titlebar = windowElement.querySelector('.window-titlebar');
    let isDragging = false;
    let currentX;
    let currentY;
    let initialX;
    let initialY;

    titlebar.addEventListener('mousedown', e => {
      if (windowElement.classList.contains('maximized')) return;
      if (e.target.classList.contains('window-btn')) return;

      isDragging = true;
      initialX = e.clientX - windowElement.offsetLeft;
      initialY = e.clientY - windowElement.offsetTop;
    });

    document.addEventListener('mousemove', e => {
      if (!isDragging) return;

      e.preventDefault();
      currentX = e.clientX - initialX;
      currentY = e.clientY - initialY;

      windowElement.style.left = currentX + 'px';
      windowElement.style.top = Math.max(24, currentY) + 'px';
    });

    document.addEventListener('mouseup', () => {
      isDragging = false;
    });
  }

  bringToFront(windowElement) {
    this.zIndexCounter++;
    windowElement.style.zIndex = this.zIndexCounter;
    this.activeWindow = windowElement;
  }

  updateDockIcon(appName, isActive) {
    const dockIcon = document.querySelector(`.dock-app[data-app="${appName}"]`);
    if (dockIcon) {
      if (isActive) {
        dockIcon.classList.add('active');
      } else {
        dockIcon.classList.remove('active');
      }
    }
  }

  initCalculator(windowElement) {
    const display = windowElement.querySelector('#calc-display');
    const buttons = windowElement.querySelectorAll('.calc-btn');
    let currentValue = '0';
    let previousValue = null;
    let operation = null;
    let shouldResetDisplay = false;

    buttons.forEach(button => {
      button.addEventListener('click', () => {
        const value = button.dataset.value;

        if (value === 'clear') {
          currentValue = '0';
          previousValue = null;
          operation = null;
          display.value = currentValue;
          return;
        }

        if (value === '=') {
          if (previousValue !== null && operation !== null) {
            currentValue = this.calculate(previousValue, currentValue, operation);
            display.value = currentValue;
            previousValue = null;
            operation = null;
            shouldResetDisplay = true;
          }
          return;
        }

        if (['+', '-', '*', '/'].includes(value)) {
          if (previousValue !== null && operation !== null && !shouldResetDisplay) {
            currentValue = this.calculate(previousValue, currentValue, operation);
            display.value = currentValue;
          }
          previousValue = currentValue;
          operation = value;
          shouldResetDisplay = true;
          return;
        }

        // Number or decimal point
        if (shouldResetDisplay) {
          currentValue = value;
          shouldResetDisplay = false;
        } else {
          if (currentValue === '0' && value !== '.') {
            currentValue = value;
          } else if (value === '.' && currentValue.includes('.')) {
            return;
          } else {
            currentValue += value;
          }
        }
        display.value = currentValue;
      });
    });
  }

  calculate(a, b, operation) {
    const num1 = parseFloat(a);
    const num2 = parseFloat(b);

    switch (operation) {
      case '+':
        return String(num1 + num2);
      case '-':
        return String(num1 - num2);
      case '*':
        return String(num1 * num2);
      case '/':
        return num2 !== 0 ? String(num1 / num2) : 'Error';
      default:
        return b;
    }
  }
}

// Initialize the window manager when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.macOSManager = new MacOSWindowManager();
});
