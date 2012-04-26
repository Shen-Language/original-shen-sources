(define rat 
  M N -> (let Vector (absvector 3) 
              TagVector (address-> Vector 0 rational-number) 
              Vector+M (address-> TagVector 1 M) 
              Vector+N (address-> Vector+M 2 N) 
              Vector+N)) 

(define rational-number 
  Vector -> (make-string "~A/~A" (<-address Vector 1) (<-address Vector 2))) 