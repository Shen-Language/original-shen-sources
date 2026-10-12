(package encrypt [key encrypt decrypt created for to mapc random]

(datatype key

  ______________________________________
  (value *key*) : (vector (list number));)

(define key
 {string --> symbol}
 File -> (let Vector   (vector 256)
              Init     (for N = 1 to 256 (vector-> Vector N []))
              Bytes    (read-file-as-bytelist File)
              Populate (populate Bytes Vector 1)
              Key      (set *key* Vector)
              created))
              
(define populate
  {(list number) --> (vector (list number)) --> number --> (vector (list number))}
   [] Vector _ -> Vector
   [Byte | Bytes] Vector Count -> (populate Bytes (update Byte Count Vector) (+ Count 1))) 
   
(define update
  {number --> number --> (vector (list number)) --> (vector (list number))}
   Byte Count Vector -> (let Entry [Count | (<-vector Vector Byte)]
                             (vector-> Vector Byte Entry)))
   
(define mykey
  {--> (vector (list number))}
   -> (value *key*))               
              
(define encrypt
  {string --> string}
   File -> (let MyKey     (mykey)
                Bytes     (read-file-as-bytelist File)
                Scrambled (map (/. Byte (scramble Byte MyKey)) Bytes)
                Out       (cn File ".txt")
                Sink      (open Out out)
                Write     (mapc (/. Byte (pr (cn (str Byte) " ") Sink)) Scrambled)
                Close     (close Sink)
                Out))
                            
(define scramble
  {number --> (vector (list A)) --> A}
   Byte Key -> (let Xs (<-vector Key Byte)                                          
                    Length (length Xs)
                    Random (random 1 Length)
                    (nth Random Xs)))  
                    
(define decrypt
  {string --> string}
   File ->  (let MyKey (mykey)
                 Encrypted (read-file File)
                 Decrypt   (map (/. Byte (decrypt-byte Byte MyKey)) Encrypted)
                 Out       (cn File ".txt")
                 Sink      (open Out out)
                 Write     (mapc (/. Byte (write-byte Byte Sink)) Decrypt)
                 Close     (close Sink)
                 Out))
                          
(define decrypt-byte 
  {A --> (vector (list number)) --> number}
   Byte Key -> (decrypt-loop 1 Byte Key))

(define decrypt-loop
  {number --> A --> (vector (list number)) --> number}
   Count _ Key ->  (error "cannot decrypt~%")  where (> Count (limit Key))
   Count Byte Key -> Count         where (my-element? Byte (<-vector Key Count))
   Count Byte Key -> (decrypt-loop (+ 1 Count) Byte Key))
   
(define my-element?
  {A --> (list B) --> boolean}
   _ [] -> false
   X [Y | Z] -> true    where (== X Y)
   X [_ | Z] -> (my-element? X Z)))                                   