(package propositional-calculus [v => & ~ <=> hyp vr1 vr2 vl &r &l =>r =>l <=>r <=>l ~r ~l lemma lem exp thin swap d-rule prop]

(define exchange
  {number --> number --> (list A) --> (list A)}
  M N X -> (insert-nth (nth M X) N
                       (insert-nth (nth N X) M X))
           where (and (integer? M)
                      (> M 0)
                      (integer? N)
                      (> N 0)
                      (>= (length X) M)
                      (>= (length X) N))
  _ _ X -> X)

(define insert-nth
  {A --> number --> (list A) --> (list A)}
  X 1 [_ | Y] -> [X | Y]
  X N [Y | Z] -> [Y | (insert-nth X (- N 1) Z)])

(define remove-nth
  {number --> (list A) --> (list A)}
  N X -> X  	where (not (natural? N))
  _ [] -> []
  1 [_ | Y] -> Y
  N [X | Y] -> [X | (remove-nth (- N 1) Y)])
   
(d-rule hyp ()
   
     ______________
     P >> P;)
   
   (d-rule vr1 ()

     P;
     ______________
     [P v Q];)
   
   (d-rule vr2 ()

     Q;
     ______________
     [P v Q];)
   
   (d-rule vl ()

     Q >> P;
     R >> P;
     ______________
     [Q v R] >> P;)
   
   (d-rule &r ()
   
      P; Q;
      _____
      [P & Q];)
    
    (d-rule &l ()
    
      P, Q >> R;
      __________
      [P & Q] >> R;)
      
    (d-rule =>r ()
    
      P >> Q;
      _______
      [P => Q];)
      
     (d-rule =>l ()
     
       [P => Q] >> P;
       ______________
       [P => Q] >> Q;)
       
     (d-rule <=>r ()
     
       [[P => Q] & [Q => P]];
       ______________________
       [P <=> Q];)
       
     (d-rule <=>l ()
     
       [[P => Q] & [Q => P]] >> R;
       ______________________
       [P <=> Q] >> R;) 
       
     (d-rule ~r ()
     
       [P => falsum];
       ______________
       [~ P];)
       
     (d-rule ~l ()
     
       [P => falsum] >> Q;
       ______________
       [~ P] >> Q;)                
   
     (d-rule lemma (Q prop)
   
       Q;
       Q >> P;
       _______
       P;)

     (d-rule lem (P prop)

      [P v [~ P]] >> Q;
       ______________
       Q;)
       
     (d-rule exp ()
      
       falsum;
       _______
       P;)       
     
     (d-rule thin (N number)

      ctxt D
      let D* (remove-nth N D)
      ctxt D*
      D* >> P;
      _______________________
      P;)
            
      (d-rule swap (M number N number)
      
        ctxt D
        let D* (exchange M N D)
        ctxt D*
        D* >> P;
        _______________________
        P;))