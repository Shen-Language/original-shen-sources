\* Copyright 2012 Ramil Farkhshatov

js-from-kl translator is free software: you can redistribute it and/or modify
it under the terms of the GNU General Public License as published by the Free
Software Foundation, either version 3 of the License, or (at your option) any
later version.

js-from-kl translator is distributed in the hope that it will 
be useful, but WITHOUT ANY WARRANTY; without even the implied 
warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
See the GNU General Public License for more details.

You should have received a copy of the GNU General Public License
along with this application.
If not, see <http://www.gnu.org/licenses/>.  *\

(package js- [js-from-kl js-from-kl-expr js-dump-to-file]

(define str-js-from-shen*
  "" Acc -> Acc
  (@s "-" S) Acc -> (str-js-from-shen* S (cn Acc "_"))
  (@s "_" S) Acc -> (str-js-from-shen* S (cn Acc "$_"))
  (@s "$" S) Acc -> (str-js-from-shen* S (cn Acc "$$"))
  (@s "'" S) Acc -> (str-js-from-shen* S (cn Acc "$quote$"))
  (@s "`" S) Acc -> (str-js-from-shen* S (cn Acc "$bquote$"))
  (@s "/" S) Acc -> (str-js-from-shen* S (cn Acc "$slash$"))
  (@s "*" S) Acc -> (str-js-from-shen* S (cn Acc "$asterisk$"))
  (@s "+" S) Acc -> (str-js-from-shen* S (cn Acc "$plus$"))
  (@s "%" S) Acc -> (str-js-from-shen* S (cn Acc "$percent$"))
  (@s "=" S) Acc -> (str-js-from-shen* S (cn Acc "$eq$"))
  (@s "?" S) Acc -> (str-js-from-shen* S (cn Acc "$question$"))
  (@s "!" S) Acc -> (str-js-from-shen* S (cn Acc "$excl$"))
  (@s ">" S) Acc -> (str-js-from-shen* S (cn Acc "$gt$"))
  (@s "<" S) Acc -> (str-js-from-shen* S (cn Acc "$lt$"))
  (@s "." S) Acc -> (str-js-from-shen* S (cn Acc "$dot$"))
  (@s "|" S) Acc -> (str-js-from-shen* S (cn Acc "$bar$"))
  (@s "#" S) Acc -> (str-js-from-shen* S (cn Acc "$sharp$"))
  (@s "~" S) Acc -> (str-js-from-shen* S (cn Acc "$tilde$"))
  (@s ":" S) Acc -> (str-js-from-shen* S (cn Acc "$colon$"))
  (@s ";" S) Acc -> (str-js-from-shen* S (cn Acc "$sc$"))
  (@s "@" S) Acc -> (str-js-from-shen* S (cn Acc "$at$"))
  (@s "&" S) Acc -> (str-js-from-shen* S (cn Acc "$amp$"))
  (@s "{" S) Acc -> (str-js-from-shen* S (cn Acc "$cbraceopen$"))
  (@s "}" S) Acc -> (str-js-from-shen* S (cn Acc "$cbraceclose$"))
  (@s C S) Acc -> (str-js-from-shen* S (cn Acc C)))

(define str-js-from-shen
  X -> (cn "shen_" X) where (element? X ["return" "new" "delete" "function"
                                         "while" "for" "var" "if" "do" "in"
                                         "super"])
  X -> (str-js-from-shen* X ""))

(define sym-js-from-shen
  X -> (intern (str-js-from-shen (str X))))

(set js-backslash 92)
(set js-dquote 34)

(define esc-string
  "" Acc -> Acc
  (@s C S) Acc -> (let P (n->string (value js-backslash))
                    (esc-string S (make-string "~A~A~A" Acc P C)))
                  where (or (= (shen-unit-string->byte C)
                               (value js-backslash))
                            (= (shen-unit-string->byte C) (value js-dquote)))
  (@s C S) Acc -> (esc-string S (cn Acc "\\x0a"))
                  where (= (shen-unit-string->byte C) 10)
  (@s C S) Acc -> (esc-string S (cn Acc "\\x0d"))
                  where (= (shen-unit-string->byte C) 13)
  (@s C S) Acc -> (esc-string S (cn Acc C)))

(set js-int-funcs [[[X] | [hd tl not thaw string? number? symbol? cons?
                           vector? absvector? value intern vector
                           read-byte close absvector str tlstr n->string
                           empty?]]
                   [[X Y] | [+ - * / and or = > >= < <= cons set <-address
                             cn pos @p write-byte]]
                   [[X Y Z] | [address-> open]]])

(set shen-js-rename-sym [load print eval read readline @p write putstr])

(define js-int-func*?
  X [] -> false
  X [[_ | Syms] | R] -> (or (element? X Syms) (js-int-func*? X R)))

(define js-int-func?
  X -> (js-int-func*? X (value js-int-funcs)))

(define cut-shen-prefix
  (@s "shen-" S) -> S
  (@s "shen_" S) -> S
  S -> S)

(set shen-nonfunc-symbol [if cond defun type lambda let freeze and or in out
                          true false where define declare])

(define func-name
  X Env -> (intern (cn "shen_" (cut-shen-prefix (str-js-from-shen (str X)))))
           where (and (not (element? X Env))
                      (not (element? X (value shen-nonfunc-symbol)))
                      (or (element? X (value shen-js-rename-sym))
                          (js-int-func? X)
                          (shen-sysfunc? X)
                          (value shen-*installing-kl*)))
  X _ -> (sym-js-from-shen X) where (symbol? X)
  X _ -> X)

(define esc-obj
  X _ -> (make-string "\"~A\"" (esc-string X "")) where (string? X)
  X Env -> (func-name X Env) where (shen-sysfunc? X)
  X _ -> X)

(define str-join*
  [] S R -> R
  [X | L] S "" -> (str-join* L S X)
  [X | L] S R -> (str-join* L S (make-string "~A~A~A" R S X)))

(define str-join
  X S -> (str-join* X S ""))

(define arg-list
  X -> (str-join X ", "))

(define tail-call-ret
  X -> (make-string "new Shen_tco_obj(function() {return ~A;})" X))

(define tail-call
  X -> (make-string "shen_tail_call(function() {return ~A;})" X))

(define emit-funcall
  F Args false -> (make-string "~A(~A)" F (arg-list Args))
  F Args true -> (tail-call-ret (emit-funcall F Args false)))

(define get-func-obj
  X Env true -> (make-string "shen_get_fn_js(~A)" (get-func-obj X Env false))
  X Env false -> (func-name X Env) where (symbol? X)
  X _ false -> X)

(define unwind-funcall
  F Env Var? [] true -> (make-string "~A()" (get-func-obj F Env Var?))
  F Env Var? [] false -> (make-string "shen_tail_call(~A)"
                                      (get-func-obj F Env Var?))
  F Env Var? [X] true -> (make-string "(~A(~A))" (get-func-obj F Env Var?) X)
  F Env Var? [X] false -> (let F (get-func-obj F Env Var?)
                            (make-string "shen_tail_call(~A, ~A)" F X))
  F Env Var? [X | A] Tail? -> (let S "shen_tail_call(~A, ~A)"
                                   F (get-func-obj F Env Var?)
                                (unwind-funcall (make-string S F X)
                                                Env
                                                false
                                                A
                                                Tail?)))

(define tail-call-expr
  Code Env -> (js-from-kl-expr Code Env false))

(define emit-let
  Body Env Let-env Tail?
  -> (let A (map (/. X (sym-js-from-shen (head X))) Let-env)
          B (map (/. X (tail-call-expr (tail X) Env)) Let-env)
          Fmt (if Tail?
                  "((function(~A) {return ~A;})(~A))~%"
                  "shen_tail_call((function(~A) {return ~A;}), ~A)~%")
          (make-string Fmt
                       (arg-list A)
                       (tail-call-ret (js-from-kl-expr Body Env Tail?))
                       (arg-list B))))

(define cond-case
  C Env -> (tail-call-expr C Env))

(define emit-cond*
  [] Env Tail? -> (error "cond failure: no default branch")
  [[true E] | Cases] Env Tail? -> (js-from-kl-expr E Env Tail?)
  [[C E] | Cases] Env Tail? -> (make-string "((~A) ? ~A : ~A)"
                                            (cond-case C Env)
                                            (js-from-kl-expr E Env Tail?)
                                            (emit-cond* Cases
                                                        Env
                                                        Tail?)))

(define emit-cond
  Cases Env Tail? -> (emit-cond* Cases Env Tail?))

(define emit-lambda
  Arg Body -> (let A (sym-js-from-shen Arg)
                   N (gensym lambda)
                   S "(function ~A(~A) {return (~A == undefined) ? ~A : ~A;})"
                   R (tail-call-ret Body)
                (make-string S N A A N R)))

(define emit-trap-error
  X E EF Env false -> (let Evar (sym-js-from-shen E)
                           S (make-string "function() {return ~A;}"
                                          (js-from-kl-expr X Env false))
                           EX (make-string
                                "function(~A) {return ~A;}"
                                Evar
                                (js-from-kl-expr EF [E | Env] false))
                        (make-string "trap_error_js(~A, ~A)" S EX))
  X E EF Env true -> (tail-call-ret (emit-trap-error X E EF Env false)))

(define emit-func-ret
  F X Env Tail? -> (let Args (map (/. X (js-from-kl-expr X Env false)) X)
                     (unwind-funcall F Env false Args Tail?)))

(define emit-empty
  X Env -> (emit-func-ret shen-empty?-js [X] Env true))

(define predicate-op
  number? _ X _ -> true where (number? X)
  string? _ X _ -> true where (string? X)
  boolean? _ true _ -> true
  boolean? _ false _ -> true
  boolean? X Env _ -> (make-string "~A(~A)"
                                   (sym-js-from-shen shen-boolean?-js)
                                   (js-from-kl-expr X Env false))
  string? X Env _ -> (make-string "(typeof(~A) == 'string')"
                                  (js-from-kl-expr X Env false))
  number? X Env _ -> (make-string "(typeof(~A) == 'number')"
                                  (js-from-kl-expr X Env false))
  symbol? X Env _ -> (make-string "shen_is_type_js(~A, ~A)"
                                  (js-from-kl-expr X Env false)
                                  "shen_type_symbol")
  cons? X Env _ -> (make-string "shen_is_type_js(~A, ~A)"
                                (js-from-kl-expr X Env false)
                                "shen_type_cons")
  tuple? X Env _ -> (make-string "shen_is_type_js(~A, ~A)"
                                 (js-from-kl-expr X Env false)
                                 "shen_tuple")
  vector? X Env _ -> (make-string "~A(~A)"
                                  (sym-js-from-shen shen-vector?-js)
                                  (js-from-kl-expr X Env false))
  empty? X Env _ -> (emit-empty X Env)
  absvector? X Env _ -> (make-string "~A(~A)"
                                     (sym-js-from-shen shen-absvector?-js)
                                     (js-from-kl-expr X Env false))
  _ _ _ _ -> (fail))

(define math-op
  + [X Y] _ _ -> (+ X Y) where (and (number? X) (number? Y))
  - [X Y] _ _ -> (- X Y) where (and (number? X) (number? Y))
  * [X Y] _ _ -> (* X Y) where (and (number? X) (number? Y))
  / [X Y] _ _ -> (/ X Y) where (and (number? X) (number? Y))
  Op [X Y] Env Tail? -> (make-string "(~A ~A ~A)"
                          (js-from-kl-expr X Env false)
                          Op
                          (js-from-kl-expr Y Env false))
                    where (element? Op [+ - * /])
  _ _ _ _ -> (fail))

(define equality-op
  [X Y] _ _ -> (= X Y) where (and (number? X) (number? Y))
  [X Y] _ _ -> (= X Y) where (and (string? X) (string? Y))
  [X Y] _ _ -> (= X Y) where (and (boolean? X) (boolean? Y))
  [X []] Env _ -> (emit-empty X Env)
  [[] Y] Env _ -> (emit-empty Y Env)
  [X Y] Env true -> (make-string "~A(~A, ~A)"
                                 (sym-js-from-shen shen-equal?-js)
                                 (js-from-kl-expr X Env false)
                                 (js-from-kl-expr Y Env false))
  [X Y] Env false -> (tail-call (equality-op [X Y] Env true))
  _ _ _ -> (fail))

(define order-op
  Op [X Y] Env _ -> (let X (js-from-kl-expr X Env false)
                         Y (js-from-kl-expr Y Env false)
                      (make-string "(~A ~A ~A)" X Op Y))
                      where (element? Op [> < >= <=])
  _ _ _ _ -> (fail))

(define logic-op
  not [false] _ _ -> true
  not [true] _ _ -> false
  not [X] Env _ -> (make-string "(!~A)" (js-from-kl-expr X Env false))
  and [false X] _ _ -> false
  or [true X] _ _ -> true
  and [X Y] Env _ ->  (make-string "(~A && ~A)"
                                   (js-from-kl-expr X Env false)
                                   (js-from-kl-expr Y Env false))
  or [X Y] Env _ -> (make-string "(~A || ~A)"
                                 (js-from-kl-expr X Env false)
                                 (js-from-kl-expr Y Env false))
  _ _ _ _ -> (fail))

(define emit-set
  X V Env -> (make-string "(shen_globals[~A[1]] = ~A)"
                          (js-from-kl-expr X Env false)
                          (js-from-kl-expr V Env false)))


(define emit-freeze
  Body Env -> (make-string "(function () {return ~A;})"
                           (tail-call-ret (js-from-kl-expr Body Env true))))

(define emit-thaw
  X Env false -> (make-string "shen_tail_call(~A)"
                              (js-from-kl-expr X Env false))
  X Env true -> (make-string "(~A())" (js-from-kl-expr X Env false)))

(define basic-op
  intern ["true"] Env _ -> "true"
  intern ["false"] Env _ -> "false"
  intern [X] Env _ -> (make-string "[shen_type_symbol, ~A]"
                                   (esc-obj (str-js-from-shen X) Env))
                      where (string? X)
  intern [X] Env _ -> (make-string "shen_intern_js(~A)"
                                   (js-from-kl-expr X Env false))
  cons [X Y] Env _ -> (let X (js-from-kl-expr X Env false)
                           Y (js-from-kl-expr Y Env false)
                        (make-string "[shen_type_cons, ~A, ~A]" X Y))
  @p [X Y] Env _ -> (let X (js-from-kl-expr X Env false)
                         Y (js-from-kl-expr Y Env false)
                      (make-string "[shen_tuple, ~A, ~A]" X Y))
  set [X Y] Env _ -> (emit-set X Y Env)
  thaw [X] Env Tail? -> (emit-thaw X Env Tail?)
  function [X] Env _ -> (js-from-kl-expr X Env true)
  hd [X] Env _ -> (make-string "~A[1]" (js-from-kl-expr X Env false))
  tl [X] Env _ -> (make-string "~A[2]" (js-from-kl-expr X Env false))
  cn [X Y] Env _ -> (make-string "(~A + ~A)"
                                 (js-from-kl-expr X Env false)
                                 (js-from-kl-expr Y Env false))
  pos [X Y] Env _ -> (make-string "~A[~A]"
                                  (js-from-kl-expr X Env false)
                                  (js-from-kl-expr Y Env false))
  address-> [V I X] Env _ -> (make-string "shen_absvector_set_js(~A, ~A, ~A)"
                                          (js-from-kl-expr V Env false)
                                          (js-from-kl-expr I Env false)
                                          (js-from-kl-expr X Env false))
  <-address [V I] Env _ -> (make-string "shen_absvector_ref_js(~A, ~A)"
                                        (js-from-kl-expr V Env false)
                                        (js-from-kl-expr I Env false))
  _ _ _ _ -> (fail))

(define emit-do
  [X] Env Tail? Acc -> (let Do (map (/. Y (js-from-kl-expr Y Env false))
                                    (reverse Acc))
                            Sep (make-string ",~%  ")
                         (make-string "(~A,~%  ~A)"
                                      (str-join Do Sep)
                                      (js-from-kl-expr X Env Tail?)))
  [X | Body] Env Tail? Acc -> (emit-do Body Env Tail? [X | Acc]))

(define std-op
  Pred [X] Env Tail? <- (predicate-op Pred X Env Tail?)
  Op X Env Tail? <- (math-op Op X Env Tail?)
  = X Env Tail? <- (equality-op X Env Tail?)
  Op X Env Tail? <- (logic-op Op X Env Tail?)
  Op X Env Tail? <- (order-op Op X Env Tail?)
  Op X Env Tail? <- (basic-op Op X Env Tail?)
  trap-error [X [lambda E Y]] Env Tail? -> (emit-trap-error X E Y Env Tail?)
  do Body Env Tail? -> (emit-do Body Env Tail? [])
  fail [] _ _ -> "shen_fail_obj"
  _ _ _ _ -> (fail))

(define func-arg
  Env [X | Y] -> (js-from-kl-expr [X | Y] Env false)
  Env X -> (js-from-kl-expr X Env false))

(define js-from-kl-expr
  true Env _ -> "true" where (not (element? true Env))
  false Env _ -> "false" where (not (element? false Env))
  X Env _ -> (sym-js-from-shen X) where (element? X Env)
  X _ _ -> (make-string "[shen_type_symbol, ~S]"
                        (str-js-from-shen (str X)))
           where (symbol? X)
  [function X] Env _ -> (sym-js-from-shen X)
                        where (and (element? X Env) (not (shen-sysfunc? X)))
  [function X] Env _ -> (func-name X Env)
  [cons X Y] Env _ -> (make-string "[shen_type_cons, ~A, ~A]"
                                   (js-from-kl-expr X Env false)
                                   (js-from-kl-expr Y Env false))
  [type Value _] Env Tail? -> (js-from-kl-expr Value Env Tail?)
  [lambda X Body] Env _ -> (emit-lambda
                             X
                             (js-from-kl-expr Body [X | Env] true))
  [let X V Body] Env Tail? -> (emit-let Body [X | Env] [[X | V]] Tail?)
  [cond | Cases] Env Tail? -> (emit-cond Cases Env Tail?)
  [if Expr Then Else] Env Tail? -> (emit-cond [[Expr Then] [true Else]]
                                              Env
                                              Tail?)
  [freeze X] Env Tail? -> (emit-freeze X Env)
  [F | A] Env Tail? <- (std-op F A Env Tail?)
  [F | A] Env Tail? -> (let Args (map (func-arg Env) A)
                         (unwind-funcall F Env true Args Tail?))
                       where (element? F Env)
  [[X | Y] | Rest] Env Tail? -> (let F (js-from-kl-expr [X | Y] Env false)
                                  (unwind-funcall F
                                                  Env
                                                  false
                                                  (map (func-arg Env) Rest)
                                                  Tail?))
  [F | Rest] Env Tail? -> (unwind-funcall F
                                          Env
                                          (not (shen-sysfunc? F))
                                          (map (func-arg Env) Rest)
                                          Tail?)
                          where (symbol? F)
  X Env _ -> (esc-obj X Env))

(define unwind-defun-lambda
  [X] Body Env -> (emit-lambda X (js-from-kl-expr Body [X | Env] true))
  [X | Args] Body Env -> (emit-lambda X (unwind-defun-lambda Args
                                                             Body
                                                             [X | Env])))

(define emit-defun-1
  F X Body -> (let S1 (make-string "if (~A == undefined) return ~A"
                                   (sym-js-from-shen X)
                                   F)
                   S "function ~A(~A) {~%  ~A;~%  return ~A;~%}~%~A;~%"
                (make-string S F X S1 Body F)))

(define emit-defun
  F [] Body -> (make-string "function ~A() {return ~A;}~%~A;~%" F Body F)
  F [X] Body -> (emit-defun-1 F X (js-from-kl-expr Body [X] true))
  F [X | Args] Body -> (emit-defun-1 F X (unwind-defun-lambda Args Body [X])))

(define js-from-kl-toplevel
  [set X V] _ _ -> (make-string "~A;~%" (emit-set X V []))
  [defun F _ Body] true _ -> "" where (js-int-func? F)
  [defun F [] Body] _ _ -> (make-string "function ~A() {return ~A;}~%~A;~%"
                                        (func-name F [])
                                        (js-from-kl-expr Body [] true)
                                        (func-name F []))
  [defun F Args Body] _ _ -> (emit-defun (func-name F []) Args Body)
  X _ false -> (make-string "~A;~%" (js-from-kl-expr X [] false))
  X Skip? true -> (let T (defun-to-toplevel X)
                       E (map (/. X (js-from-kl-toplevel X Skip? false)) T)
                       Sep (make-string ";~%")
                    (make-string "~A;~%" (str-join E Sep))))

(define collect-defuns
  [] Acc TL -> (@p (reverse Acc) TL)
  [X | R] Acc TL -> (let X (defun-to-toplevel-aux X TL)
                      (collect-defuns R [(fst X) | Acc] (snd X))))

(define defun-to-toplevel-aux
  [defun F A Body] TL -> (@p F [[defun F A Body] | TL])
  X TL -> (collect-defuns X [] TL) where (cons? X)
  X TL -> (@p X TL))

(define defun-to-toplevel
  X -> (let R (defun-to-toplevel-aux X [])
         (append (reverse (snd R)) [(fst R)])))

(set js-skip-internals true)

(define js-from-kl
  X -> (js-from-kl-toplevel X (value js-skip-internals) true))

(define js-from-kl-all
  [] Acc -> Acc
  [X | Rest] Acc -> (js-from-kl-all Rest (make-string "~A~A~%"
                                                      Acc
                                                      (js-from-kl X))))

(define js-write-string
  X P Out -> (trap-error (do (pr (pos X P) Out)
                             (js-write-string X (+ P 1) Out))
                         (/. E true)))

(define js-dump-exprs-to-file
  [] _ -> true
  [X | Rest] To -> (do (js-write-string (js-from-kl X) 0 To)
                       (js-write-string (make-string "~%") 0 To)
                       (js-dump-exprs-to-file Rest To)))

(define js-dump-to-file
  Exprs To -> (let F (open file To out)
                   R (js-dump-exprs-to-file Exprs F)
                   R2 (close F)
                true))

(define fix-eval
  Out [define X | Body] -> (shen-out [define X | Body])
  Out [X | Y] -> (map (fix-eval Out) [X | Y])
  _ X -> X)

(define js-dump-shen-file
  From To -> (let Kl (map (function shen-out) (read-file From))
               (js-dump-to-file Kl To)))

)
