(set *out* "shen-to-tcl.txt")
(set *in* "tcl-to-shen.txt")

(define shen->tcl
  String -> (let Home (value *home-directory*)
                 NewHome (set *home-directory* "")
                 Sink   (open (value *out*) out)
                 Write  (pr (cn String " eot") Sink)
                 Close  (close Sink)
                 ReHome (set *home-directory* Home)
                 String)                 where (ready?)
  String -> (shen->tcl String))
  
(define ready?
  -> (empty? (read-file (value *out*))))                 
  
(define tcl->shen
  -> (tcl->shen-loop (tcl->shen-no-hang)))
  
(define tcl->shen-loop
  skip -> (tcl->shen-loop (tcl->shen-no-hang))
  X    -> (eval X))  
  
(define tcl->shen-no-hang
  -> (let Command  (strip-eot (read-file (value *in*)))
              (if (empty? Command)
                  skip
                  (let Flush (flush)
                       Command))))
                       
(define flush
  -> (let Sink  (open (value *in*) out)
          Write (pr "" Sink)
          (close Sink)))
          
(define event-loop
  -> (event-loop-help (tcl->shen)))
  
(define event-loop-help 
  _       -> (event-loop-help (tcl->shen)))
         
(define strip-eot
  [X eot] -> X
  _ -> [])