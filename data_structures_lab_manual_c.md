# Data Structures Programming Lab — Complete C++ Guide (Zero-STL)

This manual provides modular, generalized, exam-ready **Zero-STL** C++ implementations for all 11 practicals. No STL containers or utilities (`<stack>`, `<algorithm>`, `swap()`, `min()`, etc.) are used anywhere—only core headers (`<iostream>`, `<string>`, `<cctype>`, `<cmath>`) and custom data structures.

Every class declares its member functions inside the class body and defines them outside using the **scope resolution operator (`::`)**. At the end of this guide, a dedicated **Plug-and-Play Generalized Modular Add-On Functions** section lets you copy-paste extra operations seamlessly into any practical without breaking style consistency.

---

## Practical 1: Arrays (Generalized Record Management)

### Problem Statement
Design and implement a program to read, display, insert, update, and delete data objects using an array for any one of the following applications:
1. Customer Management System
2. Aadhar Card Management System
3. Library Management System

### Customization Guide for All 3 Applications
| Application | `id` (Unique Key) | `field1` | `field2` |
| :--- | :--- | :--- | :--- |
| **1. Customer Management** | Customer ID (`int`) | Customer Name (`string`) | Phone / City (`string`) |
| **2. Aadhar Management** | Aadhar No (`long long`) | Citizen Name (`string`) | Address / DOB (`string`) |
| **3. Library Management** | Book ISBN / ID (`int`) | Book Title (`string`) | Author Name (`string`) |

### Algorithm
1. **Start** and initialize an array of `Record` structures of size `MAX` and `count = 0`.
2. **Read**: Input `n` records sequentially into the array and set `count = n`.
3. **Display**: Loop from `i = 0` to `count - 1` and print each record's fields.
4. **Insert**: Check if `count < MAX`. Read index `pos` ($0 \le pos \le count$). Shift elements from `count - 1` down to `pos` right by 1, insert new record at `pos`, and increment `count`.
5. **Update**: Search linearly for target `id`. If found at index `i`, overwrite `field1` and `field2`.
6. **Delete**: Search linearly for target `id`. If found at index `i`, shift elements from `i + 1` to `count - 1` left by 1 and decrement `count`.
7. **Stop**.

### C++ Implementation
```cpp
#include <iostream>
#include <string>
using namespace std;

#define MAX 100

struct Record {
    long long id;      // Customer ID / Aadhar No / Book ID
    string field1;     // Name / Citizen Name / Book Title
    string field2;     // City / Address / Author
};

class ArrayManager {
    Record arr[MAX];
    int count;

    Record readSingle();

public:
    ArrayManager();
    void readInitial();
    void display();
    void insertRecord();
    void updateRecord();
    void deleteRecord();
};

ArrayManager::ArrayManager() {
    count = 0;
}

Record ArrayManager::readSingle() {
    Record r;
    cout << "Enter ID (Cust ID / Aadhar / Book ID): ";
    cin >> r.id;
    cin.ignore();
    cout << "Enter Field 1 (Name / Book Title): ";
    getline(cin, r.field1);
    cout << "Enter Field 2 (City / Address / Author): ";
    getline(cin, r.field2);
    return r;
}

void ArrayManager::readInitial() {
    cout << "How many records? ";
    cin >> count;
    for (int i = 0; i < count; i++) {
        cout << "\n--- Record " << i + 1 << " ---\n";
        arr[i] = readSingle();
    }
}

void ArrayManager::display() {
    if (count == 0) {
        cout << "Database is empty.\n";
        return;
    }
    cout << "\nID\t\tField 1\t\t\tField 2\n";
    cout << "----------------------------------------------------\n";
    for (int i = 0; i < count; i++) {
        cout << arr[i].id << "\t\t" << arr[i].field1 << "\t\t" << arr[i].field2 << "\n";
    }
}

void ArrayManager::insertRecord() {
    if (count >= MAX) {
        cout << "Array Overflow!\n";
        return;
    }
    int pos;
    cout << "Enter index position (0 to " << count << "): ";
    cin >> pos;
    if (pos < 0 || pos > count) {
        cout << "Invalid position!\n";
        return;
    }
    Record r = readSingle();
    for (int i = count; i > pos; i--) {
        arr[i] = arr[i - 1];
    }
    arr[pos] = r;
    count++;
    cout << "Record inserted.\n";
}

void ArrayManager::updateRecord() {
    long long targetId;
    cout << "Enter ID to update: ";
    cin >> targetId;
    for (int i = 0; i < count; i++) {
        if (arr[i].id == targetId) {
            cin.ignore();
            cout << "Enter new Field 1: ";
            getline(cin, arr[i].field1);
            cout << "Enter new Field 2: ";
            getline(cin, arr[i].field2);
            cout << "Record updated.\n";
            return;
        }
    }
    cout << "ID not found.\n";
}

void ArrayManager::deleteRecord() {
    long long targetId;
    cout << "Enter ID to delete: ";
    cin >> targetId;
    for (int i = 0; i < count; i++) {
        if (arr[i].id == targetId) {
            for (int j = i; j < count - 1; j++) {
                arr[j] = arr[j + 1];
            }
            count--;
            cout << "Record deleted.\n";
            return;
        }
    }
    cout << "ID not found.\n";
}

int main() {
    ArrayManager db;
    int ch;
    while (true) {
        cout << "\n1.Read 2.Display 3.Insert 4.Update 5.Delete 0.Exit\nChoice: ";
        cin >> ch;
        if (ch == 0) break;
        switch (ch) {
            case 1: db.readInitial(); break;
            case 2: db.display(); break;
            case 3: db.insertRecord(); break;
            case 4: db.updateRecord(); break;
            case 5: db.deleteRecord(); break;
            default: cout << "Invalid choice!\n";
        }
    }
    return 0;
}
```

---

## Practical 2: 2D Arrays (Sparse Matrix Operations)

### Problem Statement
Implement a program for storing a sparse matrix using a 2D array and perform:
1. Transpose of matrix
2. Fast transpose of matrix
3. Addition of two sparse matrices
4. Multiplication of two sparse matrices

### Algorithm
1. **Triplet Storage**: Row `0` stores `[rows, cols, terms]`; rows `1..terms` store `[row, col, val]`.
2. **Simple Transpose**: For each column `c` ($0 \dots cols-1$), scan all triplets and copy matching columns with swapped `(row, col)`.
3. **Fast Transpose**: Count terms per column (`rowTerms`), compute prefix sums (`startPos`), and place each element directly in $O(\text{cols} + \text{terms})$ time.
4. **Addition**: Merge two sorted triplet lists using two pointers `i` and `j`, summing values when coordinates match.
5. **Multiplication**: Compute `BT = B.fastTranspose()`. Compute dot products for each `(row in A, row in BT)` pair.

### C++ Implementation
```cpp
#include <iostream>
using namespace std;

#define MAX 100

class SparseMatrix {
public:
    int data[MAX][3];

    void read();
    void display();
    SparseMatrix simpleTranspose();
    SparseMatrix fastTranspose();
    SparseMatrix add(SparseMatrix &B);
    SparseMatrix multiply(SparseMatrix &B);
};

void SparseMatrix::read() {
    int r, c, t;
    cout << "Enter rows, cols, and number of non-zero terms: ";
    cin >> r >> c >> t;
    data[0][0] = r; data[0][1] = c; data[0][2] = t;
    cout << "Enter row, col, value (in row-major order):\n";
    for (int i = 1; i <= t; i++) {
        cin >> data[i][0] >> data[i][1] >> data[i][2];
    }
}

void SparseMatrix::display() {
    int t = data[0][2];
    cout << "\nRow\tCol\tVal\n";
    cout << "--------------------\n";
    for (int i = 0; i <= t; i++) {
        cout << data[i][0] << "\t" << data[i][1] << "\t" << data[i][2] << "\n";
    }
}

SparseMatrix SparseMatrix::simpleTranspose() {
    SparseMatrix res;
    int r = data[0][0], c = data[0][1], t = data[0][2];
    res.data[0][0] = c; res.data[0][1] = r; res.data[0][2] = t;
    int k = 1;
    for (int col = 0; col < c; col++) {
        for (int i = 1; i <= t; i++) {
            if (data[i][1] == col) {
                res.data[k][0] = data[i][1];
                res.data[k][1] = data[i][0];
                res.data[k][2] = data[i][2];
                k++;
            }
        }
    }
    return res;
}

SparseMatrix SparseMatrix::fastTranspose() {
    SparseMatrix res;
    int r = data[0][0], c = data[0][1], t = data[0][2];
    res.data[0][0] = c; res.data[0][1] = r; res.data[0][2] = t;
    if (t == 0) return res;

    int rowTerms[MAX] = {0}, startPos[MAX] = {0};
    for (int i = 1; i <= t; i++) rowTerms[data[i][1]]++;

    startPos[0] = 1;
    for (int i = 1; i < c; i++) startPos[i] = startPos[i - 1] + rowTerms[i - 1];

    for (int i = 1; i <= t; i++) {
        int pos = startPos[data[i][1]]++;
        res.data[pos][0] = data[i][1];
        res.data[pos][1] = data[i][0];
        res.data[pos][2] = data[i][2];
    }
    return res;
}

SparseMatrix SparseMatrix::add(SparseMatrix &B) {
    SparseMatrix res;
    if (data[0][0] != B.data[0][0] || data[0][1] != B.data[0][1]) {
        cout << "Dimension mismatch for addition!\n";
        res.data[0][2] = 0;
        return res;
    }
    res.data[0][0] = data[0][0];
    res.data[0][1] = data[0][1];

    int i = 1, j = 1, k = 1;
    int t1 = data[0][2], t2 = B.data[0][2];

    while (i <= t1 && j <= t2) {
        if (data[i][0] < B.data[j][0] || (data[i][0] == B.data[j][0] && data[i][1] < B.data[j][1])) {
            res.data[k][0] = data[i][0]; res.data[k][1] = data[i][1]; res.data[k][2] = data[i][2];
            i++; k++;
        } else if (B.data[j][0] < data[i][0] || (B.data[j][0] == data[i][0] && B.data[j][1] < data[i][1])) {
            res.data[k][0] = B.data[j][0]; res.data[k][1] = B.data[j][1]; res.data[k][2] = B.data[j][2];
            j++; k++;
        } else {
            int sum = data[i][2] + B.data[j][2];
            if (sum != 0) {
                res.data[k][0] = data[i][0]; res.data[k][1] = data[i][1]; res.data[k][2] = sum;
                k++;
            }
            i++; j++;
        }
    }
    while (i <= t1) {
        res.data[k][0] = data[i][0]; res.data[k][1] = data[i][1]; res.data[k][2] = data[i][2];
        i++; k++;
    }
    while (j <= t2) {
        res.data[k][0] = B.data[j][0]; res.data[k][1] = B.data[j][1]; res.data[k][2] = B.data[j][2];
        j++; k++;
    }
    res.data[0][2] = k - 1;
    return res;
}

SparseMatrix SparseMatrix::multiply(SparseMatrix &B) {
    SparseMatrix res;
    if (data[0][1] != B.data[0][0]) {
        cout << "Dimension mismatch for multiplication!\n";
        res.data[0][2] = 0;
        return res;
    }
    SparseMatrix BT = B.fastTranspose();
    res.data[0][0] = data[0][0];
    res.data[0][1] = B.data[0][1];

    int t1 = data[0][2], t2 = BT.data[0][2], k = 1;
    for (int i = 1; i <= t1; ) {
        int r = data[i][0];
        for (int j = 1; j <= t2; ) {
            int c = BT.data[j][0];
            int pA = i, pB = j, sum = 0;

            while (pA <= t1 && data[pA][0] == r && pB <= t2 && BT.data[pB][0] == c) {
                if (data[pA][1] < BT.data[pB][1]) pA++;
                else if (data[pA][1] > BT.data[pB][1]) pB++;
                else {
                    sum += data[pA][2] * BT.data[pB][2];
                    pA++; pB++;
                }
            }
            if (sum != 0) {
                res.data[k][0] = r; res.data[k][1] = c; res.data[k][2] = sum;
                k++;
            }
            while (j <= t2 && BT.data[j][0] == c) j++;
        }
        while (i <= t1 && data[i][0] == r) i++;
    }
    res.data[0][2] = k - 1;
    return res;
}

int main() {
    SparseMatrix A, B, C;
    int ch;
    while (true) {
        cout << "\n1.Read A 2.Read B 3.Simple Transpose(A) 4.Fast Transpose(A) 5.Add(A+B) 6.Multiply(A*B) 0.Exit\nChoice: ";
        cin >> ch;
        if (ch == 0) break;
        switch (ch) {
            case 1: A.read(); A.display(); break;
            case 2: B.read(); B.display(); break;
            case 3: C = A.simpleTranspose(); C.display(); break;
            case 4: C = A.fastTranspose(); C.display(); break;
            case 5: C = A.add(B); C.display(); break;
            case 6: C = A.multiply(B); C.display(); break;
            default: cout << "Invalid choice!\n";
        }
    }
    return 0;
}
```

---

## Practical 3: Singly Linked List (Generalized Operations)

### Problem Statement
Design and develop a program for insertion, updating, searching, sorting, listing, and deletion operations using a singly linked list for any one of the following applications:
1. Placement Information System
2. Railway Reservation System
3. Billing System at Mall

### Customization Guide for All 3 Applications
| Application | `id` (Key) | `name` (Label) | `metric` (Numeric Value) |
| :--- | :--- | :--- | :--- |
| **1. Placement Info System** | Student PRN / Roll No | Company / Student Name | Package (LPA) / CGPA |
| **2. Railway Reservation** | PNR Number | Passenger Name | Ticket Fare (Rs.) |
| **3. Mall Billing System** | Item Code / Bill ID | Product Name | Price / Amount (Rs.) |

### Algorithm
1. **Insert**: Allocate `newNode`, attach to end of list (`temp->next = newNode`).
2. **Listing**: Traverse from `head` to `nullptr`, printing `id`, `name`, and `metric`.
3. **Search**: Linearly scan nodes comparing `temp->id == key`.
4. **Update**: Search for `key` and update `name` and `metric` in place.
5. **Sort**: Use Bubble Sort with manual temporary variables to swap `id`, `name`, and `metric` between adjacent nodes whenever `j->id > j->next->id`.
6. **Delete**: Handle head node deletion separately; otherwise bypass target node (`curr->next = del->next`) and `delete del`.

### C++ Implementation
```cpp
#include <iostream>
#include <string>
using namespace std;

struct Node {
    int id;          // PRN / PNR / Item Code
    string name;     // Student / Passenger / Item Name
    double metric;   // Package(LPA) / Ticket Fare / Item Price
    Node* next;
};

class SinglyLinkedList {
    Node* head;

public:
    SinglyLinkedList();
    void insertRecord();
    void listRecords();
    void searchRecord();
    void updateRecord();
    void sortRecords();
    void deleteRecord();
};

SinglyLinkedList::SinglyLinkedList() {
    head = nullptr;
}

void SinglyLinkedList::insertRecord() {
    Node* newNode = new Node();
    cout << "Enter ID (PRN / PNR / Item Code): ";
    cin >> newNode->id;
    cin.ignore();
    cout << "Enter Name (Student / Passenger / Item): ";
    getline(cin, newNode->name);
    cout << "Enter Value (Package / Fare / Price): ";
    cin >> newNode->metric;
    newNode->next = nullptr;

    if (!head) {
        head = newNode;
    } else {
        Node* temp = head;
        while (temp->next) temp = temp->next;
        temp->next = newNode;
    }
    cout << "Record inserted.\n";
}

void SinglyLinkedList::listRecords() {
    if (!head) {
        cout << "List is empty.\n";
        return;
    }
    cout << "\nID\tName\t\t\tValue\n";
    cout << "--------------------------------------------\n";
    Node* temp = head;
    while (temp) {
        cout << temp->id << "\t" << temp->name << "\t\t" << temp->metric << "\n";
        temp = temp->next;
    }
}

void SinglyLinkedList::searchRecord() {
    int key;
    cout << "Enter ID to search: ";
    cin >> key;
    Node* temp = head;
    while (temp) {
        if (temp->id == key) {
            cout << "Found -> ID: " << temp->id << ", Name: " << temp->name << ", Value: " << temp->metric << "\n";
            return;
        }
        temp = temp->next;
    }
    cout << "Record not found.\n";
}

void SinglyLinkedList::updateRecord() {
    int key;
    cout << "Enter ID to update: ";
    cin >> key;
    Node* temp = head;
    while (temp) {
        if (temp->id == key) {
            cin.ignore();
            cout << "Enter new Name: ";
            getline(cin, temp->name);
            cout << "Enter new Value: ";
            cin >> temp->metric;
            cout << "Record updated.\n";
            return;
        }
        temp = temp->next;
    }
    cout << "Record not found.\n";
}

void SinglyLinkedList::sortRecords() {
    if (!head || !head->next) return;
    for (Node* i = head; i->next != nullptr; i = i->next) {
        for (Node* j = head; j->next != nullptr; j = j->next) {
            if (j->id > j->next->id) {
                int tempId = j->id;
                j->id = j->next->id;
                j->next->id = tempId;

                string tempName = j->name;
                j->name = j->next->name;
                j->next->name = tempName;

                double tempMetric = j->metric;
                j->metric = j->next->metric;
                j->next->metric = tempMetric;
            }
        }
    }
    cout << "Records sorted by ID in ascending order.\n";
}

void SinglyLinkedList::deleteRecord() {
    if (!head) {
        cout << "List is empty.\n";
        return;
    }
    int key;
    cout << "Enter ID to delete: ";
    cin >> key;

    if (head->id == key) {
        Node* del = head;
        head = head->next;
        delete del;
        cout << "Record deleted.\n";
        return;
    }
    Node* curr = head;
    while (curr->next && curr->next->id != key) {
        curr = curr->next;
    }
    if (curr->next) {
        Node* del = curr->next;
        curr->next = del->next;
        delete del;
        cout << "Record deleted.\n";
    } else {
        cout << "Record not found.\n";
    }
}

int main() {
    SinglyLinkedList sll;
    int ch;
    while (true) {
        cout << "\n1.Insert 2.List 3.Search 4.Update 5.Sort 6.Delete 0.Exit\nChoice: ";
        cin >> ch;
        if (ch == 0) break;
        switch (ch) {
            case 1: sll.insertRecord(); break;
            case 2: sll.listRecords(); break;
            case 3: sll.searchRecord(); break;
            case 4: sll.updateRecord(); break;
            case 5: sll.sortRecords(); break;
            case 6: sll.deleteRecord(); break;
            default: cout << "Invalid choice!\n";
        }
    }
    return 0;
}
```

---

## Practical 4: Doubly Linked List (Sort & Merge Marks)

### Problem Statement
Design and implement a program for sorting two given lists and merging the two sorted lists of marks scored in a technical skill examination of a recruitment cell using a doubly linked list.

### Algorithm
1. **Insert End**: Create `DNode(m)` and attach to tail, updating both `temp->next` and `newNode->prev`.
2. **Sort List**: Perform Bubble Sort swapping `marks` using a temporary integer when `j->marks > j->next->marks`.
3. **Merge Sorted**: Advance two pointers `p1` and `p2` across `L1` and `L2`, inserting the smaller `marks` into `merged` until both lists are exhausted.

### C++ Implementation
```cpp
#include <iostream>
#include <string>
using namespace std;

struct DNode {
    int marks;
    DNode *prev, *next;
    DNode(int m) : marks(m), prev(nullptr), next(nullptr) {}
};

class DoublyLinkedList {
public:
    DNode* head;

    DoublyLinkedList();
    void insertEnd(int m);
    void readList(string label);
    void sortList();
    static DoublyLinkedList mergeSorted(DoublyLinkedList &L1, DoublyLinkedList &L2);
    void display(string label);
};

DoublyLinkedList::DoublyLinkedList() {
    head = nullptr;
}

void DoublyLinkedList::insertEnd(int m) {
    DNode* newNode = new DNode(m);
    if (!head) {
        head = newNode;
        return;
    }
    DNode* temp = head;
    while (temp->next) temp = temp->next;
    temp->next = newNode;
    newNode->prev = temp;
}

void DoublyLinkedList::readList(string label) {
    int n, m;
    cout << "Enter number of candidates in " << label << ": ";
    cin >> n;
    cout << "Enter marks: ";
    for (int i = 0; i < n; i++) {
        cin >> m;
        insertEnd(m);
    }
}

void DoublyLinkedList::sortList() {
    if (!head || !head->next) return;
    for (DNode* i = head; i->next != nullptr; i = i->next) {
        for (DNode* j = head; j->next != nullptr; j = j->next) {
            if (j->marks > j->next->marks) {
                int temp = j->marks;
                j->marks = j->next->marks;
                j->next->marks = temp;
            }
        }
    }
}

DoublyLinkedList DoublyLinkedList::mergeSorted(DoublyLinkedList &L1, DoublyLinkedList &L2) {
    DoublyLinkedList merged;
    DNode *p1 = L1.head, *p2 = L2.head;

    while (p1 && p2) {
        if (p1->marks <= p2->marks) {
            merged.insertEnd(p1->marks);
            p1 = p1->next;
        } else {
            merged.insertEnd(p2->marks);
            p2 = p2->next;
        }
    }
    while (p1) { merged.insertEnd(p1->marks); p1 = p1->next; }
    while (p2) { merged.insertEnd(p2->marks); p2 = p2->next; }
    return merged;
}

void DoublyLinkedList::display(string label) {
    cout << label << ": ";
    DNode* temp = head;
    while (temp) {
        cout << temp->marks << " <-> ";
        temp = temp->next;
    }
    cout << "NULL\n";
}

int main() {
    DoublyLinkedList list1, list2, mergedList;

    list1.readList("Batch 1");
    list2.readList("Batch 2");

    list1.sortList();
    list2.sortList();

    cout << "\n--- After Sorting Individual Lists ---\n";
    list1.display("Sorted Batch 1");
    list2.display("Sorted Batch 2");

    mergedList = DoublyLinkedList::mergeSorted(list1, list2);
    cout << "\n--- Final Merged List ---\n";
    mergedList.display("Merged Marks");

    return 0;
}
```

---

## Practical 5: Circular Linked List (Pizza Parlor FCFS)

### Problem Statement
A pizza parlor accepts a maximum of **M orders**. Orders are served on a **First Come First Served (FCFS)** basis, and once placed, an order cannot be canceled. Write a program to simulate this system using a circular linked list.

### Algorithm
1. **Place Order**: If `count == maxOrders`, reject order. Otherwise insert at `rear` and maintain circular link `rear->next = front`.
2. **Serve Order (FCFS)**: If `front == nullptr`, print empty. Otherwise remove `front`, advance `front = front->next`, and update `rear->next = front`.
3. **Display**: Traverse from `front` using `do { ... } while (temp != front)`.

### C++ Implementation
```cpp
#include <iostream>
#include <string>
using namespace std;

struct Order {
    int orderId;
    string pizzaType;
    Order* next;
};

class PizzaParlor {
    Order *front, *rear;
    int maxOrders, count, nextId;

public:
    PizzaParlor(int m);
    void placeOrder();
    void serveOrder();
    void displayOrders();
};

PizzaParlor::PizzaParlor(int m) {
    front = rear = nullptr;
    maxOrders = m;
    count = 0;
    nextId = 101;
}

void PizzaParlor::placeOrder() {
    if (count == maxOrders) {
        cout << "Sorry! Maximum capacity (" << maxOrders << ") reached.\n";
        return;
    }
    Order* newOrder = new Order();
    newOrder->orderId = nextId++;
    cin.ignore();
    cout << "Enter Pizza Name: ";
    getline(cin, newOrder->pizzaType);

    if (!front) {
        front = rear = newOrder;
        rear->next = front;
    } else {
        rear->next = newOrder;
        rear = newOrder;
        rear->next = front;
    }
    count++;
    cout << "Order #" << newOrder->orderId << " placed successfully.\n";
}

void PizzaParlor::serveOrder() {
    if (!front) {
        cout << "No pending orders to serve.\n";
        return;
    }
    Order* temp = front;
    cout << "Serving Order #" << temp->orderId << " (" << temp->pizzaType << ")\n";

    if (front == rear) {
        front = rear = nullptr;
    } else {
        front = front->next;
        rear->next = front;
    }
    delete temp;
    count--;
}

void PizzaParlor::displayOrders() {
    if (!front) {
        cout << "Queue is empty.\n";
        return;
    }
    cout << "\nPending Orders (" << count << "/" << maxOrders << "):\n";
    Order* temp = front;
    do {
        cout << "[Order #" << temp->orderId << ": " << temp->pizzaType << "] -> ";
        temp = temp->next;
    } while (temp != front);
    cout << "(Back to Front)\n";
}

int main() {
    int m, ch;
    cout << "Enter maximum orders (M) pizza parlor can accept: ";
    cin >> m;
    PizzaParlor parlor(m);

    while (true) {
        cout << "\n1.Place Order 2.Serve Order (FCFS) 3.Display Pending 0.Exit\nChoice: ";
        cin >> ch;
        if (ch == 0) break;
        switch (ch) {
            case 1: parlor.placeOrder(); break;
            case 2: parlor.serveOrder(); break;
            case 3: parlor.displayOrders(); break;
            default: cout << "Invalid choice!\n";
        }
    }
    return 0;
}
```

---

## Practical 6: Stack (Custom Array Stacks — Zero STL)

### Problem Statement
Given a prefix expression, implement programs for:
- Prefix to Infix conversion
- Infix to Postfix conversion
- Postfix Evaluation

### Algorithm
1. **Custom Stack Classes**: Implement `StringStack`, `CharStack`, and `DoubleStack` using fixed arrays and `top = -1` (without `<stack>`).
2. **Prefix to Infix**: Scan right-to-left; push operands; on operator, pop `op1`, `op2` and push `"(" + op1 + op + op2 + ")"`.
3. **Infix to Postfix**: Scan left-to-right; append operands; manage parentheses and operator precedence on `CharStack`.
4. **Postfix Evaluation**: Scan left-to-right; push numeric operands; on operator, pop `val2`, `val1`, compute `val1 op val2`, and push result on `DoubleStack`.

### C++ Implementation
```cpp
#include <iostream>
#include <string>
#include <cctype>
#include <cmath>
using namespace std;

#define MAX_STACK 100

// Custom Stack for Strings
class StringStack {
    string arr[MAX_STACK];
    int top;
public:
    StringStack();
    void push(string val);
    string pop();
    string peek();
    bool isEmpty();
};

StringStack::StringStack() { top = -1; }
void StringStack::push(string val) { if (top < MAX_STACK - 1) arr[++top] = val; }
string StringStack::pop() { return (top >= 0) ? arr[top--] : ""; }
string StringStack::peek() { return (top >= 0) ? arr[top] : ""; }
bool StringStack::isEmpty() { return top == -1; }

// Custom Stack for Characters
class CharStack {
    char arr[MAX_STACK];
    int top;
public:
    CharStack();
    void push(char val);
    char pop();
    char peek();
    bool isEmpty();
};

CharStack::CharStack() { top = -1; }
void CharStack::push(char val) { if (top < MAX_STACK - 1) arr[++top] = val; }
char CharStack::pop() { return (top >= 0) ? arr[top--] : '\0'; }
char CharStack::peek() { return (top >= 0) ? arr[top] : '\0'; }
bool CharStack::isEmpty() { return top == -1; }

// Custom Stack for Doubles
class DoubleStack {
    double arr[MAX_STACK];
    int top;
public:
    DoubleStack();
    void push(double val);
    double pop();
    bool isEmpty();
};

DoubleStack::DoubleStack() { top = -1; }
void DoubleStack::push(double val) { if (top < MAX_STACK - 1) arr[++top] = val; }
double DoubleStack::pop() { return (top >= 0) ? arr[top--] : 0.0; }
bool DoubleStack::isEmpty() { return top == -1; }

// Expression Converter Class
class ExpressionConverter {
    static int precedence(char op);
    static bool isOperator(char c);

public:
    static string prefixToInfix(string prefix);
    static string infixToPostfix(string infix);
    static double evaluatePostfix(string postfix);
};

int ExpressionConverter::precedence(char op) {
    if (op == '^') return 3;
    if (op == '*' || op == '/') return 2;
    if (op == '+' || op == '-') return 1;
    return 0;
}

bool ExpressionConverter::isOperator(char c) {
    return c == '+' || c == '-' || c == '*' || c == '/' || c == '^';
}

string ExpressionConverter::prefixToInfix(string prefix) {
    StringStack st;
    for (int i = (int)prefix.length() - 1; i >= 0; i--) {
        char c = prefix[i];
        if (isalnum(c)) {
            string s = "";
            s += c;
            st.push(s);
        } else if (isOperator(c)) {
            string op1 = st.pop();
            string op2 = st.pop();
            st.push("(" + op1 + c + op2 + ")");
        }
    }
    return st.pop();
}

string ExpressionConverter::infixToPostfix(string infix) {
    CharStack st;
    string postfix = "";
    for (int i = 0; i < (int)infix.length(); i++) {
        char c = infix[i];
        if (isalnum(c)) {
            postfix += c;
        } else if (c == '(') {
            st.push(c);
        } else if (c == ')') {
            while (!st.isEmpty() && st.peek() != '(') {
                postfix += st.pop();
            }
            if (!st.isEmpty()) st.pop();
        } else if (isOperator(c)) {
            while (!st.isEmpty() && precedence(st.peek()) >= precedence(c) && c != '^') {
                postfix += st.pop();
            }
            st.push(c);
        }
    }
    while (!st.isEmpty()) {
        postfix += st.pop();
    }
    return postfix;
}

double ExpressionConverter::evaluatePostfix(string postfix) {
    DoubleStack st;
    for (int i = 0; i < (int)postfix.length(); i++) {
        char c = postfix[i];
        if (isdigit(c)) {
            st.push(c - '0');
        } else if (isalpha(c)) {
            double val;
            cout << "Enter numeric value for '" << c << "': ";
            cin >> val;
            st.push(val);
        } else if (isOperator(c)) {
            double val2 = st.pop();
            double val1 = st.pop();
            switch (c) {
                case '+': st.push(val1 + val2); break;
                case '-': st.push(val1 - val2); break;
                case '*': st.push(val1 * val2); break;
                case '/': st.push(val1 / val2); break;
                case '^': st.push(pow(val1, val2)); break;
            }
        }
    }
    return st.pop();
}

int main() {
    string prefix;
    cout << "Enter a Prefix Expression (e.g., *+23-51 or *+AB-CD): ";
    cin >> prefix;

    string infix = ExpressionConverter::prefixToInfix(prefix);
    cout << "1. Infix Expression   : " << infix << "\n";

    string postfix = ExpressionConverter::infixToPostfix(infix);
    cout << "2. Postfix Expression : " << postfix << "\n";

    double result = ExpressionConverter::evaluatePostfix(postfix);
    cout << "3. Evaluated Result   : " << result << "\n";

    return 0;
}
```

---

## Practical 7: Recursion (2×2 Sub-Box / 4×4 Sudoku Solver)

### Problem Statement
Design and implement a program for a **2×2 Sudoku Solver** using Recursive Backtracking.

### Algorithm
1. **Find Empty**: Locate next `0` cell; if none, return `true`.
2. **Backtrack**: Try numbers `1..4`; verify row, column, and $2 \times 2$ sub-box constraints (`isSafe`); recurse and undo (`grid[row][col] = 0`) on dead ends.

### C++ Implementation
```cpp
#include <iostream>
using namespace std;

#define N 4
#define BOX 2

class SudokuSolver {
    int grid[N][N];

    bool isSafe(int row, int col, int num);
    bool findEmpty(int &row, int &col);

public:
    void readGrid();
    bool solve();
    void printGrid();
};

bool SudokuSolver::isSafe(int row, int col, int num) {
    for (int i = 0; i < N; i++) {
        if (grid[row][i] == num || grid[i][col] == num)
            return false;
    }
    int startRow = row - row % BOX;
    int startCol = col - col % BOX;
    for (int i = 0; i < BOX; i++) {
        for (int j = 0; j < BOX; j++) {
            if (grid[startRow + i][startCol + j] == num)
                return false;
        }
    }
    return true;
}

bool SudokuSolver::findEmpty(int &row, int &col) {
    for (row = 0; row < N; row++) {
        for (col = 0; col < N; col++) {
            if (grid[row][col] == 0) return true;
        }
    }
    return false;
}

void SudokuSolver::readGrid() {
    cout << "Enter 4x4 Sudoku grid (use 0 for empty cells):\n";
    for (int i = 0; i < N; i++) {
        for (int j = 0; j < N; j++) {
            cin >> grid[i][j];
        }
    }
}

bool SudokuSolver::solve() {
    int row, col;
    if (!findEmpty(row, col)) return true;

    for (int num = 1; num <= N; num++) {
        if (isSafe(row, col, num)) {
            grid[row][col] = num;
            if (solve()) return true;
            grid[row][col] = 0;
        }
    }
    return false;
}

void SudokuSolver::printGrid() {
    cout << "\nSolved 4x4 (2x2 Box) Sudoku:\n";
    for (int i = 0; i < N; i++) {
        if (i % BOX == 0 && i != 0) cout << "---------\n";
        for (int j = 0; j < N; j++) {
            if (j % BOX == 0 && j != 0) cout << "| ";
            cout << grid[i][j] << " ";
        }
        cout << "\n";
    }
}

int main() {
    SudokuSolver solver;
    solver.readGrid();
    if (solver.solve()) {
        solver.printGrid();
    } else {
        cout << "No solution exists for this Sudoku.\n";
    }
    return 0;
}
```

---

## Practical 8: Circular Queue (Round Robin CPU Scheduling)

### Problem Statement
Implement **Round Robin CPU Scheduling** using a circular queue for the following processes:
- `P1 (AT=0, BT=5)`, `P2 (AT=1, BT=3)`, `P3 (AT=2, BT=1)`, `P4 (AT=3, BT=2)`, `P5 (AT=4, BT=3)`

### Algorithm
1. **Circular Queue**: Maintain `front`, `rear`, and modulo wrap-around `(rear + 1) % MAX_Q`.
2. **Round Robin**: Dequeue ready process, run for `exec = (tq < rem) ? tq : rem`, enqueue newly arrived processes up to `currentTime`, and re-enqueue current process if `rem > 0`.

### C++ Implementation
```cpp
#include <iostream>
#include <string>
using namespace std;

#define MAX_Q 50

struct Process {
    string name;
    int at, bt, rem, ct, tat, wt;
    bool inQueue;
};

class CircularQueue {
    int arr[MAX_Q];
    int front, rear;

public:
    CircularQueue();
    bool isEmpty();
    void enqueue(int val);
    int dequeue();
};

CircularQueue::CircularQueue() {
    front = rear = -1;
}

bool CircularQueue::isEmpty() {
    return front == -1;
}

void CircularQueue::enqueue(int val) {
    if ((rear + 1) % MAX_Q == front) return;
    if (front == -1) front = 0;
    rear = (rear + 1) % MAX_Q;
    arr[rear] = val;
}

int CircularQueue::dequeue() {
    if (isEmpty()) return -1;
    int val = arr[front];
    if (front == rear) front = rear = -1;
    else front = (front + 1) % MAX_Q;
    return val;
}

int main() {
    int n = 5, tq;
    Process p[5] = {
        {"P1", 0, 5, 5, 0, 0, 0, false},
        {"P2", 1, 3, 3, 0, 0, 0, false},
        {"P3", 2, 1, 1, 0, 0, 0, false},
        {"P4", 3, 2, 2, 0, 0, 0, false},
        {"P5", 4, 3, 3, 0, 0, 0, false}
    };

    cout << "Enter Time Quantum (e.g., 2): ";
    cin >> tq;

    CircularQueue cq;
    int time = 0, completed = 0;

    for (int i = 0; i < n; i++) {
        if (p[i].at <= time) {
            cq.enqueue(i);
            p[i].inQueue = true;
        }
    }

    cout << "\nGantt Chart: ";
    while (completed < n) {
        if (cq.isEmpty()) {
            time++;
            for (int i = 0; i < n; i++) {
                if (!p[i].inQueue && p[i].rem > 0 && p[i].at <= time) {
                    cq.enqueue(i);
                    p[i].inQueue = true;
                }
            }
            continue;
        }

        int idx = cq.dequeue();
        int exec = (tq < p[idx].rem) ? tq : p[idx].rem;
        cout << "| " << p[idx].name << " (" << time << "-" << time + exec << ") ";
        time += exec;
        p[idx].rem -= exec;

        for (int i = 0; i < n; i++) {
            if (!p[i].inQueue && p[i].rem > 0 && p[i].at <= time) {
                cq.enqueue(i);
                p[i].inQueue = true;
            }
        }

        if (p[idx].rem > 0) {
            cq.enqueue(idx);
        } else {
            p[idx].ct = time;
            p[idx].tat = p[idx].ct - p[idx].at;
            p[idx].wt = p[idx].tat - p[idx].bt;
            completed++;
        }
    }
    cout << "|\n\n";

    double totalTAT = 0, totalWT = 0;
    cout << "Proc\tAT\tBT\tCT\tTAT\tWT\n";
    cout << "--------------------------------------------\n";
    for (int i = 0; i < n; i++) {
        totalTAT += p[i].tat;
        totalWT += p[i].wt;
        cout << p[i].name << "\t" << p[i].at << "\t" << p[i].bt << "\t"
             << p[i].ct << "\t" << p[i].tat << "\t" << p[i].wt << "\n";
    }
    cout << "\nAverage Turnaround Time: " << totalTAT / n;
    cout << "\nAverage Waiting Time   : " << totalWT / n << "\n";
    return 0;
}
```

---

## Practical 9: Double Ended Queue (Shopping Mall Deque)

### Problem Statement
Design and implement a program for a double-ended queue and its operations for a shopping mall under:
- **a) Input Restricted Deque** (Insert Rear only; Delete Front & Rear)
- **b) Output Restricted Deque** (Insert Front & Rear; Delete Front only)

### C++ Implementation
```cpp
#include <iostream>
#include <string>
using namespace std;

#define MAX 10

class ShoppingDeque {
    string arr[MAX];
    int front, rear;

public:
    ShoppingDeque();
    bool isFull();
    bool isEmpty();
    void insertFront(string cust);
    void insertRear(string cust);
    void deleteFront();
    void deleteRear();
    void display();
};

ShoppingDeque::ShoppingDeque() {
    front = rear = -1;
}

bool ShoppingDeque::isFull() {
    return (front == 0 && rear == MAX - 1) || (front == rear + 1);
}

bool ShoppingDeque::isEmpty() {
    return front == -1;
}

void ShoppingDeque::insertFront(string cust) {
    if (isFull()) { cout << "Mall Lane Full!\n"; return; }
    if (isEmpty()) front = rear = 0;
    else front = (front - 1 + MAX) % MAX;
    arr[front] = cust;
    cout << cust << " added at FRONT (VIP/Priority).\n";
}

void ShoppingDeque::insertRear(string cust) {
    if (isFull()) { cout << "Mall Lane Full!\n"; return; }
    if (isEmpty()) front = rear = 0;
    else rear = (rear + 1) % MAX;
    arr[rear] = cust;
    cout << cust << " joined at REAR.\n";
}

void ShoppingDeque::deleteFront() {
    if (isEmpty()) { cout << "Mall Lane Empty!\n"; return; }
    cout << arr[front] << " billed and exited from FRONT.\n";
    if (front == rear) front = rear = -1;
    else front = (front + 1) % MAX;
}

void ShoppingDeque::deleteRear() {
    if (isEmpty()) { cout << "Mall Lane Empty!\n"; return; }
    cout << arr[rear] << " left queue from REAR.\n";
    if (front == rear) front = rear = -1;
    else rear = (rear - 1 + MAX) % MAX;
}

void ShoppingDeque::display() {
    if (isEmpty()) { cout << "Queue is empty.\n"; return; }
    cout << "Current Mall Queue: ";
    int i = front;
    while (true) {
        cout << "[" << arr[i] << "] ";
        if (i == rear) break;
        i = (i + 1) % MAX;
    }
    cout << "\n";
}

int main() {
    ShoppingDeque dq;
    int mode, ch;
    string name;

    cout << "Select Mall Deque Mode:\n1. Input Restricted Deque\n2. Output Restricted Deque\nMode: ";
    cin >> mode;

    while (true) {
        if (mode == 1) {
            cout << "\n1.Insert Rear 2.Delete Front 3.Delete Rear 4.Display 0.Exit\nChoice: ";
            cin >> ch;
            if (ch == 0) break;
            switch (ch) {
                case 1: cout << "Customer Name: "; cin >> name; dq.insertRear(name); break;
                case 2: dq.deleteFront(); break;
                case 3: dq.deleteRear(); break;
                case 4: dq.display(); break;
                default: cout << "Invalid!\n";
            }
        } else {
            cout << "\n1.Insert Front (VIP) 2.Insert Rear 3.Delete Front 4.Display 0.Exit\nChoice: ";
            cin >> ch;
            if (ch == 0) break;
            switch (ch) {
                case 1: cout << "VIP Customer Name: "; cin >> name; dq.insertFront(name); break;
                case 2: cout << "Customer Name: "; cin >> name; dq.insertRear(name); break;
                case 3: dq.deleteFront(); break;
                case 4: dq.display(); break;
                default: cout << "Invalid!\n";
            }
        }
    }
    return 0;
}
```

---

## Practical 10: Searching and Sorting (TY B.Tech Database — Zero STL)

### Problem Statement
Consider a student database of a TY B.Tech class (minimum 15 records) containing Roll No, Name, SGPA, Department:
- **a)** Roll No ascending using **Bubble Sort**
- **b)** Alphabetical by Name using **Insertion Sort**
- **c)** First 10 toppers using **Quick Sort**
- **d)** Search by SGPA (all matches) using **Linear Search**
- **e)** Search by Name (all matches) using **Binary Search (non-recursive)**
- **f)** Check if a student belongs to Computer Dept using **Fibonacci Search**

### C++ Implementation
```cpp
#include <iostream>
#include <string>
#include <cmath>
using namespace std;

struct Student {
    int roll;
    string name;
    float sgpa;
    string dept;
};

class StudentDatabase {
    Student s[30];
    int n;

    void swapStudents(Student &a, Student &b);
    int minVal(int a, int b);
    int partition(int low, int high);
    void quickSort(int low, int high);

public:
    StudentDatabase();
    void display(int limit = -1);
    void bubbleSortRoll();
    void insertionSortName();
    void topTenToppers();
    void linearSearchSGPA(float target);
    void binarySearchName(string target);
    void fibonacciSearchComputer();
};

StudentDatabase::StudentDatabase() {
    n = 15;
    Student init[15] = {
        {105, "Aarav",     9.12, "Computer"},
        {102, "Diya",      8.75, "IT"},
        {114, "Rohan",     9.45, "Computer"},
        {101, "Sneha",     8.90, "ENTC"},
        {110, "Kabir",     7.85, "Mechanical"},
        {108, "Ananya",    9.60, "Computer"},
        {115, "Vikram",    8.20, "Civil"},
        {103, "Meera",     9.12, "IT"},
        {112, "Arjun",     8.50, "Computer"},
        {106, "Priya",     9.30, "ENTC"},
        {109, "Siddharth", 7.95, "Mechanical"},
        {104, "Kavya",     9.75, "Computer"},
        {111, "Rohan",     8.40, "IT"},
        {113, "Neha",      9.05, "Computer"},
        {107, "Manish",    8.65, "Civil"}
    };
    for (int i = 0; i < n; i++) s[i] = init[i];
}

void StudentDatabase::swapStudents(Student &a, Student &b) {
    Student temp = a;
    a = b;
    b = temp;
}

int StudentDatabase::minVal(int a, int b) {
    return (a < b) ? a : b;
}

void StudentDatabase::display(int limit) {
    if (limit == -1 || limit > n) limit = n;
    cout << "\nRoll\tName\t\tSGPA\tDepartment\n";
    cout << "------------------------------------------------\n";
    for (int i = 0; i < limit; i++) {
        cout << s[i].roll << "\t" << s[i].name << "\t\t" << s[i].sgpa << "\t" << s[i].dept << "\n";
    }
}

void StudentDatabase::bubbleSortRoll() {
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (s[j].roll > s[j + 1].roll) swapStudents(s[j], s[j + 1]);
        }
    }
    cout << "\n[a] Sorted by Roll No (Bubble Sort):";
    display();
}

void StudentDatabase::insertionSortName() {
    for (int i = 1; i < n; i++) {
        Student key = s[i];
        int j = i - 1;
        while (j >= 0 && s[j].name > key.name) {
            s[j + 1] = s[j];
            j--;
        }
        s[j + 1] = key;
    }
    cout << "\n[b] Sorted Alphabetically (Insertion Sort):";
    display();
}

int StudentDatabase::partition(int low, int high) {
    float pivot = s[high].sgpa;
    int i = low - 1;
    for (int j = low; j < high; j++) {
        if (s[j].sgpa >= pivot) {
            i++;
            swapStudents(s[i], s[j]);
        }
    }
    swapStudents(s[i + 1], s[high]);
    return i + 1;
}

void StudentDatabase::quickSort(int low, int high) {
    if (low < high) {
        int pi = partition(low, high);
        quickSort(low, pi - 1);
        quickSort(pi + 1, high);
    }
}

void StudentDatabase::topTenToppers() {
    quickSort(0, n - 1);
    cout << "\n[c] Top 10 Toppers (Quick Sort):";
    display(10);
}

void StudentDatabase::linearSearchSGPA(float target) {
    bool found = false;
    cout << "\n[d] Students with SGPA " << target << ":\n";
    for (int i = 0; i < n; i++) {
        if (fabs(s[i].sgpa - target) < 0.001) {
            cout << s[i].roll << " | " << s[i].name << " | " << s[i].dept << "\n";
            found = true;
        }
    }
    if (!found) cout << "No student found with SGPA " << target << ".\n";
}

void StudentDatabase::binarySearchName(string target) {
    insertionSortName();
    int low = 0, high = n - 1, foundIdx = -1;

    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (s[mid].name == target) { foundIdx = mid; break; }
        else if (s[mid].name < target) low = mid + 1;
        else high = mid - 1;
    }

    if (foundIdx == -1) {
        cout << "Student '" << target << "' not found.\n";
        return;
    }

    int left = foundIdx, right = foundIdx;
    while (left > 0 && s[left - 1].name == target) left--;
    while (right < n - 1 && s[right + 1].name == target) right++;

    cout << "\n[e] Matching records for '" << target << "':\n";
    for (int i = left; i <= right; i++) {
        cout << s[i].roll << " | " << s[i].name << " | " << s[i].sgpa << " | " << s[i].dept << "\n";
    }
}

void StudentDatabase::fibonacciSearchComputer() {
    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < n - i - 1; j++)
            if (s[j].dept > s[j + 1].dept) swapStudents(s[j], s[j + 1]);

    string target = "Computer";
    int fibM2 = 0, fibM1 = 1, fibM = fibM2 + fibM1;
    while (fibM < n) {
        fibM2 = fibM1;
        fibM1 = fibM;
        fibM = fibM2 + fibM1;
    }

    int offset = -1, idx = -1;
    while (fibM > 1) {
        int i = minVal(offset + fibM2, n - 1);
        if (s[i].dept < target) {
            fibM = fibM1;
            fibM1 = fibM2;
            fibM2 = fibM - fibM1;
            offset = i;
        } else if (s[i].dept > target) {
            fibM = fibM2;
            fibM1 = fibM1 - fibM2;
            fibM2 = fibM - fibM1;
        } else {
            idx = i;
            break;
        }
    }
    if (idx == -1 && fibM1 && offset + 1 < n && s[offset + 1].dept == target) {
        idx = offset + 1;
    }

    cout << "\n[f] Fibonacci Search Result for 'Computer' Dept:\n";
    if (idx != -1) {
        cout << "Confirmed! Student found -> Roll: " << s[idx].roll << ", Name: " << s[idx].name << "\n";
    } else {
        cout << "No student belongs to Computer Department.\n";
    }
}

int main() {
    StudentDatabase db;
    int ch;
    float sgpa;
    string name;

    while (true) {
        cout << "\n1.Bubble(Roll) 2.Insertion(Name) 3.Quick(Top 10) 4.Linear(SGPA) 5.Binary(Name) 6.Fibonacci(Comp Dept) 0.Exit\nChoice: ";
        cin >> ch;
        if (ch == 0) break;
        switch (ch) {
            case 1: db.bubbleSortRoll(); break;
            case 2: db.insertionSortName(); break;
            case 3: db.topTenToppers(); break;
            case 4: cout << "Enter SGPA: "; cin >> sgpa; db.linearSearchSGPA(sgpa); break;
            case 5: cout << "Enter Name: "; cin >> name; db.binarySearchName(name); break;
            case 6: db.fibonacciSearchComputer(); break;
            default: cout << "Invalid choice!\n";
        }
    }
    return 0;
}
```

---

## Practical 11: Hashing (All 3 Collision Resolution Variants)

### (a) Linear Probing Without Replacement ($\text{hash}(key) = key \bmod 6$)
```cpp
#include <iostream>
#include <string>
using namespace std;

#define SIZE_A 6

struct Drink {
    int code = -1;
    string flavor = "EMPTY";
};

class LinearHashTable {
    Drink table[SIZE_A];

public:
    void insert(int code, string flavor);
    void display();
};

void LinearHashTable::insert(int code, string flavor) {
    int idx = code % SIZE_A;
    int start = idx;
    while (table[idx].code != -1) {
        idx = (idx + 1) % SIZE_A;
        if (idx == start) {
            cout << "Hash Table Full!\n";
            return;
        }
    }
    table[idx].code = code;
    table[idx].flavor = flavor;
}

void LinearHashTable::display() {
    cout << "\nIndex\tCode\tFlavor\n------------------------\n";
    for (int i = 0; i < SIZE_A; i++) {
        cout << i << "\t" << table[i].code << "\t" << table[i].flavor << "\n";
    }
}

int main() {
    LinearHashTable ht;
    int n, code;
    string flavor;
    cout << "Enter number of cold drink flavors (max 6): ";
    cin >> n;
    for (int i = 0; i < n; i++) {
        cout << "Enter Flavor Code (int) and Flavor Name: ";
        cin >> code >> flavor;
        ht.insert(code, flavor);
    }
    ht.display();
    return 0;
}
```

### (b) Separate Chaining Without Replacement ($\text{hash}(key) = key \bmod 20$)
```cpp
#include <iostream>
using namespace std;

#define SIZE_B 20

struct ChainNode {
    int marks;
    ChainNode* next;
    ChainNode(int m) : marks(m), next(nullptr) {}
};

class ChainingHashTable {
    ChainNode* table[SIZE_B];

public:
    ChainingHashTable();
    void insert(int key);
    void display();
};

ChainingHashTable::ChainingHashTable() {
    for (int i = 0; i < SIZE_B; i++) table[i] = nullptr;
}

void ChainingHashTable::insert(int key) {
    int idx = key % SIZE_B;
    ChainNode* newNode = new ChainNode(key);
    if (!table[idx]) {
        table[idx] = newNode;
    } else {
        ChainNode* temp = table[idx];
        while (temp->next) temp = temp->next;
        temp->next = newNode;
    }
}

void ChainingHashTable::display() {
    cout << "Hash Table (Separate Chaining mod 20):\n";
    for (int i = 0; i < SIZE_B; i++) {
        cout << "Bucket [" << i << "]: ";
        ChainNode* temp = table[i];
        while (temp) {
            cout << temp->marks << " -> ";
            temp = temp->next;
        }
        cout << "NULL\n";
    }
}

int main() {
    ChainingHashTable ht;
    int data[20] = {33, 56, 78, 12, 10, 67, 89, 99, 100, 23, 45, 71, 39, 62, 59, 90, 91, 20, 75, 66};
    for (int i = 0; i < 20; i++) ht.insert(data[i]);
    ht.display();
    return 0;
}
```

### (c) Quadratic Probing Without Replacement ($\text{hash}(key) = key \bmod 11$)
```cpp
#include <iostream>
using namespace std;

#define SIZE_C 11

class QuadraticHashTable {
    int table[SIZE_C];

public:
    QuadraticHashTable();
    void insert(int key);
    void display();
};

QuadraticHashTable::QuadraticHashTable() {
    for (int i = 0; i < SIZE_C; i++) table[i] = -1;
}

void QuadraticHashTable::insert(int key) {
    int h = key % SIZE_C;
    for (int i = 0; i < SIZE_C; i++) {
        int idx = (h + i * i) % SIZE_C;
        if (table[idx] == -1) {
            table[idx] = key;
            return;
        }
    }
    cout << "Could not insert " << key << " (Probe cycle limit reached).\n";
}

void QuadraticHashTable::display() {
    cout << "\nIndex\tNo. of Mangoes\n------------------------\n";
    for (int i = 0; i < SIZE_C; i++) {
        cout << i << "\t";
        if (table[i] == -1) cout << "EMPTY\n";
        else cout << table[i] << "\n";
    }
}

int main() {
    QuadraticHashTable ht;
    int mangoes[11] = {25, 15, 10, 5, 11, 19, 16, 36, 42, 28, 32};
    for (int k = 0; k < 11; k++) ht.insert(mangoes[k]);
    ht.display();
    return 0;
}
```

---

## Plug-and-Play Generalized Modular Add-On Functions (Zero-STL)

If the examiner asks for a variation during your practical (e.g., *"Add Linear Search by Name to the Linked List"*, *"Reverse the Linked List"*, *"Count Nodes"*, *"Reverse Traversal in DLL"*, or *"Search in Hash Table"*), copy the declaration into the class and paste the definition right below using `ClassName::`.

### 1. Singly Linked List Add-Ons (`SinglyLinkedList::`)
```cpp
// Add declarations inside class SinglyLinkedList:
// void linearSearchByName(string targetName);
// void reverseList();
// int countRecords();

void SinglyLinkedList::linearSearchByName(string targetName) {
    Node* temp = head;
    bool found = false;
    while (temp) {
        if (temp->name == targetName) {
            cout << "Match -> ID: " << temp->id << ", Name: " << temp->name << ", Value: " << temp->metric << "\n";
            found = true;
        }
        temp = temp->next;
    }
    if (!found) cout << "No record found with name '" << targetName << "'.\n";
}

void SinglyLinkedList::reverseList() {
    Node *prev = nullptr, *curr = head, *nextNode = nullptr;
    while (curr != nullptr) {
        nextNode = curr->next;
        curr->next = prev;
        prev = curr;
        curr = nextNode;
    }
    head = prev;
    cout << "Linked list reversed.\n";
}

int SinglyLinkedList::countRecords() {
    int cnt = 0;
    Node* temp = head;
    while (temp) {
        cnt++;
        temp = temp->next;
    }
    return cnt;
}
```

### 2. Array Manager Add-Ons (`ArrayManager::`)
```cpp
// Add declarations inside class ArrayManager:
// void linearSearchByField1(string target);
// void sortAscendingById();

void ArrayManager::linearSearchByField1(string target) {
    bool found = false;
    for (int i = 0; i < count; i++) {
        if (arr[i].field1 == target) {
            cout << "Match -> ID: " << arr[i].id << ", " << arr[i].field1 << ", " << arr[i].field2 << "\n";
            found = true;
        }
    }
    if (!found) cout << "No matching record found.\n";
}

void ArrayManager::sortAscendingById() {
    for (int i = 0; i < count - 1; i++) {
        for (int j = 0; j < count - i - 1; j++) {
            if (arr[j].id > arr[j + 1].id) {
                Record temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
    cout << "Records sorted by ID.\n";
}
```

### 3. Doubly Linked List Add-Ons (`DoublyLinkedList::`)
```cpp
// Add declarations inside class DoublyLinkedList:
// void displayReverse();
// bool linearSearchMarks(int target);

void DoublyLinkedList::displayReverse() {
    if (!head) { cout << "List is empty.\n"; return; }
    DNode* temp = head;
    while (temp->next) temp = temp->next;
    cout << "Reverse DLL: ";
    while (temp) {
        cout << temp->marks << " <-> ";
        temp = temp->prev;
    }
    cout << "NULL\n";
}

bool DoublyLinkedList::linearSearchMarks(int target) {
    DNode* temp = head;
    int pos = 1;
    while (temp) {
        if (temp->marks == target) {
            cout << "Marks " << target << " found at position " << pos << ".\n";
            return true;
        }
        temp = temp->next;
        pos++;
    }
    cout << "Marks " << target << " not found.\n";
    return false;
}
```

### 4. Hash Table Search Add-On (`LinearHashTable::`)
```cpp
// Add declaration inside class LinearHashTable:
// void search(int code);

void LinearHashTable::search(int code) {
    int idx = code % SIZE_A;
    int start = idx;
    while (table[idx].code != -1) {
        if (table[idx].code == code) {
            cout << "Found at index " << idx << ": " << table[idx].flavor << "\n";
            return;
        }
        idx = (idx + 1) % SIZE_A;
        if (idx == start) break;
    }
    cout << "Code " << code << " not found in hash table.\n";
}
```