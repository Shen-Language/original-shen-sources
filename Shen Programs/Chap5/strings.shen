(define string-prefix?
  "" _ -> true
  (@s S Str1) (@s S Str2) -> (string-prefix? Str1 Str2)
  _ _ -> false)

(define string-reverse
  Str -> (reverse-h Str ""))

(define reverse-h
  "" Rev -> Rev
 (@s S Str) Rev -> (reverse-h Str (@s S Rev)))

(define list->string
  [] -> ""
  [S | L ] -> (@s S (list->string L)))

(define string-length
  "" -> 0
  (@s _ Str) -> (+ 1 (string-length Str)))
