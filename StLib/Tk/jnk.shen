(define event-loop
  -> (if (= (arity thread) -1)
         (event-loop-h (tcl->shen))
         (thread (event-loop-h (tcl->shen)))))
  
(define event-loop-h
  _ -> (event-loop-h (tcl->shen)))
  
(define wait
  -> (let L (language)
          (cases (= L "Common Lisp") ((foreign (protect SLEEP)) 0.01) 
                 true                skip)))       