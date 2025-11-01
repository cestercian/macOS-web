# Security Policy

## Supported Versions

We release patches for security vulnerabilities. Which versions are eligible for receiving such patches depends on the CVSS v3.0 Rating:

| Version | Supported          |
| ------- | ------------------ |
| 1.x.x   | :white_check_mark: |
| < 1.0   | :x:                |

## Reporting a Vulnerability

If you discover a security vulnerability within macOS Web Desktop, please send an email to security@macos-web.dev. All security vulnerabilities will be promptly addressed.

Please include the following information in your report:

- Type of issue (e.g. XSS, CSRF, SQL injection, etc.)
- Full paths of source file(s) related to the manifestation of the issue
- The location of the affected source code (tag/branch/commit or direct URL)
- Any special configuration required to reproduce the issue
- Step-by-step instructions to reproduce the issue
- Proof-of-concept or exploit code (if possible)
- Impact of the issue, including how an attacker might exploit it

## Security Measures

### Application Security

- Content Security Policy (CSP) headers
- X-Frame-Options to prevent clickjacking
- X-Content-Type-Options to prevent MIME sniffing
- X-XSS-Protection for legacy browser support
- Strict referrer policy
- Permissions policy for sensitive APIs

### Dependency Security

- Automated dependency scanning with Dependabot
- Regular security audits with npm audit
- Snyk integration for vulnerability detection
- Automated updates for security patches

### Container Security

- Non-root user in Docker containers
- Minimal base images (Alpine Linux)
- Regular security scanning with Trivy
- No sensitive data in images
- Secure defaults for all configurations

### Infrastructure Security

- TLS/HTTPS enforcement
- Security headers in Nginx
- Regular security updates
- Principle of least privilege
- Network segmentation in Kubernetes

## Security Best Practices

When contributing to this project, please:

1. Never commit sensitive data (API keys, passwords, etc.)
2. Use environment variables for configuration
3. Validate and sanitize all user inputs
4. Follow the principle of least privilege
5. Keep dependencies up to date
6. Run security scanners before committing
7. Use secure coding practices
8. Document security-related changes

## Security Scanning

We use the following tools for security scanning:

- **npm audit**: Dependency vulnerability scanning
- **Snyk**: Continuous security monitoring
- **Trivy**: Container vulnerability scanning
- **CodeQL**: Static code analysis
- **Dependabot**: Automated dependency updates

## Disclosure Policy

- Security issues are disclosed responsibly
- We aim to patch critical vulnerabilities within 48 hours
- Public disclosure occurs after a fix is available
- Credit is given to security researchers who report issues
- We maintain a security advisory database

## Contact

For security concerns, please email: security@macos-web.dev

For general inquiries: support@macos-web.dev
