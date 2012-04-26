(define db->
   Key Details -> (let DB (value *db*)
                       Hash (hash Key (limit  DB))
                       Entry (trap-error (<-vector DB Hash) (/. E []))
                       NewDB (vector-> DB Hash [[Key | Details] | Entry])
                       ok))

(define <-db
   Key -> (let DB (value *db*)
               Hash (hash Key (limit  DB))
               Entry (trap-error (<-vector DB Hash) (/. E []))
               Details (assoc Key Entry)
               (if (empty? Details)
                   (error “information not found~%”)
                   Details)))
