export class RemotePageError extends Error {
  constructor(message: string, readonly code: string, readonly status = 500) {
    super(message);
    this.name = new.target.name;
  }
}
export class InvalidLocaleError extends RemotePageError {
  constructor() { super("Unsupported locale", "INVALID_LOCALE", 400); }
}
export class RemoteUrlNotAllowedError extends RemotePageError {
  constructor() { super("Remote URL is not allowed", "REMOTE_URL_NOT_ALLOWED", 400); }
}
export class RemoteContentError extends RemotePageError {
  constructor(code: "HTML_UNAVAILABLE" | "CSS_UNAVAILABLE" | "INVALID_CONTENT_TYPE" | "DOCUMENT_TOO_LARGE" | "PARSING_ERROR") {
    super("Remote content could not be processed", code, 502);
  }
}
