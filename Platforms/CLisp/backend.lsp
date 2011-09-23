"                                                   The License
 
 The user is free to produce commercial applications with the software, to distribute these applications in source or binary  form, and to charge monies for them as he sees fit and in concordance with the laws of the land subject to the following  license.
 
 1. The license applies to all the software and all derived software and must appear on such.
 2. It is illegal to distribute the software without this license attached to it and use of the software implies agreement 
    with the license as such. It is illegal for anyone who is not the copyright holder to tamper with or change the license.
 3. Neither the names of Lambda Associates or the copyright holder may be used to endorse or promote products built using
     the software without specific prior written permission from the copyright holder.
 4. That possession of this license does not confer on the copyright holder any special contractual obligation towards the    user. That in no event shall the copyright holder be liable for any direct, indirect, incidental, special, exemplary or   consequential damages (including but not limited to procurement of substitute goods or services, loss of use, data, or    profits; or business interruption), however caused and on any theory of liability, whether in contract, strict liability   or tort (including negligence) arising in any way out of the use of the software, even if advised of the possibility of   such damage. 
5. It is permitted for the user to change the software, for the purpose of improving performance, correcting an error, or    porting to a new platform, and distribute the modified version of Shen (hereafter the modified version) provided the     resulting program conforms in all respects to the Shen standard and is issued under that title. The user must it clear   with his distribution that he/she is the author of the changes and what these changes are and why. 
6. Derived versions of this software in whatever form are subject to the same restrictions. In particular it is not          permitted to make derived copies of this software which do not conform to the Shen standard or appear under a different title.
7. It is permitted to distribute versions of Shen which incorporate libraries, graphics or other facilities which are not    part of the Shen standard.

For an explication of this license see http://www.lambdassociates.org/News/june11/license.htm which explains this license in full."

(DEFUN boot (File)
  (LET* ((SourceCode (openfile File))
         (ObjectCode (MAPCAR 
                       (FUNCTION (LAMBDA (X) (shen-kl-to-lisp NIL X))) SourceCode)))
        (DELETE-FILE (FORMAT NIL "~A.lsp" File))
        (writefile (FORMAT NIL "~A.lsp" File) ObjectCode)))

(DEFUN writefile (File Out)
    (WITH-OPEN-FILE (OUTSTREAM File
                               :DIRECTION :OUTPUT 
                               :IF-EXISTS :OVERWRITE
                               :IF-DOES-NOT-EXIST :CREATE)
    (FORMAT OUTSTREAM "~%")
    (MAPC (FUNCTION (LAMBDA (X) (FORMAT OUTSTREAM "~S~%~%" X))) Out)
  File))

(DEFUN openfile (File)
 (WITH-OPEN-FILE (In File :DIRECTION :INPUT)
   (DO ((R T) (Rs NIL)) 
      ((NULL R) (NREVERSE (CDR Rs)))
       (SETQ R (READ In NIL NIL)) 
       (PUSH R Rs))))

(DEFUN shen-kl-to-lisp (V78 V79)
 (BLOCK NIL
  (IF (MEMBER V79 V78) (RETURN V79)
   (TAGBODY
    (IF (CONSP V79)
     (LET ((Car112 (CAR V79)) (Cdr113 (CDR V79)))
      (TAGBODY
       (IF (EQ 'type Car112)
        (IF (CONSP Cdr113)
         (LET ((Cdr85 (CDR Cdr113)))
          (IF (CONSP Cdr85)
           (IF (NULL (CDR Cdr85)) (RETURN (shen-kl-to-lisp V78 (CAR Cdr113)))
            (GO tag81))
           (GO tag81)))
         (GO tag81)))
       tag81
       (TAGBODY
        (IF (EQ 'lambda Car112)
         (IF (CONSP Cdr113)
          (LET ((Car90 (CAR Cdr113)) (Cdr91 (CDR Cdr113)))
           (IF (CONSP Cdr91)
            (IF (NULL (CDR Cdr91))
             (RETURN
              (CONS 'FUNCTION
               (CONS
                (CONS 'LAMBDA
                 (CONS (CONS Car90 NIL)
                  (CONS (shen-kl-to-lisp (CONS Car90 V78) (CAR Cdr91)) NIL)))
                NIL)))
             (GO tag86))
            (GO tag86)))
          (GO tag86)))
        tag86
        (TAGBODY
         (IF (EQ 'let Car112)
          (IF (CONSP Cdr113)
           (LET ((Car98 (CAR Cdr113)) (Cdr99 (CDR Cdr113)))
            (IF (CONSP Cdr99)
             (LET ((Cdr97 (CDR Cdr99)))
              (IF (CONSP Cdr97)
               (IF (NULL (CDR Cdr97))
                (RETURN
                 (CONS 'LET
                  (CONS
                   (CONS (CONS Car98 (CONS (shen-kl-to-lisp V78 (CAR Cdr99)) NIL))
                    NIL)
                   (CONS (shen-kl-to-lisp (CONS Car98 V78) (CAR Cdr97)) NIL))))
                (GO tag92))
               (GO tag92)))
             (GO tag92)))
           (GO tag92)))
         tag92
         (TAGBODY
          (IF (EQ 'defun Car112)
           (IF (CONSP Cdr113)
            (LET ((Cdr107 (CDR Cdr113)))
             (IF (CONSP Cdr107)
              (LET ((Car105 (CAR Cdr107)) (Cdr106 (CDR Cdr107)))
               (IF (CONSP Cdr106)
                (IF (NULL (CDR Cdr106))
                 (RETURN
                  (CONS 'DEFUN
                   (CONS (CAR Cdr113)
                    (CONS Car105
                     (CONS (shen-kl-to-lisp Car105 (CAR Cdr106)) NIL)))))
                 (GO tag100))
                (GO tag100)))
              (GO tag100)))
            (GO tag100)))
          tag100
          (IF (EQ 'cond Car112)
           (RETURN (CONS 'COND (MAPCAR #'(LAMBDA (C) (shen-cond_code V78 C)) (shen-insert-default Cdr113))   ))
           (IF (MEMBER Car112 V78)
            (RETURN
             (shen-higher-order-code Car112
              (MAPCAR #'(LAMBDA (Y) (shen-kl-to-lisp V78 Y)) Cdr113)))
            (IF (CONSP Car112)
             (RETURN
              (shen-higher-order-code (shen-kl-to-lisp V78 Car112)
               (MAPCAR #'(LAMBDA (W) (shen-kl-to-lisp V78 W)) Cdr113)))
             (IF (SYMBOLP Car112)
              (RETURN
               (shen-assemble-application Car112
                (MAPCAR #'(LAMBDA (Y) (shen-kl-to-lisp V78 Y)) Cdr113)))
              (GO tag80)))))))))))
    tag80
    (IF (AND (SYMBOLP V79) (NOT (NULL V79)))
     (RETURN (CONS 'QUOTE (CONS V79 NIL))) (RETURN V79))))))      

(DEFUN shen-insert-default (V1)
 (BLOCK NIL
  (IF (NULL V1)
   (RETURN
    (CONS
     (CONS 'true (CONS (CONS 'ERROR (CONS "error: cond failure~%" NIL)) NIL))
     NIL))
   (TAGBODY
    (IF (CONSP V1)
     (LET ((Car8 (CAR V1)))
      (IF (CONSP Car8)
       (LET ((Cdr7 (CDR Car8)))
        (IF (EQ 'true (CAR Car8))
         (IF (CONSP Cdr7) (IF (NULL (CDR Cdr7)) (RETURN V1) (GO tag2))
          (GO tag2))
         (GO tag2)))
       (GO tag2))))
    tag2
    (IF (CONSP V1) (RETURN (CONS (CAR V1) (shen-insert-default (CDR V1))))
     (RETURN (ERROR "shen-insert-default has failed")))))))     
    
(DEFUN shen-higher-order-code (V3394 V3395)
 (CONS 'let
  (CONS 'Args
   (CONS (CONS 'LIST V3395)
    (CONS
     (CONS 'let
      (CONS 'NewF
       (CONS (CONS 'shen-maplispsym (CONS V3394 NIL))
        (CONS
         (CONS 'trap-error
          (CONS (CONS 'APPLY (CONS 'NewF (CONS 'Args NIL)))
           (CONS
            (CONS 'lambda
             (CONS 'E
              (CONS
               (CONS 'COND
                (CONS
                 (CONS (CONS 'shen-arity-error? (CONS V3394 (CONS 'Args NIL)))
                  (CONS
                   (CONS 'shen-funcall
                    (CONS
                     (CONS 'EVAL
                      (CONS (CONS 'shen-nest-lambda (CONS V3394 (CONS 'NewF NIL)))
                       NIL))
                     (CONS 'Args NIL)))
                   NIL))
                 (CONS
                  (CONS
                   (CONS 'EQ
                    (CONS 'NewF (CONS (CONS 'QUOTE (CONS 'or NIL)) NIL)))
                   (CONS
                    (CONS 'shen-funcall
                     (CONS
                      (CONS 'lambda
                       (CONS 'X1
                        (CONS
                         (CONS 'lambda
                          (CONS 'X2
                           (CONS (CONS 'or (CONS 'X1 (CONS 'X2 NIL))) NIL)))
                         NIL)))
                      (CONS 'Args NIL)))
                    NIL))
                  (CONS
                   (CONS
                    (CONS 'EQ
                     (CONS 'NewF (CONS (CONS 'QUOTE (CONS 'and NIL)) NIL)))
                    (CONS
                     (CONS 'shen-funcall
                      (CONS
                       (CONS 'lambda
                        (CONS 'X1
                         (CONS
                          (CONS 'lambda
                           (CONS 'X2
                            (CONS (CONS 'and (CONS 'X1 (CONS 'X2 NIL))) NIL)))
                          NIL)))
                       (CONS 'Args NIL)))
                     NIL))
                   (CONS
                    (CONS
                     (CONS 'EQ
                      (CONS 'NewF
                       (CONS (CONS 'QUOTE (CONS 'trap-error NIL)) NIL)))
                     (CONS
                      (CONS 'shen-funcall
                       (CONS
                        (CONS 'lambda
                         (CONS 'X1
                          (CONS
                           (CONS 'lambda
                            (CONS 'X2
                             (CONS (CONS 'trap-error (CONS 'X1 (CONS 'X2 NIL)))
                              NIL)))
                           NIL)))
                        (CONS 'Args NIL)))
                      NIL))
                    (CONS
                     (CONS
                      (CONS 'shen-bad-lambda-call? (CONS 'NewF (CONS 'Args NIL)))
                      (CONS (CONS 'shen-funcall (CONS 'NewF (CONS 'Args NIL))) NIL))
                     (CONS
                      (CONS T (CONS (CONS 'shen-relay-error (CONS 'E NIL)) NIL))
                      NIL)))))))
               NIL)))
            NIL)))
         NIL))))
     NIL)))))

(DEFUN shen-relay-error (E) (error-to-string (ERROR E)))

(DEFUN shen-funcall (V34 V35)
 (COND ((NULL V35) V34)
  ((CONSP V35) (shen-funcall (FUNCALL V34 (CAR V35)) (CDR V35)))
  (T (ERROR "shen-funcall has failed~%"))))

(DEFUN shen-arity-error? (V36 V37)
   (AND (SYMBOLP V36) (> (trap-error (arity V36) #'(LAMBDA (E) -1)) (LIST-LENGTH V37))))

(DEFUN shen-bad-lambda-call? (F Args) (AND (FUNCTIONP F) (NOT (= (LIST-LENGTH Args) 1))))

(DEFUN shen-nest-lambda (F NewF) (shen-nest-lambda-help NewF (trap-error (arity F) #'(LAMBDA (E) -1))))

(DEFUN shen-nest-lambda-help (V18 V19)
 (COND ((ZEROP V19) V18)
  (T
   (LET ((X (GENSYM "Y")))
    (CONS 'lambda
     (CONS X (CONS (shen-nest-lambda-help (shen-add-p V18 X) (1- V19)) NIL)))))))

(DEFUN shen-add-p (V41 V42)
 (COND ((CONSP V41) (APPEND V41 (CONS V42 NIL)))
  (T (CONS V41 (CONS V42 NIL)))))

(DEFUN shen-cond_code (V43 V44)
 (COND
  ((AND (CONSP V44) (CONSP (CDR V44)) (NULL (CDR (CDR V44))))
   (CONS (shen_lisp_test V43 (CAR V44))
    (CONS (shen-kl-to-lisp V43 (CAR (CDR V44))) NIL)))
  (T (ERROR "shen-cond_code has failed~%"))))

(DEFUN shen_lisp_test (V47 V48)
 (COND ((EQ 'true V48) T)
  ((AND (CONSP V48) (EQ 'and (CAR V48)))
   (CONS 'AND (MAPCAR #'(LAMBDA (X) (shen-wrap (shen-kl-to-lisp V47 X))) (CDR V48))))
  (T (shen-wrap (shen-kl-to-lisp V47 V48)))))

(DEFUN shen-wrap (V23)
 (BLOCK NIL
  (TAGBODY
   (IF (CONSP V23)
    (LET ((Car119 (CAR V23)) (Cdr120 (CDR V23)))
     (TAGBODY
      (IF (EQ 'cons? Car119)
       (IF (CONSP Cdr120)
        (IF (NULL (CDR Cdr120)) (RETURN (CONS 'CONSP Cdr120)) (GO tag25))
        (GO tag25)))
      tag25
      (TAGBODY
       (IF (EQ 'string? Car119)
        (IF (CONSP Cdr120)
         (IF (NULL (CDR Cdr120)) (RETURN (CONS 'STRINGP Cdr120)) (GO tag28))
         (GO tag28)))
       tag28
       (TAGBODY
        (IF (EQ 'number? Car119)
         (IF (CONSP Cdr120)
          (IF (NULL (CDR Cdr120)) (RETURN (CONS 'NUMBERP Cdr120)) (GO tag31))
          (GO tag31)))
        tag31
        (TAGBODY
         (IF (EQ 'and Car119)
          (IF (CONSP Cdr120)
           (LET ((Cdr38 (CDR Cdr120)))
            (IF (CONSP Cdr38)
             (IF (NULL (CDR Cdr38))
              (RETURN
               (CONS 'AND
                (CONS (shen-wrap (CAR Cdr120)) (CONS (shen-wrap (CAR Cdr38)) NIL))))
              (GO tag34))
             (GO tag34)))
           (GO tag34)))
         tag34
         (TAGBODY
          (IF (EQ 'or Car119)
           (IF (CONSP Cdr120)
            (LET ((Cdr43 (CDR Cdr120)))
             (IF (CONSP Cdr43)
              (IF (NULL (CDR Cdr43))
               (RETURN
                (CONS 'OR
                 (CONS (shen-wrap (CAR Cdr120)) (CONS (shen-wrap (CAR Cdr43)) NIL))))
               (GO tag39))
              (GO tag39)))
            (GO tag39)))
          tag39
          (TAGBODY
           (IF (EQ 'not Car119)
            (IF (CONSP Cdr120)
             (IF (NULL (CDR Cdr120))
              (RETURN (CONS 'NOT (CONS (shen-wrap (CAR Cdr120)) NIL))) (GO tag44))
             (GO tag44)))
           tag44
           (TAGBODY
            (IF (EQ 'equal? Car119)
             (IF (CONSP Cdr120)
              (LET ((Car89 (CAR Cdr120)) (Cdr90 (CDR Cdr120)))
               (TAGBODY
                (IF (CONSP Cdr90)
                 (IF (NULL (CAR Cdr90))
                  (IF (NULL (CDR Cdr90)) (RETURN (CONS 'NULL (CONS Car89 NIL)))
                   (GO tag49))
                  (GO tag49)))
                tag49
                (TAGBODY
                 (IF (NULL Car89)
                  (IF (CONSP Cdr90)
                   (IF (NULL (CDR Cdr90)) (RETURN (CONS 'NULL Cdr90))
                    (GO tag52))
                   (GO tag52)))
                 tag52
                 (TAGBODY
                  (IF (CONSP Cdr90)
                   (LET ((Car88 (CAR Cdr90)))
                    (IF (CONSP Car88)
                     (LET ((Cdr62 (CDR Car88)))
                      (IF (CONSP Cdr62)
                       (LET ((Car61 (CAR Cdr62)))
                        (IF (NULL (CDR Cdr62))
                         (IF (NULL (CDR Cdr90))
                          (IF
                           (AND
                            (OR (SYMBOLP Car61)
                             (MEMBER Car61 '(true false)))
                            (EQ (CAR Car88) 'QUOTE))
                           (RETURN (CONS 'EQ Cdr120)) (GO tag55))
                          (GO tag55))
                         (GO tag55)))
                       (GO tag55)))
                     (GO tag55))))
                  tag55
                  (TAGBODY
                   (IF (CONSP Car89)
                    (LET ((Car86 (CAR Car89)) (Cdr87 (CDR Car89)))
                     (TAGBODY
                      (IF (CONSP Cdr87)
                       (LET ((Car73 (CAR Cdr87)))
                        (IF (NULL (CDR Cdr87))
                         (IF (CONSP Cdr90)
                          (IF (NULL (CDR Cdr90))
                           (IF
                            (AND
                             (OR (SYMBOLP Car73)
                              (MEMBER Car73 '(true false)))
                             (EQ Car86 'QUOTE))
                            (RETURN (CONS 'EQ Cdr120)) (GO tag64))
                           (GO tag64))
                          (GO tag64))
                         (GO tag64))))
                      tag64
                      (IF (EQ 'fail Car86)
                       (IF (NULL Cdr87)
                        (IF (CONSP Cdr90)
                         (IF (NULL (CDR Cdr90)) (RETURN (CONS 'EQ Cdr120))
                          (GO tag63))
                         (GO tag63))
                        (GO tag63))
                       (GO tag63)))))
                   tag63
                   (IF (CONSP Cdr90)
                    (LET ((Car84 (CAR Cdr90)) (Cdr85 (CDR Cdr90)))
                     (TAGBODY
                      (IF (CONSP Car84)
                       (IF (EQ 'fail (CAR Car84))
                        (IF (NULL (CDR Car84))
                         (IF (NULL Cdr85) (RETURN (CONS 'EQ Cdr120))
                          (GO tag75))
                         (GO tag75))
                        (GO tag75)))
                      tag75
                      (IF (NULL Cdr85)
                       (IF (AND (NUMBERP Car89) (< Car89 10000))
                        (RETURN (CONS 'EQ Cdr120))
                        (IF (AND (NUMBERP Car84) (< Car84 10000))
                         (RETURN (CONS 'EQ Cdr120))
                         (IF (STRINGP Car89) (RETURN (CONS 'EQUAL Cdr120))
                          (IF (STRINGP Car84) (RETURN (CONS 'EQUAL Cdr120))
                           (GO tag47)))))
                       (GO tag47))))
                    (GO tag47)))))))
              (GO tag47)))
            tag47
            (TAGBODY
             (IF (EQ 'shen-pvar? Car119)
              (IF (CONSP Cdr120)
               (LET ((Car94 (CAR Cdr120)))
                (IF (NULL (CDR Cdr120))
                 (RETURN
                  (CONS 'AND
                   (CONS (CONS 'ARRAYP Cdr120)
                    (CONS
                     (LIST 'NOT (LIST 'STRINGP Car94))
                     (CONS
                      (CONS 'EQ
                       (CONS (CONS 'AREF (CONS Car94 (CONS 0 NIL)))
                        (CONS (CONS 'QUOTE (CONS 'shen-pvar NIL)) NIL)))
                      NIL)))))
                 (GO tag91)))
               (GO tag91)))
             tag91
             (TAGBODY
              (IF (EQ 'tuple? Car119)
               (IF (CONSP Cdr120)
                (LET ((Car98 (CAR Cdr120)))
                 (IF (NULL (CDR Cdr120))
                  (RETURN
                   (CONS 'AND
                    (CONS (CONS 'ARRAYP Cdr120)
                     (CONS
                      (LIST 'NOT (LIST 'STRINGP Car98))
                      (CONS
                       (CONS 'EQ
                        (CONS (CONS 'AREF (CONS Car98 (CONS 0 NIL)))
                         (CONS (CONS 'QUOTE (CONS 'shen-tuple NIL)) NIL)))
                       NIL)))))
                  (GO tag95)))
                (GO tag95)))
              tag95
              (TAGBODY
               (IF (EQ 'greater? Car119)
                (IF (CONSP Cdr120)
                 (LET ((Cdr103 (CDR Cdr120)))
                  (IF (CONSP Cdr103)
                   (IF (NULL (CDR Cdr103)) (RETURN (CONS '> Cdr120))
                    (GO tag99))
                   (GO tag99)))
                 (GO tag99)))
               tag99
               (TAGBODY
                (IF (EQ 'greater-than-or-equal-to? Car119)
                 (IF (CONSP Cdr120)
                  (LET ((Cdr108 (CDR Cdr120)))
                   (IF (CONSP Cdr108)
                    (IF (NULL (CDR Cdr108)) (RETURN (CONS '>= Cdr120))
                     (GO tag104))
                    (GO tag104)))
                  (GO tag104)))
                tag104
                (TAGBODY
                 (IF (EQ 'less? Car119)
                  (IF (CONSP Cdr120)
                   (LET ((Cdr113 (CDR Cdr120)))
                    (IF (CONSP Cdr113)
                     (IF (NULL (CDR Cdr113)) (RETURN (CONS '< Cdr120))
                      (GO tag109))
                     (GO tag109)))
                   (GO tag109)))
                 tag109
                 (IF (EQ 'less-than-or-equal-to? Car119)
                  (IF (CONSP Cdr120)
                   (LET ((Cdr118 (CDR Cdr120)))
                    (IF (CONSP Cdr118)
                     (IF (NULL (CDR Cdr118)) (RETURN (CONS '<= Cdr120))
                      (GO tag24))
                     (GO tag24)))
                   (GO tag24))
                  (GO tag24))))))))))))))))
   tag24 (RETURN (CONS 'shen-wrapper (CONS V23 NIL))))))

(DEFUN shen-wrapper (V50)
 (COND ((EQ 'true V50) T) ((EQ 'false V50) NIL)
  (T (ERROR "boolean expected: not ~S~%" V50))))

(DEFUN shen-assemble-application (V4815 V4816)
 (BLOCK NIL
  (TAGBODY
   (IF (EQ 'hd V4815)
    (IF (CONSP V4816)
     (IF (NULL (CDR V4816)) (RETURN (CONS 'CAR V4816)) (GO tag4819))
     (GO tag4819)))
   tag4819
   (TAGBODY
    (IF (EQ 'tl V4815)
     (IF (CONSP V4816)
      (IF (NULL (CDR V4816)) (RETURN (CONS 'CDR V4816)) (GO tag4822))
      (GO tag4822)))
    tag4822
    (TAGBODY
     (IF (EQ 'cons V4815)
      (IF (CONSP V4816)
       (LET ((Cdr4829 (CDR V4816)))
        (IF (CONSP Cdr4829)
         (IF (NULL (CDR Cdr4829)) (RETURN (CONS 'CONS V4816)) (GO tag4825))
         (GO tag4825)))
       (GO tag4825)))
     tag4825
     (TAGBODY
      (IF (EQ 'append V4815)
       (IF (CONSP V4816)
        (LET ((Cdr4834 (CDR V4816)))
         (IF (CONSP Cdr4834)
          (IF (NULL (CDR Cdr4834)) (RETURN (CONS 'APPEND V4816)) (GO tag4830))
          (GO tag4830)))
        (GO tag4830)))
      tag4830
      (TAGBODY
       (IF (EQ 'reverse V4815)
        (IF (CONSP V4816)
         (IF (NULL (CDR V4816)) (RETURN (CONS 'REVERSE V4816)) (GO tag4835))
         (GO tag4835)))
       tag4835
       (TAGBODY
        (IF (EQ 'if V4815)
         (IF (CONSP V4816)
          (LET ((Cdr4844 (CDR V4816)))
           (IF (CONSP Cdr4844)
            (LET ((Cdr4843 (CDR Cdr4844)))
             (IF (CONSP Cdr4843)
              (IF (NULL (CDR Cdr4843))
               (RETURN (CONS 'IF (CONS (shen-wrap (CAR V4816)) Cdr4844)))
               (GO tag4838))
              (GO tag4838)))
            (GO tag4838)))
          (GO tag4838)))
        tag4838
        (TAGBODY
         (IF (EQ '+ V4815)
          (IF (CONSP V4816)
           (LET ((Car4853 (CAR V4816)) (Cdr4854 (CDR V4816)))
            (TAGBODY
             (IF (EQL 1 Car4853)
              (IF (CONSP Cdr4854)
               (IF (NULL (CDR Cdr4854)) (RETURN (CONS '1+ Cdr4854))
                (GO tag4847))
               (GO tag4847)))
             tag4847
             (IF (CONSP Cdr4854)
              (IF (EQL 1 (CAR Cdr4854))
               (IF (NULL (CDR Cdr4854)) (RETURN (CONS '1+ (CONS Car4853 NIL)))
                (GO tag4845))
               (GO tag4845))
              (GO tag4845))))
           (GO tag4845)))
         tag4845
         (TAGBODY
          (IF (EQ '- V4815)
           (IF (CONSP V4816)
            (LET ((Cdr4860 (CDR V4816)))
             (IF (CONSP Cdr4860)
              (IF (EQL 1 (CAR Cdr4860))
               (IF (NULL (CDR Cdr4860))
                (RETURN (CONS '1- (CONS (CAR V4816) NIL))) (GO tag4855))
               (GO tag4855))
              (GO tag4855)))
            (GO tag4855)))
          tag4855
          (TAGBODY
           (IF (EQ 'value V4815)
            (IF (CONSP V4816)
             (LET ((Car4869 (CAR V4816)))
              (IF (CONSP Car4869)
               (LET ((Cdr4868 (CDR Car4869)))
                (IF (CONSP Cdr4868)
                 (IF (NULL (CDR Cdr4868))
                  (IF (NULL (CDR V4816))
                   (IF (EQ (CAR Car4869) 'QUOTE) (RETURN (CAR Cdr4868))
                    (GO tag4861))
                   (GO tag4861))
                  (GO tag4861))
                 (GO tag4861)))
               (GO tag4861)))
             (GO tag4861)))
           tag4861
           (TAGBODY
            (IF (EQ 'set V4815)
             (IF (CONSP V4816)
              (LET ((Car4896 (CAR V4816)) (Cdr4897 (CDR V4816)))
               (IF (CONSP Car4896)
                (LET ((Car4894 (CAR Car4896)) (Cdr4895 (CDR Car4896)))
                 (IF (CONSP Cdr4895)
                  (LET ((Car4893 (CAR Cdr4895)))
                   (IF (NULL (CDR Cdr4895))
                    (IF (CONSP Cdr4897)
                     (LET ((Car4891 (CAR Cdr4897)) (Cdr4892 (CDR Cdr4897)))
                      (IF (CONSP Car4891)
                       (LET ((Car4889 (CAR Car4891)) (Cdr4890 (CDR Car4891)))
                        (TAGBODY
                         (IF (EQ '1+ Car4889)
                          (IF (CONSP Cdr4890)
                           (IF (NULL (CDR Cdr4890))
                            (IF (NULL Cdr4892)
                             (IF (EQUAL (CAR Cdr4890) Car4893)
                              (IF (EQ Car4894 'QUOTE)
                               (RETURN (CONS 'INCF Cdr4890)) (GO tag4877))
                              (GO tag4877))
                             (GO tag4877))
                            (GO tag4877))
                           (GO tag4877)))
                         tag4877
                         (IF (EQ '1- Car4889)
                          (IF (CONSP Cdr4890)
                           (IF (NULL (CDR Cdr4890))
                            (IF (NULL Cdr4892)
                             (IF (EQUAL (CAR Cdr4890) Car4893)
                              (IF (EQ Car4894 'QUOTE)
                               (RETURN (CONS 'DECF Cdr4890)) (GO tag4870))
                              (GO tag4870))
                             (GO tag4870))
                            (GO tag4870))
                           (GO tag4870))
                          (GO tag4870))))
                       (GO tag4870)))
                     (GO tag4870))
                    (GO tag4870)))
                  (GO tag4870)))
                (GO tag4870)))
              (GO tag4870)))
            tag4870
            (RETURN
             (LET ((NewF (shen-maplispsym V4815)))
              (LET ((Arity (trap-error (arity V4815) #'(LAMBDA (E) -1))))
               (IF
                (OR (= Arity (LENGTH V4816))
                 (= Arity -1))
                (CONS NewF V4816)
                (CONS 'shen-funcall
                 (CONS (shen-nest-lambda V4815 NewF)
                  (CONS (CONS 'LIST V4816) NIL)))))))))))))))))))

(DEFUN shen-maplispsym (V53)
 (COND ((EQ '= V53) 'equal?) 
       ((EQ '> V53) 'greater?)
       ((EQ '< V53) 'less?) 
       ((EQ '>= V53) 'greater-than-or-equal-to?)
       ((EQ '<= V53) 'less-than-or-equal-to?) 
       ((EQ '+ V53) 'add)
       ((EQ '- V53) 'subtract) 
       ((EQ '/ V53) 'divide) 
       ((EQ '* V53) 'multiply)
       (T V53)))