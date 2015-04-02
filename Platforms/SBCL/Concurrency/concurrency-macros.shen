(package concurrency (append (external concurrency) [p-and p-or p-let p-cases* p-cases])

   (defmacro p-and-macro
     [p-and P Q] -> [p-and* [freeze P] [freeze Q]])
    
    (defmacro p-or-macro
     [p-or P Q] -> [p-or* [freeze P] [freeze Q]])      

    (defmacro p-let-macro
      [p-let | Rest] -> [let | (p-let-h Rest [])])

    (define p-let-h
      [Var Code | Rest] Acc -> (if (serial? Acc Code)
                                   [Var [proc-> Code] | (p-let-h Rest [Var | Acc])]
                                   skip)
      [Code] Acc -> [(ask-procedures Code Acc)])
      
    (define serial?
      [] _ -> true
      [V | Vs] Code -> (if (= (occurrences V Code) 0)
                           (serial? Vs Code)
                           (error "non-concurrent local assignment: ~A occurs in ~R" V Code)))

    (define ask-procedures
      Code [] -> Code
      Code [V | Vs] -> (ask-procedures (shen.ebr [<-proc V] V Code) Vs))
      
    (defmacro p-case*-macro 
      [p-cases* | Cases] -> [p-cases*-h (process-cases Cases)])
      
    (define process-cases
      [] -> []
      [Test Result | Cases] -> [cons [@p [freeze Test] [freeze Result]]
                                     (process-cases Cases)])

    (defmacro p-case-macro 
      [p-cases | Cases] -> [p-cases-h (process-cases Cases)]))
                                     
                                      
