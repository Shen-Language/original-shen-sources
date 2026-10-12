(package shen2logic [shen2logic => & v ~ all exists axiomatised falsum verum axioms prop]

(define shen2logic
   File -> (let Code         (read-file File)
                Rules        (remove-if (fn empty?) (map (fn rules) Code))
                Axioms       (map (fn rules->axioms) Rules)
                Out          (open "axioms" out)
                Flatten      (mapcan (/. X X) Axioms)
                Write        (map (/. Axiom (pr (make-string "~R~%~%" Axiom) Out)) Flatten)
                Close        (close Out)
                axiomatised))
  
(define rules
  Def -> (compile (fn <rules>) Def))
                 
(defcc <rules>
 define F { shen.<signature> } shen.<rules> := (@p F shen.<rules>);
 define F shen.<rules>                      := (@p F shen.<rules>);
 <e>                                        := [];)
 
(define rules->axioms
  (@p F Rules) -> (let Axioms       (rules->axioms-h F (map (fn stpart) Rules) [])
                       Simplify     (map (fn simplify) Axioms)
                       TypedAxioms  (map (fn typed-axiom) Simplify)
                       Pretty       (map (fn pretty-vars) TypedAxioms)
                       Store        (put F axioms Pretty)
                       Store))
                       
(define axioms
   F -> (trap-error (get F axioms) (/. E [])))
   
(declare axioms [symbol --> [list prop]])                          
  
(define stpart
  (@p Patterns Result) -> (let Vars (shen.extract-vars Patterns) 
                              (stpart-h Vars (@p Patterns Result))))
                              
(define stpart-h
  [] Rule -> Rule
  [V | Vs] (@p Patterns Result) -> (let NewV (newv)
                                      (stpart-h Vs (@p (subst NewV V Patterns) (subst NewV V Result)))))                                 
 
(define rules->axioms-h
  _ [] _ -> []
  F [Rule | Rules] Prev -> (let Axioms (rules->axioms-h F Rules (append Prev [Rule]))
                                Axiom  (axiom F Rule Prev) 
                                [(universal-closure Rule Axiom) | Axioms]))
                                
(define universal-closure
  (@p Patterns Result) Axiom -> (let Vs (shen.extract-vars Patterns)
                                    (universally-quantify Vs Axiom)))
                                    
(define universally-quantify
  [] Axiom -> Axiom
  [V | Vs] Axiom -> [all V (universally-quantify Vs Axiom)])                                                                     
                                    
(define axiom
  F (@p Patterns [where Guard Result]) [] -> [[Guard = true] => [[F | Patterns] = Result]]
  F (@p Patterns Result) []               -> [[F | Patterns] = Result]
  F Rule [PRule | PRules]                 -> [[~ (preconditions Rule PRule)] => (axiom F Rule PRules)])
  
(define preconditions
   (@p [] _) (@p [] [where Guard Result]) -> [Guard = true]
   (@p [] _) (@p [] _) -> verum
   (@p [X | Patt1] Result1) (@p [Y | Patt2] Result2) 
   -> (let Vs (shen.extract-vars Y)
           (existential Vs [[X = Y] & (preconditions (@p Patt1 Result1) (@p Patt2 Result2))])))
           
(define existential
  [] P       -> P
  [V | Vs] P -> [exists V (existential Vs P)])
  
(define simplify
  Axiom -> (let Simplified (walk (fn simp-rules) Axiom)
                (if (= Axiom Simplified)
                    Axiom
                    (simplify Simplified))))  
  
(define walk
  F [X | Y] -> (F (map (/. Z (walk F Z)) [X | Y]))
  F X -> (F X))  
  
(define simp-rules
  [~ verum]  -> falsum
  [~ falsum] -> verum
  [~ [exists X P]]  -> [all X [~ P]]
  [~ [P & Q]]       -> [[~ P] v [~ Q]]
  [falsum v P] -> P
  [P v falsum] -> P
  [verum v P]  -> verum
  [P v verum]  -> verum
  [[cons X Y] = [cons W Z]] -> [[X = W] & [Y = Z]]
  [[cons X Y] = Atom] -> falsum   where (constant? Atom)
  [X = X] -> verum
  [X = Y] -> falsum      where (and (constant? X) (constant? Y))                
  [all X verum] -> verum
  [all X falsum] -> falsum
  [verum => P]  -> P
  [[= X Y] = true] -> [X = Y]
  [all A [[~ [X = A]] v P]] -> (subst X A P)
  [all A [[~ [A = X]] v P]] -> (subst X A P)
  [all B [P v Q]] -> [P v [all B Q]]   where (not (element? B (shen.extract-vars P)))
  [all A [~ [X = A]]] -> falsum
  [all A [~ [A = X]]] -> falsum
  [[P v Q] v R] -> [P v [Q v R]]
  P -> P) 
  
(define constant?
  X -> (and (atom? X) (not (variable? X)))) 
  
(define typed-axiom
  Axiom -> (let TypedAxiom (prolog? (type-axiom (receive Axiom)))
                (if (= TypedAxiom false)
                    Axiom
                    TypedAxiom)))  
  
(defprolog type-axiom
  Axiom <-- (insert-types Axiom Typed) 
            ! 
            (prop [] Typed) 
            (poly Typed Poly) 
            (return Poly);)  
            
(defprolog hyps
  [] [] <--;
  [F | Fs] [[F : A] | Hyps] <-- (hyps Fs Hyps);)            
  
(defprolog insert-types
  [all X P] [all X : A Q] <-- ! (insert-types P Q); 
  [X | Y]   [TX | TY]     <-- ! (insert-types X TX) ! (insert-types Y TY);
  P P <--;)
  
(defprolog prop
  Hyps [all X : A P] <-- ! (bind Fresh (shen.freshterm X)) ! (prop [[Fresh : A] | Hyps] (subst Fresh X P));
  Hyps [P => Q]      <-- ! (prop Hyps P) (prop Hyps Q);
  Hyps [P & Q]       <-- ! (prop Hyps P) (prop Hyps Q);
  Hyps [~ P]         <-- ! (prop Hyps P);
  Hyps [X = Y]       <-- ! (term Hyps X A) (term Hyps Y A);) 
  
(defprolog term
  Hyps X A <-- (shen.system-S [(shen.curry X) : A] Hyps);)
  
(defprolog poly
  Typed Poly <-- (find-vars Typed Vs) (poly-h Vs Typed Poly);)
  
(defprolog find-vars
  X [X] <-- (var? X) !; 
  (- [X | Y]) Vs <-- (find-vars X XVs)
                     (find-vars Y YVs)
                     (bind Vs (union XVs YVs));
  _ [] <--;)   
  
(defprolog poly-h
  (- []) Poly Poly <--;
  (- [V | Vs]) Typed [all V : type Poly] <-- (poly-h Vs Typed Poly);)  
  
(define pretty-vars
  Axiom -> (pretty-vars-h Axiom
                          ["A" "B" "C" "D" "E" "F" "G" "H"]
                          ["X" "Y" "Z" "U" "V" "W"]))

(define pretty-vars-h
  [all V : type P] Types Terms ->
     (let Name (intern (hd Types))
          Rest (tl Types)
          [all Name : type
               (pretty-vars-h (subst Name V P) Rest Terms)])
  [all V : T P] Types Terms ->
     (let Name (intern (hd Terms))
          Rest (tl Terms)
          [all Name : T
               (pretty-vars-h (subst Name V P) Types Rest)])
  [all V P] Types Terms ->
     (let Name (intern (hd Terms))
          Rest (tl Terms)
          [all Name
               (pretty-vars-h (subst Name V P) Types Rest)])
  [X | Y] Types Terms -> (map (/. Z (pretty-vars-h Z Types Terms)) [X | Y])
  X _ _ -> X)  )