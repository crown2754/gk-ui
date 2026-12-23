import { LitElement, html, nothing, type TemplateResult } from "lit";
import { customElement, property } from "lit/decorators.js";
import "../checkbox/gk-checkbox.js";
import { treeStyles } from "./gk-tree.styles.js";

export interface GkTreeNode {
  key: string;
  label: string;
  disabled?: boolean;
  children?: GkTreeNode[];
}

export interface GkTreeSelectDetail {
  key: string;
  node: GkTreeNode;
}

export interface GkTreeExpandDetail {
  key: string;
  expanded: boolean;
  expandedKeys: string[];
}

export interface GkTreeCheckDetail {
  key: string;
  checked: boolean;
  checkedKeys: string[];
}

const jsonArrayConverter = {
  fromAttribute(value: string | null): unknown {
    if (!value) return [];
    try {
      const parsed = JSON.parse(value);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  },
};

function walk(nodes: GkTreeNode[], visit: (node: GkTreeNode, parent?: GkTreeNode) => void, parent?: GkTreeNode) {
  for (const node of nodes) {
    visit(node, parent);
    if (node.children?.length) walk(node.children, visit, node);
  }
}

@customElement("gk-tree")
export class GkTree extends LitElement {
  static styles = treeStyles;

  @property({ converter: jsonArrayConverter })
  data: GkTreeNode[] = [];

  @property({ type: Boolean, reflect: true })
  checkable = false;

  @property({ type: Boolean, attribute: "default-expand-all", reflect: true })
  defaultExpandAll = false;

  @property({ attribute: "expanded-keys", converter: jsonArrayConverter })
  expandedKeys: string[] = [];

  @property({ attribute: "checked-keys", converter: jsonArrayConverter })
  checkedKeys: string[] = [];

  @property({ attribute: "selected-key" })
  selectedKey = "";

  private seeded = false;

  protected willUpdate(changed: Map<string, unknown>) {
    if (!this.seeded && this.defaultExpandAll && (changed.has("data") || changed.has("defaultExpandAll"))) {
      this.expandedKeys = this.branchKeys();
      this.seeded = true;
    }
  }

  private get nodes(): GkTreeNode[] {
    return Array.isArray(this.data) ? this.data : [];
  }

  private branchKeys(): string[] {
    const keys: string[] = [];
    walk(this.nodes, (node) => {
      if (node.children?.length) keys.push(node.key);
    });
    return keys;
  }

  private expandedSet(): Set<string> {
    return new Set((Array.isArray(this.expandedKeys) ? this.expandedKeys : []).map(String));
  }

  private checkedSet(): Set<string> {
    return new Set((Array.isArray(this.checkedKeys) ? this.checkedKeys : []).map(String));
  }

  private findNode(key: string): GkTreeNode | undefined {
    let found: GkTreeNode | undefined;
    walk(this.nodes, (node) => {
      if (node.key === key) found = node;
    });
    return found;
  }

  private enabledDescendantKeys(node: GkTreeNode): string[] {
    const keys: string[] = [];
    const visit = (current: GkTreeNode) => {
      if (current.disabled) return;
      keys.push(current.key);
      current.children?.forEach(visit);
    };
    visit(node);
    return keys;
  }

  private checkState(node: GkTreeNode): { checked: boolean; indeterminate: boolean } {
    const set = this.checkedSet();
    if (!node.children?.length) return { checked: set.has(node.key), indeterminate: false };
    const keys = this.enabledDescendantKeys(node).filter((key) => key !== node.key || !node.disabled);
    const selfAndKids = node.disabled ? keys.filter((key) => key !== node.key) : keys;
    const hit = selfAndKids.filter((key) => set.has(key)).length;
    if (hit === 0) return { checked: false, indeterminate: false };
    if (hit === selfAndKids.length) return { checked: true, indeterminate: false };
    return { checked: false, indeterminate: true };
  }

  private toggleExpand(node: GkTreeNode) {
    if (!node.children?.length) return;
    const set = this.expandedSet();
    const expanded = !set.has(node.key);
    const next = expanded
      ? [...this.expandedKeys, node.key]
      : this.expandedKeys.filter((key) => key !== node.key);
    this.expandedKeys = next;
    this.dispatchEvent(
      new CustomEvent<GkTreeExpandDetail>("expand-change", {
        detail: { key: node.key, expanded, expandedKeys: next },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private selectNode(node: GkTreeNode) {
    if (node.disabled) return;
    this.selectedKey = node.key;
    this.dispatchEvent(
      new CustomEvent<GkTreeSelectDetail>("select", {
        detail: { key: node.key, node },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private onCheck(node: GkTreeNode, event: Event) {
    event.stopPropagation();
    if (node.disabled) return;
    const checked = Boolean((event as CustomEvent<{ checked: boolean }>).detail?.checked);
    const set = this.checkedSet();
    for (const key of this.enabledDescendantKeys(node)) {
      if (checked) set.add(key);
      else set.delete(key);
    }
    // Keep ancestor state derived; store only explicitly relevant keys plus descendants.
    const next = this.collectCheckedKeys(set);
    this.checkedKeys = next;
    this.dispatchEvent(
      new CustomEvent<GkTreeCheckDetail>("check-change", {
        detail: { key: node.key, checked, checkedKeys: next },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private collectCheckedKeys(set: Set<string>): string[] {
    const keys: string[] = [];
    walk(this.nodes, (node) => {
      if (node.disabled) return;
      if (!node.children?.length) {
        if (set.has(node.key)) keys.push(node.key);
        return;
      }
      const state = this.previewState(node, set);
      if (state.checked) keys.push(node.key);
    });
    // Also include checked leaves already pushed; parent keys added when all enabled descendants checked.
    const leaves: string[] = [];
    walk(this.nodes, (node) => {
      if (!node.disabled && !node.children?.length && set.has(node.key)) leaves.push(node.key);
    });
    const parents: string[] = [];
    walk(this.nodes, (node) => {
      if (node.disabled || !node.children?.length) return;
      const kids = this.enabledDescendantKeys(node).filter((key) => key !== node.key);
      if (kids.length && kids.every((key) => set.has(key) || leaves.includes(key))) parents.push(node.key);
    });
    return [...parents, ...leaves.filter((key) => !parents.includes(key))];
  }

  private previewState(node: GkTreeNode, set: Set<string>) {
    const kids = this.enabledDescendantKeys(node).filter((key) => key !== node.key);
    const hit = kids.filter((key) => set.has(key)).length;
    return { checked: kids.length > 0 && hit === kids.length };
  }

  private renderNodes(nodes: GkTreeNode[], root = false): TemplateResult {
    const expanded = this.expandedSet();
    return html`
      <ul part=${root ? "tree" : nothing} role=${root ? "tree" : "group"}>
        ${nodes.map((node) => {
          const hasChildren = Boolean(node.children?.length);
          const open = hasChildren && expanded.has(node.key);
          const state = this.checkable ? this.checkState(node) : null;
          return html`
            <li role="treeitem" aria-expanded=${hasChildren ? String(open) : nothing} aria-disabled=${node.disabled ? "true" : nothing}>
              <div part="node">
                <button
                  type="button"
                  part="switcher"
                  class=${`${hasChildren ? "" : "is-leaf"} ${open ? "is-open" : ""}`.trim()}
                  tabindex=${hasChildren ? 0 : -1}
                  aria-label=${open ? "Collapse" : "Expand"}
                  @click=${() => this.toggleExpand(node)}
                >
                  ▸
                </button>
                ${this.checkable
                  ? html`<gk-checkbox
                      size="sm"
                      aria-label=${node.label}
                      .checked=${state!.checked}
                      .indeterminate=${state!.indeterminate}
                      ?disabled=${Boolean(node.disabled)}
                      @change=${(e: Event) => this.onCheck(node, e)}
                    ></gk-checkbox>`
                  : nothing}
                <button
                  type="button"
                  part="label"
                  class=${this.selectedKey === node.key ? "is-selected" : ""}
                  ?disabled=${Boolean(node.disabled)}
                  @click=${() => this.selectNode(node)}
                >
                  ${node.label}
                </button>
              </div>
              ${open ? this.renderNodes(node.children ?? []) : nothing}
            </li>
          `;
        })}
      </ul>
    `;
  }

  render() {
    return this.renderNodes(this.nodes, true);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "gk-tree": GkTree;
  }
}
