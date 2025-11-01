// Sentry configuration for error tracking and monitoring
// Initialize Sentry in your index.html or main script

const sentryConfig = {
  dsn: process.env.SENTRY_DSN || 'YOUR_SENTRY_DSN_HERE',
  environment: process.env.NODE_ENV || 'production',
  release: process.env.npm_package_version || '1.0.0',

  // Performance Monitoring
  tracesSampleRate: 1.0,

  // Session Replay
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1.0,

  // Integrations
  integrations: [
    // Browser tracing
    new Sentry.BrowserTracing({
      tracePropagationTargets: ['localhost', /^https:\/\/yourserver\.io\/api/],
    }),
    // Session replay
    new Sentry.Replay({
      maskAllText: false,
      blockAllMedia: false,
    }),
  ],

  // Error filtering
  beforeSend(event, hint) {
    // Filter out certain errors
    if (event.exception) {
      const error = hint.originalException;
      if (error && error.message && error.message.match(/Non-Error/i)) {
        return null;
      }
    }
    return event;
  },

  // Breadcrumbs
  beforeBreadcrumb(breadcrumb, hint) {
    // Modify or filter breadcrumbs
    if (breadcrumb.category === 'console' && breadcrumb.level === 'debug') {
      return null;
    }
    return breadcrumb;
  },
};

// Usage in your application:
// Add this to your index.html before the main script
/*
<script src="https://browser.sentry-cdn.com/7.x.x/bundle.min.js"></script>
<script>
  Sentry.init({
    dsn: "YOUR_SENTRY_DSN_HERE",
    environment: "production",
    release: "1.0.0",
    tracesSampleRate: 1.0,
    replaysSessionSampleRate: 0.1,
    replaysOnErrorSampleRate: 1.0,
    integrations: [
      new Sentry.BrowserTracing(),
      new Sentry.Replay(),
    ],
  });
</script>
*/

module.exports = sentryConfig;
