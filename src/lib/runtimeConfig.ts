declare global {
  interface Window {
    __RUNTIME_CONFIG__?: {
      VITE_API_BASE?: string;
    };
  }
}

function runtimeApiBase(): string | undefined {
  const config = window.__RUNTIME_CONFIG__;
  if (!config || !("VITE_API_BASE" in config)) {
    return undefined;
  }

  return config.VITE_API_BASE ?? "";
}

export function getApiBase(): string {
  const fromRuntime = runtimeApiBase();
  if (fromRuntime !== undefined) {
    return fromRuntime;
  }

  const fromBuild = import.meta.env.VITE_API_BASE;
  if (fromBuild) {
    return fromBuild;
  }

  return import.meta.env.DEV ? "" : "";
}
