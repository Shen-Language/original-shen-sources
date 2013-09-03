(DEFUN exec.read-stream-as-string (Stream)
      "A sample function that reads string from a stream"
      (LABELS ((rec (Acc)
                 (LET ((C (READ-CHAR Stream NIL NIL)))
                   (IF C
                       (rec (CONCATENATE 'STRING Acc (STRING C)))
                       Acc))))
        (rec "")))

    (DEFUN exec (Program)
      (LET* ((P (SB-EXT:RUN-PROGRAM Program
                                    NIL
                                    :SEARCH T
                                    :WAIT NIL
                                    :INPUT NIL
                                    :OUTPUT :STREAM))
             (Ret (exec.read-stream-as-string (SB-EXT:PROCESS-OUTPUT P))))
        (SB-EXT:PROCESS-WAIT P)
        (SB-EXT:PROCESS-CLOSE P)
        Ret))

   
         
  
