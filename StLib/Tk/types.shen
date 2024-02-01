(datatype tk-types

  _______________________
  (tk-input+ A) : A;
  
  Name : symbol; Class : class; Options : (options Class);
  ________________________________________________________
  (my-widget Name Class Options) : (widget Class);
  
  if (trap-error (= (get Widget class) Class) (/. E false))
  _________________________________________________________
  Widget : (widget Class);
  
  _____________________
  [] : (options class);
  
  Slot : (slot Class); Filler : (filler Slot); Options : (options Class);
  =====================================================================
  [Slot Filler | Options] : (options Class);
  
  if (element? Class [button radiobutton checkbutton label window frame canvas])
  ________________________________________________________________________
  Class : class;
  
  if (element? Button [button radiobutton checkbutton])
  _________________________
  -command : (slot Button);
  
  Command : (lazy A);
  ___________________________
  Command : (filler -command);
  
  if (element? Button [button radiobutton checkbutton label])
  _________________________
  -text : (slot Button);
  
  Text : string;
  ______________________
  Text : (filler -text);
  
  Widget : (widget Class);
  Slot   : (slot Class);
  Filler : (filler Slot);
  Filler : A;
  _______________________  
  (putw Widget Slot Filler) : A;  
   
  if (element? ColourSlot [-foreground -background -fg -bg])
  if (element? Class [button label]])
  ____________________________________________________
  ColourSlot : (slot Class);
  
  if (element? ColourSlot [-foreground -background -fg -bg])
  if (or (colour? Colour) (hexcolour? Colour))
  _____________________________________________________
  Colour : (filler ColourSlot);
  
  if (element? Class [button radiobutton checkbutton label canvas])
  if (element? Numberslot [-height -width])
  __________________________
  NumberSlot : (slot Class);
  
  if (element? Numberslot [-height -width])
  NumberFiller : number;
  ___________________________________
  NumberFiller : (filler NumberSlot);)