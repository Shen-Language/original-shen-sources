Square
pages lower than others
no hide
page breaks
chapter begins on right
cover ... need to be reduced(set shen-*system* (remove pr (value shen-*system*)))
(package shen- [codepoint] 

(define pr' 
  String Stream -> (pr-help (compose (value *printer*) String) Stream)) 

(define prompt
  -> (if (value *tc*)
         (output  "~%~%(~A+) " (length (value *history*)))
         (output  "~%~%(~A-) " (length (value *history*)))))
  
(define pr-help
  "" Stream -> ""
  (@s "c#" Ss) Stream
   -> (let CodePointString (code-point-string Ss)
           AfterCodePoint (after-codepoint Ss)
           Write (write-byte (decimalise CodePointString) Stream)
          (@s "c#" CodePointString ";" (pr-help AfterCodePoint Stream)))  
  (@s S Ss) Stream -> (let Write (codepoint (unit-string->byte S) Stream)
                           (cn S (pr-help Ss Stream))))
                          
(define code-point-string
  (@s ";" _) -> ""
  (@s S Ss) -> (@s S (code-point-string Ss))  
                     where (element? S ["0" "1" "2" "3" "4" "5" "6" "7" "8" "9" "0"])
  S -> (error "code point parse error ~A~%" S))                          
                          
(define after-codepoint
   "" -> ""
   (@s ";" Ss) -> Ss
   (@s _ Ss) -> (after-codepoint Ss))                          
                          
(define decimalise
  S -> (pre (reverse (digits->integers S)) 0))

(define digits->integers
  (@s "0" S) -> [0 | (digits->integers S)]
  (@s "1" S) -> [1 | (digits->integers S)]
  (@s "2" S) -> [2 | (digits->integers S)]
  (@s "3" S) -> [3 | (digits->integers S)]
  (@s "4" S) -> [4 | (digits->integers S)]
  (@s "5" S) -> [5 | (digits->integers S)]
  (@s "6" S) -> [6 | (digits->integers S)]
  (@s "7" S) -> [7 | (digits->integers S)]
  (@s "8" S) -> [8 | (digits->integers S)]
  (@s "9" S) -> [9 | (digits->integers S)]
   _ -> [])

(define unit-string->byte 
   "e" -> 101	"E" -> 69
   "t" -> 116	"T" -> 84
   "a" -> 97	"A" -> 65
   "o" -> 111	"O" -> 79
   "n" -> 110	"N" -> 78
   "i" -> 105	"I" -> 73
   "r" -> 114	"R" -> 82
   "s" -> 115	"S" -> 83
   "h" -> 104	"H" -> 72
   "d" -> 100	"D" -> 68
   "+" -> 43	"-" -> 45
   "0" -> 48	"1" -> 49
   "2" -> 50	"3" -> 51
   "4" -> 52	"5" -> 53
   "6" -> 54	"7" -> 55
   "8" -> 56	"9" -> 57
   "l" -> 108	"L" -> 76
   "f" -> 102	"F" -> 70
   "m" -> 109	"M" -> 77
   "c" -> 99	"C" -> 67
   "(" -> 40	")" -> 41
   "u" -> 117	"U" -> 85
   "g" -> 103	"G" -> 71
   "y" -> 121	"Y" -> 89
   "p" -> 112   "P" -> 80
   "w" -> 119	"W" -> 87
   "b" -> 98	"B" -> 66
   "v" -> 118	"V" -> 86	
   "k" -> 107	"K" -> 75
   "x" -> 120	"X" -> 88
   "j" -> 106	"J" -> 74
   "q" -> 113	"Q" -> 81
   "z" -> 122	"Z" -> 90  
   "[" -> 91	"]" -> 93
   "{" -> 123	"}" -> 125
   "=" -> 61	"_" -> 95
   "!" -> 33	"?" -> 63
   "#" -> 35     
    X -> 13	where (= X (newline-string))
   "$" -> 36	"&" -> 38   
   "*" -> 42	"/" -> 47
   "," -> 44	"." -> 46
   ":" -> 58	";" -> 59
   "<" -> 60	">" -> 62
   "@" -> 64	"%" -> 37
   "'" -> 39	"`" -> 96
   "|" -> 124	"~" -> 126
   "\\" -> 92	" " -> 32
   "\"" -> 34
   X -> (error "Cannot map unit string ~S to byte~%" X))  

)

(define codepoint
  N S -> (PROGN (FORMAT S "~C" (CODE-CHAR N)) (FORCE-OUTPUT S) (FINISH-OUTPUT S)))

(define pr X Y -> (shen-pr' X Y))