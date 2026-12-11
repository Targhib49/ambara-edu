/**
 * Pure simulation behind the linked list lab: each operation of the lecture
 * slides' List class (insertAtFirst, insertAtLast, deleteKey, reverse) as a
 * list of snapshots, one per line that runs. The notes are course content of
 * the English-language C++ course, so they're written here in English.
 */

export type LinkedListOp = "insertAtFirst" | "insertAtLast" | "deleteKey" | "reverse";

export type ListState = {
  nodes: Record<string, { data: number | "?"; addr: string }>;
  /** Each node's next: another node's id, null (NULL), or "?" before it's set. */
  next: Record<string, string | null | "?">;
  head: string | null;
  /** Left-to-right drawing order. */
  order: string[];
  used: number;
  seq: number;
};

export type ListSnapshot = ListState & {
  /** 1-based line of the function running now. */
  line: number;
  note: string;
  /** Local pointer variables: a node id, null (NULL) or "freed". Absent = not declared yet. */
  ptrs: Record<string, string | null>;
  newId: string | null;
  /** A node that has been unlinked but not yet deleted. */
  goneId: string | null;
};

export const LIST_CODE: Record<LinkedListOp, { vars: string[]; lines: string[] }> = {
  insertAtFirst: {
    vars: ["newNode"],
    lines: [
      "void List::insertAtFirst(int value) {",
      "    Node* newNode = new Node;",
      "    newNode->data = value;",
      "    newNode->next = head;",
      "    head = newNode;",
      "}",
    ],
  },
  insertAtLast: {
    vars: ["newNode", "cur"],
    lines: [
      "void List::insertAtLast(int value) {",
      "    Node* newNode = new Node;",
      "    newNode->data = value;",
      "    newNode->next = NULL;",
      "    if (head == NULL) { head = newNode; return; }",
      "    Node* cur = head;",
      "    while (cur->next != NULL)",
      "        cur = cur->next;",
      "    cur->next = newNode;",
      "}",
    ],
  },
  deleteKey: {
    vars: ["cur", "prev"],
    lines: [
      "void List::deleteKey(int key) {",
      "    Node* cur = head;",
      "    Node* prev = NULL;",
      "    while (cur != NULL && cur->data != key) {",
      "        prev = cur;",
      "        cur = cur->next;",
      "    }",
      "    if (cur == NULL) return;   // not found",
      "    if (prev == NULL) head = cur->next;",
      "    else prev->next = cur->next;",
      "    delete cur;",
      "}",
    ],
  },
  reverse: {
    vars: ["prev", "cur", "next"],
    lines: [
      "void List::reverse() {",
      "    Node* prev = NULL;",
      "    Node* cur = head;",
      "    while (cur != NULL) {",
      "        Node* next = cur->next;",
      "        cur->next = prev;",
      "        prev = cur;",
      "        cur = next;",
      "    }",
      "    head = prev;",
      "}",
    ],
  },
};

/** Addresses in the style of the slides (2000, 2800, 1500, …). */
const ADDR = ["2000", "2800", "1500", "3A00", "1C40", "2F80", "4100", "0E20", "3300", "2600", "1880", "3C60"];

export const MAX_NODES = 6;

export function initialList(values: number[]): ListState {
  const s: ListState = { nodes: {}, next: {}, head: null, order: [], used: 0, seq: 0 };
  let prev: string | null = null;
  for (const v of values.slice(0, MAX_NODES)) {
    const id = `n${s.seq++}`;
    s.nodes[id] = { data: v, addr: ADDR[s.used++ % ADDR.length] };
    s.next[id] = null;
    if (prev) s.next[prev] = id;
    else s.head = id;
    s.order.push(id);
    prev = id;
  }
  return s;
}

const clone = <T>(x: T): T => JSON.parse(JSON.stringify(x)) as T;

export function addrOf(s: ListState, id: string | null | undefined): string {
  return id && s.nodes[id] ? s.nodes[id].addr : "NULL";
}

export function simulate(op: LinkedListOp, base: ListState, value: number): { steps: ListSnapshot[]; final: ListState } {
  const s: ListSnapshot = { ...clone(base), line: 0, note: "", ptrs: {}, newId: null, goneId: null };
  const steps: ListSnapshot[] = [];
  const snap = (line: number, note: string) => steps.push(clone({ ...s, line, note }));
  const A = (id: string | null | undefined) => addrOf(s, id);
  const fresh = () => {
    const id = `n${s.seq++}`;
    s.nodes[id] = { data: "?", addr: ADDR[s.used++ % ADDR.length] };
    s.next[id] = "?";
    s.newId = id;
    return id;
  };

  if (op === "insertAtFirst") {
    const id = fresh();
    s.order = [id, ...s.order];
    s.ptrs.newNode = id;
    snap(2, `new Node makes an empty node on the heap at ${A(id)}. newNode holds its address. Nothing is linked yet.`);
    s.nodes[id].data = value;
    snap(3, `Store ${value} in the new node.`);
    s.next[id] = s.head;
    snap(4, s.head ? `The new node points at the current first node (${A(s.head)}).` : "The list was empty, so next is NULL.");
    s.head = id;
    snap(5, "head now points at the new node. No other node had to move: that is why inserting at the front is fast.");
  }

  if (op === "insertAtLast") {
    const id = fresh();
    s.order = [...s.order, id];
    s.ptrs.newNode = id;
    snap(2, `new Node makes an empty node on the heap at ${A(id)}.`);
    s.nodes[id].data = value;
    snap(3, `Store ${value} in the new node.`);
    s.next[id] = null;
    snap(4, "It will be the last node, so its next is NULL.");
    if (!s.head) {
      s.head = id;
      snap(5, "The list was empty, so the new node becomes head. Done.");
    } else {
      snap(5, "head is not NULL, so first walk to the last node.");
      let cur = s.head;
      s.ptrs.cur = cur;
      snap(6, `cur starts at head (${A(cur)}).`);
      while (s.next[cur] !== null) {
        snap(7, `cur->next is ${A(s.next[cur] as string)}, not NULL: keep walking.`);
        cur = s.next[cur] as string;
        s.ptrs.cur = cur;
        snap(8, `cur moves to ${A(cur)}.`);
      }
      snap(7, "cur->next is NULL, so cur is the last node.");
      s.next[cur] = id;
      snap(9, "Link the old last node to the new node. Walking the whole list is why this is slower than insertAtFirst.");
    }
  }

  if (op === "deleteKey") {
    let cur: string | null = s.head;
    let prev: string | null = null;
    s.ptrs.cur = cur;
    snap(2, `cur starts at head (${A(cur)}).`);
    s.ptrs.prev = null;
    snap(3, "prev starts as NULL: there is nothing before the first node.");
    while (cur && s.nodes[cur].data !== value) {
      snap(4, `cur->data is ${s.nodes[cur].data}, not ${value}: keep looking.`);
      prev = cur;
      s.ptrs.prev = prev;
      snap(5, `prev follows cur to ${A(prev)}.`);
      cur = s.next[cur] as string | null;
      s.ptrs.cur = cur;
      snap(6, `cur moves on to ${A(cur)}.`);
    }
    snap(4, cur ? `Found ${value} at ${A(cur)}. The loop stops.` : "cur reached NULL. The loop stops.");
    if (!cur) {
      snap(8, `${value} is not in the list, so the function returns. Nothing changes.`);
    } else {
      snap(8, "cur is not NULL: the key was found.");
      s.goneId = cur;
      if (prev === null) {
        s.head = s.next[cur] as string | null;
        snap(9, `It is the first node, so head skips over it to ${A(s.head)}.`);
      } else {
        s.next[prev] = s.next[cur];
        snap(10, `prev->next skips over cur, straight to ${A(s.next[cur] as string | null)}. The node is now unlinked.`);
      }
      s.order = s.order.filter((x) => x !== cur);
      delete s.nodes[cur];
      delete s.next[cur];
      s.goneId = null;
      s.ptrs.cur = "freed";
      snap(11, "delete frees the node. Without this line its memory would leak.");
    }
  }

  if (op === "reverse") {
    let prev: string | null = null;
    let cur: string | null = s.head;
    s.ptrs.prev = null;
    snap(2, "prev starts as NULL: it will become the new end of the list.");
    s.ptrs.cur = cur;
    snap(3, "cur starts at head.");
    while (cur) {
      snap(4, "cur is not NULL: turn one more arrow around.");
      const nx = s.next[cur] as string | null;
      s.ptrs.next = nx;
      snap(5, `Save cur->next (${A(nx)}) before it is overwritten.`);
      s.next[cur] = prev;
      snap(6, `cur->next now points back to ${A(prev)}.`);
      prev = cur;
      s.ptrs.prev = prev;
      snap(7, "prev moves up to cur.");
      cur = nx;
      s.ptrs.cur = cur;
      snap(8, `cur moves on to the saved next (${A(cur)}).`);
    }
    snap(4, "cur is NULL: every arrow has been turned.");
    s.head = prev;
    snap(10, "head points at the old last node. The list now runs the other way.");
    const order: string[] = [];
    for (let x = s.head; x; x = s.next[x] as string | null) order.push(x);
    s.order = order;
    snap(10, `Redrawn left to right: ${order.map((x) => s.nodes[x].data).join(" → ")}.`);
  }

  const last = steps[steps.length - 1];
  const final: ListState = { nodes: last.nodes, next: last.next, head: last.head, order: last.order, used: last.used, seq: last.seq };
  return { steps, final: clone(final) };
}
