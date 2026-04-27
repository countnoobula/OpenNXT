# Architecture Notes

## Project Overview

OpenNXT is an educational RuneScape 947 build server. It is a maintained fork of the original RS3 NXT framework, aimed at preserving the existing code while keeping it buildable on a modern toolchain. It is designed to emulate the RuneScape 3 backend architecture.

**Disclaimer**: This project is intended strictly for educational purposes and is not a production-ready system.

## Entry Point

The application's entry point is the CLI command object `com.opennxt.OpenNXT` (`src/main/kotlin/com/opennxt/OpenNXT.kt`). This command initiates the core bootstrapping and server lifecycle.

## Startup Sequence

When the server starts (`run-server` command), it follows this general sequence:

1.  **Configuration Loading**: Loads `ServerConfig` (from `server.toml`) and `RsaConfig` (from RSA keys).
2.  **Protocol Verification**: Ensures the protocol directory for the targeted build (e.g., `data/prot/947`) exists and loads `ProtocolInformation`.
3.  **HTTP Server Setup**: Binds an internal Netty-based `HttpServer` (usually on port 8080) to serve files like `jav_config.ws` and game cache data to the client.
4.  **Filesystem Loading**: Opens the RuneScape cache filesystem from the local data directory.
5.  **Prefetch & Checksum Generation**: Generates `PrefetchTable` and `ChecksumTable` required for client handshake and cache validation.
6.  **Game & Lobby Initialization**: Instantiates the `World` and `Lobby` state containers and submits them to the `TickEngine`.
7.  **Network Binding**: Binds the Netty TCP servers on the configured Game and Game Backend ports (e.g., 43594 and 43596).

## Tick Engine and Server Loop

OpenNXT utilizes a cyclic 600ms game loop standard to RuneScape architecture.
This is handled by `com.opennxt.model.tick.TickEngine`.

-   It manages a scheduled thread pool.
-   `Tickable` instances like `World` and `Lobby` are registered here.
-   Every 600 milliseconds, the engine executes the `tick()` function on these components, updating players, processing entities, and flushing packets.

## Networking

Networking is handled heavily via Netty.
The initialization starts in `com.opennxt.net.RSChannelInitializer`.

1.  **Transport Sniffing**: Incoming connections are first analyzed.
2.  **Handshake**: `HandshakeDecoder` reads the initial bytes to determine the intention of the connection.
3.  **Routing**: `HandshakeHandler` routes the connection depending on the handshake type:
    -   **JS5 (Cache Downloading)**: Handled by `Js5Handler`.
    -   **Login**: Handled by the Login/Lobby sequence, moving through `LoginServerHandler` and `AuthoritativeLoginProcessor`.
    -   **Game**: Once logged in, traffic is routed to game packet handlers.

## Database & Persistence

There are traces of SQLite and SqlJet in the dependencies (`build.gradle`) and some test files (`SqlJetFilesystemTest`), suggesting that database systems are utilized primarily for the game cache filesystem or local tool storage rather than full-blown player persistence yet. Persistence logic should be marked as **TODO** for further investigation.
