function shen_$gt$kl(V2027) {
  if (V2027 == undefined) return shen_$gt$kl;
  return (function lambda1390(V2028) {return (V2028 == undefined) ? lambda1390 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_compile, shen_$lt$define$gt$), [shen_type_cons, V2027, V2028])((function lambda1389(X) {return (X == undefined) ? lambda1389 : new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_syntax_error), V2027)(X));});})));});});
}
shen_$gt$kl;

function shen_syntax_error(V2029) {
  if (V2029 == undefined) return shen_syntax_error;
  return (function lambda1391(V2030) {return (V2030 == undefined) ? lambda1391 : new Shen_tco_obj(function() {return (shen_tail_call(shen_interror, "syntax error in ~A here:~%~% ~A~%")([shen_tuple, V2029, [shen_tuple, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_next_50), 50), V2030), []]]));});});
}
shen_syntax_error;

function shen_$lt$define$gt$(V2035) {
  if (V2035 == undefined) return shen_$lt$define$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$name$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$name$gt$);}))) ? shen_tail_call((function(Parse$_$lt$rules$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$rules$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$rules$gt$)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_compile$_to$_machine$_code), shen_tail_call(shen_snd, Parse$_$lt$name$gt$)), shen_tail_call(shen_snd, Parse$_$lt$rules$gt$))) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$rules$gt$), Parse$_$lt$name$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$name$gt$), V2035))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$name$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$name$gt$);}))) ? shen_tail_call((function(Parse$_$lt$signature$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$signature$gt$);}))) ? shen_tail_call((function(Parse$_$lt$rules$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$rules$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$rules$gt$)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_compile$_to$_machine$_code), shen_tail_call(shen_snd, Parse$_$lt$name$gt$)), shen_tail_call(shen_snd, Parse$_$lt$rules$gt$))) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$rules$gt$), Parse$_$lt$signature$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$signature$gt$), Parse$_$lt$name$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$name$gt$), V2035))
))
;
}
shen_$lt$define$gt$;

function shen_$lt$name$gt$(V2040) {
  if (V2040 == undefined) return shen_$lt$name$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V2040), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2040)[2]), shen_tail_call(shen_snd, V2040)))), ((((shen_is_type_js(shen_tail_call(shen_fst, V2040)[1], shen_type_symbol) && (!shen_tail_call(shen_get_fn_js(shen_sysfunc$question$), shen_tail_call(shen_fst, V2040)[1]))) || shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$installing_kl$asterisk$"]))) ? shen_tail_call(shen_fst, V2040)[1] : shen_tail_call(shen_tail_call(shen_interror, "~A is not a legitimate functor.~%"), [shen_tuple, shen_tail_call(shen_fst, V2040)[1], []]))) : shen_fail_obj)))
;
}
shen_$lt$name$gt$;

function shen_sysfunc$question$(V2041) {
  if (V2041 == undefined) return shen_sysfunc$question$;
  return (shen_tail_call(shen_element$question$, V2041)(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$system$asterisk$"])));
}
shen_sysfunc$question$;

function shen_$lt$signature$gt$(V2046) {
  if (V2046 == undefined) return shen_$lt$signature$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})((((shen_is_type_js(shen_tail_call(shen_fst, V2046), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$cbraceopen$"], shen_tail_call(shen_fst, V2046)[1]);}))) ? shen_tail_call((function(Parse$_$lt$signature_help$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$signature_help$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$signature_help$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$cbraceclose$"], shen_tail_call(shen_fst, Parse$_$lt$signature_help$gt$)[1]);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$signature_help$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$signature_help$gt$)))), shen_tail_call(shen_get_fn_js(shen_normalise_type), shen_tail_call(shen_get_fn_js(shen_curry_type), shen_tail_call(shen_snd, Parse$_$lt$signature_help$gt$)))) : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$signature_help$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2046)[2]), shen_tail_call(shen_snd, V2046))))
 : shen_fail_obj)))
;
}
shen_$lt$signature$gt$;

function shen_curry_type(V2049) {
  if (V2049 == undefined) return shen_curry_type;
  return (((shen_is_type_js(V2049, shen_type_cons) && (shen_is_type_js(V2049[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "__$gt$"], V2049[2][1]);}) && (shen_is_type_js(V2049[2][2], shen_type_cons) && (shen_is_type_js(V2049[2][2][2], shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "__$gt$"], V2049[2][2][2][1]);}))))))) ? (shen_get_fn_js(shen_curry_type)([shen_type_cons, V2049[1], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, V2049[2][2], []]]])) : (((shen_is_type_js(V2049, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cons"], V2049[1]);}) && (shen_is_type_js(V2049[2], shen_type_cons) && (shen_is_type_js(V2049[2][2], shen_type_cons) && (shen_empty$question$_js(V2049[2][2][2]))))))) ? [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_curry_type), V2049[2][1]), []]] : (((shen_is_type_js(V2049, shen_type_cons) && (shen_is_type_js(V2049[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$asterisk$"], V2049[2][1]);}) && (shen_is_type_js(V2049[2][2], shen_type_cons) && (shen_is_type_js(V2049[2][2][2], shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$asterisk$"], V2049[2][2][2][1]);}))))))) ? (shen_get_fn_js(shen_curry_type)([shen_type_cons, V2049[1], [shen_type_cons, [shen_type_symbol, "$asterisk$"], [shen_type_cons, V2049[2][2], []]]])) : ((shen_is_type_js(V2049, shen_type_cons)) ? (shen_tail_call(shen_map, shen_curry_type)(V2049)) : V2049))));
}
shen_curry_type;

function shen_$lt$signature_help$gt$(V2054) {
  if (V2054 == undefined) return shen_$lt$signature_help$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$e$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$e$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$e$gt$)), []) : shen_fail_obj);});}), shen_tail_call(shen_$lt$e$gt$, V2054))
))
 : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V2054), shen_type_cons)) ? shen_tail_call((function(Parse$_$lt$signature_help$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$signature_help$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$signature_help$gt$)), ((shen_tail_call(shen_tail_call(shen_element$question$, shen_tail_call(shen_fst, V2054)[1]), [shen_type_cons, [shen_type_symbol, "$cbraceopen$"], [shen_type_cons, [shen_type_symbol, "$cbraceclose$"], []]])) ? shen_fail_obj : [shen_type_cons, shen_tail_call(shen_fst, V2054)[1], shen_tail_call(shen_snd, Parse$_$lt$signature_help$gt$)])) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$signature_help$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2054)[2]), shen_tail_call(shen_snd, V2054))))
 : shen_fail_obj)))
;
}
shen_$lt$signature_help$gt$;

function shen_$lt$rules$gt$(V2059) {
  if (V2059 == undefined) return shen_$lt$rules$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$rule$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$rule$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$rule$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$rule$gt$), []]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$rule$gt$), V2059))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$rule$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$rule$gt$);}))) ? shen_tail_call((function(Parse$_$lt$rules$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$rules$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$rules$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$rule$gt$), shen_tail_call(shen_snd, Parse$_$lt$rules$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$rules$gt$), Parse$_$lt$rule$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$rule$gt$), V2059))
))
;
}
shen_$lt$rules$gt$;

function shen_$lt$rule$gt$(V2064) {
  if (V2064 == undefined) return shen_$lt$rule$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$patterns$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$patterns$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$lt$_"], shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$action$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$action$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$action$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_choicepoint$excl$"], [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$action$gt$), []]], []]]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$action$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$patterns$gt$), V2064))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$patterns$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$patterns$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$lt$_"], shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$action$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$action$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$action$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "where"], shen_tail_call(shen_fst, Parse$_$lt$action$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$guard$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$guard$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$guard$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "where"], [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$guard$gt$), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_choicepoint$excl$"], [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$action$gt$), []]], []]]], []]]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$guard$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$action$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$action$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$action$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$patterns$gt$), V2064))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$patterns$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$patterns$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_$gt$"], shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$action$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$action$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$action$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$action$gt$), []]]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$action$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$patterns$gt$), V2064))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$patterns$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$patterns$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_$gt$"], shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$action$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$action$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$action$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "where"], shen_tail_call(shen_fst, Parse$_$lt$action$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$guard$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$guard$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$guard$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "where"], [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$guard$gt$), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$action$gt$), []]]], []]]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$guard$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$action$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$action$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$action$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$patterns$gt$), V2064))
))
;
}
shen_$lt$rule$gt$;

function shen_fail$_if(V2065) {
  if (V2065 == undefined) return shen_fail$_if;
  return (function lambda1392(V2066) {return (V2066 == undefined) ? lambda1392 : new Shen_tco_obj(function() {return ((shen_tail_call(shen_get_fn_js(V2065), V2066)) ? shen_fail_obj : V2066);});});
}
shen_fail$_if;

function shen_succeeds$question$(V2071) {
  if (V2071 == undefined) return shen_succeeds$question$;
  return ((shen_tail_call(function() {return shen_equal$question$_js(V2071, shen_fail_obj);})) ? false : true);
}
shen_succeeds$question$;

function shen_$lt$patterns$gt$(V2076) {
  if (V2076 == undefined) return shen_$lt$patterns$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$e$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$e$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$e$gt$)), []) : shen_fail_obj);});}), shen_tail_call(shen_$lt$e$gt$, V2076))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$pattern$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$pattern$gt$);}))) ? shen_tail_call((function(Parse$_$lt$patterns$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$patterns$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$pattern$gt$), shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$patterns$gt$), Parse$_$lt$pattern$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$pattern$gt$), V2076))
))
;
}
shen_$lt$patterns$gt$;

function shen_$lt$pattern$gt$(V2081) {
  if (V2081 == undefined) return shen_$lt$pattern$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$simple$_pattern$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$simple$_pattern$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$simple$_pattern$gt$)), shen_tail_call(shen_snd, Parse$_$lt$simple$_pattern$gt$)) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$simple$_pattern$gt$), V2081))
))
 : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V2081), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2081)[2]), shen_tail_call(shen_snd, V2081)))), ((shen_is_type_js(shen_tail_call(shen_fst, V2081)[1], shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_interror, "~A is not a legitimate constructor~%"), [shen_tuple, shen_tail_call(shen_fst, V2081)[1], []]) : shen_fail_obj)) : shen_fail_obj)))
 : Result);});})((((shen_is_type_js(shen_tail_call(shen_fst, V2081), shen_type_cons) && shen_is_type_js(shen_tail_call(shen_fst, V2081)[1], shen_type_cons))) ? shen_tail_call(shen_get_fn_js(shen_snd_or_fail), (((shen_is_type_js(shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2081)[1]), shen_tail_call(shen_snd, V2081))), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "vector"], shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2081)[1]), shen_tail_call(shen_snd, V2081)))[1]);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2081)[1]), shen_tail_call(shen_snd, V2081)))[2]), shen_tail_call(shen_snd, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2081)[1]), shen_tail_call(shen_snd, V2081))))), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js(0, shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2081)[1]), shen_tail_call(shen_snd, V2081)))[2]), shen_tail_call(shen_snd, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2081)[1]), shen_tail_call(shen_snd, V2081)))))[1]);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2081)[1]), shen_tail_call(shen_snd, V2081)))[2]), shen_tail_call(shen_snd, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2081)[1]), shen_tail_call(shen_snd, V2081)))))[2]), shen_tail_call(shen_snd, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2081)[1]), shen_tail_call(shen_snd, V2081)))[2]), shen_tail_call(shen_snd, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2081)[1]), shen_tail_call(shen_snd, V2081)))))))), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2081)[2]), shen_tail_call(shen_snd, V2081)))), [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, 0, []]])) : shen_fail_obj) : shen_fail_obj)) : shen_fail_obj)))
 : Result);});})((((shen_is_type_js(shen_tail_call(shen_fst, V2081), shen_type_cons) && shen_is_type_js(shen_tail_call(shen_fst, V2081)[1], shen_type_cons))) ? shen_tail_call(shen_get_fn_js(shen_snd_or_fail), (((shen_is_type_js(shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2081)[1]), shen_tail_call(shen_snd, V2081))), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$at$s"], shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2081)[1]), shen_tail_call(shen_snd, V2081)))[1]);}))) ? shen_tail_call((function(Parse$_$lt$pattern1$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$pattern1$gt$);}))) ? shen_tail_call((function(Parse$_$lt$pattern2$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$pattern2$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$pattern2$gt$)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2081)[2]), shen_tail_call(shen_snd, V2081)))), [shen_type_cons, [shen_type_symbol, "$at$s"], [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$pattern1$gt$), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$pattern2$gt$), []]]])) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$pattern2$gt$), Parse$_$lt$pattern1$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$pattern1$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2081)[1]), shen_tail_call(shen_snd, V2081)))[2]), shen_tail_call(shen_snd, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2081)[1]), shen_tail_call(shen_snd, V2081))))))
 : shen_fail_obj)) : shen_fail_obj)))
 : Result);});})((((shen_is_type_js(shen_tail_call(shen_fst, V2081), shen_type_cons) && shen_is_type_js(shen_tail_call(shen_fst, V2081)[1], shen_type_cons))) ? shen_tail_call(shen_get_fn_js(shen_snd_or_fail), (((shen_is_type_js(shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2081)[1]), shen_tail_call(shen_snd, V2081))), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$at$v"], shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2081)[1]), shen_tail_call(shen_snd, V2081)))[1]);}))) ? shen_tail_call((function(Parse$_$lt$pattern1$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$pattern1$gt$);}))) ? shen_tail_call((function(Parse$_$lt$pattern2$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$pattern2$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$pattern2$gt$)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2081)[2]), shen_tail_call(shen_snd, V2081)))), [shen_type_cons, [shen_type_symbol, "$at$v"], [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$pattern1$gt$), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$pattern2$gt$), []]]])) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$pattern2$gt$), Parse$_$lt$pattern1$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$pattern1$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2081)[1]), shen_tail_call(shen_snd, V2081)))[2]), shen_tail_call(shen_snd, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2081)[1]), shen_tail_call(shen_snd, V2081))))))
 : shen_fail_obj)) : shen_fail_obj)))
 : Result);});})((((shen_is_type_js(shen_tail_call(shen_fst, V2081), shen_type_cons) && shen_is_type_js(shen_tail_call(shen_fst, V2081)[1], shen_type_cons))) ? shen_tail_call(shen_get_fn_js(shen_snd_or_fail), (((shen_is_type_js(shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2081)[1]), shen_tail_call(shen_snd, V2081))), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cons"], shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2081)[1]), shen_tail_call(shen_snd, V2081)))[1]);}))) ? shen_tail_call((function(Parse$_$lt$pattern1$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$pattern1$gt$);}))) ? shen_tail_call((function(Parse$_$lt$pattern2$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$pattern2$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$pattern2$gt$)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2081)[2]), shen_tail_call(shen_snd, V2081)))), [shen_type_cons, [shen_type_symbol, "cons"], [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$pattern1$gt$), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$pattern2$gt$), []]]])) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$pattern2$gt$), Parse$_$lt$pattern1$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$pattern1$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2081)[1]), shen_tail_call(shen_snd, V2081)))[2]), shen_tail_call(shen_snd, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2081)[1]), shen_tail_call(shen_snd, V2081))))))
 : shen_fail_obj)) : shen_fail_obj)))
 : Result);});})((((shen_is_type_js(shen_tail_call(shen_fst, V2081), shen_type_cons) && shen_is_type_js(shen_tail_call(shen_fst, V2081)[1], shen_type_cons))) ? shen_tail_call(shen_get_fn_js(shen_snd_or_fail), (((shen_is_type_js(shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2081)[1]), shen_tail_call(shen_snd, V2081))), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$at$p"], shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2081)[1]), shen_tail_call(shen_snd, V2081)))[1]);}))) ? shen_tail_call((function(Parse$_$lt$pattern1$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$pattern1$gt$);}))) ? shen_tail_call((function(Parse$_$lt$pattern2$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$pattern2$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$pattern2$gt$)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2081)[2]), shen_tail_call(shen_snd, V2081)))), [shen_type_cons, [shen_type_symbol, "$at$p"], [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$pattern1$gt$), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$pattern2$gt$), []]]])) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$pattern2$gt$), Parse$_$lt$pattern1$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$pattern1$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2081)[1]), shen_tail_call(shen_snd, V2081)))[2]), shen_tail_call(shen_snd, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2081)[1]), shen_tail_call(shen_snd, V2081))))))
 : shen_fail_obj)) : shen_fail_obj)))
;
}
shen_$lt$pattern$gt$;

function shen_$lt$simple$_pattern$gt$(V2086) {
  if (V2086 == undefined) return shen_$lt$simple$_pattern$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V2086), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2086)[2]), shen_tail_call(shen_snd, V2086)))), ((shen_tail_call(shen_tail_call(shen_element$question$, shen_tail_call(shen_fst, V2086)[1]), [shen_type_cons, [shen_type_symbol, "_$gt$"], [shen_type_cons, [shen_type_symbol, "$lt$_"], []]])) ? shen_fail_obj : shen_tail_call(shen_fst, V2086)[1])) : shen_fail_obj)))
 : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V2086), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2086)[2]), shen_tail_call(shen_snd, V2086)))), ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_fst, V2086)[1], [shen_type_symbol, "$_"]);})) ? shen_tail_call(shen_gensym, [shen_type_symbol, "X"]) : shen_fail_obj)) : shen_fail_obj)))
;
}
shen_$lt$simple$_pattern$gt$;

function shen_$lt$pattern1$gt$(V2091) {
  if (V2091 == undefined) return shen_$lt$pattern1$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$pattern$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$pattern$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$pattern$gt$)), shen_tail_call(shen_snd, Parse$_$lt$pattern$gt$)) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$pattern$gt$), V2091))
))
;
}
shen_$lt$pattern1$gt$;

function shen_$lt$pattern2$gt$(V2096) {
  if (V2096 == undefined) return shen_$lt$pattern2$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$pattern$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$pattern$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$pattern$gt$)), shen_tail_call(shen_snd, Parse$_$lt$pattern$gt$)) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$pattern$gt$), V2096))
))
;
}
shen_$lt$pattern2$gt$;

function shen_$lt$action$gt$(V2101) {
  if (V2101 == undefined) return shen_$lt$action$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V2101), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2101)[2]), shen_tail_call(shen_snd, V2101)))), shen_tail_call(shen_fst, V2101)[1]) : shen_fail_obj)))
;
}
shen_$lt$action$gt$;

function shen_$lt$guard$gt$(V2106) {
  if (V2106 == undefined) return shen_$lt$guard$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V2106), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2106)[2]), shen_tail_call(shen_snd, V2106)))), shen_tail_call(shen_fst, V2106)[1]) : shen_fail_obj)))
;
}
shen_$lt$guard$gt$;

function shen_compile$_to$_machine$_code(V2107) {
  if (V2107 == undefined) return shen_compile$_to$_machine$_code;
  return (function lambda1393(V2108) {return (V2108 == undefined) ? lambda1393 : new Shen_tco_obj(function() {return ((function(Lambda$plus$) {return new Shen_tco_obj(function() {return ((function(KL) {return new Shen_tco_obj(function() {return ((function(Record) {return new Shen_tco_obj(function() {return KL;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_record_source), V2107), KL)))
;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_compile$_to$_kl), V2107), Lambda$plus$)))
;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_compile$_to$_lambda$plus$), V2107), V2108)))
;});});
}
shen_compile$_to$_machine$_code;

function shen_record_source(V2111) {
  if (V2111 == undefined) return shen_record_source;
  return (function lambda1394(V2112) {return (V2112 == undefined) ? lambda1394 : new Shen_tco_obj(function() {return ((shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$installing_kl$asterisk$"])) ? [shen_type_symbol, "shen_skip"] : (shen_tail_call(shen_tail_call(shen_tail_call(shen_put, V2111), [shen_type_symbol, "shen_source"]), V2112)(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$property_vector$asterisk$"]))));});});
}
shen_record_source;

function shen_compile$_to$_lambda$plus$(V2113) {
  if (V2113 == undefined) return shen_compile$_to$_lambda$plus$;
  return (function lambda1397(V2114) {return (V2114 == undefined) ? lambda1397 : new Shen_tco_obj(function() {return ((function(Arity) {return new Shen_tco_obj(function() {return ((function(Free) {return new Shen_tco_obj(function() {return ((function(Variables) {return new Shen_tco_obj(function() {return ((function(Linear) {return new Shen_tco_obj(function() {return ((function(Abstractions) {return new Shen_tco_obj(function() {return ((function(Applications) {return new Shen_tco_obj(function() {return [shen_type_cons, Variables, [shen_type_cons, Applications, []]];});})(shen_tail_call(shen_tail_call(shen_map, (function lambda1396(X) {return (X == undefined) ? lambda1396 : new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_application$_build), Variables)(X));});})), Abstractions)))
;});})(shen_tail_call(shen_tail_call(shen_map, shen_abstract$_rule), Linear)))
;});})(shen_tail_call(shen_tail_call(shen_map, [shen_type_symbol, "shen_linearise"]), V2114)))
;});})(shen_tail_call(shen_get_fn_js(shen_parameters), Arity)))
;});})(shen_tail_call(shen_tail_call(shen_map, (function lambda1395(Rule) {return (Rule == undefined) ? lambda1395 : new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_free$_variable$_check), V2113)(Rule));});})), V2114)))
;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_aritycheck), V2113), V2114)))
;});});
}
shen_compile$_to$_lambda$plus$;

function shen_free$_variable$_check(V2115) {
  if (V2115 == undefined) return shen_free$_variable$_check;
  return (function lambda1398(V2116) {return (V2116 == undefined) ? lambda1398 : new Shen_tco_obj(function() {return (((shen_is_type_js(V2116, shen_type_cons) && (shen_is_type_js(V2116[2], shen_type_cons) && (shen_empty$question$_js(V2116[2][2]))))) ? ((function(Bound) {return new Shen_tco_obj(function() {return ((function(Free) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_free$_variable$_warnings), V2115)(Free));});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_extract$_free$_vars), Bound), V2116[2][1])))
;});})(shen_tail_call(shen_get_fn_js(shen_extract$_vars), V2116[1])))
 : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_free$_variable$_check"])));});});
}
shen_free$_variable$_check;

function shen_extract$_vars(V2117) {
  if (V2117 == undefined) return shen_extract$_vars;
  return ((shen_tail_call(shen_variable$question$, V2117)) ? [shen_type_cons, V2117, []] : ((shen_is_type_js(V2117, shen_type_cons)) ? (shen_tail_call(shen_union, shen_tail_call(shen_get_fn_js(shen_extract$_vars), V2117[1]))(shen_tail_call(shen_get_fn_js(shen_extract$_vars), V2117[2]))) : []));
}
shen_extract$_vars;

function shen_extract$_free$_vars(V2126) {
  if (V2126 == undefined) return shen_extract$_free$_vars;
  return (function lambda1399(V2127) {return (V2127 == undefined) ? lambda1399 : new Shen_tco_obj(function() {return (((shen_tail_call(shen_variable$question$, V2127) && (!shen_tail_call(shen_tail_call(shen_element$question$, V2127), V2126)))) ? [shen_type_cons, V2127, []] : (((shen_is_type_js(V2127, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "lambda"], V2127[1]);}) && (shen_is_type_js(V2127[2], shen_type_cons) && (shen_is_type_js(V2127[2][2], shen_type_cons) && (shen_empty$question$_js(V2127[2][2][2]))))))) ? (shen_tail_call(shen_get_fn_js(shen_extract$_free$_vars), [shen_type_cons, V2127[2][1], V2126])(V2127[2][2][1])) : (((shen_is_type_js(V2127, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "let"], V2127[1]);}) && (shen_is_type_js(V2127[2], shen_type_cons) && (shen_is_type_js(V2127[2][2], shen_type_cons) && (shen_is_type_js(V2127[2][2][2], shen_type_cons) && (shen_empty$question$_js(V2127[2][2][2][2])))))))) ? (shen_tail_call(shen_union, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_extract$_free$_vars), V2126), V2127[2][2][1]))(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_extract$_free$_vars), [shen_type_cons, V2127[2][1], V2126]), V2127[2][2][2][1]))) : ((shen_is_type_js(V2127, shen_type_cons)) ? (shen_tail_call(shen_union, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_extract$_free$_vars), V2126), V2127[1]))(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_extract$_free$_vars), V2126), V2127[2]))) : []))));});});
}
shen_extract$_free$_vars;

function shen_free$_variable$_warnings(V2130) {
  if (V2130 == undefined) return shen_free$_variable$_warnings;
  return (function lambda1400(V2131) {return (V2131 == undefined) ? lambda1400 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V2131))) ? [shen_type_symbol, "$_"] : ((function(Warning) {return new Shen_tco_obj(function() {return (shen_get_fn_js(shen_list$_variables)(V2131));});})(shen_tail_call(shen_tail_call(shen_intoutput, "~%The following variables are free in ~A: "), [shen_tuple, V2130, []])))
);});});
}
shen_free$_variable$_warnings;

function shen_list$_variables(V2132) {
  if (V2132 == undefined) return shen_list$_variables;
  return (((shen_is_type_js(V2132, shen_type_cons) && (shen_empty$question$_js(V2132[2])))) ? (shen_tail_call(shen_intoutput, "~A~%")([shen_tuple, V2132[1], []])) : ((shen_is_type_js(V2132, shen_type_cons)) ? (shen_tail_call(shen_tail_call(shen_intoutput, "~A, "), [shen_tuple, V2132[1], []]),
  (shen_get_fn_js(shen_list$_variables)(V2132[2]))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_list$_variables"]))));
}
shen_list$_variables;

function shen_linearise(V2133) {
  if (V2133 == undefined) return shen_linearise;
  return (((shen_is_type_js(V2133, shen_type_cons) && (shen_is_type_js(V2133[2], shen_type_cons) && (shen_empty$question$_js(V2133[2][2]))))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_linearise$_help), shen_tail_call(shen_get_fn_js(shen_flatten), V2133[1])), V2133[1])(V2133[2][1])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_linearise"])));
}
shen_linearise;

function shen_flatten(V2134) {
  if (V2134 == undefined) return shen_flatten;
  return (((shen_empty$question$_js(V2134))) ? [] : ((shen_is_type_js(V2134, shen_type_cons)) ? (shen_tail_call(shen_append, shen_tail_call(shen_get_fn_js(shen_flatten), V2134[1]))(shen_tail_call(shen_get_fn_js(shen_flatten), V2134[2]))) : [shen_type_cons, V2134, []]));
}
shen_flatten;

function shen_linearise$_help(V2135) {
  if (V2135 == undefined) return shen_linearise$_help;
  return (function lambda1402(V2136) {return (V2136 == undefined) ? lambda1402 : new Shen_tco_obj(function() {return (function lambda1401(V2137) {return (V2137 == undefined) ? lambda1401 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V2135))) ? [shen_type_cons, V2136, [shen_type_cons, V2137, []]] : ((shen_is_type_js(V2135, shen_type_cons)) ? (((shen_tail_call(shen_variable$question$, V2135[1]) && shen_tail_call(shen_tail_call(shen_element$question$, V2135[1]), V2135[2]))) ? ((function(Var) {return new Shen_tco_obj(function() {return ((function(NewAction) {return new Shen_tco_obj(function() {return ((function(NewPatts) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_linearise$_help), V2135[2]), NewPatts)(NewAction));});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_linearise$_X), V2135[1]), Var), V2136)))
;});})([shen_type_cons, [shen_type_symbol, "where"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$eq$"], [shen_type_cons, V2135[1], [shen_type_cons, Var, []]]], [shen_type_cons, V2137, []]]]))
;});})(shen_tail_call(shen_gensym, V2135[1])))
 : (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_linearise$_help), V2135[2]), V2136)(V2137))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_linearise$_help"]))));});});});});
}
shen_linearise$_help;

function shen_linearise$_X(V2146) {
  if (V2146 == undefined) return shen_linearise$_X;
  return (function lambda1404(V2147) {return (V2147 == undefined) ? lambda1404 : new Shen_tco_obj(function() {return (function lambda1403(V2148) {return (V2148 == undefined) ? lambda1403 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V2148, V2146);})) ? V2147 : ((shen_is_type_js(V2148, shen_type_cons)) ? ((function(L) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(L, V2148[1]);})) ? [shen_type_cons, V2148[1], shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_linearise$_X), V2146), V2147), V2148[2])] : [shen_type_cons, L, V2148[2]]);});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_linearise$_X), V2146), V2147), V2148[1])))
 : V2148));});});});});
}
shen_linearise$_X;

function shen_aritycheck(V2150) {
  if (V2150 == undefined) return shen_aritycheck;
  return (function lambda1405(V2151) {return (V2151 == undefined) ? lambda1405 : new Shen_tco_obj(function() {return (((shen_is_type_js(V2151, shen_type_cons) && (shen_is_type_js(V2151[1], shen_type_cons) && (shen_is_type_js(V2151[1][2], shen_type_cons) && ((shen_empty$question$_js(V2151[1][2][2])) && (shen_empty$question$_js(V2151[2]))))))) ? (shen_tail_call(shen_get_fn_js(shen_aritycheck_action), V2151[1][2][1]),
  (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_aritycheck_name), V2150), shen_tail_call(shen_arity, V2150))(shen_tail_call(shen_length, V2151[1][1])))) : (((shen_is_type_js(V2151, shen_type_cons) && (shen_is_type_js(V2151[1], shen_type_cons) && (shen_is_type_js(V2151[1][2], shen_type_cons) && ((shen_empty$question$_js(V2151[1][2][2])) && (shen_is_type_js(V2151[2], shen_type_cons) && (shen_is_type_js(V2151[2][1], shen_type_cons) && (shen_is_type_js(V2151[2][1][2], shen_type_cons) && (shen_empty$question$_js(V2151[2][1][2][2])))))))))) ? ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_length, V2151[1][1]), shen_tail_call(shen_length, V2151[2][1][1]));})) ? (shen_tail_call(shen_get_fn_js(shen_aritycheck_action), V2151[1][2][1]),
  (shen_tail_call(shen_get_fn_js(shen_aritycheck), V2150)(V2151[2]))) : (shen_tail_call(shen_interror, "arity error in ~A~%")([shen_tuple, V2150, []]))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_aritycheck"]))));});});
}
shen_aritycheck;

function shen_aritycheck_name(V2160) {
  if (V2160 == undefined) return shen_aritycheck_name;
  return (function lambda1407(V2161) {return (V2161 == undefined) ? lambda1407 : new Shen_tco_obj(function() {return (function lambda1406(V2162) {return (V2162 == undefined) ? lambda1406 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(-1, V2161);})) ? V2162 : ((shen_tail_call(function() {return shen_equal$question$_js(V2162, V2161);})) ? V2162 : (shen_tail_call(shen_tail_call(shen_intoutput, "~%warning: changing the arity of ~A can cause errors.~%"), [shen_tuple, V2160, []]),
  V2162)));});});});});
}
shen_aritycheck_name;

function shen_aritycheck_action(V2168) {
  if (V2168 == undefined) return shen_aritycheck_action;
  return ((shen_is_type_js(V2168, shen_type_cons)) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_aah), V2168[1]), V2168[2]),
  (shen_tail_call(shen_map, shen_aritycheck_action)(V2168))) : [shen_type_symbol, "shen_skip"]);
}
shen_aritycheck_action;

function shen_aah(V2169) {
  if (V2169 == undefined) return shen_aah;
  return (function lambda1408(V2170) {return (V2170 == undefined) ? lambda1408 : new Shen_tco_obj(function() {return ((function(Arity) {return new Shen_tco_obj(function() {return ((function(Len) {return new Shen_tco_obj(function() {return ((((Arity > -1) && (Len > Arity))) ? (shen_tail_call(shen_intoutput, "warning: ~A might not like ~A argument~A.~%")([shen_tuple, V2169, [shen_tuple, Len, [shen_tuple, (((Len > 1)) ? "s" : ""), []]]])) : [shen_type_symbol, "shen_skip"]);});})(shen_tail_call(shen_length, V2170)))
;});})(shen_tail_call(shen_arity, V2169)))
;});});
}
shen_aah;

function shen_abstract$_rule(V2171) {
  if (V2171 == undefined) return shen_abstract$_rule;
  return (((shen_is_type_js(V2171, shen_type_cons) && (shen_is_type_js(V2171[2], shen_type_cons) && (shen_empty$question$_js(V2171[2][2]))))) ? (shen_tail_call(shen_get_fn_js(shen_abstraction$_build), V2171[1])(V2171[2][1])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_abstract$_rule"])));
}
shen_abstract$_rule;

function shen_abstraction$_build(V2172) {
  if (V2172 == undefined) return shen_abstraction$_build;
  return (function lambda1409(V2173) {return (V2173 == undefined) ? lambda1409 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V2172))) ? V2173 : ((shen_is_type_js(V2172, shen_type_cons)) ? [shen_type_cons, [shen_type_symbol, "$slash$$dot$"], [shen_type_cons, V2172[1], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_abstraction$_build), V2172[2]), V2173), []]]] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_abstraction$_build"]))));});});
}
shen_abstraction$_build;

function shen_parameters(V2174) {
  if (V2174 == undefined) return shen_parameters;
  return ((shen_tail_call(function() {return shen_equal$question$_js(0, V2174);})) ? [] : [shen_type_cons, shen_tail_call(shen_gensym, [shen_type_symbol, "V"]), shen_tail_call(shen_get_fn_js(shen_parameters), (V2174 - 1))]);
}
shen_parameters;

function shen_application$_build(V2175) {
  if (V2175 == undefined) return shen_application$_build;
  return (function lambda1410(V2176) {return (V2176 == undefined) ? lambda1410 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V2175))) ? V2176 : ((shen_is_type_js(V2175, shen_type_cons)) ? (shen_tail_call(shen_get_fn_js(shen_application$_build), V2175[2])([shen_type_cons, V2176, [shen_type_cons, V2175[1], []]])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_application$_build"]))));});});
}
shen_application$_build;

function shen_compile$_to$_kl(V2177) {
  if (V2177 == undefined) return shen_compile$_to$_kl;
  return (function lambda1411(V2178) {return (V2178 == undefined) ? lambda1411 : new Shen_tco_obj(function() {return (((shen_is_type_js(V2178, shen_type_cons) && (shen_is_type_js(V2178[2], shen_type_cons) && (shen_empty$question$_js(V2178[2][2]))))) ? ((function(Arity) {return new Shen_tco_obj(function() {return ((function(Reduce) {return new Shen_tco_obj(function() {return ((function(CondExpression) {return new Shen_tco_obj(function() {return ((function(KL) {return new Shen_tco_obj(function() {return KL;});})([shen_type_cons, [shen_type_symbol, "defun"], [shen_type_cons, V2177, [shen_type_cons, V2178[1], [shen_type_cons, CondExpression, []]]]]))
;});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_cond_expression), V2177), V2178[1]), Reduce)))
;});})(shen_tail_call(shen_tail_call(shen_map, shen_reduce), V2178[2][1])))
;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_store_arity), V2177), shen_tail_call(shen_length, V2178[1]))))
 : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_compile$_to$_kl"])));});});
}
shen_compile$_to$_kl;

function shen_store_arity(V2181) {
  if (V2181 == undefined) return shen_store_arity;
  return (function lambda1412(V2182) {return (V2182 == undefined) ? lambda1412 : new Shen_tco_obj(function() {return ((shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$installing_kl$asterisk$"])) ? [shen_type_symbol, "shen_skip"] : (shen_tail_call(shen_tail_call(shen_tail_call(shen_put, V2181), [shen_type_symbol, "arity"]), V2182)(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$property_vector$asterisk$"]))));});});
}
shen_store_arity;

function shen_reduce(V2183) {
  if (V2183 == undefined) return shen_reduce;
  return ((shen_globals[[shen_type_symbol, "shen_$asterisk$teststack$asterisk$"][1]] = []),
  ((function(Result) {return new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_symbol, "shen_tests"], shen_tail_call(shen_reverse, shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$teststack$asterisk$"]))]], [shen_type_cons, Result, []]];});})(shen_tail_call(shen_get_fn_js(shen_reduce$_help), V2183)))
);
}
shen_reduce;

function shen_reduce$_help(V2184) {
  if (V2184 == undefined) return shen_reduce$_help;
  return (((shen_is_type_js(V2184, shen_type_cons) && (shen_is_type_js(V2184[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$slash$$dot$"], V2184[1][1]);}) && (shen_is_type_js(V2184[1][2], shen_type_cons) && (shen_is_type_js(V2184[1][2][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cons"], V2184[1][2][1][1]);}) && (shen_is_type_js(V2184[1][2][1][2], shen_type_cons) && (shen_is_type_js(V2184[1][2][1][2][2], shen_type_cons) && ((shen_empty$question$_js(V2184[1][2][1][2][2][2])) && (shen_is_type_js(V2184[1][2][2], shen_type_cons) && ((shen_empty$question$_js(V2184[1][2][2][2])) && (shen_is_type_js(V2184[2], shen_type_cons) && (shen_empty$question$_js(V2184[2][2]))))))))))))))) ? (shen_tail_call(shen_get_fn_js(shen_add$_test), [shen_type_cons, [shen_type_symbol, "cons$question$"], V2184[2]]),
  ((function(Abstraction) {return new Shen_tco_obj(function() {return ((function(Application) {return new Shen_tco_obj(function() {return (shen_get_fn_js(shen_reduce$_help)(Application));});})([shen_type_cons, [shen_type_cons, Abstraction, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "hd"], V2184[2]], []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "tl"], V2184[2]], []]]))
;});})([shen_type_cons, [shen_type_symbol, "$slash$$dot$"], [shen_type_cons, V2184[1][2][1][2][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$slash$$dot$"], [shen_type_cons, V2184[1][2][1][2][2][1], [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ebr), V2184[2][1]), V2184[1][2][1]), V2184[1][2][2][1]), []]]], []]]]))
) : (((shen_is_type_js(V2184, shen_type_cons) && (shen_is_type_js(V2184[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$slash$$dot$"], V2184[1][1]);}) && (shen_is_type_js(V2184[1][2], shen_type_cons) && (shen_is_type_js(V2184[1][2][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$at$p"], V2184[1][2][1][1]);}) && (shen_is_type_js(V2184[1][2][1][2], shen_type_cons) && (shen_is_type_js(V2184[1][2][1][2][2], shen_type_cons) && ((shen_empty$question$_js(V2184[1][2][1][2][2][2])) && (shen_is_type_js(V2184[1][2][2], shen_type_cons) && ((shen_empty$question$_js(V2184[1][2][2][2])) && (shen_is_type_js(V2184[2], shen_type_cons) && (shen_empty$question$_js(V2184[2][2]))))))))))))))) ? (shen_tail_call(shen_get_fn_js(shen_add$_test), [shen_type_cons, [shen_type_symbol, "tuple$question$"], V2184[2]]),
  ((function(Abstraction) {return new Shen_tco_obj(function() {return ((function(Application) {return new Shen_tco_obj(function() {return (shen_get_fn_js(shen_reduce$_help)(Application));});})([shen_type_cons, [shen_type_cons, Abstraction, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fst"], V2184[2]], []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "snd"], V2184[2]], []]]))
;});})([shen_type_cons, [shen_type_symbol, "$slash$$dot$"], [shen_type_cons, V2184[1][2][1][2][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$slash$$dot$"], [shen_type_cons, V2184[1][2][1][2][2][1], [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ebr), V2184[2][1]), V2184[1][2][1]), V2184[1][2][2][1]), []]]], []]]]))
) : (((shen_is_type_js(V2184, shen_type_cons) && (shen_is_type_js(V2184[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$slash$$dot$"], V2184[1][1]);}) && (shen_is_type_js(V2184[1][2], shen_type_cons) && (shen_is_type_js(V2184[1][2][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$at$v"], V2184[1][2][1][1]);}) && (shen_is_type_js(V2184[1][2][1][2], shen_type_cons) && (shen_is_type_js(V2184[1][2][1][2][2], shen_type_cons) && ((shen_empty$question$_js(V2184[1][2][1][2][2][2])) && (shen_is_type_js(V2184[1][2][2], shen_type_cons) && ((shen_empty$question$_js(V2184[1][2][2][2])) && (shen_is_type_js(V2184[2], shen_type_cons) && (shen_empty$question$_js(V2184[2][2]))))))))))))))) ? (shen_tail_call(shen_get_fn_js(shen_add$_test), [shen_type_cons, [shen_type_symbol, "shen_$plus$vector$question$"], V2184[2]]),
  ((function(Abstraction) {return new Shen_tco_obj(function() {return ((function(Application) {return new Shen_tco_obj(function() {return (shen_get_fn_js(shen_reduce$_help)(Application));});})([shen_type_cons, [shen_type_cons, Abstraction, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "hdv"], V2184[2]], []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "tlv"], V2184[2]], []]]))
;});})([shen_type_cons, [shen_type_symbol, "$slash$$dot$"], [shen_type_cons, V2184[1][2][1][2][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$slash$$dot$"], [shen_type_cons, V2184[1][2][1][2][2][1], [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ebr), V2184[2][1]), V2184[1][2][1]), V2184[1][2][2][1]), []]]], []]]]))
) : (((shen_is_type_js(V2184, shen_type_cons) && (shen_is_type_js(V2184[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$slash$$dot$"], V2184[1][1]);}) && (shen_is_type_js(V2184[1][2], shen_type_cons) && (shen_is_type_js(V2184[1][2][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$at$s"], V2184[1][2][1][1]);}) && (shen_is_type_js(V2184[1][2][1][2], shen_type_cons) && (shen_is_type_js(V2184[1][2][1][2][2], shen_type_cons) && ((shen_empty$question$_js(V2184[1][2][1][2][2][2])) && (shen_is_type_js(V2184[1][2][2], shen_type_cons) && ((shen_empty$question$_js(V2184[1][2][2][2])) && (shen_is_type_js(V2184[2], shen_type_cons) && (shen_empty$question$_js(V2184[2][2]))))))))))))))) ? (shen_tail_call(shen_get_fn_js(shen_add$_test), [shen_type_cons, [shen_type_symbol, "shen_$plus$string$question$"], V2184[2]]),
  ((function(Abstraction) {return new Shen_tco_obj(function() {return ((function(Application) {return new Shen_tco_obj(function() {return (shen_get_fn_js(shen_reduce$_help)(Application));});})([shen_type_cons, [shen_type_cons, Abstraction, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "pos"], [shen_type_cons, V2184[2][1], [shen_type_cons, 0, []]]], []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "tlstr"], V2184[2]], []]]))
;});})([shen_type_cons, [shen_type_symbol, "$slash$$dot$"], [shen_type_cons, V2184[1][2][1][2][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$slash$$dot$"], [shen_type_cons, V2184[1][2][1][2][2][1], [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ebr), V2184[2][1]), [shen_type_cons, [shen_type_symbol, "$at$v"], V2184[1][2][1][2]]), V2184[1][2][2][1]), []]]], []]]]))
) : (((shen_is_type_js(V2184, shen_type_cons) && (shen_is_type_js(V2184[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$slash$$dot$"], V2184[1][1]);}) && (shen_is_type_js(V2184[1][2], shen_type_cons) && (shen_is_type_js(V2184[1][2][2], shen_type_cons) && ((shen_empty$question$_js(V2184[1][2][2][2])) && (shen_is_type_js(V2184[2], shen_type_cons) && ((shen_empty$question$_js(V2184[2][2])) && (!shen_tail_call(shen_variable$question$, V2184[1][2][1]))))))))))) ? (shen_tail_call(shen_get_fn_js(shen_add$_test), [shen_type_cons, [shen_type_symbol, "$eq$"], [shen_type_cons, V2184[1][2][1], V2184[2]]]),
  (shen_get_fn_js(shen_reduce$_help)(V2184[1][2][2][1]))) : (((shen_is_type_js(V2184, shen_type_cons) && (shen_is_type_js(V2184[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$slash$$dot$"], V2184[1][1]);}) && (shen_is_type_js(V2184[1][2], shen_type_cons) && (shen_is_type_js(V2184[1][2][2], shen_type_cons) && ((shen_empty$question$_js(V2184[1][2][2][2])) && (shen_is_type_js(V2184[2], shen_type_cons) && (shen_empty$question$_js(V2184[2][2])))))))))) ? (shen_get_fn_js(shen_reduce$_help)(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ebr), V2184[2][1]), V2184[1][2][1]), V2184[1][2][2][1]))) : (((shen_is_type_js(V2184, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "where"], V2184[1]);}) && (shen_is_type_js(V2184[2], shen_type_cons) && (shen_is_type_js(V2184[2][2], shen_type_cons) && (shen_empty$question$_js(V2184[2][2][2]))))))) ? (shen_tail_call(shen_get_fn_js(shen_add$_test), V2184[2][1]),
  (shen_get_fn_js(shen_reduce$_help)(V2184[2][2][1]))) : (((shen_is_type_js(V2184, shen_type_cons) && (shen_is_type_js(V2184[2], shen_type_cons) && (shen_empty$question$_js(V2184[2][2]))))) ? ((function(Z) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V2184[1], Z);})) ? V2184 : (shen_get_fn_js(shen_reduce$_help)([shen_type_cons, Z, V2184[2]])));});})(shen_tail_call(shen_get_fn_js(shen_reduce$_help), V2184[1])))
 : V2184))))))));
}
shen_reduce$_help;

function shen_$plus$string$question$(V2185) {
  if (V2185 == undefined) return shen_$plus$string$question$;
  return ((shen_tail_call(function() {return shen_equal$question$_js("", V2185);})) ? false : (typeof(V2185) == 'string'));
}
shen_$plus$string$question$;

function shen_$plus$vector(V2186) {
  if (V2186 == undefined) return shen_$plus$vector;
  return ((shen_tail_call(function() {return shen_equal$question$_js(V2186, shen_tail_call(shen_vector, 0));})) ? false : shen_vector$question$_js(V2186));
}
shen_$plus$vector;

function shen_ebr(V2195) {
  if (V2195 == undefined) return shen_ebr;
  return (function lambda1414(V2196) {return (V2196 == undefined) ? lambda1414 : new Shen_tco_obj(function() {return (function lambda1413(V2197) {return (V2197 == undefined) ? lambda1413 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V2197, V2196);})) ? V2195 : (((shen_is_type_js(V2197, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$slash$$dot$"], V2197[1]);}) && (shen_is_type_js(V2197[2], shen_type_cons) && (shen_is_type_js(V2197[2][2], shen_type_cons) && ((shen_empty$question$_js(V2197[2][2][2])) && (shen_tail_call(shen_tail_call(shen_occurrences, V2196), V2197[2][1]) > 0))))))) ? V2197 : (((shen_is_type_js(V2197, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "let"], V2197[1]);}) && (shen_is_type_js(V2197[2], shen_type_cons) && (shen_is_type_js(V2197[2][2], shen_type_cons) && (shen_is_type_js(V2197[2][2][2], shen_type_cons) && ((shen_empty$question$_js(V2197[2][2][2][2])) && shen_tail_call(function() {return shen_equal$question$_js(V2197[2][1], V2196);})))))))) ? [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, V2197[2][1], [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ebr), V2195), V2197[2][1]), V2197[2][2][1]), V2197[2][2][2]]]] : ((shen_is_type_js(V2197, shen_type_cons)) ? [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ebr), V2195), V2196), V2197[1]), shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ebr), V2195), V2196), V2197[2])] : V2197))));});});});});
}
shen_ebr;

function shen_add$_test(V2200) {
  if (V2200 == undefined) return shen_add$_test;
  return (shen_globals[[shen_type_symbol, "shen_$asterisk$teststack$asterisk$"][1]] = [shen_type_cons, V2200, shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$teststack$asterisk$"])]);
}
shen_add$_test;

function shen_cond_expression(V2201) {
  if (V2201 == undefined) return shen_cond_expression;
  return (function lambda1416(V2202) {return (V2202 == undefined) ? lambda1416 : new Shen_tco_obj(function() {return (function lambda1415(V2203) {return (V2203 == undefined) ? lambda1415 : new Shen_tco_obj(function() {return ((function(Err) {return new Shen_tco_obj(function() {return ((function(Cases) {return new Shen_tco_obj(function() {return ((function(EncodeChoices) {return new Shen_tco_obj(function() {return (shen_get_fn_js(shen_cond_form)(EncodeChoices));});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_encode_choices), Cases), V2201)))
;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_case_form), V2203), Err)))
;});})(shen_tail_call(shen_get_fn_js(shen_err_condition), V2201)))
;});});});});
}
shen_cond_expression;

function shen_cond_form(V2206) {
  if (V2206 == undefined) return shen_cond_form;
  return (((shen_is_type_js(V2206, shen_type_cons) && (shen_is_type_js(V2206[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js(true, V2206[1][1]);}) && (shen_is_type_js(V2206[1][2], shen_type_cons) && (shen_empty$question$_js(V2206[1][2][2]))))))) ? V2206[1][2][1] : [shen_type_cons, [shen_type_symbol, "cond"], V2206]);
}
shen_cond_form;

function shen_encode_choices(V2209) {
  if (V2209 == undefined) return shen_encode_choices;
  return (function lambda1417(V2210) {return (V2210 == undefined) ? lambda1417 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V2209))) ? [] : (((shen_is_type_js(V2209, shen_type_cons) && (shen_is_type_js(V2209[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js(true, V2209[1][1]);}) && (shen_is_type_js(V2209[1][2], shen_type_cons) && (shen_is_type_js(V2209[1][2][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_choicepoint$excl$"], V2209[1][2][1][1]);}) && (shen_is_type_js(V2209[1][2][1][2], shen_type_cons) && ((shen_empty$question$_js(V2209[1][2][1][2][2])) && ((shen_empty$question$_js(V2209[1][2][2])) && (shen_empty$question$_js(V2209[2])))))))))))) ? [shen_type_cons, [shen_type_cons, true, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, [shen_type_symbol, "Result"], [shen_type_cons, V2209[1][2][1][2][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$eq$"], [shen_type_cons, [shen_type_symbol, "Result"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fail"], []], []]]], [shen_type_cons, ((shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$installing_kl$asterisk$"])) ? [shen_type_cons, [shen_type_symbol, "shen_sys_error"], [shen_type_cons, V2210, []]] : [shen_type_cons, [shen_type_symbol, "shen_f$_error"], [shen_type_cons, V2210, []]]), [shen_type_cons, [shen_type_symbol, "Result"], []]]]], []]]]], []]], []] : (((shen_is_type_js(V2209, shen_type_cons) && (shen_is_type_js(V2209[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js(true, V2209[1][1]);}) && (shen_is_type_js(V2209[1][2], shen_type_cons) && (shen_is_type_js(V2209[1][2][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_choicepoint$excl$"], V2209[1][2][1][1]);}) && (shen_is_type_js(V2209[1][2][1][2], shen_type_cons) && ((shen_empty$question$_js(V2209[1][2][1][2][2])) && (shen_empty$question$_js(V2209[1][2][2]))))))))))) ? [shen_type_cons, [shen_type_cons, true, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, [shen_type_symbol, "Result"], [shen_type_cons, V2209[1][2][1][2][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$eq$"], [shen_type_cons, [shen_type_symbol, "Result"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fail"], []], []]]], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_cond_form), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_encode_choices), V2209[2]), V2210)), [shen_type_cons, [shen_type_symbol, "Result"], []]]]], []]]]], []]], []] : (((shen_is_type_js(V2209, shen_type_cons) && (shen_is_type_js(V2209[1], shen_type_cons) && (shen_is_type_js(V2209[1][2], shen_type_cons) && (shen_is_type_js(V2209[1][2][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_choicepoint$excl$"], V2209[1][2][1][1]);}) && (shen_is_type_js(V2209[1][2][1][2], shen_type_cons) && ((shen_empty$question$_js(V2209[1][2][1][2][2])) && (shen_empty$question$_js(V2209[1][2][2])))))))))) ? [shen_type_cons, [shen_type_cons, true, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, [shen_type_symbol, "Freeze"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "freeze"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_cond_form), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_encode_choices), V2209[2]), V2210)), []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, V2209[1][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, [shen_type_symbol, "Result"], [shen_type_cons, V2209[1][2][1][2][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$eq$"], [shen_type_cons, [shen_type_symbol, "Result"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fail"], []], []]]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "thaw"], [shen_type_cons, [shen_type_symbol, "Freeze"], []]], [shen_type_cons, [shen_type_symbol, "Result"], []]]]], []]]]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "thaw"], [shen_type_cons, [shen_type_symbol, "Freeze"], []]], []]]]], []]]]], []]], []] : (((shen_is_type_js(V2209, shen_type_cons) && (shen_is_type_js(V2209[1], shen_type_cons) && (shen_is_type_js(V2209[1][2], shen_type_cons) && (shen_empty$question$_js(V2209[1][2][2])))))) ? [shen_type_cons, V2209[1], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_encode_choices), V2209[2]), V2210)] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_encode_choices"])))))));});});
}
shen_encode_choices;

function shen_case_form(V2215) {
  if (V2215 == undefined) return shen_case_form;
  return (function lambda1418(V2216) {return (V2216 == undefined) ? lambda1418 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V2215))) ? [shen_type_cons, V2216, []] : (((shen_is_type_js(V2215, shen_type_cons) && (shen_is_type_js(V2215[1], shen_type_cons) && (shen_is_type_js(V2215[1][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$"], V2215[1][1][1]);}) && (shen_is_type_js(V2215[1][1][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_tests"], V2215[1][1][2][1]);}) && ((shen_empty$question$_js(V2215[1][1][2][2])) && (shen_is_type_js(V2215[1][2], shen_type_cons) && (shen_is_type_js(V2215[1][2][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_choicepoint$excl$"], V2215[1][2][1][1]);}) && (shen_is_type_js(V2215[1][2][1][2], shen_type_cons) && ((shen_empty$question$_js(V2215[1][2][1][2][2])) && (shen_empty$question$_js(V2215[1][2][2]))))))))))))))) ? [shen_type_cons, [shen_type_cons, true, V2215[1][2]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_case_form), V2215[2]), V2216)] : (((shen_is_type_js(V2215, shen_type_cons) && (shen_is_type_js(V2215[1], shen_type_cons) && (shen_is_type_js(V2215[1][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$"], V2215[1][1][1]);}) && (shen_is_type_js(V2215[1][1][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_tests"], V2215[1][1][2][1]);}) && ((shen_empty$question$_js(V2215[1][1][2][2])) && (shen_is_type_js(V2215[1][2], shen_type_cons) && (shen_empty$question$_js(V2215[1][2][2]))))))))))) ? [shen_type_cons, [shen_type_cons, true, V2215[1][2]], []] : (((shen_is_type_js(V2215, shen_type_cons) && (shen_is_type_js(V2215[1], shen_type_cons) && (shen_is_type_js(V2215[1][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$"], V2215[1][1][1]);}) && (shen_is_type_js(V2215[1][1][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_tests"], V2215[1][1][2][1]);}) && (shen_is_type_js(V2215[1][2], shen_type_cons) && (shen_empty$question$_js(V2215[1][2][2])))))))))) ? [shen_type_cons, [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_embed_and), V2215[1][1][2][2]), V2215[1][2]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_case_form), V2215[2]), V2216)] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_case_form"]))))));});});
}
shen_case_form;

function shen_embed_and(V2217) {
  if (V2217 == undefined) return shen_embed_and;
  return (((shen_is_type_js(V2217, shen_type_cons) && (shen_empty$question$_js(V2217[2])))) ? V2217[1] : ((shen_is_type_js(V2217, shen_type_cons)) ? [shen_type_cons, [shen_type_symbol, "and"], [shen_type_cons, V2217[1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_embed_and), V2217[2]), []]]] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_embed_and"]))));
}
shen_embed_and;

function shen_err_condition(V2218) {
  if (V2218 == undefined) return shen_err_condition;
  return ((shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$installing_kl$asterisk$"])) ? [shen_type_cons, true, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_sys_error"], [shen_type_cons, V2218, []]], []]] : [shen_type_cons, true, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_f$_error"], [shen_type_cons, V2218, []]], []]]);
}
shen_err_condition;

function shen_sys_error(V2219) {
  if (V2219 == undefined) return shen_sys_error;
  return (shen_tail_call(shen_interror, "system function ~A: unexpected argument~%")([shen_tuple, V2219, []]));
}
shen_sys_error;

