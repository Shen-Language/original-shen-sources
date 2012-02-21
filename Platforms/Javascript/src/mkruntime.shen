(load "translator.shen")

(set internal-funcs [vector open read-byte close value absvector str tlstr
                     empty? n->string write-byte])

(define op-name
  S -> (intern (cn "shen-" (cn (str S) "-js"))) 
       where (element? S (value internal-funcs))
  S -> S)

(define op-func-name
  S -> S where (shen-sysfunc? S)
  S -> (intern (cn "shen-" (str S))))

(define mk-op-defs-n
  _ [] Acc -> Acc
  Args [D | Defs] Acc -> (let F (op-func-name D)
                              N (op-name D)
                              K (js-from-kl [defun F Args [N | Args]])
                           (mk-op-defs-n Args
                                         Defs
                                         (make-string "~A~A~%" Acc K))))

(define mk-op-defs
  [] Acc -> Acc
  [[A | Ops] | R] Acc -> (mk-op-defs R (mk-op-defs-n A Ops Acc)))

(define mk-op-defs-to-file
  Filename -> (let S (mk-op-defs (value js-int-funcs) "")
                   F (open file Filename out)
                (do (pr S F)
                    (close F))))

\*(track js-from-kl)*\
(set js-skip-internals false)
(mk-op-defs-to-file "runtime-primitives.js")
(set js-skip-internals true)
