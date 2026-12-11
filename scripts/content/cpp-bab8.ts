/**
 * Chapter 8: Linked Lists — the pilot chapter of the revamped C++ course
 * (Dec 2026). Follows lecture deck 8 (KIE1008 "Linked-List Data Structure:
 * Singly Linked List"): its node class, NULL, head/current names and the
 * W08C01–W08C05 operations. Built by scripts/setup-cpp-chapter.ts 8; every
 * output shown is a real GCC run (cpp-build.ts).
 */
import { cpp, md, type BlockSource } from "./cpp-build";
import { COMPILE, CRASH, type CppChapter } from "./cpp-quiz";

// ---------------------------------------------------------------------------
// Shared pieces

/** The compact node used in quiz programs (a struct is a class whose members are public). */
const NODE = "struct Node { int data; Node* next; };";
const TOP = `#include <iostream>\nusing namespace std;\n${NODE}`;

/** Prints a list as "1 2 3", or "(empty)". */
const PRINT = cpp(`
void print(Node* head) {
    if (head == NULL) cout << "(empty)";
    for (Node* cur = head; cur != NULL; cur = cur->next)
        cout << cur->data << " ";
    cout << endl;
}`);

/** Prints at most 6 nodes, so a list with a loop in it can't print forever. */
const PRINT6 = cpp(`
void print6(Node* head) {
    int shown = 0;
    for (Node* cur = head; cur != NULL && shown < 6; cur = cur->next, shown++)
        cout << cur->data << " ";
    cout << endl;
}`);

/** Starter for function questions: the node, a printer and a list builder. */
const STARTER_TOP = cpp(`
#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* next;
};

// Builds a list from an array: makeList(a, 3) with a = {1, 2, 3} gives 1 -> 2 -> 3.
Node* makeList(const int a[], int n) {
    Node* head = NULL;
    for (int i = n - 1; i >= 0; i--) head = new Node{a[i], head};
    return head;
}

${PRINT}
`);

const heapNode = (addr: string, data: string | number, next: string, state = "plain") => ({ addr, type: "Node", value: `data = ${data}, next = ${next}`, state });
const ptr = (name: string, value: string, state = "plain") => ({ name, type: "Node*", value, state });

// ---------------------------------------------------------------------------
// 8.1 Nodes and pointers

const BUILD_TRACE = cpp(`
#include <iostream>
using namespace std;

class Node {
public:
    int data;
    Node* next;
};

int main() {
    Node* head = new Node;
    head->data = 17;
    Node* second = new Node;
    second->data = 92;
    second->next = NULL;
    head->next = second;

    Node* current = head;
    while (current != NULL) {
        cout << current->data << " ";
        current = current->next;
    }
    cout << endl;
    return 0;
}`);

const built = [heapNode("2000", 17, "2800"), heapNode("2800", 92, "NULL")];
const bothArrows = [
  { from: "head", to: "2000" },
  { from: "second", to: "2800" },
  { from: "2000", to: "2800" },
];
const traceBuild: BlockSource = {
  kind: "trace",
  title: "Building a two-node list, then walking it",
  code: BUILD_TRACE,
  steps: [
    { line: 11, note: "new Node makes a node on the heap and returns its address (2000). head only stores that address.", stack: [ptr("head", "2000", "new")], heap: [heapNode("2000", "?", "?", "new")], arrows: [{ from: "head", to: "2000" }] },
    { line: 12, note: "head->data means: follow head to the node, then use its data member.", stack: [ptr("head", "2000")], heap: [heapNode("2000", 17, "?", "changed")], arrows: [{ from: "head", to: "2000" }] },
    {
      line: 13,
      note: "A second node at 2800. The two nodes are not connected yet.",
      stack: [ptr("head", "2000"), ptr("second", "2800", "new")],
      heap: [heapNode("2000", 17, "?"), heapNode("2800", "?", "?", "new")],
      arrows: [{ from: "head", to: "2000" }, { from: "second", to: "2800" }],
    },
    { line: 14, note: "Store 92 in the second node.", stack: [ptr("head", "2000"), ptr("second", "2800")], heap: [heapNode("2000", 17, "?"), heapNode("2800", 92, "?", "changed")], arrows: [{ from: "head", to: "2000" }, { from: "second", to: "2800" }] },
    { line: 15, note: "NULL in next marks the end of the list.", stack: [ptr("head", "2000"), ptr("second", "2800")], heap: [heapNode("2000", 17, "?"), heapNode("2800", 92, "NULL", "changed")], arrows: [{ from: "head", to: "2000" }, { from: "second", to: "2800" }] },
    { line: 16, note: "The link: the first node now stores the address of the second. This one assignment is what makes it a list.", stack: [ptr("head", "2000"), ptr("second", "2800")], heap: [heapNode("2000", 17, "2800", "changed"), heapNode("2800", 92, "NULL")], arrows: bothArrows },
    { line: 18, note: "Walk with a separate pointer. If we moved head itself, we would lose the start of the list.", stack: [ptr("head", "2000"), ptr("second", "2800"), ptr("current", "2000", "new")], heap: built, arrows: [...bothArrows, { from: "current", to: "2000" }] },
    { line: 19, note: "current is not NULL, so the loop body runs.", stack: [ptr("head", "2000"), ptr("second", "2800"), ptr("current", "2000")], heap: built, arrows: [...bothArrows, { from: "current", to: "2000" }] },
    { line: 20, note: "Print the data of the node current points to.", stack: [ptr("head", "2000"), ptr("second", "2800"), ptr("current", "2000")], heap: built, arrows: [...bothArrows, { from: "current", to: "2000" }], output: "17 " },
    { line: 21, note: "current = current->next: copy the next address into current. This is the step that moves along the list.", stack: [ptr("head", "2000"), ptr("second", "2800"), ptr("current", "2800", "changed")], heap: built, arrows: [...bothArrows, { from: "current", to: "2800" }], output: "17 " },
    { line: 19, note: "Still not NULL: one more round.", stack: [ptr("head", "2000"), ptr("second", "2800"), ptr("current", "2800")], heap: built, arrows: [...bothArrows, { from: "current", to: "2800" }], output: "17 " },
    { line: 20, note: "Print 92.", stack: [ptr("head", "2000"), ptr("second", "2800"), ptr("current", "2800")], heap: built, arrows: [...bothArrows, { from: "current", to: "2800" }], output: "17 92 " },
    { line: 21, note: "The last node's next is NULL, so current becomes NULL.", stack: [ptr("head", "2000"), ptr("second", "2800"), ptr("current", "NULL", "changed")], heap: built, arrows: bothArrows, output: "17 92 " },
    { line: 19, note: "current is NULL: the loop stops. Every node was visited exactly once.", stack: [ptr("head", "2000"), ptr("second", "2800"), ptr("current", "NULL")], heap: built, arrows: bothArrows, output: "17 92 " },
    { line: 23, note: "End the line.", stack: [ptr("head", "2000"), ptr("second", "2800"), ptr("current", "NULL")], heap: built, arrows: bothArrows, output: "17 92 \n" },
    { line: 25, note: "main ends. The two nodes are never deleted, so their memory leaks. Lesson 8.3 shows how to free a list.", stack: [], heap: [heapNode("2000", 17, "2800", "dangling"), heapNode("2800", 92, "NULL", "dangling")], arrows: [{ from: "2000", to: "2800" }], output: "17 92 \n" },
  ],
};

const lesson1: CppChapter["lessons"][number] = {
  lesson: {
    title: "8.1 Nodes and pointers: building a list",
    blocks: [
      md(
        "## Why a linked list?",
        "",
        "An array is one block of memory with a fixed size. That causes two problems:",
        "",
        "- **The size is fixed.** You must guess the size before the program runs. Guess too small and it overflows; too big and you waste memory.",
        "- **Inserting and deleting is slow.** To insert in the middle, every element after it has to shift one place.",
        "",
        "A **linked list** solves both. Each item lives in its own small block of memory called a **node**, made with `new` only when it is needed. Each node stores the **address of the next node**, so the nodes can sit anywhere in memory and still form a line.",
        "",
        "> **On a microcontroller.** An MCU often has only a few kilobytes of RAM. Things come and go while it runs: tasks start and finish, button events arrive, messages are queued. A linked list grows and shrinks with them instead of reserving the worst case up front. Chapter 8's MCU Lab builds a task scheduler this way."
      ),
      md(
        "## The node: a self-referential class",
        "",
        "A node has two parts: the **data**, and a **link**, which is a pointer to the next node. Because the link points to another object of the *same* class, the class refers to itself. This is called a **self-referential class**.",
        "",
        "```cpp",
        "class Node {",
        "public:",
        "    int data;     // the information",
        "    Node* next;   // the address of the next node, or NULL at the end",
        "};",
        "```",
        "",
        "Two more names you will use all the time:",
        "",
        "- **`head`** is a `Node*` that holds the address of the **first** node. If `head` is `NULL`, the list is empty.",
        "- **`NULL`** in a node's `next` marks the **last** node. (Modern C++ also spells it `nullptr`; the slides use `NULL`.)",
        "",
        "`struct Node { int data; Node* next; };` means the same thing: a `struct` is a class whose members are public by default. The quiz programs use it because it is shorter."
      ),
      {
        kind: "example",
        lead: "**Example 1 from the slides**, with a print line added. Three nodes are made with `new`, filled in, and linked. `->` follows a pointer to a member, so `head->next->data` means \"the data of the node after the first one\".",
        code: cpp(`
#include <iostream>
using namespace std;

class Node {
public:
    int data;
    Node* next;
};

int main() {
    Node* head = new Node;
    Node* second = new Node;
    Node* third = new Node;

    head->data = 1;
    head->next = second;
    second->data = 2;
    second->next = third;
    third->data = 3;
    third->next = NULL;

    cout << head->data << " " << head->next->data << " " << head->next->next->data << endl;
    return 0;
}`),
      },
      md(
        "## Step through it",
        "",
        "Press **Step** and watch the three panels together: the line that runs, the pointers in `main` (the stack), and the nodes made by `new` (the heap). The arrows are the addresses stored in the pointers."
      ),
      traceBuild,
      md(
        "## Traversing a list",
        "",
        "Visiting every node in order is called **traversing**. The pattern is always the same:",
        "",
        "```cpp",
        "Node* current = head;          // start at the first node",
        "while (current != NULL) {      // stop after the last node",
        "    cout << current->data << \" \";",
        "    current = current->next;   // move to the next node",
        "}",
        "```",
        "",
        "Use a separate pointer (`current`), never `head` itself. The slides ask *\"Can we use the pointer head to traverse through the list?\"*, and the answer is no: after the loop `head` would be `NULL`, and nothing would point to the first node any more."
      ),
      {
        kind: "mistake",
        title: "Mistake 1: walking with head",
        code: cpp(`
#include <iostream>
using namespace std;
${NODE}

int main() {
    Node* head = new Node{3, new Node{5, NULL}};
    while (head != NULL) {
        cout << head->data << " ";
        head = head->next;
    }
    cout << endl;
    if (head == NULL) cout << "the list is lost" << endl;
    return 0;
}`),
        explain: "After the loop, head is NULL. The two nodes still exist on the heap, but no pointer leads to them: they can't be printed again or deleted.",
        fix: cpp(`
#include <iostream>
using namespace std;
${NODE}

int main() {
    Node* head = new Node{3, new Node{5, NULL}};
    Node* current = head;
    while (current != NULL) {
        cout << current->data << " ";
        current = current->next;
    }
    cout << endl;
    if (head == NULL) cout << "the list is lost" << endl;
    return 0;
}`),
      },
      {
        kind: "mistake",
        title: "Mistake 2: a dot instead of an arrow",
        code: cpp(`
#include <iostream>
using namespace std;
${NODE}

int main() {
    Node* head = new Node{7, NULL};
    cout << head.data << endl;
    return 0;
}`),
        explain: "head is a pointer, not a node. Use -> to reach a member through a pointer. head->data is short for (*head).data.",
        fix: cpp(`
#include <iostream>
using namespace std;
${NODE}

int main() {
    Node* head = new Node{7, NULL};
    cout << head->data << endl;
    return 0;
}`),
      },
      {
        kind: "try",
        title: "Try it: a list of temperature readings",
        task: "A temperature sensor gave three readings: 21, 23 and 22. Build a linked list holding them in that order (use `new`), then traverse it with a `current` pointer and print each reading followed by a space.",
        starterCode: cpp(`
#include <iostream>
using namespace std;

class Node {
public:
    int data;
    Node* next;
};

int main() {
    Node* head = NULL;
    // build the list 21 -> 23 -> 22 here

    // traverse it and print each reading

    cout << endl;
    return 0;
}`),
        solution: cpp(`
#include <iostream>
using namespace std;

class Node {
public:
    int data;
    Node* next;
};

int main() {
    Node* head = new Node;
    Node* second = new Node;
    Node* third = new Node;
    head->data = 21;
    head->next = second;
    second->data = 23;
    second->next = third;
    third->data = 22;
    third->next = NULL;

    Node* current = head;
    while (current != NULL) {
        cout << current->data << " ";
        current = current->next;
    }
    cout << endl;
    return 0;
}`),
      },
      md(
        "## Summary",
        "",
        "- A **node** holds data and a pointer to the next node; the class refers to itself.",
        "- **`head`** points to the first node; `head == NULL` means the list is empty.",
        "- The last node's `next` is **`NULL`**.",
        "- Nodes are made with **`new`**, so they live on the heap until they are deleted.",
        "- Use **`->`** to reach a member through a pointer.",
        "- **Traverse** with a separate pointer: `current = head; while (current != NULL) { …; current = current->next; }`."
      ),
    ],
  },
  warmup: [
    {
      kind: "output",
      code: cpp(`
${TOP}

int main() {
    Node* c = new Node{30, NULL};
    Node* b = new Node{20, c};
    Node* head = new Node{10, b};
    cout << head->next->data << endl;
    return 0;
}`),
      options: ["10", "20", "30", COMPILE],
      hints: ["head points to the node holding 10.", "head->next is the node after it. Which node did we pass as its next?"],
      explanation: "head is the node 10, and its next is b, the node holding 20. So head->next->data is 20.",
    },
    {
      kind: "choice",
      prompt: "What does the next pointer of the last node in a list hold?",
      options: ["The address of the first node", "NULL", "Its own address", "The number of nodes"],
      answer: 1,
      hints: ["How does a traversal loop know where to stop?"],
      explanation: "The last node's next is NULL. A traversal loop stops when current becomes NULL.",
    },
    {
      kind: "blanks",
      prompt: "Complete the traversal so it prints every node's data.",
      code: cpp(`
${TOP}

int main() {
    Node* head = new Node{4, new Node{8, NULL}};
    Node* current = head;
    while (current != [___]) {
        cout << current->data << " ";
        current = current->[___];
    }
    cout << endl;
    return 0;
}`),
      answers: [["NULL", "nullptr"], ["next"]],
      hints: ["The loop must stop after the last node. What does current become then?", "To move along the list, current takes the address stored in the node's link member."],
      explanation: "Keep going while current != NULL, and move with current = current->next.",
    },
    {
      kind: "compileLine",
      code: cpp(`
#include <iostream>
using namespace std;
${NODE}

int main() {
    Node* head = new Node{5, NULL};
    cout << head->data << endl;
    cout << head.next << endl;
    return 0;
}`),
      options: [6, 7, 8, 9],
      hints: ["head is a pointer. Which operator reaches a member through a pointer?"],
      explanation: "Line 8 uses head.next, but head is a Node*, not a Node. It needs head->next.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

int main() {
    Node* head = new Node{1, new Node{2, new Node{3, NULL}}};
    int count = 0;
    for (Node* cur = head; cur != NULL; cur = cur->next)
        count++;
    cout << count << endl;
    return 0;
}`),
      options: ["2", "3", "4", "0"],
      hints: ["The loop body runs once per node.", "How many nodes did the three new expressions make?"],
      explanation: "There are three nodes, and the loop visits each one once, so count is 3. This is the slides' findLength.",
    },
  ],
  check: [
    {
      kind: "output",
      code: cpp(`
${TOP}

int main() {
    Node* c = new Node{63, NULL};
    Node* b = new Node{92, c};
    Node* head = new Node{17, b};
    Node* current = b;
    cout << current->next->data << " " << head->next->next->data << endl;
    return 0;
}`),
      options: ["63 63", "92 63", "63 92", "17 63"],
      explanation: "current is b (92), so current->next is c (63). head->next->next is also c. Both print 63.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

int main() {
    Node* head = new Node{5, new Node{6, NULL}};
    while (head != NULL) {
        cout << head->data << " ";
        head = head->next;
    }
    cout << (head == NULL ? "empty" : "full") << endl;
    return 0;
}`),
      options: ["5 6 empty", "5 6 full", "5 6", "empty"],
      explanation: "The loop prints 5 and 6, but it moves head itself, so afterwards head is NULL and the list is lost. That's why a separate current pointer is used.",
    },
    {
      kind: "typed",
      code: cpp(`
${TOP}

int main() {
    Node* head = new Node{2, new Node{4, new Node{6, NULL}}};
    int sum = 0;
    for (Node* cur = head; cur != NULL; cur = cur->next)
        sum += cur->data;
    cout << sum << endl;
    return 0;
}`),
      explanation: "The loop visits 2, 4 and 6 and adds them: 12.",
    },
    {
      kind: "mistake",
      prompt: "This program should print every reading (3 7 9), but it misses one. Which line is wrong?",
      code: cpp(`
#include <iostream>
using namespace std;
${NODE}
int main() {
    Node* head = new Node{3, new Node{7, new Node{9, NULL}}};
    Node* cur = head;
    while (cur->next != NULL) {
        cout << cur->data << " ";
        cur = cur->next;
    }
    cout << endl;
}`),
      wrongLine: 7,
      fixed: "while (cur != NULL) {",
      explanation: "cur->next != NULL stops while cur is still on the last node, so 9 is never printed. Test cur itself: while (cur != NULL).",
    },
    {
      kind: "compileLine",
      code: cpp(`
#include <iostream>
using namespace std;
${NODE}

int main() {
    Node* head = new Node{1, NULL};
    Node second = new Node{2, NULL};
    head->next = &second;
    cout << head->next->data << endl;
    return 0;
}`),
      options: [6, 7, 8, 9],
      explanation: "new returns an address, a Node*. Line 7 tries to store it in a Node (not a pointer), which doesn't compile.",
    },
    {
      kind: "multi",
      prompt: "Which are real advantages of a linked list over an array? Choose all that apply.",
      options: [
        "Its size can grow and shrink while the program runs",
        "Inserting a node needs only a few pointer changes, nothing is shifted",
        "You can jump straight to the 100th element in one step",
        "It uses less memory per element than an array",
      ],
      answer: [0, 1],
      explanation: "A list grows with new and inserts by changing pointers. But it can't jump to an index (it must walk from head), and every node also stores a pointer, so it uses more memory per element.",
    },
    {
      kind: "choice",
      prompt: "head is NULL. What does that mean?",
      options: ["The list is empty", "The list has one node", "The first node holds 0", "The list was deleted and can't be used again"],
      answer: 0,
      explanation: "head holds the address of the first node. NULL means there is no first node: the list is empty (and you can still add nodes to it).",
    },
    {
      kind: "blanks",
      prompt: "Fill in the gaps so the program builds the list 1 -> 2 and prints 1 2.",
      code: cpp(`
${TOP}

int main() {
    Node* head = new Node;
    Node* second = [___];
    head->data = 1;
    head->next = [___];
    second->data = 2;
    second->next = NULL;
    cout << head->data << " " << head->next->data << endl;
    return 0;
}`),
      answers: [["new Node", "new Node()", "new Node{}"], ["second"]],
      explanation: "second needs its own node from new Node, and the first node links to it with head->next = second.",
    },
    {
      kind: "write",
      prompt: "Write the function int sum(Node* head) that returns the total of all the data in the list (0 for an empty list). The starter has a makeList helper the tests use; keep it.",
      starter: `${STARTER_TOP}

int sum(Node* head) {
    // traverse the list and add up the data
    return 0;
}
`,
      solution: `${STARTER_TOP}

int sum(Node* head) {
    int total = 0;
    for (Node* cur = head; cur != NULL; cur = cur->next)
        total += cur->data;
    return total;
}
`,
      tests: [
        { call: "    int a[] = {3, 4, 5};\n    cout << sum(makeList(a, 3)) << endl;" },
        { call: "    int a[] = {10};\n    cout << sum(makeList(a, 1)) << endl;" },
        { call: "    cout << sum(NULL) << endl;", hidden: true },
        { call: "    int a[] = {-2, 7, -1, 6};\n    cout << sum(makeList(a, 4)) << endl;", hidden: true },
      ],
      explanation: "Traverse with a separate pointer and add each node's data. An empty list skips the loop and returns 0.",
    },
  ],
};

// ---------------------------------------------------------------------------
// 8.2 Inserting nodes

const lesson2: CppChapter["lessons"][number] = {
  lesson: {
    title: "8.2 Inserting nodes",
    blocks: [
      md(
        "## Three places to insert",
        "",
        "The slides insert a new node in three places:",
        "",
        "1. **At the front.** The new node becomes the first one. Nothing has to be walked, so it takes the same time however long the list is.",
        "2. **After a given node** (or at a position). Walk to the node before the gap, then splice the new node in.",
        "3. **At the end.** Walk to the last node, then link it to the new one. The longer the list, the longer the walk.",
        "",
        "Every insert follows the same rule: **first make the new node point into the list, then make the list point to the new node.** Do it the other way round and you overwrite the only address you needed."
      ),
      md("## Watch it", "", "Choose **insertAtFirst** or **insertAtLast**. The matching function from the slides runs one line at a time, and the nodes and pointers change as each line lights up."),
      { kind: "lab", initial: [17, 92, 63], ops: ["insertAtFirst", "insertAtLast"] },
      {
        kind: "example",
        lead: "**1. At the front** (slide code W08C02). Inserting 3, then 2, then 1 at the front gives the list 1 2 3: the last one inserted ends up first.",
        code: cpp(`
#include <iostream>
using namespace std;
${NODE}

${PRINT}

void insertAtFirst(Node*& head, int value) {
    Node* newNode = new Node;
    newNode->data = value;
    newNode->next = head;   // point into the list first
    head = newNode;         // then move head
}

int main() {
    Node* head = NULL;
    insertAtFirst(head, 3);
    insertAtFirst(head, 2);
    insertAtFirst(head, 1);
    print(head);
    return 0;
}`),
      },
      md(
        "### Why `Node*& head`?",
        "",
        "Inserting at the front changes `head` itself. A plain `Node* head` parameter would be a copy, and `main`'s `head` would never change. `Node*& head` is a **reference to the pointer**, so the function changes the caller's `head`. (The slides' `List` class keeps `head` as a member instead, which solves the same problem.)"
      ),
      {
        kind: "example",
        lead: "**2. After a given position** (slide Case 2). To put 3 into position 3 of the list 1 2 4, walk `current` to position 2 and splice the new node in after it.",
        code: cpp(`
#include <iostream>
using namespace std;
${NODE}

${PRINT}

int main() {
    Node* head = new Node{1, new Node{2, new Node{4, NULL}}};
    int pos = 3;

    Node* newNode = new Node;
    newNode->data = 3;
    Node* current = head;
    for (int i = 1; i < pos - 1; i++)
        current = current->next;
    newNode->next = current->next;
    current->next = newNode;

    print(head);
    return 0;
}`),
      },
      {
        kind: "example",
        lead: "**3. At the end** (slide code W08C02), with one addition the slide leaves out: an empty list has no last node, so the new node simply becomes `head`.",
        code: cpp(`
#include <iostream>
using namespace std;
${NODE}

${PRINT}

void insertAtLast(Node*& head, int value) {
    Node* newNode = new Node;
    newNode->data = value;
    newNode->next = NULL;
    if (head == NULL) {         // empty list: nothing to walk
        head = newNode;
        return;
    }
    Node* current = head;
    while (current->next != NULL)
        current = current->next;
    current->next = newNode;
}

int main() {
    Node* head = NULL;
    insertAtLast(head, 1);
    insertAtLast(head, 2);
    insertAtLast(head, 3);
    print(head);
    return 0;
}`),
      },
      {
        kind: "mistake",
        title: "Mistake 1: insertAtLast on an empty list",
        code: cpp(`
#include <iostream>
using namespace std;
${NODE}

void insertAtLast(Node*& head, int value) {
    Node* newNode = new Node{value, NULL};
    Node* current = head;
    while (current->next != NULL)
        current = current->next;
    current->next = newNode;
}

int main() {
    Node* head = NULL;
    insertAtLast(head, 1);
    cout << head->data << endl;
    return 0;
}`),
        explain: "When the list is empty, current is NULL, and current->next follows a NULL pointer. On a PC the program crashes; on a microcontroller it may read or write a random address and keep going wrong. Always handle the empty list first.",
        fix: cpp(`
#include <iostream>
using namespace std;
${NODE}

void insertAtLast(Node*& head, int value) {
    Node* newNode = new Node{value, NULL};
    if (head == NULL) {
        head = newNode;
        return;
    }
    Node* current = head;
    while (current->next != NULL)
        current = current->next;
    current->next = newNode;
}

int main() {
    Node* head = NULL;
    insertAtLast(head, 1);
    cout << head->data << endl;
    return 0;
}`),
      },
      {
        kind: "mistake",
        title: "Mistake 2: the two links in the wrong order",
        code: cpp(`
#include <iostream>
using namespace std;
${NODE}

${PRINT6}

int main() {
    Node* head = new Node{1, new Node{2, new Node{4, NULL}}};
    Node* p = head->next;            // the node holding 2
    Node* newNode = new Node{3, NULL};
    p->next = newNode;
    newNode->next = p->next;
    print6(head);
    return 0;
}`),
        explain: "p->next = newNode runs first, so p->next no longer leads to 4. The next line then copies newNode's own address into newNode->next, and the node points to itself: 4 is lost and the list loops forever. (print6 stops after 6 nodes so the program ends.)",
        fix: cpp(`
#include <iostream>
using namespace std;
${NODE}

${PRINT6}

int main() {
    Node* head = new Node{1, new Node{2, new Node{4, NULL}}};
    Node* p = head->next;            // the node holding 2
    Node* newNode = new Node{3, NULL};
    newNode->next = p->next;
    p->next = newNode;
    print6(head);
    return 0;
}`),
      },
      {
        kind: "try",
        title: "Try it: a button-event log",
        task: "Button presses arrive as event codes 5, 8 and 2. Add each one **at the end** of the list with an `insertAtLast` function (handle the empty list), then print the list. The events must stay in the order they arrived.",
        starterCode: cpp(`
#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* next;
};

void print(Node* head) {
    for (Node* cur = head; cur != NULL; cur = cur->next)
        cout << cur->data << " ";
    cout << endl;
}

void insertAtLast(Node*& head, int value) {
    // write this
}

int main() {
    Node* events = NULL;
    insertAtLast(events, 5);
    insertAtLast(events, 8);
    insertAtLast(events, 2);
    print(events);
    return 0;
}`),
        solution: cpp(`
#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* next;
};

void print(Node* head) {
    for (Node* cur = head; cur != NULL; cur = cur->next)
        cout << cur->data << " ";
    cout << endl;
}

void insertAtLast(Node*& head, int value) {
    Node* newNode = new Node{value, NULL};
    if (head == NULL) {
        head = newNode;
        return;
    }
    Node* current = head;
    while (current->next != NULL)
        current = current->next;
    current->next = newNode;
}

int main() {
    Node* events = NULL;
    insertAtLast(events, 5);
    insertAtLast(events, 8);
    insertAtLast(events, 2);
    print(events);
    return 0;
}`),
      },
      md(
        "## Summary",
        "",
        "- **Front:** `newNode->next = head; head = newNode;`. Same cost for any length.",
        "- **After node p:** `newNode->next = p->next; p->next = newNode;`. Always in this order.",
        "- **End:** walk until `current->next == NULL`, then `current->next = newNode;`. Handle `head == NULL` first.",
        "- A function that may change `head` takes it as **`Node*& head`**."
      ),
    ],
  },
  warmup: [
    {
      kind: "output",
      code: cpp(`
${TOP}
${PRINT}

void insertAtFirst(Node*& head, int value) {
    head = new Node{value, head};
}

int main() {
    Node* head = NULL;
    insertAtFirst(head, 1);
    insertAtFirst(head, 2);
    insertAtFirst(head, 3);
    print(head);
    return 0;
}`),
      options: ["1 2 3", "3 2 1", "3", "1"],
      hints: ["Each new node goes in front of the ones already there.", "Which value was inserted last? It is now first."],
      explanation: "Each insert puts the new value in front, so the last one inserted (3) comes first: 3 2 1.",
    },
    {
      kind: "order",
      prompt: "Put the lines in order so 0 is inserted at the front of the list 1 2.",
      harness: cpp(`
${TOP}
${PRINT6}

int main() {
    Node* head = new Node{1, new Node{2, NULL}};
@@LINES@@
    print6(head);
    return 0;
}`),
      lines: ["    Node* newNode = new Node{0, NULL};", "    newNode->next = head;", "    head = newNode;"],
      hints: ["You can't use newNode before it exists.", "Link the new node into the list before you move head, or you lose the address of the old first node."],
      explanation: "Make the node, point it at the old first node, then move head to it.",
    },
    {
      kind: "choice",
      prompt: "Why does insertAtLast take Node*& head rather than Node* head?",
      options: [
        "So it can change the caller's head when the list is empty",
        "Because a reference is faster to traverse",
        "Because new only works on references",
        "So the function can't change the list",
      ],
      answer: 0,
      hints: ["When the list is empty, which variable has to change?"],
      explanation: "On an empty list the new node becomes the first one, so head itself must change. A plain Node* parameter would only change a copy.",
    },
    {
      kind: "blanks",
      prompt: "Complete the insert after node p, in the safe order.",
      code: cpp(`
${TOP}
${PRINT}

int main() {
    Node* head = new Node{10, new Node{30, NULL}};
    Node* p = head;
    Node* newNode = new Node{20, NULL};
    newNode->next = [___];
    p->next = [___];
    print(head);
    return 0;
}`),
      answers: [["p->next"], ["newNode"]],
      hints: ["The new node must first point to whatever came after p.", "Then p points to the new node."],
      explanation: "newNode->next = p->next keeps the rest of the list; p->next = newNode links the new node in.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}
${PRINT}

int main() {
    Node* head = new Node{1, new Node{2, NULL}};
    Node* current = head;
    while (current->next != NULL)
        current = current->next;
    current->next = new Node{9, NULL};
    print(head);
    return 0;
}`),
      options: ["1 2 9", "9 1 2", "1 9 2", "1 2"],
      hints: ["When the loop stops, current is on the node whose next is NULL."],
      explanation: "The loop stops on the last node (2), and 9 is linked after it: 1 2 9.",
    },
  ],
  check: [
    {
      kind: "output",
      code: cpp(`
${TOP}
${PRINT}

void insertAtFirst(Node*& head, int value) {
    head = new Node{value, head};
}

int main() {
    Node* head = new Node{5, NULL};
    insertAtFirst(head, 4);
    head->next->data = 7;
    insertAtFirst(head, 6);
    print(head);
    return 0;
}`),
      options: ["6 4 7", "6 7 4", "4 7 6", "6 4 5"],
      explanation: "After inserting 4 the list is 4 5. head->next is the 5 node, which becomes 7: 4 7. Then 6 goes in front: 6 4 7.",
    },
    {
      kind: "output",
      prompt: "What does this program print? (print6 stops after 6 nodes.)",
      code: cpp(`
${TOP}
${PRINT6}

int main() {
    Node* head = new Node{1, new Node{2, NULL}};
    Node* newNode = new Node{0, NULL};
    head = newNode;
    newNode->next = head;
    print6(head);
    return 0;
}`),
      options: ["0 1 2", "0 0 0 0 0 0", "0", "1 2"],
      explanation: "head is moved first, so newNode->next = head makes the node point to itself. The old nodes 1 and 2 are lost, and the list is 0 forever.",
    },
    {
      kind: "order",
      prompt: "Put the lines in order to insert 3 between 2 and 4. p points to the node holding 2.",
      harness: cpp(`
${TOP}
${PRINT6}

int main() {
    Node* head = new Node{1, new Node{2, new Node{4, NULL}}};
    Node* p = head->next;
@@LINES@@
    print6(head);
    return 0;
}`),
      lines: ["    Node* newNode = new Node{3, NULL};", "    newNode->next = p->next;", "    p->next = newNode;"],
      distractors: ["    head = newNode;"],
      explanation: "Make the node, point it at the node after p (4), then point p at it. head must not move: the new node goes in the middle, not at the front.",
    },
    {
      kind: "mistake",
      prompt: "This insertAtLast should give 4 5, but the program crashes. Which line is wrong?",
      code: cpp(`
#include <iostream>
using namespace std;
${NODE}
void insertAtLast(Node*& head, int value) {
    Node* n = new Node{value, NULL};
    if (head != NULL) { head = n; return; }
    Node* cur = head;
    while (cur->next != NULL) cur = cur->next;
    cur->next = n;
}
int main() { Node* h = NULL; insertAtLast(h, 4); insertAtLast(h, 5); cout << h->data << h->next->data << endl; }`),
      wrongLine: 6,
      fixed: "if (head == NULL) { head = n; return; }",
      explanation: "The empty-list check is backwards. With head != NULL, the first insert walks a NULL list, and later inserts would replace the whole list. It must be head == NULL.",
    },
    {
      kind: "choice",
      prompt: "A list has 1000 nodes and only a head pointer. Which insert is quickest?",
      options: ["At the front", "At the end", "After the 500th node", "They all take the same time"],
      answer: 0,
      explanation: "Inserting at the front changes two pointers and walks nothing. The end and the middle both need a walk from head first.",
    },
    {
      kind: "compileLine",
      code: cpp(`
#include <iostream>
using namespace std;
${NODE}

void insertAtFirst(Node* head, int value) {
    head = new Node{value, head};
}

int main() {
    Node* head = NULL;
    insertAtFirst(head, 1);
    Node n = head;
    return 0;
}`),
      options: [5, 6, 11, 12],
      explanation: "Line 12 copies a Node* into a Node, which doesn't compile. (Line 5 compiles, but it's a bug too: without & the function only changes its own copy of head.)",
    },
    {
      kind: "blanks",
      prompt: "Complete insertAtLast so it works on an empty list too.",
      code: cpp(`
${TOP}
${PRINT}

void insertAtLast(Node*& head, int value) {
    Node* newNode = new Node{value, NULL};
    if (head == [___]) {
        head = newNode;
        return;
    }
    Node* current = head;
    while (current->[___] != NULL)
        current = current->next;
    current->next = newNode;
}

int main() {
    Node* head = NULL;
    insertAtLast(head, 3);
    insertAtLast(head, 6);
    print(head);
    return 0;
}`),
      answers: [["NULL", "nullptr"], ["next"]],
      explanation: "An empty list (head == NULL) just gets the new node as head. Otherwise walk while current->next != NULL, which stops on the last node.",
    },
    {
      kind: "write",
      prompt: "Write void insertAtLast(Node*& head, int value) that adds a new node holding value at the end of the list. It must work on an empty list.",
      starter: `${STARTER_TOP}

void insertAtLast(Node*& head, int value) {
    // write this
}
`,
      solution: `${STARTER_TOP}

void insertAtLast(Node*& head, int value) {
    Node* newNode = new Node{value, NULL};
    if (head == NULL) {
        head = newNode;
        return;
    }
    Node* current = head;
    while (current->next != NULL)
        current = current->next;
    current->next = newNode;
}
`,
      tests: [
        { call: "    int a[] = {1, 2};\n    Node* h = makeList(a, 2);\n    insertAtLast(h, 3);\n    print(h);" },
        { call: "    Node* h = NULL;\n    insertAtLast(h, 7);\n    print(h);" },
        { call: "    Node* h = NULL;\n    insertAtLast(h, 4);\n    insertAtLast(h, 5);\n    insertAtLast(h, 6);\n    print(h);", hidden: true },
      ],
      explanation: "Handle the empty list first (the new node becomes head), otherwise walk to the node whose next is NULL and link the new node after it.",
    },
    {
      kind: "write",
      prompt: "Write void insertAt(Node*& head, int pos, int value) that inserts value so it ends up at position pos (1 = the front). You can assume 1 <= pos <= length + 1.",
      starter: `${STARTER_TOP}

void insertAt(Node*& head, int pos, int value) {
    // pos 1 means the front; otherwise walk to the node before the gap
}
`,
      solution: `${STARTER_TOP}

void insertAt(Node*& head, int pos, int value) {
    Node* newNode = new Node{value, NULL};
    if (pos == 1) {
        newNode->next = head;
        head = newNode;
        return;
    }
    Node* current = head;
    for (int i = 1; i < pos - 1; i++)
        current = current->next;
    newNode->next = current->next;
    current->next = newNode;
}
`,
      tests: [
        { call: "    int a[] = {1, 2, 4};\n    Node* h = makeList(a, 3);\n    insertAt(h, 3, 3);\n    print(h);" },
        { call: "    int a[] = {2, 3};\n    Node* h = makeList(a, 2);\n    insertAt(h, 1, 1);\n    print(h);" },
        { call: "    int a[] = {1, 2};\n    Node* h = makeList(a, 2);\n    insertAt(h, 3, 9);\n    print(h);", hidden: true },
        { call: "    Node* h = NULL;\n    insertAt(h, 1, 5);\n    print(h);", hidden: true },
      ],
      points: 4,
      explanation: "Position 1 is an insert at the front. Otherwise walk current to position pos - 1 (the node before the gap) and splice the new node in after it, in the safe order.",
    },
  ],
};

// ---------------------------------------------------------------------------
// 8.3 Deleting, searching and reversing

const lesson3: CppChapter["lessons"][number] = {
  lesson: {
    title: "8.3 Deleting, searching and reversing",
    blocks: [
      md(
        "## Deleting a node",
        "",
        "To delete a node, the list has to **skip over it** before it is freed. The node before it must take over its `next`:",
        "",
        "```cpp",
        "prev->next = temp->next;   // reconnect: skip temp",
        "delete temp;               // then free it",
        "```",
        "",
        "So while searching, the slides keep **two** pointers: `temp` on the node being checked and `prev` one step behind it. Deleting the **first** node is a special case: there is no `prev`, so `head` moves instead.",
        "",
        "> **On a microcontroller.** Forgetting `delete` is a **memory leak**. A PC program usually ends before a leak matters. A microcontroller program runs for months, so a leak of a few bytes per event eventually uses all the RAM and the device stops."
      ),
      md("## Watch it", "", "Try **deleteKey** with a value in the list, then with one that isn't there, then **reverse()**. In reverse, watch the three pointers `prev`, `cur` and `next` move together."),
      { kind: "lab", initial: [10, 20, 30, 40], ops: ["deleteKey", "reverse"] },
      {
        kind: "example",
        lead: "**Deleting by key** (slide code W08C03), as a function. It also handles a key that isn't in the list: the slide version assumes the key is always there.",
        code: cpp(`
#include <iostream>
using namespace std;
${NODE}

${PRINT}

void deleteKey(Node*& head, int key) {
    Node* temp = head;
    Node* prev = NULL;
    if (temp != NULL && temp->data == key) {   // the head holds the key
        head = temp->next;
        delete temp;
        return;
    }
    while (temp != NULL && temp->data != key) {
        prev = temp;                            // keep track of the previous node
        temp = temp->next;
    }
    if (temp == NULL) return;                   // not found: nothing to delete
    prev->next = temp->next;                    // reconnect
    delete temp;                                // free memory
}

int main() {
    Node* head = new Node{10, new Node{20, new Node{30, new Node{40, NULL}}}};
    deleteKey(head, 30);
    print(head);
    deleteKey(head, 10);
    print(head);
    deleteKey(head, 99);
    print(head);
    return 0;
}`),
      },
      {
        kind: "mistake",
        title: "Mistake 1: the key isn't in the list",
        code: cpp(`
#include <iostream>
using namespace std;
${NODE}

int main() {
    Node* head = new Node{10, new Node{20, NULL}};
    int key = 99;
    Node* temp = head;
    Node* prev = NULL;
    while (temp != NULL && temp->data != key) {
        prev = temp;
        temp = temp->next;
    }
    prev->next = temp->next;
    delete temp;
    cout << "deleted" << endl;
    return 0;
}`),
        explain: "When the key is missing, the loop ends with temp == NULL, and temp->next follows a NULL pointer. Check for that before reconnecting.",
        fix: cpp(`
#include <iostream>
using namespace std;
${NODE}

int main() {
    Node* head = new Node{10, new Node{20, NULL}};
    int key = 99;
    Node* temp = head;
    Node* prev = NULL;
    while (temp != NULL && temp->data != key) {
        prev = temp;
        temp = temp->next;
    }
    if (temp == NULL) {
        cout << "not found" << endl;
        return 0;
    }
    prev->next = temp->next;
    delete temp;
    cout << "deleted" << endl;
    return 0;
}`),
      },
      {
        kind: "example",
        lead: "**Search, length and update** (slide codes W08C04–W08C05) all use the same traversal loop, with a counter for the position.",
        code: cpp(`
#include <iostream>
using namespace std;
${NODE}

int main() {
    Node* head = new Node{10, new Node{20, new Node{33, new Node{40, NULL}}}};

    // search: which position holds 33?
    int pos = 0;
    for (Node* s = head; s != NULL; s = s->next) {
        pos++;
        if (s->data == 33) cout << "Element 33 is found at position " << pos << endl;
    }

    // length
    int count = 0;
    for (Node* current = head; current != NULL; current = current->next)
        count++;
    cout << "The length of the linked list is " << count << endl;

    // update position 2 to 25
    Node* temp = head;
    for (int i = 1; i < 2; i++) temp = temp->next;
    temp->data = 25;
    cout << head->next->data << endl;
    return 0;
}`),
      },
      {
        kind: "example",
        lead: "**Reversing** (slide code W08C05). Each pass turns one arrow around. `next` saves the rest of the list before `current->next` is overwritten.",
        code: cpp(`
#include <iostream>
using namespace std;
${NODE}

${PRINT}

int main() {
    Node* head = new Node{10, new Node{20, new Node{30, NULL}}};
    Node* current = head;
    Node *prev = NULL, *next = NULL;
    while (current != NULL) {
        next = current->next;
        current->next = prev;
        prev = current;
        current = next;
    }
    head = prev;
    print(head);
    return 0;
}`),
      },
      {
        kind: "example",
        lead: "**Freeing the whole list.** Before a list goes away, delete every node. Save `next` first: after `delete current`, reading `current->next` is not allowed.",
        code: cpp(`
#include <iostream>
using namespace std;
${NODE}

void destroyList(Node*& head) {
    int freed = 0;
    Node* current = head;
    while (current != NULL) {
        Node* next = current->next;   // save it before the node is gone
        delete current;
        freed++;
        current = next;
    }
    head = NULL;                      // the list is empty now
    cout << "freed " << freed << " nodes" << endl;
}

int main() {
    Node* head = new Node{1, new Node{2, new Node{3, NULL}}};
    destroyList(head);
    cout << (head == NULL ? "empty" : "not empty") << endl;
    return 0;
}`),
      },
      {
        kind: "try",
        title: "Try it: count the hot readings",
        task: "The list holds temperature readings. Count how many are **above 30** and print `hot readings: ` followed by the count.",
        starterCode: cpp(`
#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* next;
};

int main() {
    Node* head = new Node{28, new Node{31, new Node{35, new Node{30, new Node{33, NULL}}}}};
    int hot = 0;
    // traverse the list and count readings above 30

    cout << "hot readings: " << hot << endl;
    return 0;
}`),
        solution: cpp(`
#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* next;
};

int main() {
    Node* head = new Node{28, new Node{31, new Node{35, new Node{30, new Node{33, NULL}}}}};
    int hot = 0;
    for (Node* cur = head; cur != NULL; cur = cur->next)
        if (cur->data > 30) hot++;

    cout << "hot readings: " << hot << endl;
    return 0;
}`),
      },
      md(
        "## Summary",
        "",
        "- **Delete:** find the node with `temp` and keep `prev` one behind; reconnect with `prev->next = temp->next`, then `delete temp`.",
        "- Deleting the **first** node moves `head`; a key that **isn't found** must not be deleted.",
        "- **Search, length, update** are all traversals with a counter.",
        "- **Reverse:** `next = current->next; current->next = prev; prev = current; current = next;`, then `head = prev`.",
        "- **Free** a list node by node, saving `next` before each `delete`. A leak on an MCU eventually stops the device."
      ),
    ],
  },
  warmup: [
    {
      kind: "output",
      code: cpp(`
${TOP}
${PRINT}

int main() {
    Node* head = new Node{1, new Node{2, new Node{3, NULL}}};
    Node* temp = head->next;
    head->next = temp->next;
    delete temp;
    print(head);
    return 0;
}`),
      options: ["1 3", "1 2", "2 3", "1 2 3"],
      hints: ["temp is the node holding 2.", "head->next now skips over it to the node after it."],
      explanation: "temp is the 2 node. head->next = temp->next makes 1 point straight at 3, then 2 is freed: 1 3.",
    },
    {
      kind: "choice",
      prompt: "Why does deleting the first node need its own case?",
      options: ["There is no previous node, so head itself has to move", "The first node can't be deleted with delete", "The first node's next is always NULL", "It doesn't: the general case already works"],
      answer: 0,
      hints: ["The general case changes prev->next. What is prev for the first node?"],
      explanation: "For the first node prev is NULL, so there is no prev->next to change. head must move to the second node instead.",
    },
    {
      kind: "blanks",
      prompt: "Complete the reconnect step of a delete.",
      code: cpp(`
${TOP}
${PRINT}

int main() {
    Node* head = new Node{10, new Node{20, new Node{30, NULL}}};
    Node* prev = head;
    Node* temp = head->next;
    prev->next = [___];
    delete [___];
    print(head);
    return 0;
}`),
      answers: [["temp->next"], ["temp"]],
      hints: ["The node before temp should point to whatever comes after temp.", "Then free the node that is no longer in the list."],
      explanation: "prev->next = temp->next skips the 20 node, then delete temp frees it: 10 30.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

int main() {
    Node* head = new Node{4, new Node{9, new Node{9, new Node{2, NULL}}}};
    int pos = 0, found = 0;
    for (Node* s = head; s != NULL; s = s->next) {
        pos++;
        if (s->data == 9) found = pos;
    }
    cout << found << endl;
    return 0;
}`),
      options: ["2", "3", "9", "0"],
      hints: ["found is overwritten every time a 9 is seen.", "Which 9 is seen last?"],
      explanation: "Both positions 2 and 3 hold 9, and found is updated at each, so it ends as 3. (The slide version prints every match instead.)",
    },
    {
      kind: "order",
      prompt: "Put the body of the reverse loop in order.",
      harness: cpp(`
${TOP}
${PRINT6}

int main() {
    Node* head = new Node{1, new Node{2, new Node{3, NULL}}};
    Node* current = head;
    Node *prev = NULL, *next = NULL;
    while (current != NULL) {
@@LINES@@
    }
    head = prev;
    print6(head);
    return 0;
}`),
      lines: ["        next = current->next;", "        current->next = prev;", "        prev = current;", "        current = next;"],
      hints: ["Save the rest of the list before you overwrite current->next.", "Move prev up before current moves on."],
      explanation: "Save next, turn the arrow back to prev, move prev up to current, then move current on to the saved next.",
    },
  ],
  check: [
    {
      kind: "output",
      code: cpp(`
${TOP}
${PRINT}

void deleteKey(Node*& head, int key) {
    Node* temp = head;
    Node* prev = NULL;
    if (temp != NULL && temp->data == key) { head = temp->next; delete temp; return; }
    while (temp != NULL && temp->data != key) { prev = temp; temp = temp->next; }
    if (temp == NULL) return;
    prev->next = temp->next;
    delete temp;
}

int main() {
    Node* head = new Node{5, new Node{6, new Node{5, new Node{7, NULL}}}};
    deleteKey(head, 5);
    deleteKey(head, 7);
    print(head);
    return 0;
}`),
      options: ["6 5", "6", "5 6 5", "6 5 7"],
      explanation: "deleteKey removes only the first match: deleting 5 removes the head, giving 6 5 7. Deleting 7 removes the last node: 6 5.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

int main() {
    Node* head = new Node{10, new Node{20, NULL}};
    int key = 30;
    Node* temp = head;
    Node* prev = NULL;
    while (temp != NULL && temp->data != key) { prev = temp; temp = temp->next; }
    prev->next = temp->next;
    cout << "done" << endl;
    return 0;
}`),
      options: ["done", CRASH, COMPILE, "10 20"],
      explanation: "30 isn't in the list, so the loop ends with temp == NULL, and temp->next follows a NULL pointer: the program crashes before printing.",
    },
    {
      kind: "typed",
      code: cpp(`
${TOP}

int main() {
    Node* head = new Node{1, new Node{2, new Node{3, new Node{4, NULL}}}};
    Node* current = head;
    Node *prev = NULL, *next = NULL;
    while (current != NULL) {
        next = current->next;
        current->next = prev;
        prev = current;
        current = next;
    }
    head = prev;
    cout << head->data << head->next->data << endl;
    return 0;
}`),
      explanation: "The list is reversed to 4 3 2 1, so head->data is 4 and head->next->data is 3. They are printed with no space between them: 43.",
    },
    {
      kind: "mistake",
      prompt: "This reverse should print 3 2 1. Which line is wrong?",
      code: cpp(`
#include <iostream>
using namespace std;
${NODE}
int main() {
    Node* current = new Node{1, new Node{2, new Node{3, NULL}}};
    Node *prev = NULL, *next = NULL;
    while (current != NULL) {
        next = current->next; current->next = prev;
        prev = current; current = next;
    }
    for (Node* c = current; c != NULL; c = c->next) cout << c->data << " ";
}`),
      wrongLine: 11,
      fixed: "for (Node* c = prev; c != NULL; c = c->next) cout << c->data << \" \";",
      explanation: "After the loop current is NULL; the new first node is prev. Printing from current prints nothing. (That's why the slides end with head = prev.)",
    },
    {
      kind: "multi",
      prompt: "After delete temp; which of these are safe? Choose all that apply.",
      options: ["temp = NULL;", "cout << temp->data;", "temp = temp->next;", "temp = head;"],
      answer: [0, 3],
      explanation: "After delete, temp still holds the old address, but the node is gone (a dangling pointer). Giving temp a new value is fine; following it with -> is not.",
    },
    {
      kind: "choice",
      prompt: "A data logger on a microcontroller adds a node for each reading and removes old ones, but never calls delete. What happens over weeks of running?",
      options: [
        "The free RAM shrinks until new fails and the logger stops working",
        "Nothing: the memory is freed when each function returns",
        "The compiler adds the delete automatically",
        "Only the speed drops, never the memory",
      ],
      answer: 0,
      explanation: "Nodes made with new stay allocated until delete. Unlinked but not deleted, they leak, and on a device that never restarts the RAM eventually runs out.",
    },
    {
      kind: "write",
      prompt: "Write void deleteKey(Node*& head, int key) that deletes the first node holding key (and frees it). If key isn't in the list, the list stays as it is.",
      starter: `${STARTER_TOP}

void deleteKey(Node*& head, int key) {
    // write this
}
`,
      solution: `${STARTER_TOP}

void deleteKey(Node*& head, int key) {
    Node* temp = head;
    Node* prev = NULL;
    while (temp != NULL && temp->data != key) {
        prev = temp;
        temp = temp->next;
    }
    if (temp == NULL) return;
    if (prev == NULL) head = temp->next;
    else prev->next = temp->next;
    delete temp;
}
`,
      tests: [
        { call: "    int a[] = {10, 20, 30, 40};\n    Node* h = makeList(a, 4);\n    deleteKey(h, 30);\n    print(h);" },
        { call: "    int a[] = {10, 20, 30};\n    Node* h = makeList(a, 3);\n    deleteKey(h, 10);\n    print(h);" },
        { call: "    int a[] = {1, 2};\n    Node* h = makeList(a, 2);\n    deleteKey(h, 9);\n    print(h);", hidden: true },
        { call: "    int a[] = {5};\n    Node* h = makeList(a, 1);\n    deleteKey(h, 5);\n    print(h);", hidden: true },
        { call: "    Node* h = NULL;\n    deleteKey(h, 1);\n    print(h);", hidden: true },
      ],
      points: 4,
      explanation: "Walk temp to the key with prev one behind. Not found: stop. Found at the head (prev is NULL): move head. Otherwise reconnect prev->next. Then delete temp.",
    },
    {
      kind: "write",
      prompt: "Write void reverse(Node*& head) that reverses the list in place (no new nodes).",
      starter: `${STARTER_TOP}

void reverse(Node*& head) {
    // write this
}
`,
      solution: `${STARTER_TOP}

void reverse(Node*& head) {
    Node* current = head;
    Node *prev = NULL, *next = NULL;
    while (current != NULL) {
        next = current->next;
        current->next = prev;
        prev = current;
        current = next;
    }
    head = prev;
}
`,
      tests: [
        { call: "    int a[] = {1, 2, 3};\n    Node* h = makeList(a, 3);\n    reverse(h);\n    print(h);" },
        { call: "    int a[] = {8};\n    Node* h = makeList(a, 1);\n    reverse(h);\n    print(h);" },
        { call: "    Node* h = NULL;\n    reverse(h);\n    print(h);", hidden: true },
        { call: "    int a[] = {4, 3, 2, 1, 0};\n    Node* h = makeList(a, 5);\n    reverse(h);\n    print(h);", hidden: true },
      ],
      points: 4,
      explanation: "The slides' loop: save next, point current back at prev, move prev and current on. At the end prev is the new first node.",
    },
    {
      kind: "write",
      prompt: "Write int countAbove(Node* head, int limit) that returns how many nodes hold a value greater than limit.",
      starter: `${STARTER_TOP}

int countAbove(Node* head, int limit) {
    return 0;
}
`,
      solution: `${STARTER_TOP}

int countAbove(Node* head, int limit) {
    int count = 0;
    for (Node* cur = head; cur != NULL; cur = cur->next)
        if (cur->data > limit) count++;
    return count;
}
`,
      tests: [
        { call: "    int a[] = {28, 31, 35, 30};\n    cout << countAbove(makeList(a, 4), 30) << endl;" },
        { call: "    int a[] = {1, 2};\n    cout << countAbove(makeList(a, 2), 5) << endl;" },
        { call: "    cout << countAbove(NULL, 0) << endl;", hidden: true },
        { call: "    int a[] = {-1, 0, 1};\n    cout << countAbove(makeList(a, 3), -2) << endl;", hidden: true },
      ],
      explanation: "A traversal with a counter that only counts values above the limit. Note: greater than, so a value equal to the limit doesn't count.",
    },
  ],
};

// ---------------------------------------------------------------------------
// 8.4 MCU Lab: a task scheduler

const SCHED_TOP = cpp(`
#include <iostream>
#include <string>
using namespace std;

class Task {
public:
    string name;
    int pin;        // the LED this task drives
    int priority;   // higher runs first
    Task* next;
};

Task* head = NULL;   // the scheduler's task list
`);

const ADD_FRONT = cpp(`
void addTask(string name, int pin, int priority) {
    Task* t = new Task{name, pin, priority, head};
    head = t;
}`);

const ADD_SORTED = cpp(`
void addTask(string name, int pin, int priority) {
    Task* t = new Task{name, pin, priority, NULL};
    if (head == NULL || priority > head->priority) {
        t->next = head;          // goes in front
        head = t;
        return;
    }
    Task* cur = head;
    while (cur->next != NULL && cur->next->priority >= priority)
        cur = cur->next;
    t->next = cur->next;         // splice in after cur
    cur->next = t;
}`);

const PRINT_TASKS = cpp(`
void printTasks() {
    for (Task* t = head; t != NULL; t = t->next)
        cout << t->name << " (p" << t->priority << ")" << endl;
}`);

const FIND = cpp(`
Task* findTask(string name) {
    for (Task* t = head; t != NULL; t = t->next)
        if (t->name == name) return t;
    return NULL;
}`);

const REMOVE = cpp(`
void removeTask(string name) {
    Task* temp = head;
    Task* prev = NULL;
    while (temp != NULL && temp->name != name) {
        prev = temp;
        temp = temp->next;
    }
    if (temp == NULL) return;
    if (prev == NULL) head = temp->next;
    else prev->next = temp->next;
    delete temp;
}`);

const COUNT = cpp(`
int countTasks() {
    int n = 0;
    for (Task* t = head; t != NULL; t = t->next) n++;
    return n;
}`);

const RUN_ALL = cpp(`
void runAll() {
    for (Task* t = head; t != NULL; t = t->next) {
        cout << "run " << t->name << endl;
        cout << "#LED " << t->pin << " ON" << endl;
        cout << "#LED " << t->pin << " OFF" << endl;
    }
}`);

const MAIN_ADD = `    addTask("blink", 13, 1);\n    addTask("read-temp", 2, 3);\n    addTask("beep", 4, 2);`;

const schedStep = (fns: string[], body: string) => `${SCHED_TOP}\n${fns.join("\n\n")}\n\nint main() {\n${body}\n    return 0;\n}`;

const BOARD_DEMO = `${SCHED_TOP}
${ADD_SORTED}

${REMOVE}

${COUNT}

int main() {
${MAIN_ADD}
    cout << countTasks() << " tasks waiting" << endl;
    // each tick: run the first task (the highest priority), then remove it
    while (head != NULL) {
        cout << "#SEG " << countTasks() << endl;
        cout << "run " << head->name << endl;
        cout << "#LED " << head->pin << " ON" << endl;
        cout << "#LED " << head->pin << " OFF" << endl;
        removeTask(head->name);
    }
    cout << "#SEG 0" << endl;
    cout << "all tasks done" << endl;
    return 0;
}`;

const BOARD_TASK_STARTER = `${SCHED_TOP}
${ADD_SORTED}

${REMOVE}

int main() {
    addTask("heartbeat", 13, 1);
    addTask("alarm", 2, 5);
    addTask("fan", 4, 3);
    addTask("status", 3, 3);
    // Run every task in priority order: for each one print
    //   #LED <pin> ON   then   #LED <pin> OFF
    // then remove the "alarm" task and print "alarm cleared".
    return 0;
}`;

const BOARD_TASK_SOLUTION = `${SCHED_TOP}
${ADD_SORTED}

${REMOVE}

int main() {
    addTask("heartbeat", 13, 1);
    addTask("alarm", 2, 5);
    addTask("fan", 4, 3);
    addTask("status", 3, 3);
    for (Task* t = head; t != NULL; t = t->next) {
        cout << "#LED " << t->pin << " ON" << endl;
        cout << "#LED " << t->pin << " OFF" << endl;
    }
    removeTask("alarm");
    cout << "alarm cleared" << endl;
    return 0;
}`;

const LEDS = [
  { pin: 2, color: "red" as const },
  { pin: 3, color: "yellow" as const },
  { pin: 4, color: "green" as const },
  { pin: 13, color: "blue" as const },
];

const lesson4: CppChapter["lessons"][number] = {
  lesson: {
    title: "8.4 MCU Lab: a task scheduler",
    blocks: [
      md(
        "## The project: a cooperative scheduler",
        "",
        "Small microcontrollers often run without an operating system. Instead, the firmware keeps a **list of tasks** (blink an LED, read a sensor, beep a buzzer) and a **scheduler** that runs them one after another, the most urgent first.",
        "",
        "Tasks are added and removed all the time, and an MCU has little RAM, so a linked list is a natural fit:",
        "",
        "- a new task is **inserted in priority order** (insert after a given node, from 8.2);",
        "- the scheduler **traverses** the list to run the tasks (8.1);",
        "- a finished task is **found and deleted** (8.3).",
        "",
        "Each task is a node:",
        "",
        "```cpp",
        "class Task {",
        "public:",
        "    string name;",
        "    int pin;        // the LED this task drives",
        "    int priority;   // higher runs first",
        "    Task* next;",
        "};",
        "```",
        "",
        "The board below is simulated: the program really compiles and runs, and every line it prints that starts with `#LED` or `#SEG` drives the board. Press **Run** to see the finished scheduler, with the display counting the tasks still waiting."
      ),
      { kind: "board", title: "The finished scheduler", starterCode: BOARD_DEMO, leds: LEDS, segment: true },
      md(
        "## Build it yourself",
        "",
        "Now build the scheduler step by step. Each step is checked by running your program and comparing what it prints. Your code is saved as you go.",
        "",
        "> The task list is a global `head` here. Firmware often keeps such lists global, because there is exactly one scheduler. In Chapter 2 style you would wrap it in a `Scheduler` class instead."
      ),
      {
        kind: "guided",
        title: "MCU Lab: the task scheduler",
        intro: "Build a priority task scheduler on a linked list. Do one step, press **✓ Check step**, and the next step opens. Keep building on the same program.",
        starterCode: schedStep([], "    // step 1: add three tasks and print them"),
        steps: [
          {
            title: "Add tasks at the front",
            instructions:
              "Write `void addTask(string name, int pin, int priority)` that makes a new `Task` with `new` and inserts it **at the front** of the list. Then write `void printTasks()` that prints each task as `name (p<priority>)` on its own line.\n\nIn `main`, add `blink` (pin 13, priority 1), `read-temp` (pin 2, priority 3) and `beep` (pin 4, priority 2), in that order, then call `printTasks()`.",
            hints: ["new Task{name, pin, priority, head} makes a task whose next is the current first task.", "Then move head to the new task.", "Print with: cout << t->name << \" (p\" << t->priority << \")\" << endl;"],
            codeChecks: [{ pattern: "new\\s+Task", message: "Make each task with new Task" }],
            solution: schedStep([ADD_FRONT, PRINT_TASKS], `${MAIN_ADD}\n    printTasks();`),
          },
          {
            title: "Keep the list in priority order",
            instructions:
              "A scheduler wants the most urgent task first. Change `addTask` so the list stays sorted by **priority, highest first**:\n\n- if the list is empty, or the new task's priority is higher than the first task's, insert at the front;\n- otherwise walk `cur` while `cur->next` has a priority **greater than or equal to** the new one, then insert after `cur`.\n\n`main` stays the same.",
            hints: ["The front case: head == NULL || priority > head->priority.", "The walk: while (cur->next != NULL && cur->next->priority >= priority) cur = cur->next;", "Splice in the safe order: t->next = cur->next; cur->next = t;"],
            solution: schedStep([ADD_SORTED, PRINT_TASKS], `${MAIN_ADD}\n    printTasks();`),
          },
          {
            title: "Find a task by name",
            instructions:
              "Write `Task* findTask(string name)` that returns a pointer to the task with that name, or `NULL` if there is none.\n\nAt the end of `main`, print `found beep on pin 4` using `findTask(\"beep\")->pin`, and print `no fan task` when `findTask(\"fan\")` returns `NULL`.",
            hints: ["Traverse like printTasks, and return t as soon as t->name == name.", "After the loop, return NULL."],
            codeChecks: [{ pattern: "findTask\\s*\\(\\s*\"beep\"\\s*\\)", message: "Use findTask(\"beep\") to get the pin" }],
            solution: schedStep(
              [ADD_SORTED, PRINT_TASKS, FIND],
              `${MAIN_ADD}\n    printTasks();\n    Task* t = findTask("beep");\n    if (t != NULL) cout << "found beep on pin " << t->pin << endl;\n    if (findTask("fan") == NULL) cout << "no fan task" << endl;`
            ),
          },
          {
            title: "Remove a finished task",
            instructions:
              "Write `void removeTask(string name)` that unlinks the task with that name and frees it with `delete` (do nothing if it isn't there).\n\nAt the end of `main`, remove `read-temp`, print `--- after removing read-temp ---`, and call `printTasks()` again.",
            hints: ["Use the deleteKey pattern from 8.3: temp and prev.", "If prev is NULL the task was the first one, so head moves.", "Don't forget delete temp;"],
            codeChecks: [{ pattern: "delete\\s+\\w+", message: "Free the removed task with delete" }],
            solution: schedStep(
              [ADD_SORTED, PRINT_TASKS, FIND, REMOVE],
              `${MAIN_ADD}\n    printTasks();\n    Task* t = findTask("beep");\n    if (t != NULL) cout << "found beep on pin " << t->pin << endl;\n    if (findTask("fan") == NULL) cout << "no fan task" << endl;\n    removeTask("read-temp");\n    cout << "--- after removing read-temp ---" << endl;\n    printTasks();`
            ),
          },
          {
            title: "Run the tasks",
            instructions:
              "Write `void runAll()` that traverses the list and, for each task, prints `run <name>`, then `#LED <pin> ON`, then `#LED <pin> OFF` (each on its own line). Call it at the end of `main`.\n\nThose `#LED` lines are what drive the board in the next block.",
            hints: ["Same traversal again: for (Task* t = head; t != NULL; t = t->next).", "cout << \"#LED \" << t->pin << \" ON\" << endl;"],
            codeChecks: [{ pattern: "void\\s+runAll\\s*\\(", message: "Write the function runAll()" }],
            solution: schedStep(
              [ADD_SORTED, PRINT_TASKS, FIND, REMOVE, RUN_ALL],
              `${MAIN_ADD}\n    printTasks();\n    Task* t = findTask("beep");\n    if (t != NULL) cout << "found beep on pin " << t->pin << endl;\n    if (findTask("fan") == NULL) cout << "no fan task" << endl;\n    removeTask("read-temp");\n    cout << "--- after removing read-temp ---" << endl;\n    printTasks();\n    runAll();`
            ),
          },
        ],
      },
      md(
        "## On the board",
        "",
        "Four tasks are added in a jumbled order. Make them run **in priority order** on the board, then clear the alarm. Tasks with the same priority run in the order they were added, because `addTask` walks past equal priorities. Press **Run** until the message under the board says the output matches."
      ),
      { kind: "board", title: "Your turn: run the tasks on the board", starterCode: BOARD_TASK_STARTER, solution: BOARD_TASK_SOLUTION, leds: LEDS, segment: false },
      md(
        "## Summary",
        "",
        "- A **task scheduler** is a linked list of tasks kept in **priority order**.",
        "- Adding a task is an **insert after a given node**; running the tasks is a **traversal**; finishing one is a **delete by key**.",
        "- The same three operations run real firmware: timers, event queues and message buffers are often linked lists."
      ),
    ],
  },
  warmup: [
    {
      kind: "output",
      code: cpp(`
${SCHED_TOP}
${ADD_FRONT}

int main() {
    addTask("a", 2, 1);
    addTask("b", 3, 5);
    addTask("c", 4, 2);
    cout << head->name << head->next->name << endl;
    return 0;
}`),
      options: ["cb", "ab", "bc", "ca"],
      hints: ["This addTask always inserts at the front, whatever the priority.", "The last task added is first."],
      explanation: "Inserting at the front ignores priority: the list is c b a, so the first two names are cb.",
    },
    {
      kind: "output",
      code: cpp(`
${SCHED_TOP}
${ADD_SORTED}

int main() {
    addTask("a", 2, 1);
    addTask("b", 3, 5);
    addTask("c", 4, 2);
    for (Task* t = head; t != NULL; t = t->next) cout << t->name;
    cout << endl;
    return 0;
}`),
      options: ["bca", "abc", "cba", "bac"],
      hints: ["The sorted addTask keeps the highest priority first.", "Priorities: a 1, b 5, c 2."],
      explanation: "Sorted by priority, highest first: b (5), c (2), a (1): bca.",
    },
    {
      kind: "choice",
      prompt: "In the scheduler, removing a finished task uses which list operation?",
      options: ["Delete by key", "Insert at the end", "Reverse", "Insert at the front"],
      answer: 0,
      hints: ["The task is found by its name, then unlinked and freed."],
      explanation: "A task is found by name (the key), unlinked with prev->next = temp->next, and freed with delete: the deleteKey pattern.",
    },
    {
      kind: "blanks",
      prompt: "Complete the scheduler loop that runs and removes the first task until none are left.",
      code: cpp(`
${SCHED_TOP}
${ADD_SORTED}

${REMOVE}

int main() {
    addTask("x", 2, 1);
    addTask("y", 3, 2);
    while (head != [___]) {
        cout << "run " << head->name << endl;
        removeTask(head->[___]);
    }
    return 0;
}`),
      answers: [["NULL", "nullptr"], ["name"]],
      hints: ["The loop runs while there is still a first task.", "removeTask looks a task up by its name."],
      explanation: "Loop while head != NULL; each round runs the first task and removes it by name.",
    },
  ],
  check: [
    {
      kind: "output",
      code: cpp(`
${SCHED_TOP}
${ADD_SORTED}

int main() {
    addTask("led", 13, 2);
    addTask("adc", 2, 2);
    addTask("uart", 4, 3);
    for (Task* t = head; t != NULL; t = t->next) cout << t->name << " ";
    cout << endl;
    return 0;
}`),
      options: ["uart led adc", "uart adc led", "led adc uart", "adc led uart"],
      explanation: "uart (3) goes first. adc has the same priority as led, and the walk passes tasks with priority >= 2, so adc goes after led: uart led adc.",
    },
    {
      kind: "output",
      code: cpp(`
${SCHED_TOP}
${ADD_SORTED}

${REMOVE}

${COUNT}

int main() {
    addTask("a", 2, 1);
    addTask("b", 3, 2);
    addTask("c", 4, 3);
    removeTask("b");
    removeTask("z");
    cout << countTasks() << " " << head->name << endl;
    return 0;
}`),
      options: ["2 c", "1 c", "2 a", "3 c"],
      explanation: "Removing b leaves c and a; z isn't there, so nothing else changes. Two tasks, and c (priority 3) is first.",
    },
    {
      kind: "write",
      prompt:
        "Write void addTask(string name, int pin, int priority) that inserts a new task so the list stays sorted by priority, highest first. A task with the same priority as others goes after them. The tests print the list with printTasks().",
      starter: `${SCHED_TOP}
${PRINT_TASKS}

void addTask(string name, int pin, int priority) {
    // keep the list sorted, highest priority first
}
`,
      solution: `${SCHED_TOP}
${PRINT_TASKS}

${ADD_SORTED}
`,
      tests: [
        { call: '    addTask("blink", 13, 1);\n    addTask("read-temp", 2, 3);\n    addTask("beep", 4, 2);\n    printTasks();' },
        { call: '    addTask("only", 2, 7);\n    printTasks();' },
        { call: '    addTask("a", 2, 2);\n    addTask("b", 3, 2);\n    addTask("c", 4, 2);\n    printTasks();', hidden: true },
        { call: '    addTask("low", 2, 1);\n    addTask("high", 3, 9);\n    addTask("mid", 4, 5);\n    addTask("top", 13, 9);\n    printTasks();', hidden: true },
      ],
      points: 4,
      explanation: "Insert at the front when the list is empty or the new task outranks the first. Otherwise walk past every task with priority >= the new one, and splice in after it.",
    },
    {
      kind: "write",
      prompt: "Write void removeTask(string name) that unlinks the task with that name and frees it. If there is no such task, nothing changes.",
      starter: `${SCHED_TOP}
${ADD_SORTED}

${PRINT_TASKS}

void removeTask(string name) {
    // write this
}
`,
      solution: `${SCHED_TOP}
${ADD_SORTED}

${PRINT_TASKS}

${REMOVE}
`,
      tests: [
        { call: '    addTask("a", 2, 1);\n    addTask("b", 3, 2);\n    addTask("c", 4, 3);\n    removeTask("b");\n    printTasks();' },
        { call: '    addTask("a", 2, 1);\n    addTask("c", 4, 3);\n    removeTask("c");\n    printTasks();' },
        { call: '    addTask("a", 2, 1);\n    removeTask("zzz");\n    printTasks();', hidden: true },
        { call: '    addTask("a", 2, 1);\n    removeTask("a");\n    printTasks();\n    cout << (head == NULL ? "empty" : "not empty") << endl;', hidden: true },
      ],
      points: 4,
      explanation: "The deleteKey pattern with names: walk temp and prev, stop if not found, move head if it's the first task, otherwise reconnect prev->next, then delete temp.",
    },
    {
      kind: "write",
      prompt: "Write int countTasks(int minPriority) that returns how many tasks have a priority of at least minPriority.",
      starter: `${SCHED_TOP}
${ADD_SORTED}

int countTasks(int minPriority) {
    return 0;
}
`,
      solution: `${SCHED_TOP}
${ADD_SORTED}

int countTasks(int minPriority) {
    int n = 0;
    for (Task* t = head; t != NULL; t = t->next)
        if (t->priority >= minPriority) n++;
    return n;
}
`,
      tests: [
        { call: '    addTask("a", 2, 1);\n    addTask("b", 3, 3);\n    addTask("c", 4, 5);\n    cout << countTasks(3) << endl;' },
        { call: '    addTask("a", 2, 1);\n    cout << countTasks(2) << endl;' },
        { call: "    cout << countTasks(0) << endl;", hidden: true },
      ],
      explanation: "A traversal with a counter. At least means >=, so a task equal to minPriority counts.",
    },
    {
      kind: "choice",
      prompt: "Why does the scheduler keep the list sorted when a task is added, rather than searching for the highest priority each time it runs a task?",
      options: [
        "Then the next task to run is always the first node, found in one step",
        "Sorted lists use less memory",
        "Unsorted lists can't be traversed",
        "new only works on sorted lists",
      ],
      answer: 0,
      explanation: "Paying for the walk once, when a task is added, means the scheduler always finds the most urgent task at head without walking the list each tick.",
    },
  ],
};

export const CPP_BAB8: CppChapter = {
  chapterTitle: "Chapter 8: Linked Lists",
  slides: {
    title: "8.0 Lecture slides: Linked Lists",
    file: "8_Linked-List Data Structure (1).pdf",
    outline: [
      "The lecture deck for this chapter, as presented in class. The lessons after it go through the same material one idea at a time, with animations you can step through and code you can run.",
      "",
      "**In this deck**",
      "",
      "- Dynamic data structures, `new` and `delete`",
      "- Linked lists, and how they compare with arrays",
      "- The node: a self-referential class",
      "- Building a list (W08C01) and traversing it",
      "- Inserting at the front, after a node, and at the end (W08C02)",
      "- Deleting by key and by position (W08C03)",
      "- Updating, searching and finding the length (W08C04–W08C05)",
      "- Reversing a list (W08C05)",
    ].join("\n"),
  },
  lessons: [lesson1, lesson2, lesson3, lesson4],
};

