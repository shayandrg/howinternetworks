import { shallowRef } from "vue";

// Only the view state is reactive. Canvas geometry, SVG paths and animation
// handles are private to each mounted explorer and stay outside Vue's proxies.
export class ExplorerModel {
  snapshot = shallowRef({});
  get state() {
    return this.snapshot.value;
  }
  set state(value) {
    this.snapshot.value = value;
  }
  update(change) {
    const patch = typeof change === "function" ? change(this.state) : change;
    this.state = { ...this.state, ...patch };
  }
}
