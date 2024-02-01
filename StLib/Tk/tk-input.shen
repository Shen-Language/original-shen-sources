(define my-tk-input+
  Type -> (let Read (tk-read)
               Check (shen.typecheck Read Type)
               (if (= Check false)
                   (error "~R is not of type ~A~%" Read Type)
                   (eval Read))))

(define tk-input
  -> (eval (tk-read)))
  
(define tk-read
  -> (tk-read-loop (tcl->shen)))
  
(define tk-read-loop
  skip -> (tk-read-loop (tcl->shen-no-hang))
  X    -> X)  