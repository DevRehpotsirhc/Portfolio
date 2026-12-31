/**
 * loadData.js
 * ------------------------------------------------------------------
 * src/data.js imports images/SVGs and React icons, which plain Node
 * cannot load, so it is loaded through Vite's SSR module loader.
 * ------------------------------------------------------------------
 */
import { createServer } from "vite"

export const loadData = async (root) => {
    const server = await createServer({
        root,
        configFile: false,
        logLevel: "error",
        appType: "custom",
        server: { middlewareMode: true, hmr: false, ws: false },
        optimizeDeps: { noDiscovery: true, include: [] }
    })
    try {
        return await server.ssrLoadModule("/src/data.js")
    } finally {
        await server.close()
    }
}
