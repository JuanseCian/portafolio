import { Component, type ReactNode } from 'react';

type SceneBoundaryState = {
    hasError: boolean;
};

/**
 * Keeps the page usable when a decorative scene fails, for example when the
 * browser cannot create a WebGL context.
 */
export default class SceneBoundary extends Component<
    { children: ReactNode },
    SceneBoundaryState
> {
    state: SceneBoundaryState = { hasError: false };

    static getDerivedStateFromError(): SceneBoundaryState {
        return { hasError: true };
    }

    render(): ReactNode {
        return this.state.hasError ? null : this.props.children;
    }
}
