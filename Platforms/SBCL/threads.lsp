(DEFUN thread (Process) (SB-THREAD:MAKE-THREAD Process))

(DEFUN terminate (Thread) (SB-THREAD:TERMINATE-THREAD Thread))

  