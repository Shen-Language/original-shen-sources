(set *charcodes* (absvector 256))  

(address-> (value *charcodes*)  126 "~")
(address-> (value *charcodes*)  125  "}")
(address-> (value *charcodes*)  124  "|")
(address-> (value *charcodes*)  123  "{")
(address-> (value *charcodes*)  122  "z")
(address-> (value *charcodes*)  121  "y")
(address-> (value *charcodes*)  120  "x")
(address-> (value *charcodes*)  119  "w")
(address-> (value *charcodes*)  118  "v")
(address-> (value *charcodes*)  117  "u")
(address-> (value *charcodes*)  116  "t")
(address-> (value *charcodes*)  115  "s")
(address-> (value *charcodes*)  114  "r")
(address-> (value *charcodes*)  113  "q")
(address-> (value *charcodes*)  112  "p")
(address-> (value *charcodes*)  111  "o")
(address-> (value *charcodes*)  110  "n")
(address-> (value *charcodes*)  109  "m")
(address-> (value *charcodes*)  108  "l")
(address-> (value *charcodes*)  107  "k")
(address-> (value *charcodes*)  106  "j")
(address-> (value *charcodes*)  105  "i")
(address-> (value *charcodes*)  104  "h")
(address-> (value *charcodes*)  103  "g")
(address-> (value *charcodes*)  102  "f")
(address-> (value *charcodes*)  101  "e")
(address-> (value *charcodes*)  100  "d")
(address-> (value *charcodes*)  99  "c")
(address-> (value *charcodes*)  98  "b")
(address-> (value *charcodes*)  97  "a")
(address-> (value *charcodes*)  96  "`")
(address-> (value *charcodes*)  95  "_")
(address-> (value *charcodes*)  94  "^")
(address-> (value *charcodes*)  93  "]")
(address-> (value *charcodes*)  92  "\\")
(address-> (value *charcodes*)  91  "[")
(address-> (value *charcodes*)  90  "Z")
(address-> (value *charcodes*)  89  "Y")
(address-> (value *charcodes*)  88  "X")
(address-> (value *charcodes*)  87  "W")
(address-> (value *charcodes*)  86  "V")
(address-> (value *charcodes*)  85  "U")
(address-> (value *charcodes*)  84  "T")
(address-> (value *charcodes*)  83  "S")
(address-> (value *charcodes*)  82  "R")
(address-> (value *charcodes*)  81  "Q")
(address-> (value *charcodes*)  80  "P")
(address-> (value *charcodes*)  79  "O")
(address-> (value *charcodes*)  78  "N")
(address-> (value *charcodes*)  77  "M")
(address-> (value *charcodes*)  76  "L")
(address-> (value *charcodes*)  75  "K")
(address-> (value *charcodes*)  74  "J")
(address-> (value *charcodes*)  73  "I")
(address-> (value *charcodes*)  72  "H")
(address-> (value *charcodes*)  71  "G")
(address-> (value *charcodes*)  70  "F")
(address-> (value *charcodes*)  69  "E")
(address-> (value *charcodes*)  68  "D")
(address-> (value *charcodes*)  67  "C")
(address-> (value *charcodes*)  66  "B")
(address-> (value *charcodes*)  65  "A")
(address-> (value *charcodes*)  64  "@")
(address-> (value *charcodes*)  63  "?")
(address-> (value *charcodes*)  62  ">")
(address-> (value *charcodes*)  61  "=")
(address-> (value *charcodes*)  60  "<")
(address-> (value *charcodes*)  59  ";")
(address-> (value *charcodes*)  58  ":")
(address-> (value *charcodes*)  57  "9")
(address-> (value *charcodes*)  56  "8")
(address-> (value *charcodes*)  55  "7")
(address-> (value *charcodes*)  54  "6")
(address-> (value *charcodes*)  53  "5")
(address-> (value *charcodes*)  52  "4")
(address-> (value *charcodes*)  51  "3")
(address-> (value *charcodes*)  50  "2")
(address-> (value *charcodes*)  49  "1")
(address-> (value *charcodes*)  48  "0")
(address-> (value *charcodes*)  47  "/")
(address-> (value *charcodes*)  46  ".")
(address-> (value *charcodes*)  45  "-")
(address-> (value *charcodes*)  44  ",")
(address-> (value *charcodes*)  43  "+")
(address-> (value *charcodes*)  42  "*")
(address-> (value *charcodes*)  41  ")")
(address-> (value *charcodes*)  40  "(")
(address-> (value *charcodes*)  39  "'")
(address-> (value *charcodes*)  38  "&")
(address-> (value *charcodes*)  37  "%")
(address-> (value *charcodes*)  36  "$")
(address-> (value *charcodes*)  35  "#")
(address-> (value *charcodes*)  34  (if (= (value *language*) "Common Lisp") 
                                         (FORMAT NIL "~C" (CODE-CHAR 34))
                                         (error "code char 34 undefined~%")))
(address-> (value *charcodes*)  33  "!")
(address-> (value *charcodes*)  32  " ")
(address-> (value *charcodes*)  13  
"
")
(address-> (value *charcodes*)  10  
"
")
(address-> (value *charcodes*)  9  "	")

(set *symbolcodes* (vector 128))   
                  
(address-> (value *symbolcodes*)  126 "~")
(address-> (value *symbolcodes*)  122  "z")
(address-> (value *symbolcodes*)  121  "y")
(address-> (value *symbolcodes*)  120  "x")
(address-> (value *symbolcodes*)  119  "w")
(address-> (value *symbolcodes*)  118  "v")
(address-> (value *symbolcodes*)  117  "u")
(address-> (value *symbolcodes*)  116  "t")
(address-> (value *symbolcodes*)  115  "s")
(address-> (value *symbolcodes*)  114  "r")
(address-> (value *symbolcodes*)  113  "q")
(address-> (value *symbolcodes*)  112  "p")
(address-> (value *symbolcodes*)  111  "o")
(address-> (value *symbolcodes*)  110  "n")
(address-> (value *symbolcodes*)  109  "m")
(address-> (value *symbolcodes*)  108  "l")
(address-> (value *symbolcodes*)  107  "k")
(address-> (value *symbolcodes*)  106  "j")
(address-> (value *symbolcodes*)  105  "i")
(address-> (value *symbolcodes*)  104  "h")
(address-> (value *symbolcodes*)  103  "g")
(address-> (value *symbolcodes*)  102  "f")
(address-> (value *symbolcodes*)  101  "e")
(address-> (value *symbolcodes*)  100  "d")
(address-> (value *symbolcodes*)  99  "c")
(address-> (value *symbolcodes*)  98  "b")
(address-> (value *symbolcodes*)  97  "a")
(address-> (value *symbolcodes*)  96  (if (= (value *language*) "Common Lisp") 
                                            "_backquote"
                                            "`"))
(address-> (value *symbolcodes*)  95  "_")
(address-> (value *symbolcodes*)  90  "Z")
(address-> (value *symbolcodes*)  89  "Y")
(address-> (value *symbolcodes*)  88  "X")
(address-> (value *symbolcodes*)  87  "W")
(address-> (value *symbolcodes*)  86  "V")
(address-> (value *symbolcodes*)  85  "U")
(address-> (value *symbolcodes*)  84  "T")
(address-> (value *symbolcodes*)  83  "S")
(address-> (value *symbolcodes*)  82  "R")
(address-> (value *symbolcodes*)  81  "Q")
(address-> (value *symbolcodes*)  80  "P")
(address-> (value *symbolcodes*)  79  "O")
(address-> (value *symbolcodes*)  78  "N")
(address-> (value *symbolcodes*)  77  "M")
(address-> (value *symbolcodes*)  76  "L")
(address-> (value *symbolcodes*)  75  "K")
(address-> (value *symbolcodes*)  74  "J")
(address-> (value *symbolcodes*)  73  "I")
(address-> (value *symbolcodes*)  72  "H")
(address-> (value *symbolcodes*)  71  "G")
(address-> (value *symbolcodes*)  70  "F")
(address-> (value *symbolcodes*)  69  "E")
(address-> (value *symbolcodes*)  68  "D")
(address-> (value *symbolcodes*)  67  "C")
(address-> (value *symbolcodes*)  66  "B")
(address-> (value *symbolcodes*)  65  "A")
(address-> (value *symbolcodes*)  64  "@")
(address-> (value *symbolcodes*)  63  "?")
(address-> (value *symbolcodes*)  62  ">")
(address-> (value *symbolcodes*)  61  "=")
(address-> (value *symbolcodes*)  60  "<")
(address-> (value *symbolcodes*)  57  "9")
(address-> (value *symbolcodes*)  56  "8")
(address-> (value *symbolcodes*)  55  "7")
(address-> (value *symbolcodes*)  54  "6")
(address-> (value *symbolcodes*)  53  "5")
(address-> (value *symbolcodes*)  52  "4")
(address-> (value *symbolcodes*)  51  "3")
(address-> (value *symbolcodes*)  50  "2")
(address-> (value *symbolcodes*)  49  "1")
(address-> (value *symbolcodes*)  48  "0")
(address-> (value *symbolcodes*)  47  "/")
(address-> (value *symbolcodes*)  46  ".")
(address-> (value *symbolcodes*)  45  "-")
(address-> (value *symbolcodes*)  43  "+")
(address-> (value *symbolcodes*)  42  "*")
(address-> (value *symbolcodes*)  39  (if (= (value *language*) "Common Lisp") 
                                            "_quote"
                                            "'"))
(address-> (value *symbolcodes*)  38  "&")
(address-> (value *symbolcodes*)  37  "%")
(address-> (value *symbolcodes*)  36  "$")
(address-> (value *symbolcodes*)  35  (if (= (value *language*) "Common Lisp") 
                                           "_hash"
                                           "#"))
(address-> (value *symbolcodes*)  33  "!")     

(define byte->string
  N ->  (<-address (value *charcodes*) N))
  
(define lineread
  -> (lineread-loop (read-byte) []))

(define lineread-loop
  Byte _ -> (error "line read aborted")  where (= Byte (hat))
  Byte Bytes -> (let Line (compile (function <st_input>) Bytes [])
                      (if (or (= Line (fail)) (empty? Line))
                          (lineread-loop (read-byte) (append Bytes [Byte]))
                          Line))	where (element? Byte [(newline) (carriage-return)])
  Byte Bytes -> (lineread-loop (read-byte) (append Bytes [Byte])))

(define read-file
  File -> (let Bytelist (read-file-as-bytelist File)
               (compile (function <st_input>) Bytelist (function read-error))))

(define read-error
  Bytes -> (error "read error here:~%~% ~A~%" (compress-50 50 Bytes)))

(define compress-50
  _ [] -> ""
  0 _ -> ""
  N [Byte | Bytes] -> (cn (byte->string Byte) (compress-50 (- N 1) Bytes)))

(defcc <st_input>
  <lsb> <st_input1> <rsb> <st_input2> 
    := [(macroexpand (cons_form <st_input1>)) | <st_input2>];
  <lrb>  <st_input1> <rrb> <st_input2> 
   := (package-macro (macroexpand <st_input1>) <st_input2>);
  <lcurly> <st_input> := [{ | <st_input>];
  <rcurly> <st_input> := [} | <st_input>];    
  <bar> <st_input> := [bar! | <st_input>];  
  <semicolon> <st_input> := [; | <st_input>];
  <colon> <equal> <st_input> := [:= | <st_input>];
  <colon> <minus> <st_input> := [:- | <st_input>];
  <colon> <st_input> := [: | <st_input>];
  <comma> <st_input> := [, | <st_input>];
  <comment> <st_input> := <st_input>;
  <atom> <st_input> := [(macroexpand <atom>) | <st_input>];
  <whitespaces> <st_input> := <st_input>;
  <e> := [];)
  
(defcc <lsb>
   -*- := (if (= -*- 91) skip (fail));)  
   
(defcc <rsb>
   -*- := (if (= -*- 93) skip (fail));)     
  
(defcc <lcurly>
  -*- := (if (= -*- 123) skip (fail));)
  
(defcc <rcurly>
  -*- := (if (= -*- 125) skip (fail));)
  
(defcc <bar>
  -*- := (if (= -*- 124) skip (fail));)  
  
(defcc <semicolon>
  -*- := (if (= -*- 59) skip (fail));) 
  
(defcc <colon>
  -*- := (if (= -*- 58) skip (fail));)     
      
(defcc <comma>
  -*- := (if (= -*- 44) skip (fail));)  
  
(defcc <equal>
   -*- := (if (= -*- 61) skip (fail));)     
   
(defcc <minus>
   -*- := (if (= -*- 45) skip (fail));)      
  
(defcc <lrb>
  -*- := (if (= -*- 40) skip (fail));)
  
(defcc <rrb>
  -*- := (if (= -*- 41) skip (fail));)   
  
(defcc <atom>
  <str>; 
  <number>; 
  <sym>;)

(defcc <sym>
  <alpha> <symchars> := (intern (cn <alpha> <symchars>));
  <alpha> := (intern <alpha>);)
  
(defcc <symchars>
   <symchar> <symchars> := (cn <symchar> <symchars>);
   <symchar> := <symchar>;)  
   
(defcc <symchar>
    <alpha>;
    <digit->string>;)

(defcc <digit->string>   
  -*- := (if (digit-byte? -*-) 
             (byte->string -*-) 
             (fail));)   

(define digit-byte?
  48 -> true
  49 -> true
  50 -> true
  51 -> true 
  52 -> true
  53 -> true 
  54 -> true 
  55 -> true
  56 -> true 
  57 -> true
  _ -> false)
   
(defcc <alpha>
  -*- := (let S (symbol-byte->string -*-)
             (if (= S (fail))  
                 (fail)
                 S));)
                 
(define symbol-byte->string
  Byte -> (<-address (value *symbolcodes*) Byte))              
  
(defcc <str>
  <dbq> <strcontents> <dbq> := <strcontents>;)
  
(defcc <dbq>
  -*- := (if (= -*- 34) skip (fail));)    
  
(defcc <strcontents>
  <backslash> <byte> <strcontents> := (cn <byte> <strcontents>);
  <strc> <strcontents> := (cn <strc> <strcontents>);
  <e> := "";)
  
(defcc <byte>
  -*- := (byte->string -*-);)  
  
(defcc <strc>
  -*- := (if (= -*- 34) (fail) (byte->string -*-));)
  
(defcc <backslash>
  -*- := (if (= -*- 92) skip (fail));)
  
(defcc <number>
   <minus> <number> := (- 0 <number>);
   <plus> <number> := <number>;
   <predigits> <stop> <postdigits> 
   := (+ (pre (reverse <predigits>) 0) (post <postdigits> 1));
   <digits> := (pre (reverse <digits>) 0);)
   
(defcc <plus>
  -*- := (if (= -*-  43) skip (fail));)
  
(defcc <stop>
  -*- := (if (= -*- 46) skip (fail));)      
   
(defcc <predigits>
    <digits>;
    <e> := [];)
    
(defcc <postdigits>
    <digits>;)

(defcc <digits>
   <digit> <digits> := [<digit> | <digits>];
   <digit> := [<digit>];)
 
(defcc <digit>
  -*- := (if (digit-byte? -*-) (byte->digit -*-) (fail));)
  
(define byte->digit  
  48 -> 0   
  49 -> 1  
  50 -> 2  
  51 -> 3  
  52 -> 4  
  53 -> 5  
  54 -> 6
  55 -> 7   
  56 -> 8   
  57 -> 9)
  
(define pre
  [] _ -> 0
  [N | Ns] Expt -> (+ (* (expt 10 Expt) N) (pre Ns (+ Expt 1))))
  
(define post
  [] _ -> 0
  [N | Ns] Expt -> (+ (* (expt 10 (- 0 Expt)) N) (post Ns (+ Expt 1)))) 
    
(define expt
  _ 0 -> 1
  Base Expt -> (* Base (expt Base (- Expt 1)))  where (> Expt 0)
  Base Expt -> (* 1.0 (/ (expt Base (+ Expt 1)) Base)))  
  
(defcc <st_input1>
  <st_input> := <st_input>;)

(defcc <st_input2>
  <st_input> := <st_input>;)

(defcc <comment>
  <backslash> <times> <any> <times> <backslash> := skip;)  
 
(defcc <times>
  -*- := (if (= -*- 42) skip (fail));)       

(defcc <any>
  <comment> <any> := skip;
  <blah> <any> := skip;
  <e> := skip;)

(defcc <blah>
  -*- := (if (end-of-comment? -s-) (fail) skip);)

(define end-of-comment?
  [42 92 | _] -> true   
  _ -> false)  

(defcc <whitespaces>
  <whitespace> <whitespaces> := skip;
  <whitespace> := skip;)

(defcc <whitespace>
  -*- := (let Case -*-
              (cases (= Case 32) skip 
                     (= Case 13) skip
                     (= Case 10) skip
                     (= Case 9) skip
                     true (fail)));)                      

(define cons_form
  [] -> []
  [X bar! Y] -> [cons X Y]	
  [X | Y] -> [cons X (cons_form Y)])  
 
(define package-macro
    [package null _ | Code] Stream -> (append Code Stream)
    [package PackageName Exceptions | Code] Stream
     -> (let ListofExceptions (eval-without-macros Exceptions)
             Record (record-exceptions ListofExceptions PackageName)
             (append (packageh PackageName ListofExceptions Code) Stream))
    X Stream -> [X | Stream])  

(define record-exceptions 
  ListofExceptions PackageName 
   -> (let CurrExceptions (trap-error (get PackageName external-symbols) (/. E []))
           AllExceptions (union ListofExceptions CurrExceptions)
           (put PackageName external-symbols AllExceptions)))   
       
(define packageh
    PackageName Exceptions [X | Y] 
      -> [(packageh PackageName Exceptions X) | (packageh PackageName Exceptions Y)]
    PackageName Exceptions X -> X  
                 where (or (sysfunc? X) (variable? X) (element? X Exceptions)
                           (doubleunderline? X) (singleunderline? X))
    PackageName Exceptions X -> (concat PackageName X)   
             where (and (symbol? X) (not (prefix? ["s" "h" "e" "n" "-"] (explode X))))
    _ _ X -> X) 