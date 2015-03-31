\* Copyright (c) 2015, Willi Riha

All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:
1. Redistributions of source code must retain the above copyright
   notice, this list of conditions and the following disclaimer.
2. Redistributions in binary form must reproduce the above copyright
   notice, this list of conditions and the following disclaimer in the
   documentation and/or other materials provided with the distribution.
3. The name of Willi Riha may not be used to endorse or promote products
   derived from this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY Willi Riha ''AS IS'' AND ANY
EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED
WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL Willi Riha BE LIABLE FOR ANY
DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES
(INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES;
LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND
ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
(INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS
SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE. *\

(package random [maths rand01 rand-int rand-Knuth rand-int-Knuth]

(if (package? maths)
    skip
    (error "this program requires the maths package; see www.shenlanguage/library.htm"))

(datatype seed

    ___________________
    (value *seed*) : number;

    ________________________
    (value *seed1*) : number;
    
    ________________________
    (value *seed2*) : number;)

(set *seed1* 11111)  \\ or whatever
(set *seed2* 99999999)

(define rand01 \\ generates a random number in (0 1)
  {--> number}
  -> (let Y1 (mod (* 40014 (value *seed1*)) 2147583563)
          Y2 (mod (* 40692 (value *seed2*)) 2147583399)
          S1 (set *seed1* Y1)
          S2 (set *seed2* Y2)
          X  (mod(- Y1 Y2) 2147483562)
          (if (= X 0) (/ 2147483562 2147483563) (/ X 2147483563))))

(define rand-int \\ generates a random number in [1 B]
  {number --> number}
  B -> (let Y1 (mod (* 40014 (value *seed1*)) 2147583563)
            Y2 (mod(* 40692 (value *seed2*)) 2147583399)
            S1 (set *seed1* Y1)
            S2 (set *seed2* Y2)
            (+ (mod (- Y1 Y2) B) 1)))
                 
(set *seed* 87569)  \\ My random choice - Mark

(define rand-Knuth \\ generates a random integer in [0 134455]
  {--> number}
   -> (set *seed* (mod (+ (* 8121 (value *seed*)) 28411) 134456)))

(define rand-int-Knuth \\ generates a random integer in [A B]
  {(list number) --> number}
   [A B] -> (+ (div (* (- (+ B 1) A) (rand-Knuth)) 134455) A)) )
                    