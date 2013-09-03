(package process [proc-> <-proc process process-number terminate-process running? process]

(set *pcounter* 0)

(defmacro proc-macro
  [proc-> X] -> (protect [let V [absvector 4]
                              V0 [address-> V 0 display-process]
                              V1 [address-> V0 1 [inc *pcounter*]]
                              V2 [address-> V1 2 [fail]]
                              V3 [address-> V2 3 [thread [freeze [address-> V2 2 X]]]]
                              V3]))
                  
(define inc
  Global -> (set Global (+ 1 (value Global))))                  
                  
(define display-process
  Process -> (@s "c#16;" "process "  (str (process-number Process)) "c#17;"))
  
(define process-number
  Process -> (<-address Process 1))                   
                  
(define <-proc
  Process -> (trap-error (<-vector Process 2) (/. E (error "process has not terminated")))) 
  
(define running?
  Process -> (trap-error (do (<-proc Process) false) (/. E true
)))
  
(define terminate-process
  Process -> (terminate (<-address Process 3))) 
  
(datatype process

  \\ gazooks!!
  X : A;
  ________________________________________________________________
  (let V (absvector 4)
       V0 (address-> V 0 display-process)
       V1 (address-> V0 1 (inc *pcounter*))
       V2 (address-> V1 2 (fail))
       V3 (address-> V2 3 
                  (thread (freeze (address-> V2 2 X))))
       V3) : (process A);)
                  
(declare running? [[process A] --> boolean])
(declare process-number [[process A] --> number])
(declare terminate-process [[process A] --> [list B]])
(declare <-proc [[process A] --> A])  )                                   
                  
                    