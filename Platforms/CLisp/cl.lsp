(defun plus (x y)
  (if (equal x 0) 
      y
      (plus (- x 1) (+ y 1))))

(defun member (x y)
   (if (equal y ()) 
       ()
       (if (equal x (car y)) 
             y
             (member x (cdr y)))))

(defun join (x y)
   (if (equal x ())
       y
       (cons (car x) (join (cdr x) y))))

