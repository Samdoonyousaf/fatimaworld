import { Component } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

export default class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, errorMessage: error?.message || 'WebGL context error' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[#090B1A] p-6 text-center">
          <AlertTriangle className="mb-4 h-12 w-12 text-[#FFE66D]" />
          <h3 className="font-orbitron text-xl font-black text-white">3D GRAPHICS UNAVAILABLE</h3>
          <p className="mt-2 max-w-md text-sm text-white/75">
            Your browser or device had trouble initializing 3D WebGL rendering ({this.state.errorMessage}).
          </p>
          <button
            type="button"
            onClick={this.props.onExit}
            className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#8B5CF6] px-5 py-2.5 font-orbitron text-xs font-bold text-white"
          >
            <RotateCcw className="h-4 w-4" />
            RETURN TO HUB
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
