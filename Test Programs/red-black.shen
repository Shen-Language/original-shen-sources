(datatype tree-node

    Key : number; Val : B;
    ======================
    [Key Val] : tree-node;)

(datatype color

    if (element? Color [red black])
    _______________________________
    Color : color;)

(datatype tree

    if (empty? Tree)
    ________________
    Tree : tree;

    Color : color; LTree : tree; TreeNode : tree-node; RTree : tree;
    ================================================================
    [Color LTree TreeNode RTree] : tree;)

(define node-key
    {tree-node --> number}
    [Key Val] -> Key)

(define make-tree-black
    {tree --> tree}
    [Color A X B] -> [black A X B])

(define member
    {tree-node --> tree --> boolean}
    X [] -> false
    X [Color A Y B] -> (cases (< (node-key X) (node-key Y)) (member X A)
                              (< (node-key Y) (node-key X))  (member X B)
                              true true))

(define balance
    {tree --> tree}
    [black [red [red A X B] Y C] Z D] -> [red [black A X B] Y [black C Z D]]
    [black [red A X [red B Y C]] Z D] -> [red [black A X B] Y [black C Z D]]
    [black A X [red [red B Y C] Z D]] -> [red [black A X B] Y [black C Z D]]
    [black A X [red B Y [red C Z D]]] -> [red [black A X B] Y [black C Z D]]
    S -> S)

(define insert-
    {tree-node --> tree --> tree}
    X [] -> [red [] X []]
    X [Color A Y B] -> (cases (< (node-key X) (node-key Y)) (balance [Color (insert- X A) Y B])
                              (< (node-key Y) (node-key X)) (balance [Color A Y (insert- X B)])
                              true [Color A Y B]))

(define insert
  {tree-node --> tree --> tree}
  X S -> (make-tree-black (insert- X S)))