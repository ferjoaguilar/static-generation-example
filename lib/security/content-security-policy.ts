export const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https://dygav-official.nyc3.cdn.digitaloceanspaces.com https://dygav-storage.nyc3.cdn.digitaloceanspaces.com",
  "font-src 'self' data: https://dygav-official.nyc3.cdn.digitaloceanspaces.com https://dygav-storage.nyc3.cdn.digitaloceanspaces.com",
  "connect-src 'self'",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");
