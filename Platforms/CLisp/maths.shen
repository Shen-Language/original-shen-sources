\* (load "integer-shen.txt") *\
   
 \* auxiliary functions *\
 
(define rsh-chk-int
   { number --> integer }
   X -> X where (integer? X)	
   _ -> (error "illegal argument!~%") )
       
(define rsh-even
   { integer --> integer }
   X -> (rsh-chk-int (/ X 2)))
		
(define rsh-odd
   { integer --> integer }
   X -> (rsh-even (- X 1)))
		
(define rsh
   { integer --> integer }
   X -> (rsh-even X) where (even? X)
   X -> (rsh-even (- X 1)))
   
(define ash
   { integer --> integer --> integer }
   N 0 -> N
   N S -> (ash-l N S) where (> S 0)
   N S -> (ash-r N S) )
   
(define ash-r
   { integer --> integer --> integer }
   N -1 -> (rsh N)
   N S  -> (ash-r (rsh N) (+ S 1)))
   
(define ash-l
   { integer --> integer --> integer }
   N 1 -> (lsh N)
   N S -> (ash-l (lsh N) (- S 1)))
   
(define lsh
   { integer --> integer }
   N -> (* N 2))
   
(define even?
   { integer --> boolean }
   X -> true where (integer? (/ X 2))
   _ -> false)
   
(define sign
   { number --> integer }
   X -> 1  where (> X 0)
   X -> -1 where (< X 0)
   _ -> 0)
  
(define abs
   { number --> number }
   X -> (if (>= X 0) X (- 0 X)))
   
(define round-int
   { number --> integer }
   X -> (let FX (floor X)
            (if (<= (- X FX) 0.5) FX (ceiling X))))


\* auxiliary fn:
	precond: P > 0, X > 0. (if P <= 0 -> infinite loop!)
    usual call: (pow-2 1 X) which returns 
	     the largest power of 2 not greater than X *\		   
(define pow-2
   { integer --> number --> integer }
   P X -> (if (<= P X) (pow-2 (lsh P) X) (rsh-even P)))
   
(define pow-2div
   { integer --> integer --> integer --> integer }
   P X I -> (if (<= P X) (pow-2div (lsh P) X (lsh I)) I))
   
\* floating modulus same as rem
	precond: Y not 0 - otherwise error "division by 0"
	(mod X Y) returns the value X - K*Y, where K is an integer
	           such that result is 0 or has the same sign as X
			   and magnitude less than the magnitude of Y *\    
(define mod
   { number --> number --> number }
   X Y -> (let YA (abs Y)
               Q (/ X YA)
               (if (> X 0) (- X (* (floor Q) YA)) 
                           (- X (* (ceiling Q) YA)))))

\* free the exponent: splits float X into mantissa (significand) and exponent
      (fxepr X) produces a pair (@p e m) such that the relationship
	  m * power(2,e) holds, where 0.5 <= abs(m) < 1, or m = 0 *\

(define frexp
   { number --> (integer * number) }
   X -> (@p 0 X) where (= X 0)
   X -> (if (> X 0) (frexp-pos X) (frexp-neg X)))

(define frexp-neg 
   { number --> (integer * number) }
   X -> (let Tmp (frexp-pos (- 0 X))
             (@p (fst Tmp) (- 0 (snd Tmp)))))
			 
(define frexp-pos
   { number --> (integer * number) }
   X -> (if (> X 0.5) (div-2 0 X) (mult-2 0 X)))
			
(define mult-2
   { integer --> number --> (integer * number) }
   Exp X -> (if (< X 0.5) (mult-2 (- Exp 1) (* X 2)) (@p Exp X)))
   
(define div-2
   { integer --> number --> (integer * number) }
   Exp X -> (if (> X 0.5) (div-2 (+ Exp 1) (/ X 2)) (@p (- Exp 1)(* X 2))))
   
(define ldexp
   { number --> integer --> number }
   X Exp -> (* X (power 2 Exp)))

\* =============== from file int-div ========================== *\

(define div
   { integer --> integer --> integer }
   A B -> (let QR (div-pos (abs A) (abs B))
               S (= (sign A) (sign B))
			   Q (if S (fst QR) (- 0 (fst QR)))
               (if (or S (= (snd QR) 0)) Q (- Q 1))))
		   
(define div-pos
   { integer --> integer --> (integer * integer) }
   _ 0 -> (error "division by 0!~%")
   A B -> (@p 0 A) where (> B A)   \* added *\
   A B -> (let S (pow-2div B A 1)  
			   (div-w A (* S B) S 0)))
 
(define div-w
   { integer --> integer --> integer --> integer --> (integer * integer) }
   A B 1 Q -> (if (<= B A) (@p (+ Q 1) (- A B)) (@p Q A))
   A B P Q -> (if (<= B A) (div-w (- A B) (rsh-even B) (rsh-even P) (+ Q P))
						   (div-w A (rsh-even B) (rsh-even P) Q)))  

(define trunc-div
   { integer --> integer --> integer }
   A B -> (let QR (div-pos (abs A) (abs B))
				S (= (sign A) (sign B))
				(if S (fst QR) (- 0 (fst QR)))))
                
(define mod_
   { integer --> integer --> integer }
   A B -> (- A (* B (div A B))))
   
(define rem
   { integer --> integer --> integer }
   A B -> (- A (* B (trunc-div A B))))
   
(define div-mod 
   { integer --> integer --> (integer * integer) }
   A B -> (let QR (div-pos (abs A) (abs B))
               S (= (sign A) (sign B))
			   Q (if S (fst QR) (- 0 (fst QR)))
			   R (mod-h A B (snd QR))
               (if (or S (= (snd QR) 0)) (@p Q R) (@p (- Q 1) R))))
			
(define div-rem
   { integer --> integer --> (integer * integer) }
   A B -> (let QR (div-pos (abs A) (abs B))
			   S (= (sign A) (sign B))
			   R (if (> A 0) (snd QR) (- 0 (snd QR)))
			   (if S (@p(fst QR) R) (@p(- 0 (fst QR)) R))))
			   
(define mod-h
   { integer --> integer --> integer --> integer }
   A B 0 -> 0
   A B R -> R       where (and (> A 0) (> B 0))
   A B R -> (- 0 R) where (and (< A 0) (< B 0))
   A B R -> (- B R) where (and (< A 0) (> B 0))
   A B R -> (+ B R) where (and (> A 0) (< B 0)))
   
(define trunc
   { number --> integer } \* X -> (trunc-div X 1) *\ 
   X -> (if (>= X 0) (floor X) (ceiling X)))

(define fract
   { number --> number }
   X -> (- X (trunc X)))
   
(define modf
   { number --> (integer * number) }
   X -> (let Trunc (trunc X)
			 (@p Trunc (- X Trunc)))) 
			     
\* fast integer power *\

(define square
   { number --> number }
   X -> (* X X) )

(define power-pos
  { number --> integer --> number }
  X 1 -> X
  X N -> (let Y (square (power-pos X (rsh N)))
              (if (even? N) Y (* X Y))))
            
(define power
  { number --> integer --> number }
  X 0 -> 1  
  X N -> (let P (power-pos X (abs N))
              (if (> N 0) P (/ 1 P))))

(datatype global
   if (element? Global [tolerance e log2e log10e log2 log10 pi pi/2 pi/4 two_pi
                        one/pi two/pi two/sqrt_pi sqrt2 two/sqrt2])
   ________________
   (value Global) : number; )
                  
\* this constant is system-dependent and may be changed   *\
\* if set too small, termination is not always guaranteed *\
(set tolerance .0000000001)

(set e          2.71828182845904523536) 
(set log2e		1.4426950408889634074)
(set log10e		0.43429448190325182765)
(set log2		0.69314718055994530942)
(set log10      2.30258509299404568402)
(set pi         3.14159265358979323846)
(set one/pi		0.31830988618379067154)
(set two/pi		0.63661977236758134308)
(set two/sqrt_pi	1.12837916709551257390)
(set pi/2		1.57079632679489661923)
(set pi/4	    0.78539816339744830962)
(set sqrt2		1.41421356237309504880)
(set one/sqrt2	0.70710678118654752440)
(set two_pi     6.28318530717958647692)
	
(define small-enough?
   { number --> boolean }
   X -> (< (abs X) (value tolerance)))

\*====================================================== *\

(define exp
   { number --> number }
   X -> (let  X1 (ceiling X)
              X2 (- X X1)
              (if (< X2 -0.5) 
			      (/ 1 (exp (- 0 X)))
                  (exp-large X))))
           
(define exp-large
   { number --> number }
   X -> (let X1 (ceiling X)
              P (power (value e) X1)
              (* P (exp-h (- X X1)))))

(define exp-h
   { number --> number }
   X -> (while-exp 1 1 1 X))
  
(define while-exp 
   { integer --> number --> number --> number --> number }
   I P Sum X -> Sum  where (small-enough? P) 
   I P Sum X -> (let NewP (/ (* P X) I)
                     (while-exp (+ I 1) NewP (+ Sum NewP) X)))
                
(define sinh
   { number --> number }
   X -> (let Exp-X (exp X)
           (/ (- Exp-X (/ 1 Exp-X)) 2)))

(define cosh
   { number --> number }
   X -> (let Exp-X (exp X)
           (/ (+ Exp-X (/ 1 Exp-X)) 2))) 
           
(define tanh
   { number --> number }
   X -> (sign X)     where (> (abs X) 20) 
   X -> (let Exp_2X (exp (+ X X))
             (/ (- Exp_2X 1) (+ Exp_2X 1))))
                       
\*====================================================== *\  

(define expt
   { number --> number --> number }
   0 Y -> (error "expt undefined!~%")  where (<= Y 0) 
   X Y -> (error "expt undefined!~%")  where (and (not (integer? Y))(< X 0))
   X Y -> (power X Y) where (integer? Y)
   X Y -> (exp (* Y (log X))))  
               
\*====================================================== *\

(define sqrt_
   { number --> number }
   X -> (error "sqrt(x) for x < 0!~%")   where (< X 0)
   X -> (scale-sqrt X 1))
        
(define scale-sqrt
   { number --> number --> number }
   X F -> (* (sqrt-h X) F)    where (< X 1)
   X F -> (scale-sqrt (/ X 100) (* F 10)))
  
(define sqrt-h 
   { number --> number }
   X -> (while-sqrt X (/ X 2) X))
   
(define while-sqrt
   { number --> number --> number --> number}
   X0 X A -> X      where (small-enough? (- X X0))
   X0 X A -> (while-sqrt X (mean A X0) A))

(define mean
   { number --> number --> number }
   X Y -> (/ (+ Y (/ X Y)) 2))    

\* =====================================================*\
	
(define log
   { number --> number }
   X -> (error "log(x) for x < 0!~%")   where (< X 0)
   X -> (let Sgn (if (< X 0.5) -1 1)
			  X1 (if (< X 0.5) (/ 1 X) X)       
              (* (scale-log X1 0) Sgn)))
               
(define scale-log
    { number --> integer --> number }
    A K -> (+ (log-h A) K)    where (< A 1)
    A K -> (scale-log (/ A (value e)) (+ K 1)))
  
(define log-h
   { number --> number }
   X -> (let X1 (/ (- X 1) (+ X 1))
             X2 (* X1 X1)
             (while-log 3 X1 X1 X2)))
        
(define while-log 
   { integer --> number --> number --> number --> number }
   I P Sum X2 -> (* Sum 2)  where (small-enough? P)
   I P Sum X2 -> (let Ptmp (* P X2)
                 (while-log (+ I 2) Ptmp (+ Sum (/ Ptmp I)) X2)))

(define log10
   { number --> number }
   X -> (/ (log X) (value log10)))
   
\* ===================================================== *\

(define while-sin 
   { integer --> number --> number --> number --> number --> number }
   I P Sum Sgn X2 ->  Sum  where  (small-enough? P)
   I P Sum Sgn X2 -> (let NewP (/ (/ (* P X2) I) (- I 1))
                         (while-sin (+ I 2) NewP (+ Sum (* NewP Sgn)) (- 0 Sgn) X2)))
(define sin-h
   { number --> number }
   X -> (while-sin 3 X X -1 (* X X)))
 
(define sin
   { number --> number }
   X -> (let Sgn (sign X)
            X1  (mod (abs X) (value two_pi))
            Sgn1 (if (> X1 (value pi)) (- 0 Sgn) Sgn) 
             X2  (if (> X1 (value pi)) (- X1 (value pi)) X1)
             X3  (if (> X2 (value pi/2)) 
                     (- (value pi) X2) X2)
                     (* (sin-h X2) Sgn1)))


(define cos
   { number --> number }
   X -> (sin (- (value pi/2) X)))
  
(define tan
   { number --> number }
   X -> (/(sin X) (cos X)))

\* ====================================================== *\

(define asin
   { number --> number }
   X -> (error "asin(x) for |x| > 1!~%")   where (>= (abs X) 1)
   X -> (let Sgn (sign X)
             X1  (abs X)
             (if (< X1 0.7) 
                 (* (asin-h X1) Sgn) 
                 (- (value pi/2) (* (asin-h (sqrt_ (- 1.0 (square X1)))) Sgn)))))
  
(define asin-h
   { number --> number } 
   X -> (while-asin 3 X X (* X X)))
   
(define while-asin
   { integer --> number --> number --> number --> number } 
   I P Sum X2 ->  Sum  where  (small-enough? P)
   I P Sum X2 -> (let Ptmp (/ (* (* P X2) (- I 2)) (- I 1))
                      (while-asin (+ I 2) Ptmp (+ Sum (/ Ptmp I)) X2)))
                              
(define acos
   { number --> number } 
   X -> (- (value pi/2) (asin X)))
   
\* ====================================================== *\

(define atan 
   { number --> number } 
   X -> (let Sgn (sign X)
              X1 (abs X)
             (if (> X1 1) 
			      (* (atan_gt1 X1) Sgn)
                  (* (atan_lt1 X1) Sgn))))

(define atan-h
   { number --> number } 
   X -> (while-atan 3 X X -1 (* X X)))
   
(define while-atan 
   { integer --> number --> number --> number --> number --> number }
   I P Sum Sgn X2 ->  Sum  where  (small-enough? P)
   I P Sum Sgn X2 -> (let Ptmp  (* P X2) 
                         (while-atan (+ I 2) Ptmp (+ Sum (* (/ Ptmp I) Sgn)) (- 0 Sgn) X2)))

(define atan_lt1
   { number --> number } 
   X -> (let Sgn (sign X)
              X1 (abs X)
             (if (> X1 0.4142) 
                 (* (- (value pi/4) (atan-h (transf X1)) ) Sgn)
                 (*(atan-h X1) Sgn)) ) )

(define atan_gt1
   { number --> number } 
   X -> (- (value pi/2) (atan_lt1 (transf X))))

(define transf 
   { number --> number } 
   X -> (/ (- 1 X) (+ 1 X)))        

(define gcd
   { integer --> integer --> integer }
   X 0 -> X
   X Y -> (gcd Y (mod_ X Y)))
