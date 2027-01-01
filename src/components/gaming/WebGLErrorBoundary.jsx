import { Component } from 'react';
import { AlertTriangle, RefreshCw, RotateCcw, WifiOff } from 'lucide-react';

function classifyError(error) {
  const msg = (error?.message || String(error || '')).toLowerCase();
  if (
    msg.includes('dynamically imported module') ||
    msg.includes('importing a module script') ||
    msg.includes('loading chunk') ||
    msg.includes('chunkloaderror')
  ) {
    return {
      kind: 'module',
      title: 'GAME MODULE FAILED TO LOAD',
      description:
        'A game script could not be fetched (this can happen if a new update was just deployed or your connection dipped).',
      recoverable: true,
    };
  }
  if (msg.includes('.glb') || msg.includes('gltf') || msg.includes('404')) {
    return {
      kind: 'asset',
      title: 'MISSING 3D GAME ASSET',
      description: 'A required 3D model or texture failed to load.',
      recoverable: true,
    };
  }
  if (msg.includes('webgl') || msg.includes('context')) {
    return {
      kind: 'webgl',
      title: '3D GRAPHICS UNAVAILABLE',
      description:
        'Your browser or device could not initialize WebGL 3D hardware acceleration.',
      recoverable: false,
    };
  }
  if (msg.includes('not supported') || msg.includes('unsupported')) {
    return {
      kind: 'unsupported',
      title: 'UNSUPPORTED BROWSER OR DEVICE',
      description: 'This browser does not support a required 3D or audio API.',
      recoverable: false,
    };
  }
  return {
    kind: 'runtime',
    title: 'GAME RUNTIME ERROR',
    description: 'An unexpected error occurred while running the game.',
    recoverable: true,
  };
}

export default class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      const info = classifyError(this.state.error);
      const rawMessage = this.state.error?.message || 'Unknown error';
      const Icon = info.kind === 'module' || info.kind === 'asset' ? WifiOff : AlertTriangle;

      return (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[#061B13] p-6 text-center">
          <div className="metallic-panel comic-panel max-w-md rounded-2xl p-7">
            <Icon className="mx-auto mb-4 h-12 w-12 text-[#F6C84A]" />
            <h3 className="font-comic text-3xl tracking-wide text-[#F3F0E8]">{info.title}</h3>
            <p className="mt-2 text-sm text-[#E8ECEE]/85">{info.description}</p>
            <p className="mt-3 rounded-lg border border-[#BFC8CC]/20 bg-[#080B0A] px-3 py-2 font-mono text-xs text-[#48FF91] break-words">
              {rawMessage}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {info.recoverable && this.props.onRetry && (
                <button
                  type="button"
                  onClick={() => {
                    this.setState({ hasError: false, error: null });
                    this.props.onRetry();
                  }}
                  className="comic-panel btn-3d inline-flex cursor-pointer items-center gap-2 bg-[#48FF91] px-5 py-2.5 font-hud text-sm tracking-widest text-[#080B0A]"
                >
                  <RefreshCw className="h-4 w-4" />
                  RETRY
                </button>
              )}

              {info.kind === 'module' && (
                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="comic-panel btn-3d inline-flex cursor-pointer items-center gap-2 bg-[#F6C84A] px-5 py-2.5 font-hud text-sm tracking-widest text-[#080B0A]"
                >
                  <RefreshCw className="h-4 w-4" />
                  RELOAD LATEST
                </button>
              )}

              <button
                type="button"
                onClick={this.props.onExit}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#BFC8CC]/40 bg-[#151A1D] px-5 py-2.5 font-hud text-sm tracking-widest text-[#E8ECEE] hover:border-[#48FF91]"
              >
                <RotateCcw className="h-4 w-4" />
                RETURN TO HUB
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
