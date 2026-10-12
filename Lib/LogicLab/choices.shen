(package logiclab [] 
  
(define choices
  {number --> (list A) --> (list (list A))}
  0 Xs -> [Xs]
  _ [] -> []
  N Xs ->
    (append-map
      (/. P
          (map (/. Ys [(fst P) | Ys])
               (choices (- N 1) (snd P))))
      (pick-one Xs))
      where (> N 0)
  _ _ -> [])

(define pick-one
  {(list A) --> (list (A * (list A)))}
  [] -> []
  [X | Xs] ->
    [(@p X Xs)
     | (map (/. P (@p (fst P) [X | (snd P)]))
            (pick-one Xs))])

(define append-map
  {(A --> (list B)) --> (list A) --> (list B)}
  _ [] -> []
  F [X | Xs] ->
    (append (F X) (append-map F Xs))))