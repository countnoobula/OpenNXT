# Configuration Guide

OpenNXT relies on standard local configuration files and environment setups to boot.

## The `server.toml` File

The main configuration file is located at `data/config/server.toml`.
(A default template can be found in `tools/data/config/server.toml`).

Here is a breakdown of what the settings appear to control:

-   **`hostname`**: The local IP address the server binds to (e.g., `"127.0.0.1"`).
-   **`build`**: The target RuneScape 3 protocol build number (e.g., `947`). This dictates which protocol layout from `data/prot/` is loaded.
-   **`configUrl`**: The local URL the native client uses to fetch `jav_config.ws`.

### `[networking.ports]`
Controls the Netty server bind ports:
-   `game`: Usually `43594` (the default RuneScape game port).
-   `gameBackend`: Usually `43596`.
-   `http`: Usually `8080` (serves client configurations and basic files).
-   `https`: Usually `8443`.

### `[lobby.bootstrap]`
This section controls detailed debugging and feature flags regarding what UI components and state are sent to the client upon lobby/game connection. Features like `sendWorldInitState`, `sendDefaultVarps`, `openRootInterface`, and various specific `varc` toggles are managed here. It is highly specific to the internal protocol and UI testing.

## RSA Keys Configuration

The server requires RSA keys to encrypt the login blocks.
You must generate these keys before running the server for the first time.

1.  Run the CLI tool: `run-tool rsa-key-generator`
2.  The tool will output an RSA private key file and patch the public modulus into the patched client.
3.  The server's runtime `RsaConfig` will load the keys during startup to decrypt the login payload.

## Caches & File system

-   The server expects a cache to be present in `data/cache`.
-   You can download the cache with `run-tool cache-downloader`.
-   The HTTP server serves JS5 data directly from this cache to the client upon handshake.

## Environment Variables
The repository uses a Discord bot (under `/discord-bot`) which may require `.env` files and variables (e.g., bot tokens), but the core Kotlin server relies heavily on the generated `server.toml` and CLI arguments.
