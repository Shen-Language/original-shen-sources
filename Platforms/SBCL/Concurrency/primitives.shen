(package concurrency [! @. proc-> end state <-proc <-proc! terminated? wait cores p-and p-or processes
                      thread terminate message-> process]

  (EVAL (READ-FROM-STRING "(DEFUN thread (Lazy) (SB-THREAD:MAKE-THREAD Lazy))"))
  (EVAL (READ-FROM-STRING "(DEFUN terminate (Thread) 
                                  (trap-error (SB-THREAD:TERMINATE-THREAD Thread)
                                              'concurrency.no-terminate))"))
  (define no-terminate
    _ -> (error "this thread has already terminated~%"))
                                                
  (EVAL (READ-FROM-STRING "(DEFUN wait (N) (SLEEP N) N)"))  
  (MAPC COMPILE [thread terminate wait])
  
  (set *processes* [])
  (set *process-number* 0)

  (defmacro @.-macro
      [@. P Body] -> (protect [let Vector [absvector 6]
                                   PrintF [address-> Vector 0 print-process]
                                   Result [address-> Vector 1 [fail]]
                                   Local [address-> Vector 2 [fail]]
                                   P [address-> Vector 3 Vector]
                                   ProcessNumber [address-> Vector 5 [process-number]]  
                                   Processes [update-process-list Vector]                  
                                   Thread [address-> Vector 4 
                                            [thread [freeze [address-> Vector 1 Body]]]]
                                   Vector]))
                             
  (defmacro proc->-macro
     [proc-> Body] -> [@. (gensym (protect P)) Body])
     
  (defmacro <-proc-macro
     [<-proc Process] -> [<-proc 0.01 Process])

  (datatype process
       
       P : (A ! B) >> Body : B;
       _________________________________
       (let Vector (absvector 6)
            PrintF (address-> Vector 0 print-process)
            Result (address-> Vector 1 (fail))
            Local (address-> Vector 2 (fail))
            P (address-> Vector 3 Vector)
            ProcessNumber (address-> Vector 5 (process-number))  
            Processes (update-process-list Vector)  
            Thread (address-> Vector 4 
                              (thread (freeze (address-> Vector 1 Body))))
            Vector) : (A ! B);)
            
   (define process-number
     -> (set *process-number* (+ 1 (value *process-number*))))
              
  \\P : (A ! B) = P receives messages of type A 
   \\             and if P terminates with a result then the result is of type B          
       
  (declare message-> [A --> [[A ! B] --> [A ! B]]])
  (declare end [[A ! B] --> [A ! B]])
  (declare <-proc! [[A ! B] --> B]) 
  (declare state [[A ! B] --> A])
  (declare <-proc [number --> [[A ! B] --> B]]) 
  (declare terminated? [[A ! B] --> boolean])
  (declare wait [number --> number])
  (declare cores [--> number])
     
  (define cores
    -> (trap-error (value *cores*) (/. E 1)))    
                    
   (define print-process
     Process -> (make-string "c#16;process ~A: s = ~S; r = ~Sc#17;" 
                         (<-address Process 5) (<-address Process 2) (<-address Process 1)))          

   (define state
      Process -> (trap-error (<-vector Process 2)
                             (/. E (error "process has no given local state~%"))))

   (define end 
     Process -> (trap-error (do (terminate (<-address Process 4)) Process) (/. E Process)))
     
   (define message->
      Message Process -> (address-> Process 2 Message))

   (define <-proc!
     Process -> (trap-error (<-vector Process 1) 
                            (/. E (error "process has not terminated with a result~%"))))
                            
   (define <-proc
      Delay Process -> (<-vector Process 1)   where (terminated? Process)
      Delay Process -> (<-proc (wait Delay) Process)) 
      
   (define terminated?
     Process -> (trap-error (do (<-vector Process 1) true) (/. E false)))   
     
   (define processes
      -> (value *processes*)) 
      
   (define update-process-list
     Process -> (set *processes* [Process | (value *processes*)]))      )
       