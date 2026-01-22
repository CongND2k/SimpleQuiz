/// <reference types="vite/client" />
/// <reference types="vite-plugin-svgr/client" />

interface Window {
  electronAPI?: {
    readQuizData: () => Promise<unknown>
    getQuizDataPath: () => Promise<string | null>
  }
}
