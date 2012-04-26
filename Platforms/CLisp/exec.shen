(package exec- [exec]

	(define exec
  		Expr -> (exec-h (value *implementation*) (value *os*) Expr))

	(define exec-h
  		"CLisp" "Windows 7" Expr -> (let File (write-to-file "tmp.bat" Expr)
                 		                  Exec (RUN-PROGRAM File)
                   		                Delete (DELETE-FILE File)
                     		              true)) )
  