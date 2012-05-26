\* check the type security of a Lisp program and write it out with type annotations. *\
(define check
  File -> (do (set *typeinfo* [])
              (tc +)
              (load File)
              (tc -)
              (write-code-to-file (read-file File)
                                  (cn File ".out") 
                                  (value *typeinfo*))))
                                  
\* Write code to file by annotating it and pickling it in a string for nice formating. *\
(define write-code-to-file
  Code Out Types -> (let Stream (open file Out out)
                         Annotate (annotate Code Types)
                         String (pickle Annotate)
                         Print (pr String Stream)
                         (close Stream)))

(define pickle
  [] -> ""
  [Def | Defs] -> (cn (make-string "~R~%~%" Def) (pickle Defs)))

(define annotate
  Code Types -> (map (/. C (annotate-def C Types)) Code))

(define annotate-def
  [defun F Parameters Code] Types 
   -> (let Type (assoc F Types)
           (if (empty? Type)
               [defun F Code]
               [defun F Parameters 
                        [declare | (declarations Parameters (tl Type))]
                        Code])))
                      
(define declarations
  [] _ -> []
  [X | Y] [A --> B] -> [[type A X] | (declarations Y B)]) 

\* convert defun to nested lambda expr *\  
(define mk_lambda
   [X] Body -> [lambda X Body]
   [X | Y] Body -> [lambda X (mk_lambda Y Body)])

\* Record the type info *\
(define record
  F A -> (set *typeinfo* [[F | A] | (value *typeinfo*)]))

(map specialise [if equal]) 

(datatype tiny_lisp_type_theory

  let Declare (record F A)
  ________________________
  (record-type F A);

	let Lambda (mk_lambda Xs Body)
	F : A >> Lambda : A;
  (record-type F A);
	______________________
	(defun F Xs Body) : A;

	\* slightly simplified; (car ()) is actually () in CL *\
	_______________________
	car : ((list A) --> A);

	_____________________________
	cdr : ((list A) --> (list A));

  X : A; Y : A;
	__________________
	(equal X Y) : bool;

  X : bool; Y : A; Z : A;
	_______________________
	(if X Y Z) : A;

	_________
	t : bool;

	__________
	() : bool;)