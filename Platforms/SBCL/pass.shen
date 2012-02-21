(package pass- [proof sequent wff tactic pass hyp &r &l vr1 vr2 vl ~r ~l lemma lem =>l =>r <=>r <=>l run proved
                => v & ~ <=> exp falsum]

(synonyms

    proof  (list step)
    step ((list sequent) * tactic)
    tactic ((list sequent) --> (list sequent))
    sequent ((list wff) * wff))

(datatype globals

   _______________________
   (value *proof*) : proof;)


(datatype wff
  
  P : symbol;
  __________
  P : wff;

  P : wff;
  ========
  [~ P] : wff;

  if (element? C [v & => <=>])
  P : wff; Q : wff;
  =================
  [P C Q] : wff;)

(define hyp
  {(list sequent) --> (list sequent)}
   [(@p Hyps C) | S] -> S 		where (element? C Hyps)
   S -> S)

(define &r
  {(list sequent) --> (list sequent)}
   [(@p Hyps [P & Q]) | S] -> [(@p Hyps P) (@p Hyps Q) | S]
   S -> S)

(define &l
  {(list sequent) --> (list sequent)}
   [(@p Hyps P) | S] -> [(@p (&l-help Hyps) P) | S]
   S -> S)

(define &l-help
  {(list wff) --> (list wff)}
   [] -> []
   [[P & Q] | Wffs] -> [P Q | Wffs]
   [P | Wffs] -> [P | (&l-help Wffs)])

(define =>r
  {(list sequent) --> (list sequent)}
   [(@p Hyps [P => Q]) | S] -> [(@p [P | Hyps] Q) | S])

(define =>l
  {(list sequent) --> (list sequent)}
   [(@p Hyps Q) | S] -> [(@p Hyps (=>l-help Q Hyps)) | S])

(define =>l-help
  {wff --> (list wff) --> wff}
   Q [] -> Q
   Q [[P => Q] | _] -> P
   Q [_ | Wffs] -> (=>l-help Q Wffs))

(define vr1
  {(list sequent) --> (list sequent)}
   [(@p Hyps [P v Q]) | S] -> [(@p Hyps P) | S]
   S -> S)

(define vr2
  {(list sequent) --> (list sequent)}
   [(@p Hyps [P v Q]) | S] -> [(@p Hyps Q) | S]
   S -> S)

(define vl
  {(list sequent) --> (list sequent)}
   [(@p Hyps P) | S] -> (let H1+H2 (vl1-help Hyps [] [])
                             H1 (reverse (fst H1+H2))
                             H2 (reverse (snd H1+H2))
                             (if (= H1 H2) [(@p Hyps P) | S] [(@p H1 P) (@p H2 P) | S])))

(define vl1-help
  {(list wff) --> (list wff) --> (list wff) --> ((list wff) * (list wff))}
   [] H1 H2 -> (@p H1 H2)
   [[P v Q] | R] H1 H2 -> (@p [P | (append H1 R)] [Q | (append H1 R)])
   [P | Q] H1 H2 -> (vl1-help Q [P | H1] [P | H2]))   

(define ~r
  {(list sequent) --> (list sequent)}
   [(@p Hyps [~ P]) | S] -> [(@p Hyps [P => falsum]) | S]
   S -> S)

(define ~l
  {(list sequent) --> (list sequent)}
   [(@p Hyps P) | S] -> [(@p (~l-help Hyps) P) | S])

(define ~l-help
  {(list wff) --> (list wff)}
  [] -> []
  [[~ P] | Wffs] -> [[P => falsum] | Wffs]
  [P | Wffs] -> [P | (~l-help Wffs)])  

(define lemma
  {wff --> (list sequent) --> (list sequent)}
   P [(@p Hyps Q) | S] -> [(@p Hyps P) (@p [P | Hyps] Q)| S])

(define lem
  {wff --> (list sequent) --> (list sequent)}
  P [(@p Hyps Q) | S] -> [(@p [[P v [~ P]] | Hyps] Q) | S])  

(define exp
  {(list sequent) --> (list sequent)}
  [(@p Hyps Q) | S] -> S     where (contradictory? Hyps Hyps)
  S -> S)

(define contradictory?
  {(list wff) --> (list wff) --> boolean}
   [] _ -> false
   [P | Ps] Hyps -> (or (element? [~ P] Hyps) (contradictory? Ps Hyps)))

(define pass
   {A --> symbol}
    _ -> (let Assumptions (input-assumptions 1) 
              Conclusion (input-conclusion _)
              Sequents [(@p Assumptions Conclusion)]
              Proof (time (proof-loop Sequents []))
              (do (output "~%") proved)))

(define input-assumptions
   {number --> (list wff)}
     N -> (let More? (y-or-n? "Input assumptions? ")
                   (if More? 
                       (do (output "~%~A. " N)
                           [(input+ : wff) | (input-assumptions (+ N 1))])
                       [ ])))

(define input-conclusion
    {A --> wff}
     _ -> (do (output "~%Enter conclusion: ") (input+ : wff)))
                                 
(define proof-loop
    {(list sequent) --> proof --> proof}
     [ ] Proof -> (set *proof* (reverse Proof))       
     S Proof -> (let Show (output (show-sequent S (+ 1 (length Proof))))
                     D (user-directive _) 
                     Step (@p S D)
                     (if (= D back)
                         (proof-loop (go-back Proof) (tail Proof))
                         (proof-loop (D S) [Step | Proof]))))

(define show-sequent
   {(list sequent) --> number --> string}
     Sequents N -> (let Unsolved (length Sequents)
                        Sequent (head Sequents)
                        Wffs (fst Sequent)
                        Wff (snd Sequent)
                        Line "==============================~%"
                        Step (make-string "Step ~Ac#9;c#9;c#9;[~A]~%~%" N Unsolved)
                        Conclusion (make-string "?- ~R~%~%" Wff)
                        Assumptions (enumerate Wffs 1)
                        (@s Line Step Conclusion Assumptions)))

(define enumerate
    {(list A) --> number --> string}
     [] _ -> ""
     [X | Y] N -> (cn (make-string "~A. ~R~%" N X) (enumerate Y (+ N 1))))

(define user-directive
    {A --> tactic}
     _ -> (do (output "~%Tactic: ") (input+ : tactic)))

(define back
   {(list sequent) --> (list sequent)}
     S -> S)

(define go-back
   {proof --> (list sequent)}
    [(@p S _) | _] -> S)

(define send
   {string --> string}
   File -> (write-to-file File (show-proof-help (value *proof*) 1)))

(define show-proof-help
   {proof --> number --> string}
    [] _ -> ""
    [(@p Sequents Tactic) | Proof] N -> (@s (show-sequent Sequents N) 
                                            (make-string "~%Tactic: ~A~%" Tactic)
                                            (show-proof-help Proof (+ N 1))))

)
