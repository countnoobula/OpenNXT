# Development Notes

## Educational Project
OpenNXT is designed as an educational RuneScape 3 NXT build server.
It is **not a production-ready** framework. Expect missing features, missing packets, and incomplete protocol implementations.
Code and architectural modifications should prioritize documentation and clear, developer-friendly paradigms first.

## Known Gaps & Unclear Code

### Database & Persistence (TODO)
While the `build.gradle` defines dependencies like SQLite (`sqlite-jdbc`) and `sqljet`, and test files reference a `SqlJetFilesystemTest`, it is unclear if there is a centralized persistence mechanism for player accounts or world state.
- **Hypothesis**: The databases are primarily utilized by the tools and internal cache loading mechanics rather than an ORM or standard player entity persistence.
- **Next Steps**: Further trace usages of `sqlite-jdbc` and map out player serialization if it exists.

### Packet Implementations
- Protocol mappings (found in `data/prot/`) use auto-generated files.
- Many packet handler classes are marked as generic or simply drop information.
- A significant effort involves mapping unknown opcodes using the built-in tooling tools (`run-tool`).

### Game Loop Handlers
The current `com.opennxt.model.tick.TickEngine` executes `World` and `Lobby` state updates on a 600ms timer.
However, full player synchronization, entity rendering loops, and complex world events do not appear to be completely modeled in a robust, extensible manner yet.

## Suggested Next Documentation Tasks

-   **Packet Protocol Map**: Create a clear guide explaining the pipeline from `DynamicPacketHandler` to `GamePacketEncoder`.
-   **Content Creation Guide**: Detail how to add new scripts, dialogs, or world interactions into the `com.opennxt.content` packages.
-   **Database Verification**: Document precisely what `sqlite-jdbc` and `sqljet` are doing (cache management vs. actual user state) once investigated.
