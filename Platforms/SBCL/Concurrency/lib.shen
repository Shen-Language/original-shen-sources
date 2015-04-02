(package concurrency (append (external concurrency) [p-map state?])

(define p-and*
      {(lazy boolean) --> (lazy boolean) --> boolean}
       P Q -> (let P* (proc-> (thaw P))
                   Q* (proc-> (thaw Q))
                   (loop-and P* Q*)))
    
(define loop-and
      {(A ! boolean) --> (A ! boolean) --> boolean}
      P* Q* -> (do (end Q*) false)    where (and (terminated? P*) (not (<-proc! P*)))
      P* Q* -> (do (end P*) false)    where (and (terminated? Q*) (not (<-proc! Q*)))
      P* Q* -> true                   where (and (terminated? P*) 
                                                 (terminated? Q*)
                                                 (<-proc! P*)
                                                 (<-proc! Q*))
      P* Q* -> (loop-and P* Q*))
                                                  
(define p-or*
      {(lazy boolean) --> (lazy boolean) --> boolean}
       P Q -> (let P* (proc-> (thaw P))
                   Q* (proc-> (thaw Q))
                   (loop-or P* Q*)))

(define loop-or
  {(A ! boolean) --> (A ! boolean) --> boolean}
   P* Q* -> (do (end Q*) true)    where (and (terminated? P*) (<-proc! P*))
   P* Q* -> (do (end P*) true)    where (and (terminated? Q*) (<-proc! Q*))
   P* Q* -> false                 where (and (terminated? P*) 
                                             (terminated? Q*)
                                             (not (<-proc! P*))
                                             (not (<-proc! Q*)))
   P* Q* -> (loop-or P* Q*))

(define state?
  {(A ! B) --> boolean}
   Process -> (trap-error (do (state Process) true) (/. E false))) 

(define p-map
  {(A --> B) --> (list A) --> (list (C ! B))}
   _ [] -> []
   F [X | Y] -> [(proc-> (F X)) | (p-map F Y)]) 

(define p-cases*-h
   {(list ((lazy boolean) * (lazy A))) --> A}
    List -> (p-cases*-proc (map (function begintest) List)))
    
(define begintest
   {((lazy boolean) * (lazy A)) --> ((B ! boolean) * (lazy A))}
     (@p LB LA) -> (@p (proc-> (thaw LB)) LA))  
  
(define p-cases*-proc
  {(list ((B ! boolean) * (lazy A))) --> A}
   List -> (p-cases*-proc-h List List))
   
(define p-cases*-proc-h
  {(list ((B ! boolean) * (lazy A))) --> (list ((B ! boolean) * (lazy A))) --> A}
  [] [] -> (error "p-case* failure~%")
  [] List -> (p-cases*-proc-h List List)
  [(@p Process LA) | _] _ -> (thaw LA)  							where (and (terminated? Process) (<-proc! Process))
  [(@p Process LA) | Cases] List -> (p-cases*-proc-h Cases (remove (@p Process LA) List))     	where (terminated? Process)
  [_ | Cases] List -> (p-cases*-proc-h Cases List)) 

(define p-cases-h
   {(list ((lazy boolean) * (lazy A))) --> A}
    List -> (p-cases-proc (map (function begintest) List)))

(define p-cases-proc
  {(list ((B ! boolean) * (lazy A))) --> A}
  [] -> (error "p-case failure~%")
  [(@p Process LA) | _] -> (thaw LA)  where (and (terminated? Process) (<-proc! Process))
  [(@p Process _) | Cases] -> (p-cases-proc Cases) where (terminated? Process)
  Cases -> (p-cases-proc Cases))  )  


