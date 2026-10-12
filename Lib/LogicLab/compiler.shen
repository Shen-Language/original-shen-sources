(package logiclab [sequent prop d-rule step]

(declare intro [[list [[list prop] * prop]] --> step])

(defmacro d-rule-macro
 [d-rule Der Parameters | D-Rule] 
  -> (let SPC (parse-d-rule D-Rule)
          (compile-spc Der Parameters SPC)))

(define parse-d-rule 
  D-Rule -> (compile (fn <sequent>) D-Rule))

(defcc <sequent>
  shen.<sides> shen.<prems> shen.<sng> shen.<conc> shen.<sc> 
   := [shen.<sides> shen.<prems> shen.<conc>];)
   
(define compile-spc
  F X [Side Prem [Hyps P]] -> [package null []
                               | (let  ActualHyps     (protect Hypotheses)
                                       ActualSequents (protect Sequents)
                                       AllSequents    [cons [@p ActualHyps P] ActualSequents]
                                       Error          (protect E)
                                       Params         (params X)
                                       Types          (types X)
                                       Sig            (append [{] Types [[list sequent] --> [list sequent]] [}])
                                       G              (gensym f)
                                       Ps             [cons P []]
                                       In1            (append Params [[cons [@p ActualHyps P] ActualSequents]])
                                       Out1           [[trap-error (append [G] Params [Ps] [[]] [ActualHyps ActualSequents])
                                                                  [/. Error AllSequents]]]
                                       Rule1          (append In1 [->] Out1)
                                       In2            (append Params [ActualSequents])
                                       Out2           [ActualSequents]
                                       Rule2          (append In2 [->] Out2)
                                       Def            (append [define F] Sig Rule1 Rule2)
                                       GSig           (append [{] Types 
                                                                  [[list prop] --> [list prop] --> [list prop] 
                                                                      --> [list sequent] --> [list sequent]] [}])
                                       (append [Def] 
                                               (other-defs G Ps GSig Hyps Params Prem Side) 
                                               [[promote F (shen.rcons_form Types)]]))])
                                      
(define params
  [] -> []
  [X _ | Y] -> [X | (params Y)])
  
(define types
  [] -> []
  [_ X | Y] -> [X --> | (types Y)])
  
(datatype promote

  F : symbol;
  __________________________
  (promote F Types) : symbol;)          
                                       
(define promote
  F Types -> (do (destroy F) (declare F (promote-type Types))))
  
(define promote-type
  [] -> [step --> step]
  [T --> | Ts] -> [T --> (promote-type Ts)])                                      
                                       
(define other-defs
    G Ps GSig [] Params Prem Side       -> (let ActualHyps     (protect Hypotheses)
                                                ActualSequents (protect Sequents)
                                                In             (append Params [Ps] [_] [ActualHyps ActualSequents])                                           
                                                Out            (side Side Prem [] [])
                                                Def            (append [define G] GSig In [->] [Out])
                                                [Def])
    G Ps GSig [H | Hs] Params Prem Side -> (let Error           (protect E)
                                                Hyp             (protect Hypothesis)
                                                ActualHyps      (protect Hypotheses)
                                                ActualSequents  (protect Sequents)
                                                Accumulator     (protect Acc)
                                                F               (gensym f)
                                                In0             (append Params [Ps] [_ [] ActualSequents])
                                                Out0            [[abort]]
                                                Rule0           (append In0 [->] Out0)
                                                In1             (append Params [Ps] [Accumulator [cons H ActualHyps] ActualSequents]) 
                                                
                                                NoTrap          (append [F] Params [[cons H Ps]] [[]] [[append [reverse Accumulator] ActualHyps]
                                                                                                  ActualSequents])
                                                CallMeIfFail    (append [G] Params [Ps] [[cons H Accumulator] ActualHyps ActualSequents]) 
                                                Out1            [[trap-error NoTrap [/. Error CallMeIfFail]]]                                                  
                                                In2             (append Params [Ps] [Accumulator [cons Hyp ActualHyps] ActualSequents])
                                                Out2            [(append [G] Params [Ps] [[cons Hyp Accumulator] ActualHyps ActualSequents])]
                                                Rule1           (append In1 [->] Out1)  
                                                Rule2           (append In2 [->] Out2)
                                                Def             (append [define G] GSig Rule0 Rule1 Rule2)
                                                [Def | (other-defs F [cons H Ps] GSig Hs Params Prem Side)])) 

(define side
  [] Prem CtxtV SeqV -> (prems Prem CtxtV SeqV)
  [[let X Y] | Sides] Prem CtxtV SeqV -> [let X Y (side Sides Prem CtxtV SeqV )]
  [[if P] | Sides] Prem CtxtV SeqV -> [if P
                                         (side Sides Prem CtxtV SeqV)
                                         [abort]]
  [[ctxt D] | Sides] Prem CtxtV SeqV -> [let D (protect Hypotheses) (side Sides Prem [D | CtxtV] SeqV )]
  [[sqts S] | Sides] Prem CtxtV SeqV -> [let S (protect Sequents) (side Sides Prem CtxtV [S | SeqV])])
                               
(define prems
  [] _ _ -> (protect Sequents)
  [S | Ps] CtxtV SeqV -> (if (empty? Ps) 
                             S 
                             (error "sqts ~A badly placed~%" S))    where (element? S SeqV) 
  [P | Ps] CtxtV SeqV -> [cons (prem P CtxtV) (prems Ps CtxtV SeqV)])
  
(define prem
  [Hyp C] CtxtV -> [@p (hyps Hyp CtxtV) C]) 
  
(define hyps
  [] _ -> (protect Hypotheses)
  [H | Hs] CtxtV -> (if (empty? Hs) 
                        H 
                        (error "ctxt ~A badly placed~%" H))    where (element? H CtxtV)
  [H | Hs] CtxtV -> [cons H (hyps Hs CtxtV)]) )                                  