import { LitElement, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { menuStyles } from "./gk-menu.styles.js";
import type { GkMenuItem } from "./gk-menu-item.js";
import type { GkSubmenu } from "./gk-submenu.js";

export type GkMenuMode = "vertical" | "horizontal";
export type GkMenuSize = "sm" | "md";

export interface GkMenuSelectDetail {
  value: string;
  item: HTMLElement;
}

export type GkMenuSelectEvent = CustomEvent<GkMenuSelectDetail>;

type MenuEntry = GkMenuItem | GkSubmenu;

const isItem = (el: Element): el is GkMenuItem => el.localName === "gk-menu-item";
const isSubmenu = (el: Element): el is GkSubmenu => el.localName === "gk-submenu";

@customElement("gk-menu")
export class GkMenu extends LitElement {
  static styles = menuStyles;

  @property({ reflect: true })
  mode: GkMenuMode = "vertical";

  /** `value` of the active item. */
  @property()
  value = "";

  /** Only one submenu per level can be open at a time (vertical mode). */
  @property({ type: Boolean, reflect: true })
  accordion = false;

  @property({ reflect: true })
  size: GkMenuSize = "md";

  private observer?: MutationObserver;
  private syncQueued = false;
  private tabbableEntry: MenuEntry | null = null;

  connectedCallback() {
    super.connectedCallback();
    this.addEventListener("keydown", this.onKeyDown);
    this.addEventListener("focusin", this.onFocusIn);
    this.observer = new MutationObserver(() => this.requestSync());
    this.observer.observe(this, { childList: true, subtree: true });
  }

  disconnectedCallback() {
    this.removeEventListener("keydown", this.onKeyDown);
    this.removeEventListener("focusin", this.onFocusIn);
    this.observer?.disconnect();
    this.observer = undefined;
    super.disconnectedCallback();
  }

  focus(options?: FocusOptions) {
    const entry = this.tabbableEntry ?? this.roving()[0];
    if (entry) entry.focus(options);
    else super.focus(options);
  }

  // ---------------------------------------------------------------- tree

  private nodes(): Element[] {
    return Array.from(
      this.querySelectorAll("gk-menu-item, gk-submenu, gk-menu-group"),
    ).filter((node) => node.closest("gk-menu") === this);
  }

  private submenus(): GkSubmenu[] {
    return this.nodes().filter(isSubmenu);
  }

  private entries(): MenuEntry[] {
    return this.nodes().filter((n): n is MenuEntry => isItem(n) || isSubmenu(n));
  }

  /** The submenu that directly contains `el`, if any. */
  private ownerOf(el: Element): GkSubmenu | null {
    const owner = el.parentElement?.closest("gk-submenu") as GkSubmenu | null | undefined;
    return owner && this.contains(owner) ? owner : null;
  }

  private levelOf(el: Element): number {
    let level = 0;
    let owner = this.ownerOf(el);
    while (owner) {
      level++;
      owner = this.ownerOf(owner);
    }
    return level;
  }

  private topOf(el: MenuEntry): MenuEntry {
    let current: MenuEntry = el;
    let owner = this.ownerOf(current);
    while (owner) {
      current = owner;
      owner = this.ownerOf(current);
    }
    return current;
  }

  /** Enabled entries that are direct children of `container` (or top level). */
  private entriesIn(container: GkSubmenu | null): MenuEntry[] {
    return this.entries().filter((e) => !e.disabled && this.ownerOf(e) === container);
  }

  /** Entries reachable with the arrow keys in vertical mode. */
  private visibleEntries(): MenuEntry[] {
    return this.entries().filter((entry) => {
      if (entry.disabled) return false;
      let owner = this.ownerOf(entry);
      while (owner) {
        if (!owner.open || owner.disabled) return false;
        owner = this.ownerOf(owner);
      }
      return true;
    });
  }

  /** Entries that can hold the roving tab stop. */
  private roving(): MenuEntry[] {
    return this.mode === "horizontal" ? this.entriesIn(null) : this.visibleEntries();
  }

  // ---------------------------------------------------------------- sync

  /** Schedule a (debounced) re-sync of the descendants. Called by children. */
  requestSync() {
    if (this.syncQueued) return;
    this.syncQueued = true;
    queueMicrotask(() => {
      this.syncQueued = false;
      if (this.isConnected) this.sync();
    });
  }

  private sync() {
    const nodes = this.nodes();
    const activePath = new Set<Element>();

    for (const node of nodes) {
      const el = node as Element & {
        mode: GkMenuMode;
        size: GkMenuSize;
        level: number;
      };
      el.mode = this.mode;
      el.size = this.size;
      el.level = this.levelOf(node);

      if (isItem(node)) {
        const active = this.value !== "" && node.value === this.value;
        node.active = active;
        if (active) {
          let owner = this.ownerOf(node);
          while (owner) {
            activePath.add(owner);
            owner = this.ownerOf(owner);
          }
        }
      }
    }

    for (const node of nodes) {
      if (isSubmenu(node)) node.activePath = activePath.has(node);
    }

    this.syncRoving();
  }

  private syncRoving() {
    const candidates = this.roving();
    let current: MenuEntry | null =
      this.tabbableEntry && candidates.includes(this.tabbableEntry) ? this.tabbableEntry : null;
    if (!current) {
      current = candidates.find((e) => isItem(e) && e.active) ?? candidates[0] ?? null;
    }
    this.tabbableEntry = current;
    this.applyRoving();
  }

  private applyRoving() {
    for (const entry of this.entries()) {
      entry.tabbable = entry === this.tabbableEntry;
    }
  }

  private setTabbable(entry: MenuEntry) {
    const target = this.mode === "horizontal" ? this.topOf(entry) : entry;
    if (target.disabled) return;
    this.tabbableEntry = target;
    this.applyRoving();
  }

  private moveTo(entry: MenuEntry | undefined) {
    if (!entry) return;
    this.setTabbable(entry);
    entry.focus();
  }

  protected updated() {
    this.sync();
    if (this.accordion && this.mode === "vertical") this.enforceAccordion();
  }

  private syncRoleAttributes() {
    const horizontal = this.mode === "horizontal";
    this.setAttribute("role", horizontal ? "menubar" : "menu");
    this.setAttribute("aria-orientation", horizontal ? "horizontal" : "vertical");
  }

  protected willUpdate() {
    this.syncRoleAttributes();
  }

  // ----------------------------------------------------------- accordion

  /** Keep a single open submenu per container (initial state / prop change). */
  private enforceAccordion() {
    const seen = new Set<GkSubmenu | null>();
    for (const sub of this.submenus()) {
      if (!sub.open) continue;
      const owner = this.ownerOf(sub);
      if (seen.has(owner)) sub.open = false;
      else seen.add(owner);
    }
  }

  /** Close the open siblings of `sub` when accordion mode is on. */
  collapseSiblings(sub: GkSubmenu) {
    if (!this.accordion || this.mode !== "vertical") return;
    const owner = this.ownerOf(sub);
    for (const other of this.submenus()) {
      if (other !== sub && other.open && this.ownerOf(other) === owner) other.setOpen(false);
    }
  }

  // ------------------------------------------------------------ selection

  /** Mark `item` as the active item and emit `select`. Called by the item. */
  selectItem(item: GkMenuItem) {
    if (item.disabled) return;
    if (item.value) this.value = item.value;
    this.dispatchEvent(
      new CustomEvent<GkMenuSelectDetail>("select", {
        detail: { value: item.value, item },
        bubbles: true,
        composed: true,
      }),
    );

    if (this.mode === "horizontal") {
      const open = this.submenus().filter((s) => s.open);
      if (open.length) {
        const top = this.topOf(item);
        open.forEach((s) => s.setOpen(false));
        if (top !== item) this.moveTo(top);
      }
    }
  }

  // ------------------------------------------------------------- keyboard

  private entryFromEvent(event: Event): MenuEntry | null {
    for (const node of event.composedPath()) {
      if (!(node instanceof Element)) continue;
      if ((isItem(node) || isSubmenu(node)) && this.contains(node)) return node;
    }
    return null;
  }

  private onFocusIn = (event: FocusEvent) => {
    const entry = this.entryFromEvent(event);
    if (entry) this.setTabbable(entry);
  };

  private async openAndFocusFirst(sub: GkSubmenu) {
    sub.setOpen(true);
    if (!sub.open) return;
    await sub.updateComplete;
    this.moveTo(this.entriesIn(sub)[0]);
  }

  private step(list: MenuEntry[], current: MenuEntry, delta: number): MenuEntry | undefined {
    if (!list.length) return undefined;
    const index = list.indexOf(current);
    if (index === -1) return delta > 0 ? list[0] : list[list.length - 1];
    return list[(index + delta + list.length) % list.length];
  }

  private onKeyDown = (event: KeyboardEvent) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const keys = ["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight", "Home", "End", "Escape"];
    if (!keys.includes(event.key)) return;
    const current = this.entryFromEvent(event);
    if (!current) return;

    const handled =
      this.mode === "horizontal"
        ? this.onHorizontalKey(event.key, current)
        : this.onVerticalKey(event.key, current);
    if (handled) event.preventDefault();
  };

  private onVerticalKey(key: string, current: MenuEntry): boolean {
    const flat = this.visibleEntries();
    switch (key) {
      case "ArrowDown":
        this.moveTo(this.step(flat, current, 1));
        return true;
      case "ArrowUp":
        this.moveTo(this.step(flat, current, -1));
        return true;
      case "Home":
        this.moveTo(flat[0]);
        return true;
      case "End":
        this.moveTo(flat[flat.length - 1]);
        return true;
      case "ArrowRight":
        if (!isSubmenu(current)) return false;
        if (!current.open) current.setOpen(true);
        else this.moveTo(this.entriesIn(current)[0]);
        return true;
      case "ArrowLeft": {
        if (isSubmenu(current) && current.open) {
          current.setOpen(false);
          return true;
        }
        const owner = this.ownerOf(current);
        if (!owner) return false;
        this.moveTo(owner);
        owner.setOpen(false);
        return true;
      }
      default:
        return false;
    }
  }

  private onHorizontalKey(key: string, current: MenuEntry): boolean {
    const owner = this.ownerOf(current);

    if (!owner) {
      const top = this.entriesIn(null);
      const closeCurrent = () => {
        if (isSubmenu(current) && current.open) current.setOpen(false);
      };
      switch (key) {
        case "ArrowRight":
        case "ArrowLeft":
          closeCurrent();
          this.moveTo(this.step(top, current, key === "ArrowRight" ? 1 : -1));
          return true;
        case "Home":
          closeCurrent();
          this.moveTo(top[0]);
          return true;
        case "End":
          closeCurrent();
          this.moveTo(top[top.length - 1]);
          return true;
        case "ArrowDown":
          if (!isSubmenu(current)) return false;
          void this.openAndFocusFirst(current);
          return true;
        case "Escape":
          if (isSubmenu(current) && current.open) {
            current.setOpen(false);
            return true;
          }
          return false;
        default:
          return false;
      }
    }

    // Inside a popup panel.
    const siblings = this.entriesIn(owner);
    switch (key) {
      case "ArrowDown":
        this.moveTo(this.step(siblings, current, 1));
        return true;
      case "ArrowUp":
        this.moveTo(this.step(siblings, current, -1));
        return true;
      case "Home":
        this.moveTo(siblings[0]);
        return true;
      case "End":
        this.moveTo(siblings[siblings.length - 1]);
        return true;
      case "Escape":
        if (isSubmenu(current) && current.open) {
          current.setOpen(false);
          return true;
        }
        this.moveTo(owner);
        owner.setOpen(false);
        return true;
      case "ArrowRight": {
        if (isSubmenu(current)) {
          if (!current.open) void this.openAndFocusFirst(current);
          else this.moveTo(this.entriesIn(current)[0]);
          return true;
        }
        return this.moveAcrossTopLevel(current, 1);
      }
      case "ArrowLeft": {
        if (this.ownerOf(owner)) {
          // Nested popup: back to the parent trigger.
          this.moveTo(owner);
          owner.setOpen(false);
          return true;
        }
        return this.moveAcrossTopLevel(current, -1);
      }
      default:
        return false;
    }
  }

  /** From inside a popup, close it and move to the neighbouring top-level entry. */
  private moveAcrossTopLevel(current: MenuEntry, delta: number): boolean {
    const top = this.topOf(current);
    const target = this.step(this.entriesIn(null), top, delta);
    if (isSubmenu(top)) top.setOpen(false);
    // Closing runs through the open submenus below `top` as well.
    for (const sub of this.submenus()) {
      if (sub.open && this.topOf(sub) === top) sub.setOpen(false);
    }
    this.moveTo(target ?? top);
    return true;
  }

  // --------------------------------------------------------------- render

  private onSlotChange = () => {
    this.requestSync();
  };

  render() {
    return html`
      <div part="base">
        <slot @slotchange=${this.onSlotChange}></slot>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "gk-menu": GkMenu;
  }
}
