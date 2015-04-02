\* 16-06-13 *\

(tc -)
(load "macro-def.shen")
(tc +)
(load "maths-lib.shen")

(map (function systemf)
     [!= even? odd? natural? positive? negative? zero?
				 divisible-by? prime? /mod /rem /%
				 div trunc-div div-eucl mod rem %
				 gcd lcm max min sign abs ceiling floor trunc fmod
				 maths.round0 maths.round'
				 int-part frac-part modf frexp ldexp	
				 sin cos tan asin acos atan atan2
				 square power exp sinh cosh tanh
				 dms->degs degs->dms rad->degs degs->rad
				 expt sqrt log log2 log'
				 pi pi/2 pi/4 pi*2 log2 e log2e log10e 
				 one/pi two/pi two/sqrt-pi sqrt2 one/sqrt2]) 

