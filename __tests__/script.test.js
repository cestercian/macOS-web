/**
 * @jest-environment jsdom
 */

describe('MacOSWindowManager', () => {
  let windowManager;

  beforeEach(() => {
    // Set up DOM
    document.body.innerHTML = `
      <div id="menu-bar">
        <div class="menu-bar-right">
          <div class="menu-item" id="clock"></div>
        </div>
      </div>
      <div id="dock">
        <div class="dock-app" data-app="finder"></div>
        <div class="dock-app" data-app="safari"></div>
        <div class="dock-app" data-app="calculator"></div>
      </div>
      <div class="desktop-icon" data-app="finder"></div>
    `;

    // Mock setInterval for clock
    jest.useFakeTimers();

    // Load the script
    const script = require('../script.js');
    windowManager = new script.MacOSWindowManager();
  });

  afterEach(() => {
    jest.clearAllTimers();
    jest.useRealTimers();
    document.body.innerHTML = '';
  });

  describe('Initialization', () => {
    test('should initialize with empty windows map', () => {
      expect(windowManager.windows).toBeInstanceOf(Map);
      expect(windowManager.windows.size).toBe(0);
    });

    test('should initialize with z-index of 100', () => {
      expect(windowManager.zIndexCounter).toBe(100);
    });

    test('should have no active window initially', () => {
      expect(windowManager.activeWindow).toBeNull();
    });

    test('should update clock on initialization', () => {
      const clock = document.getElementById('clock');
      expect(clock.textContent).toBeTruthy();
    });
  });

  describe('Clock functionality', () => {
    test('should update clock with current time', () => {
      const clock = document.getElementById('clock');
      windowManager.updateClock();
      expect(clock.textContent).toMatch(
        /[A-Z][a-z]{2} [A-Z][a-z]{2} \\d{1,2} \\d{1,2}:\\d{2} (AM|PM)/
      );
    });

    test('should update clock every second', () => {
      const updateClockSpy = jest.spyOn(windowManager, 'updateClock');
      windowManager.init();

      jest.advanceTimersByTime(1000);
      expect(updateClockSpy).toHaveBeenCalled();

      jest.advanceTimersByTime(1000);
      expect(updateClockSpy).toHaveBeenCalledTimes(2);
    });
  });

  describe('Window creation', () => {
    test('should create a window when opening an app', () => {
      windowManager.openApp('finder');
      expect(windowManager.windows.has('finder')).toBe(true);
      expect(document.querySelector('[data-app="finder"]')).toBeTruthy();
    });

    test('should not create duplicate windows', () => {
      windowManager.openApp('finder');
      windowManager.openApp('finder');
      expect(windowManager.windows.size).toBe(1);
    });

    test('should bring existing window to front when reopening', () => {
      windowManager.openApp('finder');
      const initialZIndex = windowManager.zIndexCounter;

      windowManager.openApp('safari');
      windowManager.openApp('finder');

      expect(windowManager.zIndexCounter).toBeGreaterThan(initialZIndex);
    });

    test('should create window with correct title', () => {
      windowManager.openApp('finder');
      const window = document.querySelector('.window[data-app="finder"]');
      const title = window.querySelector('.title');
      expect(title.textContent).toBe('Finder');
    });

    test('should create window with traffic lights', () => {
      windowManager.openApp('finder');
      const window = document.querySelector('.window[data-app="finder"]');
      const trafficLights = window.querySelectorAll('.traffic-light');
      expect(trafficLights.length).toBe(3);
    });
  });

  describe('Window management', () => {
    beforeEach(() => {
      windowManager.openApp('finder');
    });

    test('should close window correctly', () => {
      windowManager.closeWindow('finder');
      expect(windowManager.windows.has('finder')).toBe(false);
      expect(document.querySelector('[data-app="finder"]')).toBeFalsy();
    });

    test('should minimize window', () => {
      windowManager.minimizeWindow('finder');
      const window = windowManager.windows.get('finder');
      expect(window.classList.contains('minimized')).toBe(true);
    });

    test('should maximize window', () => {
      const window = windowManager.windows.get('finder');
      windowManager.maximizeWindow('finder');

      expect(window.style.width).toBe('100vw');
      expect(window.style.height).toBe('calc(100vh - 24px - 70px)');
      expect(window.style.top).toBe('24px');
      expect(window.style.left).toBe('0px');
    });

    test('should restore window from maximized state', () => {
      const window = windowManager.windows.get('finder');
      const originalWidth = window.style.width;

      windowManager.maximizeWindow('finder');
      windowManager.maximizeWindow('finder'); // Toggle back

      expect(window.style.width).toBe(originalWidth || '800px');
    });

    test('should bring window to front', () => {
      windowManager.openApp('safari');
      const finderWindow = windowManager.windows.get('finder');
      const initialZIndex = parseInt(finderWindow.style.zIndex);

      windowManager.bringWindowToFront(finderWindow);

      expect(parseInt(finderWindow.style.zIndex)).toBeGreaterThan(initialZIndex);
      expect(windowManager.activeWindow).toBe(finderWindow);
    });
  });

  describe('Application-specific content', () => {
    test('should populate Finder app with correct content', () => {
      windowManager.openApp('finder');
      const window = document.querySelector('.window[data-app="finder"]');
      expect(window.querySelector('.finder-content')).toBeTruthy();
      expect(window.querySelector('.finder-toolbar')).toBeTruthy();
      expect(window.querySelector('.finder-sidebar')).toBeTruthy();
    });

    test('should populate Safari app with correct content', () => {
      windowManager.openApp('safari');
      const window = document.querySelector('.window[data-app="safari"]');
      expect(window.querySelector('.safari-content')).toBeTruthy();
      expect(window.querySelector('.safari-toolbar')).toBeTruthy();
      expect(window.querySelector('.safari-iframe')).toBeTruthy();
    });

    test('should create calculator with correct dimensions', () => {
      windowManager.openApp('calculator');
      const window = document.querySelector('.window[data-app="calculator"]');
      expect(window.style.width).toBe('320px');
      expect(window.style.height).toBe('480px');
    });

    test('should populate calculator with buttons', () => {
      windowManager.openApp('calculator');
      const window = document.querySelector('.window[data-app="calculator"]');
      const buttons = window.querySelectorAll('.calculator-button');
      expect(buttons.length).toBeGreaterThan(0);
    });
  });

  describe('Calculator functionality', () => {
    beforeEach(() => {
      windowManager.openApp('calculator');
    });

    test('should display initial value of 0', () => {
      const display = document.querySelector('.calculator-display');
      expect(display.textContent).toBe('0');
    });

    test('should update display when digit is clicked', () => {
      const button = Array.from(document.querySelectorAll('.calculator-button')).find(
        btn => btn.textContent === '5'
      );
      button.click();

      const display = document.querySelector('.calculator-display');
      expect(display.textContent).toBe('5');
    });

    test('should handle basic addition', () => {
      const buttons = document.querySelectorAll('.calculator-button');
      const five = Array.from(buttons).find(btn => btn.textContent === '5');
      const plus = Array.from(buttons).find(btn => btn.textContent === '+');
      const three = Array.from(buttons).find(btn => btn.textContent === '3');
      const equals = Array.from(buttons).find(btn => btn.textContent === '=');

      five.click();
      plus.click();
      three.click();
      equals.click();

      const display = document.querySelector('.calculator-display');
      expect(display.textContent).toBe('8');
    });

    test('should clear calculator', () => {
      const buttons = document.querySelectorAll('.calculator-button');
      const five = Array.from(buttons).find(btn => btn.textContent === '5');
      const clear = Array.from(buttons).find(btn => btn.textContent === 'AC');

      five.click();
      clear.click();

      const display = document.querySelector('.calculator-display');
      expect(display.textContent).toBe('0');
    });
  });

  describe('Event handling', () => {
    test('should open app when dock icon is clicked', () => {
      const dockApp = document.querySelector('.dock-app[data-app="finder"]');
      dockApp.click();

      expect(windowManager.windows.has('finder')).toBe(true);
    });

    test('should open app when desktop icon is double-clicked', () => {
      const desktopIcon = document.querySelector('.desktop-icon[data-app="finder"]');
      const dblClickEvent = new MouseEvent('dblclick', { bubbles: true });
      desktopIcon.dispatchEvent(dblClickEvent);

      expect(windowManager.windows.has('finder')).toBe(true);
    });
  });
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { MacOSWindowManager };
}
