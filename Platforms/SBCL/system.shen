(define system
  {string --> string}
   Commands -> (let OS (os)
                   (cases (= OS "Windows 7") (let Tmp (cn (str (gensym tmp)) ".bat")
                                                  Exec (write-to-file Tmp Commands)
                                                  String (exec Tmp)
                                                  Delete (write-to-file Tmp (cn "erase " Tmp))
                                                  Delete! (exec Tmp)
                                                  String)
                           true (error "os not known: ~A~%" OS))))

(systemf system)

                                                  