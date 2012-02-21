(load "translator.shen")
(load "translate_self.shen")

(set files ["kl/core.kl"
            "kl/declarations.kl"
            "kl/load.kl"
            "kl/macros.kl"
            "kl/prolog.kl"
            "kl/reader.kl"
            "kl/sequent.kl"
            "kl/sys.kl"
            "kl/toplevel.kl"
            "kl/track.kl"
            "kl/t-star.kl"
            "kl/types.kl"
            "kl/writer.kl"
            "kl/yacc.kl"])

(set dst-dir "js/")

(define string-reverse*
  {string --> string --> string}
  "" A -> A
  (@s C S) A -> (string-reverse* S (cn C A)))

(define string-reverse
  {string --> string}
  S -> (string-reverse* S ""))

(define path-strip-extension*
  {string --> string --> string}
  S "" -> S
  S (@s "/" _) -> S
  _ (@s "." R) -> (string-reverse R)
  S (@s C R) -> (path-strip-extension* S R))

(define path-strip-extension
  {string --> string}
  F -> (path-strip-extension* F (string-reverse F)))

(define path-tail*
  {string --> string --> string}
  S "" A -> A
  _ (@s "/" R) "" -> (string-reverse R)
  _ (@s "/" R) A -> A
  S (@s C R) A -> (path-tail* S R (@s C A)))

(define path-tail
  {string --> string}
  F -> (path-tail* F (string-reverse F) ""))

(define process-file
  Src -> (let Dst (make-string "~A~A.js"
                               (value dst-dir)
                               (path-strip-extension (path-tail Src)))
           (do (output "~A -> ~A~%" Src Dst)
               (js-dump-to-file (read-file Src) Dst))))

(define unwind-protect
  F End -> (trap-error (do (thaw F)
                           (thaw End))
                       (/. E (do (thaw End)
                                 (error (error-to-string E))))))

(define call-with-install-flags
  Mpss Inst F -> (let Prev (value *maximum-print-sequence-size*)
                   (unwind-protect
                     (freeze (do (set shen-*installing-kl* Inst)
                                 (set *maximum-print-sequence-size* Mpss)
                                 (thaw F)))
                     (freeze (do (set shen-*installing-kl* false)
                                 (set *maximum-print-sequence-size* Prev))))))
  
                  
(call-with-install-flags -1 false (freeze (process-file "kl/translator.kl")))
(call-with-install-flags -1 true (freeze (map (function process-file)
                                              (value files))))
