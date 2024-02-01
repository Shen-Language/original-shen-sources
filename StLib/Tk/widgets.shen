(package null (tk-package)
   
(define my-widget
  Widget Class Slots -> (let WidgetString  (if (= window Class)
                                               (make-string "toplevel ~A" Widget)
                                               (make-string "~A ~A" Class Widget)) 
                             Record        (put Widget class Class)
                             CreateWidget  (shen->tcl WidgetString)
                             SetAttributes (put-all Widget Slots)
                             Widget))
                             
(define concat-slots
  [] -> ""
  [X | Y] -> (@s (str X) " " (concat-slots Y)))                             
                             
(define put-all 
  Widget [] -> Widget
  Widget [Attribute Value | Slots] -> (let Set    (putw Widget Attribute Value)
                                           Record (put Widget Attribute Value)
                                           (put-all Widget Slots))
  Widget Options -> (error "widget options not recognised ~A~%" (list->str Options)))
   
(define getw  
  Widget -text     -> (get-entry Widget)          where (entry? Widget)
  Widget -text     -> (get-textbox Widget)        where (textbox? Widget)
  Widget Attribute -> (get Widget Attribute))
  
(define get-entry 
  Entry -> (let String (make-string "mysend [format c#34;%c%s%cc#34; 34 [~A get] 34]" Entry)
                Talk   (shen->tcl String)
                Listen (tcl->shen)
                Listen))   
                
(define get-textbox 
  TextBox 
   -> (let String (make-string "mysend [format c#34;%c%s%cc#34; 34 [~A get 1.0 end] 34]" TextBox)
           Talk   (shen->tcl String)
           Listen (tcl->shen)
           Listen))                
    
(define putw
  [menu Menu N] Attribute Value -> (menu-configure Menu N Attribute Value)
  Widget -command Value         -> (command-configure Widget Value)
  Widget -postcommand Value     -> (postcommand-configure Widget Value)
  Widget -text Value            -> (entry-configure Widget Value)       where (entry? Widget)    
  Widget -text Value            -> (textbox-configure Widget Value)     where (textbox? Widget)  
  Widget Attribute Value        -> (default-configure Widget Attribute Value))
  
(define textbox?
  Widget -> (= (get Widget class) text))
           
(define entry?
  Widget -> (= (get Widget class) entry))   

(define command-configure
  Widget Value  
  -> (let String (make-string "~A configure -command ~A" Widget (button-command Widget))
          Store  (put Widget -command Value)
          Talk   (shen->tcl String)
          Value)) 
          
(define button-command
  Widget -> (make-string "{mysend {(thaw (get ~A -command))}}" Widget))  
  
(define entry-configure
  Widget Value -> (let Store   (put Widget -text Value)
                       String  (make-string "~A delete 0 end; ~A insert 0 {~A}" Widget Widget Value) 
                       Talk    (shen->tcl String)       
                       Value))    

(define textbox-configure
  Widget Value -> (let Store  (put Widget -text Value)
                       String (make-string "~A configure -text ~S" Widget Value)
                       Talk   (shen->tcl String)
                       Value))
                                   
(define default-configure
  Widget Attribute Value 
   -> (let String (make-string "~A configure ~A ~S" Widget Attribute Value)
           Store  (put Widget Attribute Value)
           Talk   (shen->tcl String)
           Value))
           
(define my-openfile 
  Options -> (let String "mysend [format c#34;%c%s%cc#34; 34 [tk_getOpenFile] 34]"
          Talk (shen->tcl String)
          File (tk-input)
          File))     
          
(define my-opencolour
   Options -> (let String "mysend [format c#34;%c%s%cc#34; 34 [tk_chooseColor] 34]" 
           Talk (shen->tcl String)
           Colour (tk-input)
           Colour))
           
(define my-savefile 
  -> (let String "mysend [format c#34;%c%s%cc#34; 34 [tk_getSaveFile] 34]"
          Talk (shen->tcl String)
          File (tk-input)
          File))
          
(define my-messagebox 
  Options -> (let String  (make-string "mysend [format c#34;%c%s%cc#34; 34 [tk_messageBox ~A] 34]"
                            (concat-slots Options))
                  Talk    (shen->tcl String)
                  Message (tk-input)
                  Message))                        
           
(define bell
   -> (let Talk (shen->tcl "bell")
           bell)) 
           
(define my-pack 
  Widgets Options
  -> (let String (make-string "pack ~A" (concat-slots (append Widgets Options)))
          Pack (shen->tcl String)
          Widgets)) 

(define my-grid
  Grid Options -> (my-grid-help Grid Options 0))
  
(define my-grid-help 
 [] _ _ -> []
 [Row | Rows] Options RowN -> [(grid-row Row Options RowN 0)
                               | (my-grid-help Rows Options (+ 1 RowN))])
  
(define grid-row 
  [] _ _ _ -> []
  [Widget | Widgets] Options RowN ColN 
  -> [(callgrid Widget RowN ColN Options) | (grid-row Widgets Options RowN (+ 1 ColN))]
  X _ _ _ -> (error "~A is not a list~%" X))

(define callgrid 
  Widget Row Column Options 
-> (let String (make-string "mysend [grid configure ~A -column ~A -row ~A ~A]" 
                            Widget Column Row (concat-slots Options))
        Talk   (shen->tcl String)                    
        Widget)) 

(define unpack 
  Widgets -> (let String (make-string "pack forget ~A" (concat-slots Widgets))
                  Talk   (shen->tcl String) 
                  Widgets))
  
(define my-draw 
  Canvas Shape Coordinates Options 
  -> (let String (make-string "mysend [~A create ~A ~A  ~A]" 
                        Canvas 
                        Shape 
                        (concat-slots Coordinates) 
                        (concat-slots (map (fn package-strings) Options))) 
          Talk   (shen->tcl String)
          Shape)) 
           
(define package-strings
  S -> (@s "{" S "}") where (string? S)
  X -> X)      
  
(define menu
  Menu N -> (let Window    (widget Menu window)
                 MenuItems (process-menuitems Menu N)
                 Pack      (pack (reverse MenuItems))
                 Menu))
                         
(define process-menuitems
  Menu 0 -> []
  Menu N -> (let ButtonName (concat Menu (concat .b N))
                 Button     (widget ButtonName button -relief flat)
                 [ButtonName | (process-menuitems Menu (- N 1))]))
    
                                     )