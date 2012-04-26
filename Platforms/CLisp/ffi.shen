(package ffi- [ffi call-ffi]
  
   (define ffi 
      Language OutSpec InSpec -> (push [Language OutSpec InSpec] *ffi*)) 

   (define push 
      X Y -> (set Y [X | (trap-error (value Y) (/. E []))])) 
      
   (defmacro call-ffi-macro 
     [call-ffi Foreign-Language Code] 
      -> (let Spec (assoc Foreign-Language (value *ffi*)) 
              (if (empty? Spec) 
                  (error "we don't know how to talk to ~A~%"  Foreign-Language) 
                  (process-ffi-call Spec Code))))
                  
   (define process-ffi-call 
     [_ (@p SyntaxOutF SendF) (@p SyntaxInF ReceiveF)] Code 
      -> [SyntaxInF [ReceiveF [SendF [SyntaxOutF (quote Code)]]]])
      
   (define quote 
     [X | Y] -> [cons (quote X) (quote Y)] 
     X -> X)    )
     
(package tcl/tk- [talk listen tcl/tk make! | (external ffi-)]

  (ffi tcl/tk (@p shen->tcl/tk talk) (@p tcl/tk->shen listen))
  
  (define shen->tcl/tk
    [make! Widget Class | Slots] 
     -> (@s (make-string "~A ~A; flush stdout;" Class Widget) (process-make! Widget Slots))
    [pack! Widget | Slots] -> (make-string "pack ~A; flush stdout;" Widget))
     
  (define process-make!
    _ [] -> ""
    Widget [Attribute Value | Slots] 
      -> (let String (make-string "~A configure ~A {puts {@~A}; flush stdout};" 
                                   Widget Attribute Value)
             (@s String (process-make! Widget Slots))))
             
   (define talk
     String -> (let Stream (value *tcl/tk-stream*)
                    Print (pr String Stream)
                    Stream)) 
    
   (define create-tcl-tk-stream 
      -> (let String (make-string "(RUN-PROGRAM ~S :ARGUMENTS '(c#34;-namec#34; c#34;rootc#34;) :INPUT :STREAM :OUTPUT :STREAM)" 
                                  (value *tk-prog*))
            (EVAL (READ-FROM-STRING String))))
     
   (set *tk-prog* "C:/TCL/BIN/WISH85.EXE") 
   
   (set *tcl/tk-stream* (create-tcl-tk-stream))  

   (define listen 
     Stream -> (listen-loop (get-time run) 
                            (value *timeout*) 
                            (read-stream-if-you-can Stream) 
                            Stream))
                            
   (set *timeout* 1)                         
                            
   (define read-stream-if-you-can
     Stream -> (if (talking? Stream) (read-stream-string Stream) false))                        
     
   (define talking?
     Stream -> (= (LISTEN Stream) T))  
     
   (define listen-loop
     Start Timeout _ _ -> ""   where (> (- (get-time run) Start) Timeout)
     Start Timeout false Stream -> (listen-loop Start Timeout (read-stream-if-you-can Stream) Stream)
     _ _ String _ -> String)
     
   (define read-stream-string 
     Stream -> (let Char (READ-CHAR-NO-HANG Stream [] [])
                    (if (= Char [])
                        ""
                        (@s (FORMAT [] "~C" Char) (read-stream-string Stream))))) 
                        
   (define tcl/tk->shen
     S -> S)                     )
