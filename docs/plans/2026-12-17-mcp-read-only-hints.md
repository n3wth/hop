# N-313 · Describe lookup tools to MCP clients

The public page lists six tools. None changes a booking, balance or watch, but clients
cannot tell that from discovery. Mark each current lookup as read-only in its registration.
Keep this opt-in so a future write tool cannot silently inherit the hint. Usage accounting,
rate limits and upstream searches still run. Leave directory submissions to the owner.

Verify through the SDK against the real route in memory. Discover the six tools without
calling them, then run the repository checks and a mock build without database credentials.
