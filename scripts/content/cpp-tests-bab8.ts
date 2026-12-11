/**
 * Unit Test for Chapter 8: Linked Lists (TRYOUT, 60 minutes, 2 tries).
 * New questions only: nothing here repeats the Warm-up/Check pairs.
 */
import { cpp } from "./cpp-build";
import { COMPILE, CRASH, type CppChapterTest } from "./cpp-quiz";

const NODE = "struct Node { int data; Node* next; };";
const TOP = `#include <iostream>\nusing namespace std;\n${NODE}`;
const PRINT = cpp(`
void print(Node* head) {
    if (head == NULL) cout << "(empty)";
    for (Node* cur = head; cur != NULL; cur = cur->next)
        cout << cur->data << " ";
    cout << endl;
}`);
const PRINT6 = cpp(`
void print6(Node* head) {
    int shown = 0;
    for (Node* cur = head; cur != NULL && shown < 6; cur = cur->next, shown++)
        cout << cur->data << " ";
    cout << endl;
}`);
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

export const CPP_TEST_BAB8: CppChapterTest = {
  title: "Unit Test — Chapter 8: Linked Lists",
  timeLimitMinutes: 60,
  maxAttempts: 2,
  questions: [
    {
      kind: "output",
      code: cpp(`
${TOP}

int main() {
    Node* d = new Node{4, NULL};
    Node* c = new Node{3, d};
    Node* b = new Node{2, c};
    Node* head = new Node{1, b};
    Node* p = head->next->next;
    cout << p->data + p->next->data << endl;
    return 0;
}`),
      options: ["7", "5", "3", "34"],
      explanation: "head->next->next is the node holding 3, and its next holds 4. 3 + 4 = 7.",
    },
    {
      kind: "choice",
      prompt: "head points to the list 17 → 92 → 63 at addresses 2000, 2800 and 1500. What is the value of head->next?",
      options: ["2800", "92", "2000", "1500"],
      answer: 0,
      explanation: "head->next is a pointer: it holds the address of the second node, 2800. head->next->data would be 92.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}
${PRINT}

int main() {
    Node* head = NULL;
    for (int v = 1; v <= 4; v++) {
        if (v % 2 == 0) head = new Node{v, head};
    }
    print(head);
    return 0;
}`),
      options: ["4 2", "2 4", "1 2 3 4", "4 3 2 1"],
      explanation: "Only 2 and 4 are inserted, each at the front, so the later one comes first: 4 2.",
    },
    {
      kind: "typed",
      code: cpp(`
${TOP}

int main() {
    Node* head = new Node{6, new Node{1, new Node{8, new Node{3, NULL}}}};
    int best = head->data;
    for (Node* cur = head->next; cur != NULL; cur = cur->next)
        if (cur->data > best) best = cur->data;
    cout << best << endl;
    return 0;
}`),
      explanation: "The loop keeps the largest value it has seen: 8.",
    },
    {
      kind: "output",
      prompt: "What does this program print? (print6 stops after 6 nodes.)",
      code: cpp(`
${TOP}
${PRINT6}

int main() {
    Node* head = new Node{1, new Node{2, new Node{3, NULL}}};
    Node* last = head->next->next;
    last->next = head;
    print6(head);
    return 0;
}`),
      options: ["1 2 3 1 2 3", "1 2 3", "3 1 2", CRASH],
      explanation: "The last node now points back to the first, so the list is a loop. print6 shows 6 nodes: 1 2 3 1 2 3. Without the limit the traversal would never end.",
    },
    {
      kind: "compileLine",
      code: cpp(`
#include <iostream>
using namespace std;
${NODE}

int main() {
    Node* head = new Node{1, NULL};
    Node* p = head;
    int x = p->next;
    cout << x << endl;
    return 0;
}`),
      options: [6, 7, 8, 9],
      explanation: "p->next is a Node*, an address. Line 8 tries to store it in an int, which doesn't compile.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}
${PRINT}

int main() {
    Node* head = new Node{1, new Node{2, new Node{3, NULL}}};
    Node* temp = head;
    head = head->next;
    delete temp;
    head->next->data = 9;
    print(head);
    return 0;
}`),
      options: ["2 9", "1 2 9", "9 3", "2 3"],
      explanation: "The first node is deleted and head moves to 2. head->next is the 3 node, changed to 9: 2 9.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

int main() {
    Node* head = NULL;
    Node* current = head;
    while (current->next != NULL)
        current = current->next;
    cout << "end" << endl;
    return 0;
}`),
      options: [CRASH, "end", COMPILE, "(no output)"],
      explanation: "current is NULL from the start, and current->next follows a NULL pointer, so it crashes. An empty list needs its own case.",
    },
    {
      kind: "mistake",
      prompt: "This program should delete the 3rd node and print 1 2 4. Which line is wrong?",
      code: cpp(`
#include <iostream>
using namespace std;
${NODE}
int main() {
    Node* head = new Node{1, new Node{2, new Node{3, new Node{4, NULL}}}};
    int pos = 3;
    Node* temp = head, *prev = NULL;
    for (int i = 1; i < pos - 1; i++) { prev = temp; temp = temp->next; }
    prev->next = temp->next;
    delete temp;
    for (Node* c = head; c != NULL; c = c->next) cout << c->data << " ";
}`),
      wrongLine: 8,
      fixed: "for (int i = 1; i < pos; i++) { prev = temp; temp = temp->next; }",
      explanation: "To delete position 3, temp must stop on the 3rd node, so the loop runs while i < pos. With i < pos - 1 it stops one node early and deletes 2 instead.",
    },
    {
      kind: "blanks",
      prompt: "Complete the length function.",
      code: cpp(`
${TOP}

int length(Node* head) {
    int count = [___];
    for (Node* cur = head; cur != NULL; cur = [___])
        count++;
    return count;
}

int main() {
    Node* head = new Node{5, new Node{6, new Node{7, NULL}}};
    cout << length(head) << " " << length(NULL) << endl;
    return 0;
}`),
      answers: [["0"], ["cur->next"]],
      explanation: "Start counting at 0 (so an empty list has length 0) and move with cur = cur->next.",
    },
    {
      kind: "order",
      prompt: "Put the lines in order to delete the node after p (the node holding 2).",
      harness: cpp(`
${TOP}
${PRINT6}

int main() {
    Node* head = new Node{1, new Node{2, new Node{3, new Node{4, NULL}}}};
    Node* p = head->next;
@@LINES@@
    print6(head);
    return 0;
}`),
      lines: ["    Node* temp = p->next;", "    p->next = temp->next;", "    delete temp;"],
      distractors: ["    head = p;"],
      explanation: "Remember the node to remove, make p skip over it, then free it. head stays where it is: the first node isn't being deleted.",
    },
    {
      kind: "multi",
      prompt: "Which operations on a singly linked list with only a head pointer need a walk through the list? Choose all that apply.",
      options: ["Insert at the end", "Insert at the front", "Find the length", "Delete the first node"],
      answer: [0, 2],
      explanation: "Inserting at the end and counting the length both walk the whole list. Inserting at the front and deleting the first node only touch head.",
    },
    {
      kind: "choice",
      prompt: "A UART driver on a microcontroller stores incoming messages in a linked list. Each message is removed after it is handled, but the code only unlinks the node and never calls delete. What is the most likely symptom?",
      options: [
        "After running for a long time, new fails because the heap is full",
        "Messages arrive in the wrong order",
        "The program doesn't compile",
        "Every message is handled twice",
      ],
      answer: 0,
      explanation: "Unlinked but not deleted nodes leak. The device keeps running, so the leak grows until there is no memory left for new nodes.",
    },
    {
      kind: "write",
      prompt: "Write bool contains(Node* head, int value) that returns true if any node holds value.",
      starter: `${STARTER_TOP}

bool contains(Node* head, int value) {
    return false;
}
`,
      solution: `${STARTER_TOP}

bool contains(Node* head, int value) {
    for (Node* cur = head; cur != NULL; cur = cur->next)
        if (cur->data == value) return true;
    return false;
}
`,
      tests: [
        { call: '    int a[] = {4, 8, 15};\n    cout << (contains(makeList(a, 3), 8) ? "yes" : "no") << endl;' },
        { call: '    int a[] = {4, 8, 15};\n    cout << (contains(makeList(a, 3), 16) ? "yes" : "no") << endl;' },
        { call: '    cout << (contains(NULL, 1) ? "yes" : "no") << endl;', hidden: true },
        { call: '    int a[] = {1, 2, 3};\n    cout << (contains(makeList(a, 3), 3) ? "yes" : "no") << endl;', hidden: true },
      ],
      explanation: "Traverse and return true as soon as a node matches; after the loop, return false.",
    },
    {
      kind: "write",
      prompt: "Write void deleteAt(Node*& head, int pos) that deletes the node at position pos (1 = the first node) and frees it. If the list has fewer than pos nodes, nothing changes.",
      starter: `${STARTER_TOP}

void deleteAt(Node*& head, int pos) {
    // write this
}
`,
      solution: `${STARTER_TOP}

void deleteAt(Node*& head, int pos) {
    Node* temp = head;
    Node* prev = NULL;
    for (int i = 1; temp != NULL && i < pos; i++) {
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
        { call: "    int a[] = {10, 20, 30, 40};\n    Node* h = makeList(a, 4);\n    deleteAt(h, 3);\n    print(h);" },
        { call: "    int a[] = {10, 20};\n    Node* h = makeList(a, 2);\n    deleteAt(h, 1);\n    print(h);" },
        { call: "    int a[] = {1, 2};\n    Node* h = makeList(a, 2);\n    deleteAt(h, 5);\n    print(h);", hidden: true },
        { call: "    int a[] = {1, 2, 3};\n    Node* h = makeList(a, 3);\n    deleteAt(h, 3);\n    print(h);", hidden: true },
      ],
      points: 5,
      explanation: "The slides' delete-by-position, with a check for a position past the end: walk temp to position pos with prev behind it, then reconnect and delete.",
    },
    {
      kind: "write",
      prompt: "Write Node* copyList(Node* head) that returns a new list with the same values in the same order. The original list must not change.",
      starter: `${STARTER_TOP}

Node* copyList(Node* head) {
    return NULL;
}
`,
      solution: `${STARTER_TOP}

Node* copyList(Node* head) {
    Node* first = NULL;
    Node* last = NULL;
    for (Node* cur = head; cur != NULL; cur = cur->next) {
        Node* n = new Node{cur->data, NULL};
        if (first == NULL) first = n;
        else last->next = n;
        last = n;
    }
    return first;
}
`,
      tests: [
        { call: "    int a[] = {1, 2, 3};\n    Node* h = makeList(a, 3);\n    Node* c = copyList(h);\n    c->data = 9;\n    print(h);\n    print(c);" },
        { call: "    print(copyList(NULL));" },
        { call: "    int a[] = {5};\n    Node* h = makeList(a, 1);\n    Node* c = copyList(h);\n    cout << (c != h ? \"new node\" : \"same node\") << endl;\n    print(c);", hidden: true },
      ],
      points: 5,
      explanation: "Walk the original and build the copy with a last pointer, like the slides' Example 2: the first new node becomes the head, every later one is linked after last.",
    },
  ],
};
