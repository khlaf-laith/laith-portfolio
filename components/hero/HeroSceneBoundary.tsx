"use client";
import { Component, type ReactNode } from "react";

type Props = { children: ReactNode; onError: () => void };

/** If anything in the WebGL scene throws, tell the hero to fall back to the static layers. */
export default class HeroSceneBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}
