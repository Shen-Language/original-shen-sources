(datatype lazylist

    X : (A * (A --> A) * (A --> boolean));
    ======================================
    X : (lazylist A);)    

(define delay
   {(lazylist A) --> (lazylist A)}
   (@p X F E) -> (if (not (E X)) 
                     (@p (F X) F E) 
                     (error "lazylist exhausted!~%")))

(define force
    {(lazylist A) --> A}
     (@p X F E) -> X)

(define end?
    {(lazylist A) --> boolean}
     (@p X _ E) -> (E X))

