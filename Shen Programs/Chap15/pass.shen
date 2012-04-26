(synonyms sequent ((list wff) * wff)
          proof (list (valid * (valid --> valid))))
  
(datatype wff

P : symbol;
_____________
P : wff;

P : wff;
==============
[~ P] : wff;

if (element? C [v => <=> &])
P : wff; Q : wff;
===============
[P C Q] : wff;)

(datatype valid

if (element? F [hyp &-right &-left v-right1 v-right2 v-left =>-right =>-left
                ~-right ~-left <=>-right <=>-left raa])
___________________________________________________________
F : (valid --> valid);

___________________________________
weaken : (number --> valid --> valid);

_________________________________
swap : (number --> number --> valid --> valid);

if (element? F [lem lemma])
___________________
F : (wff --> valid --> valid);

___________
[] : valid;

S : sequent; Ss : valid;
________________________
[S | Ss] : valid;

S : valid;
___________________
S : (list sequent);) 

(define hyp
  {(list sequent) --> (list sequent)}
  [(@p Assumptions P) | Sequents] -> Sequents	
                                  where (element? P Assumptions)
 Sequents -> Sequents) 
	
(define &-right
  {(list sequent) --> (list sequent)}
  [(@p Assumptions [P & Q]) | Sequents] 
     -> [(@p Assumptions P) (@p Assumptions Q) 
           | Sequents]
  Sequents -> Sequents)

(define &-left
  {(list sequent) --> (list sequent)}
  [(@p Assumptions P) | Sequents] 
   -> [(@p (split-& Assumptions) P) | Sequents]) 

(define split-&
  {(list wff) --> (list wff)}
  []  -> []
  [[P & Q] | R] -> [P Q | R]
  [P | R] -> [P | (split-& R)])

(define v-right1
  {(list sequent) --> (list sequent)}
  [(@p Assumptions [P v Q]) | Sequents] 
     -> [(@p Assumptions P) | Sequents]
  Sequents -> Sequents)

(define v-right2
  {(list sequent) --> (list sequent)}
  [(@p Assumptions [P v Q]) | Sequents] 
     -> [(@p Assumptions Q) | Sequents]
  Sequents -> Sequents)

(define v-left
  {(list sequent) --> (list sequent)}
  [(@p Assumptions P) | Sequents] 
     -> (let A*B (split-v Assumptions [])
               (if (= A*B (@p [] []))
                    [(@p Assumptions P) | Sequents] 
                    [(@p (fst A*B) P) 
                     (@p (snd A*B) P) | Sequents])))

(define split-v
  {(list wff) --> (list wff) 
            --> ((list wff) * (list wff))}
  [] _ -> (@p [] [])
  [[P v Q] | R] X -> (let RevX (reverse X)
                                  (@p (append RevX [P | R])
                                          (append RevX [Q | R])))
  [P | R] X -> (split-v R [P | X]))

(define =>-right
  {(list sequent) --> (list sequent)}
  [(@p Assumptions [P => Q]) | Sequents] 
     -> [(@p [P | Assumptions] Q) | Sequents]
  Sequents -> Sequents)

(define =>-left
  {(list sequent) --> (list sequent)}
  [(@p Assumptions Q) | Sequents] 
     -> (let P (find-implication Assumptions Q)
            [(@p Assumptions P) | Sequents]))

(define find-implication
    {(list wff) --> wff --> wff}
    [] Q -> Q
   [[P => Q] | R] Q -> P
   [_ | R] Q -> (find-implication R Q))

(define ~-right
    {(list sequent) --> (list sequent)}
    [(@p Assumptions [~ P]) | Sequents] 
     -> [(@p Assumptions [P => falsum]) | Sequents]
  Sequents -> Sequents)
  
(define ~-left
    {(list sequent) --> (list sequent)}
    [(@p Assumptions P) | Sequents] 
     -> [(@p (elim-~ Assumptions) P) | Sequents])

(define elim-~
  {(list wff) --> (list wff)}
  [] -> []
  [[~ P] | R] -> [[P => falsum] | R]
  [P | R] -> [P | (elim-~ R)])

(define <=>-right
{(list sequent) --> (list sequent)}
    [(@p Assumptions [P <=> Q]) | Sequents] 
     -> [(@p Assumptions [[P => Q] & [Q => P]]) | Sequents]
     Sequents -> Sequents)
     
(define <=>-left
{(list sequent) --> (list sequent)}
  [(@p Assumptions P) | Sequents] -> [(@p (elim-<=> Assumptions) P) | Sequents])

(define elim-<=>
  {(list wff) --> (list wff)}
    [] -> []
    [[P <=> Q] | R] 
    -> [[[P => Q] & [Q => P]] | R]
    [P | R] -> [P | (elim-<=> R)])

(define weaken
   {number --> (list sequent) --> (list sequent)}
   N [(@p Assumptions P) | Sequents] 
   -> [(@p (remove-nth N Assumptions) P) | Sequents])

(define remove-nth
   {number --> (list A) --> (list A)}
   1 [_ | Y] -> Y
   N [X | Y] -> [X | (remove-nth (- N 1) Y)])
   
(define swap
   {number --> number 
       --> (list sequent) --> (list sequent)}
   M N [(@p Assumptions P) | Sequents] 
   -> [(@p (exchange M N Assumptions) P) | Sequents])

(define exchange
   {number --> number --> (list A) --> (list A)}
   N N X -> X
   M N X -> (exchange-help M N X)  where (> N M)
   M N X -> (exchange-help N M X) )

(define exchange-help
  {number --> number --> (list A) --> (list A)}
  _ _ [] -> []
 1 N [X | Y] -> [(nth N [X | Y]) | (insert X N Y)]
 M N [X | Y] -> [X | (exchange-help (- M 1) (- N 1) Y)])

(define insert
   {A --> number --> (list A) --> (list A)}
   _ _ [] -> []
   X 1 [_ | Y] -> [X | Y]
   X N [Y | Z] -> [Y | (insert X (- N 1) Z)])

(define lemma
   {wff --> (list sequent) --> (list sequent)}
    P [(@p Assumptions Q) | Sequents] 
    -> [(@p Assumptions P)  (@p [P | Assumptions] Q) | Sequents])

(define lem
  {wff --> (list sequent) --> (list sequent)}
  P [(@p Assumptions Q) | Sequents] 
  -> [(@p [[P v [~ P]] | Assumptions] Q) | Sequents])

(define raa
  {(list sequent) --> (list sequent)}
  [(@p Assumptions P) | Sequents] -> [(@p Assumptions falsum) | Sequents]                
 Sequents -> Sequents)

(define pass
    {A --> boolean}
    _ -> (trap-error (pass-loop (@p (collect _) [])) (/. E (error "aborted~%"))))

(define collect
   {A --> valid}
    _ -> (let NL (nl)
              Assumptions (input-assumptions 1) 
              Prompt (output "~%>> ")
              Conclusion (input+ : wff)
              Sequents [(@p Assumptions Conclusion)]
              Sequents))

(define input-assumptions
   {number --> (list wff)}
    N -> (let Prompt (output "~A. " N)
              (trap-error [(input+ : wff) | (input-assumptions (+ N 1))] (/. E []))))

(define pass-loop
   {(valid * proof) --> boolean}
    (@p [] Proof) -> (record (reverse Proof))
    (@p Sequents Proof) 
     -> (let Show (show-sequent (head Sequents) (length Sequents))
                (trap-error (let Tactic (input+ : (valid --> valid))
                                 NextS (Tactic Sequents)
                                 NextP [(@p Sequents Tactic) | Proof]
                                 (pass-loop (@p NextS NextP)))
                            (/. E (pass-loop (back E Proof))))))                

(define back
   {exception --> proof --> (valid * proof)}
    E _ -> (error "aborted")  where (= (error-to-string E) "aborted")
    E Proof -> (let Message 
                  (output "break; action: N ... back N steps; -1 for abort~%")
                  N (input+ : number)
                 (cases (= N -1) (error "aborted")
                        (and (integer? N) (> N -1)) (let NextS (fst (nth N Proof))
                                                         NextP (nthtail N Proof)
                                                         (@p NextS NextP))
                        true (back E Proof))))

(define nthtail
  {number --> (list A) --> (list A)}
   _ [] -> []
   0 X -> X
  N [_ | Y] -> (nthtail (- N 1) Y))

(define record
   {proof --> boolean}
    Proof -> (if (y-or-n? "record proof? ")
                      (let Prompt (output "Enter file: ")
                            Filename (input+ : string)
                            Write (write-to-file Filename (format-proof Proof))
                            true)
                       true))

(define format-proof
   {proof --> string}
   [] -> ""
   [(@p Sequents Tactic) | Proof]
    -> (@s (format-step Sequents Tactic (length Sequents))
           (format-proof Proof)))

(define format-step
  {(list sequent) --> (valid --> valid) --> number --> string}
  [(@p Assumptions Conclusion) | _] Tactic N -> 
      (@s (make-string "=========================== [~A]~%" N)
          (make-string ">> ~R~%~%" Conclusion)
          (string-assumptions Assumptions 1)
          (make-string "~%> ~R~%" Tactic)))

(define string-assumptions
  {(list A) --> number --> string}
  [] _ -> ""
  [X | Y] N -> (@s (make-string "~A. ~R~%" N X) 
                   (string-assumptions Y (+ N 1))))

(define show-sequent
   {sequent --> number --> string}
     (@p Assumptions Conclusion) N
     -> (let Line (output "========================= [~A] ~%" N)
               PrintC (output "?- ~R~%~%" Conclusion)
               PrintA (enumerate 1 Assumptions)
               (output "~%~%> ")))

(define enumerate 
   {number --> (list A) --> (list A)}
     _ [] -> []
     N [X | Y] -> (let Show (output "~A. ~R~%" N X)
                                (enumerate (+ N 1) Y)))