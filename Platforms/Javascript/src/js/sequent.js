function shen_datatype_error(V4081) {
  if (V4081 == undefined) return shen_datatype_error;
  return (shen_tail_call(shen_interror, "datatype syntax error here:~%~% ~A~%")([shen_tuple, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_next_50), 50), V4081), []]));
}
shen_datatype_error;

function shen_$lt$datatype_rules$gt$(V4086) {
  if (V4086 == undefined) return shen_$lt$datatype_rules$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$e$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$e$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$e$gt$)), []) : shen_fail_obj);});}), shen_tail_call(shen_$lt$e$gt$, V4086))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$datatype_rule$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$datatype_rule$gt$);}))) ? shen_tail_call((function(Parse$_$lt$datatype_rules$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$datatype_rules$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$datatype_rules$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$datatype_rule$gt$), shen_tail_call(shen_snd, Parse$_$lt$datatype_rules$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$datatype_rules$gt$), Parse$_$lt$datatype_rule$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$datatype_rule$gt$), V4086))
))
;
}
shen_$lt$datatype_rules$gt$;

function shen_$lt$datatype_rule$gt$(V4091) {
  if (V4091 == undefined) return shen_$lt$datatype_rule$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$side_conditions$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$side_conditions$gt$);}))) ? shen_tail_call((function(Parse$_$lt$premises$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$premises$gt$);}))) ? shen_tail_call((function(Parse$_$lt$doubleunderline$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$doubleunderline$gt$);}))) ? shen_tail_call((function(Parse$_$lt$conclusion$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$conclusion$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$conclusion$gt$)), [shen_tuple, [shen_type_symbol, "shen_double"], [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$side_conditions$gt$), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$premises$gt$), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$conclusion$gt$), []]]]]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$conclusion$gt$), Parse$_$lt$doubleunderline$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$doubleunderline$gt$), Parse$_$lt$premises$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$premises$gt$), Parse$_$lt$side_conditions$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$side_conditions$gt$), V4091))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$side_conditions$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$side_conditions$gt$);}))) ? shen_tail_call((function(Parse$_$lt$premises$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$premises$gt$);}))) ? shen_tail_call((function(Parse$_$lt$singleunderline$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$singleunderline$gt$);}))) ? shen_tail_call((function(Parse$_$lt$conclusion$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$conclusion$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$conclusion$gt$)), [shen_tuple, [shen_type_symbol, "shen_single"], [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$side_conditions$gt$), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$premises$gt$), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$conclusion$gt$), []]]]]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$conclusion$gt$), Parse$_$lt$singleunderline$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$singleunderline$gt$), Parse$_$lt$premises$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$premises$gt$), Parse$_$lt$side_conditions$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$side_conditions$gt$), V4091))
))
;
}
shen_$lt$datatype_rule$gt$;

function shen_$lt$side_conditions$gt$(V4096) {
  if (V4096 == undefined) return shen_$lt$side_conditions$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$e$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$e$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$e$gt$)), []) : shen_fail_obj);});}), shen_tail_call(shen_$lt$e$gt$, V4096))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$side_condition$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$side_condition$gt$);}))) ? shen_tail_call((function(Parse$_$lt$side_conditions$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$side_conditions$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$side_conditions$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$side_condition$gt$), shen_tail_call(shen_snd, Parse$_$lt$side_conditions$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$side_conditions$gt$), Parse$_$lt$side_condition$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$side_condition$gt$), V4096))
))
;
}
shen_$lt$side_conditions$gt$;

function shen_$lt$side_condition$gt$(V4101) {
  if (V4101 == undefined) return shen_$lt$side_condition$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})((((shen_is_type_js(shen_tail_call(shen_fst, V4101), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "let"], shen_tail_call(shen_fst, V4101)[1]);}))) ? shen_tail_call((function(Parse$_$lt$variable$question$$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$variable$question$$gt$);}))) ? shen_tail_call((function(Parse$_$lt$expr$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$expr$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$expr$gt$)), [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$variable$question$$gt$), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$expr$gt$), []]]]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$expr$gt$), Parse$_$lt$variable$question$$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$variable$question$$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V4101)[2]), shen_tail_call(shen_snd, V4101))))
 : shen_fail_obj)))
 : Result);});})((((shen_is_type_js(shen_tail_call(shen_fst, V4101), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_if"], shen_tail_call(shen_fst, V4101)[1]);}))) ? shen_tail_call((function(Parse$_$lt$expr$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$expr$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$expr$gt$)), [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$expr$gt$), []]]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$expr$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V4101)[2]), shen_tail_call(shen_snd, V4101))))
 : shen_fail_obj)))
;
}
shen_$lt$side_condition$gt$;

function shen_$lt$variable$question$$gt$(V4106) {
  if (V4106 == undefined) return shen_$lt$variable$question$$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V4106), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V4106)[2]), shen_tail_call(shen_snd, V4106)))), (((!shen_tail_call(shen_variable$question$, shen_tail_call(shen_fst, V4106)[1]))) ? shen_fail_obj : shen_tail_call(shen_fst, V4106)[1])) : shen_fail_obj)))
;
}
shen_$lt$variable$question$$gt$;

function shen_$lt$expr$gt$(V4111) {
  if (V4111 == undefined) return shen_$lt$expr$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V4111), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V4111)[2]), shen_tail_call(shen_snd, V4111)))), (((shen_tail_call(shen_tail_call(shen_element$question$, shen_tail_call(shen_fst, V4111)[1]), [shen_type_cons, [shen_type_symbol, "$gt$$gt$"], [shen_type_cons, [shen_type_symbol, "$sc$"], []]]) || (shen_tail_call(shen_get_fn_js(shen_singleunderline$question$), shen_tail_call(shen_fst, V4111)[1]) || shen_tail_call(shen_get_fn_js(shen_doubleunderline$question$), shen_tail_call(shen_fst, V4111)[1])))) ? shen_fail_obj : shen_tail_call(shen_get_fn_js(shen_remove_bar), shen_tail_call(shen_fst, V4111)[1]))) : shen_fail_obj)))
;
}
shen_$lt$expr$gt$;

function shen_remove_bar(V4112) {
  if (V4112 == undefined) return shen_remove_bar;
  return (((shen_is_type_js(V4112, shen_type_cons) && (shen_is_type_js(V4112[2], shen_type_cons) && (shen_is_type_js(V4112[2][2], shen_type_cons) && ((shen_empty$question$_js(V4112[2][2][2])) && shen_tail_call(function() {return shen_equal$question$_js(V4112[2][1], [shen_type_symbol, "bar$excl$"]);})))))) ? [shen_type_cons, V4112[1], V4112[2][2][1]] : ((shen_is_type_js(V4112, shen_type_cons)) ? [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_remove_bar), V4112[1]), shen_tail_call(shen_get_fn_js(shen_remove_bar), V4112[2])] : V4112));
}
shen_remove_bar;

function shen_$lt$premises$gt$(V4117) {
  if (V4117 == undefined) return shen_$lt$premises$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$e$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$e$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$e$gt$)), []) : shen_fail_obj);});}), shen_tail_call(shen_$lt$e$gt$, V4117))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$premise$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$premise$gt$);}))) ? shen_tail_call((function(Parse$_$lt$semicolon_symbol$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$semicolon_symbol$gt$);}))) ? shen_tail_call((function(Parse$_$lt$premises$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$premises$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$premises$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$premise$gt$), shen_tail_call(shen_snd, Parse$_$lt$premises$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$premises$gt$), Parse$_$lt$semicolon_symbol$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$semicolon_symbol$gt$), Parse$_$lt$premise$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$premise$gt$), V4117))
))
;
}
shen_$lt$premises$gt$;

function shen_$lt$semicolon_symbol$gt$(V4122) {
  if (V4122 == undefined) return shen_$lt$semicolon_symbol$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V4122), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V4122)[2]), shen_tail_call(shen_snd, V4122)))), ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_fst, V4122)[1], [shen_type_symbol, "$sc$"]);})) ? [shen_type_symbol, "shen_skip"] : shen_fail_obj)) : shen_fail_obj)))
;
}
shen_$lt$semicolon_symbol$gt$;

function shen_$lt$premise$gt$(V4127) {
  if (V4127 == undefined) return shen_$lt$premise$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$formula$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$formula$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$formula$gt$)), [shen_tuple, [], shen_tail_call(shen_snd, Parse$_$lt$formula$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$formula$gt$), V4127))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$formulae$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$formulae$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$formulae$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$gt$$gt$"], shen_tail_call(shen_fst, Parse$_$lt$formulae$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$formula$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$formula$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$formula$gt$)), [shen_tuple, shen_tail_call(shen_snd, Parse$_$lt$formulae$gt$), shen_tail_call(shen_snd, Parse$_$lt$formula$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$formula$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$formulae$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$formulae$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$formulae$gt$), V4127))
))
 : Result);});})((((shen_is_type_js(shen_tail_call(shen_fst, V4127), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$excl$"], shen_tail_call(shen_fst, V4127)[1]);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V4127)[2]), shen_tail_call(shen_snd, V4127)))), [shen_type_symbol, "$excl$"]) : shen_fail_obj)))
;
}
shen_$lt$premise$gt$;

function shen_$lt$conclusion$gt$(V4132) {
  if (V4132 == undefined) return shen_$lt$conclusion$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$formula$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$formula$gt$);}))) ? shen_tail_call((function(Parse$_$lt$semicolon_symbol$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$semicolon_symbol$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$semicolon_symbol$gt$)), [shen_tuple, [], shen_tail_call(shen_snd, Parse$_$lt$formula$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$semicolon_symbol$gt$), Parse$_$lt$formula$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$formula$gt$), V4132))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$formulae$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$formulae$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$formulae$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$gt$$gt$"], shen_tail_call(shen_fst, Parse$_$lt$formulae$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$formula$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$formula$gt$);}))) ? shen_tail_call((function(Parse$_$lt$semicolon_symbol$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$semicolon_symbol$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$semicolon_symbol$gt$)), [shen_tuple, shen_tail_call(shen_snd, Parse$_$lt$formulae$gt$), shen_tail_call(shen_snd, Parse$_$lt$formula$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$semicolon_symbol$gt$), Parse$_$lt$formula$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$formula$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$formulae$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$formulae$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$formulae$gt$), V4132))
))
;
}
shen_$lt$conclusion$gt$;

function shen_$lt$formulae$gt$(V4137) {
  if (V4137 == undefined) return shen_$lt$formulae$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$e$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$e$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$e$gt$)), []) : shen_fail_obj);});}), shen_tail_call(shen_$lt$e$gt$, V4137))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$formula$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$formula$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$formula$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$formula$gt$), []]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$formula$gt$), V4137))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$formula$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$formula$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$formula$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, ","], shen_tail_call(shen_fst, Parse$_$lt$formula$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$formulae$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$formulae$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$formulae$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$formula$gt$), shen_tail_call(shen_snd, Parse$_$lt$formulae$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$formulae$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$formula$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$formula$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$formula$gt$), V4137))
))
;
}
shen_$lt$formulae$gt$;

function shen_$lt$formula$gt$(V4142) {
  if (V4142 == undefined) return shen_$lt$formula$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$expr$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$expr$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$expr$gt$)), shen_tail_call(shen_snd, Parse$_$lt$expr$gt$)) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$expr$gt$), V4142))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$expr$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$expr$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$expr$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$"], shen_tail_call(shen_fst, Parse$_$lt$expr$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$type$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$type$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$type$gt$)), [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_curry), shen_tail_call(shen_snd, Parse$_$lt$expr$gt$)), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_normalise_type), shen_tail_call(shen_snd, Parse$_$lt$type$gt$)), []]]]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$type$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$expr$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$expr$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$expr$gt$), V4142))
))
;
}
shen_$lt$formula$gt$;

function shen_$lt$colonsymbol$gt$(V4147) {
  if (V4147 == undefined) return shen_$lt$colonsymbol$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V4147), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V4147)[2]), shen_tail_call(shen_snd, V4147)))), ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_fst, V4147)[1], [shen_type_symbol, "$sc$"]);})) ? shen_tail_call(shen_fst, V4147)[1] : shen_fail_obj)) : shen_fail_obj)))
;
}
shen_$lt$colonsymbol$gt$;

function shen_$lt$type$gt$(V4152) {
  if (V4152 == undefined) return shen_$lt$type$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$expr$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$expr$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$expr$gt$)), shen_tail_call(shen_get_fn_js(shen_curry_type), shen_tail_call(shen_snd, Parse$_$lt$expr$gt$))) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$expr$gt$), V4152))
))
;
}
shen_$lt$type$gt$;

function shen_$lt$doubleunderline$gt$(V4157) {
  if (V4157 == undefined) return shen_$lt$doubleunderline$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V4157), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V4157)[2]), shen_tail_call(shen_snd, V4157)))), ((shen_tail_call(shen_get_fn_js(shen_doubleunderline$question$), shen_tail_call(shen_fst, V4157)[1])) ? shen_tail_call(shen_fst, V4157)[1] : shen_fail_obj)) : shen_fail_obj)))
;
}
shen_$lt$doubleunderline$gt$;

function shen_$lt$singleunderline$gt$(V4162) {
  if (V4162 == undefined) return shen_$lt$singleunderline$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V4162), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V4162)[2]), shen_tail_call(shen_snd, V4162)))), ((shen_tail_call(shen_get_fn_js(shen_singleunderline$question$), shen_tail_call(shen_fst, V4162)[1])) ? shen_tail_call(shen_fst, V4162)[1] : shen_fail_obj)) : shen_fail_obj)))
;
}
shen_$lt$singleunderline$gt$;

function shen_singleunderline$question$(V4163) {
  if (V4163 == undefined) return shen_singleunderline$question$;
  return (shen_is_type_js(V4163, shen_type_symbol) && shen_tail_call(shen_get_fn_js(shen_sh$question$), shen_tail_call(shen_str, V4163)));
}
shen_singleunderline$question$;

function shen_sh$question$(V4164) {
  if (V4164 == undefined) return shen_sh$question$;
  return ((shen_tail_call(function() {return shen_equal$question$_js("_", V4164);})) ? true : (shen_tail_call(function() {return shen_equal$question$_js(V4164[0], "_");}) && shen_tail_call(shen_get_fn_js(shen_sh$question$), shen_tail_call(shen_tlstr, V4164))));
}
shen_sh$question$;

function shen_doubleunderline$question$(V4165) {
  if (V4165 == undefined) return shen_doubleunderline$question$;
  return (shen_is_type_js(V4165, shen_type_symbol) && shen_tail_call(shen_get_fn_js(shen_dh$question$), shen_tail_call(shen_str, V4165)));
}
shen_doubleunderline$question$;

function shen_dh$question$(V4166) {
  if (V4166 == undefined) return shen_dh$question$;
  return ((shen_tail_call(function() {return shen_equal$question$_js("=", V4166);})) ? true : (shen_tail_call(function() {return shen_equal$question$_js(V4166[0], "=");}) && shen_tail_call(shen_get_fn_js(shen_dh$question$), shen_tail_call(shen_tlstr, V4166))));
}
shen_dh$question$;

function shen_process_datatype(V4167) {
  if (V4167 == undefined) return shen_process_datatype;
  return (function lambda1526(V4168) {return (V4168 == undefined) ? lambda1526 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_remember_datatype)(shen_tail_call(shen_get_fn_js(shen_s_prolog), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_rules_$gt$horn_clauses), V4167), V4168))));});});
}
shen_process_datatype;

function shen_remember_datatype(V4173) {
  if (V4173 == undefined) return shen_remember_datatype;
  return ((shen_is_type_js(V4173, shen_type_cons)) ? ((shen_globals[[shen_type_symbol, "shen_$asterisk$datatypes$asterisk$"][1]] = shen_tail_call(shen_tail_call(shen_adjoin, V4173[1]), shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$datatypes$asterisk$"]))),
  ((shen_globals[[shen_type_symbol, "shen_$asterisk$alldatatypes$asterisk$"][1]] = shen_tail_call(shen_tail_call(shen_adjoin, V4173[1]), shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$alldatatypes$asterisk$"]))),
  V4173[1])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_remember_datatype"])));
}
shen_remember_datatype;

function shen_rules_$gt$horn_clauses(V4176) {
  if (V4176 == undefined) return shen_rules_$gt$horn_clauses;
  return (function lambda1527(V4177) {return (V4177 == undefined) ? lambda1527 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V4177))) ? [] : (((shen_is_type_js(V4177, shen_type_cons) && (shen_is_type_js(V4177[1], shen_tuple) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_single"], shen_tail_call(shen_fst, V4177[1]));})))) ? [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_rule_$gt$horn_clause), V4176), shen_tail_call(shen_snd, V4177[1])), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_rules_$gt$horn_clauses), V4176), V4177[2])] : (((shen_is_type_js(V4177, shen_type_cons) && (shen_is_type_js(V4177[1], shen_tuple) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_double"], shen_tail_call(shen_fst, V4177[1]));})))) ? (shen_tail_call(shen_get_fn_js(shen_rules_$gt$horn_clauses), V4176)(shen_tail_call(shen_tail_call(shen_append, shen_tail_call(shen_get_fn_js(shen_double_$gt$singles), shen_tail_call(shen_snd, V4177[1]))), V4177[2]))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_rules_$gt$horn_clauses"])))));});});
}
shen_rules_$gt$horn_clauses;

function shen_double_$gt$singles(V4178) {
  if (V4178 == undefined) return shen_double_$gt$singles;
  return [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_right_rule), V4178), [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_left_rule), V4178), []]];
}
shen_double_$gt$singles;

function shen_right_rule(V4179) {
  if (V4179 == undefined) return shen_right_rule;
  return [shen_tuple, [shen_type_symbol, "shen_single"], V4179];
}
shen_right_rule;

function shen_left_rule(V4180) {
  if (V4180 == undefined) return shen_left_rule;
  return (((shen_is_type_js(V4180, shen_type_cons) && (shen_is_type_js(V4180[2], shen_type_cons) && (shen_is_type_js(V4180[2][2], shen_type_cons) && (shen_is_type_js(V4180[2][2][1], shen_tuple) && ((shen_empty$question$_js(shen_tail_call(shen_fst, V4180[2][2][1]))) && (shen_empty$question$_js(V4180[2][2][2])))))))) ? ((function(Q) {return new Shen_tco_obj(function() {return ((function(NewConclusion) {return new Shen_tco_obj(function() {return ((function(NewPremises) {return new Shen_tco_obj(function() {return [shen_tuple, [shen_type_symbol, "shen_single"], [shen_type_cons, V4180[1], [shen_type_cons, NewPremises, [shen_type_cons, NewConclusion, []]]]];});})([shen_type_cons, [shen_tuple, shen_tail_call(shen_tail_call(shen_map, shen_right_$gt$left), V4180[2][1]), Q], []]))
;});})([shen_tuple, [shen_type_cons, shen_tail_call(shen_snd, V4180[2][2][1]), []], Q]))
;});})(shen_tail_call(shen_gensym, [shen_type_symbol, "Qv"])))
 : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_left_rule"])));
}
shen_left_rule;

function shen_right_$gt$left(V4185) {
  if (V4185 == undefined) return shen_right_$gt$left;
  return (((shen_is_type_js(V4185, shen_tuple) && (shen_empty$question$_js(shen_tail_call(shen_fst, V4185))))) ? (shen_snd(V4185)) : (shen_tail_call(shen_interror, "syntax error with ==========~%")([])));
}
shen_right_$gt$left;

function shen_rule_$gt$horn_clause(V4186) {
  if (V4186 == undefined) return shen_rule_$gt$horn_clause;
  return (function lambda1528(V4187) {return (V4187 == undefined) ? lambda1528 : new Shen_tco_obj(function() {return (((shen_is_type_js(V4187, shen_type_cons) && (shen_is_type_js(V4187[2], shen_type_cons) && (shen_is_type_js(V4187[2][2], shen_type_cons) && (shen_is_type_js(V4187[2][2][1], shen_tuple) && (shen_empty$question$_js(V4187[2][2][2]))))))) ? [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_rule_$gt$horn_clause_head), V4186), shen_tail_call(shen_snd, V4187[2][2][1])), [shen_type_cons, [shen_type_symbol, "$colon$_"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_rule_$gt$horn_clause_body), V4187[1]), V4187[2][1]), shen_tail_call(shen_fst, V4187[2][2][1])), []]]] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_rule_$gt$horn_clause"])));});});
}
shen_rule_$gt$horn_clause;

function shen_rule_$gt$horn_clause_head(V4188) {
  if (V4188 == undefined) return shen_rule_$gt$horn_clause_head;
  return (function lambda1529(V4189) {return (V4189 == undefined) ? lambda1529 : new Shen_tco_obj(function() {return [shen_type_cons, V4188, [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_mode_ify), V4189), [shen_type_cons, [shen_type_symbol, "Context"], []]]];});});
}
shen_rule_$gt$horn_clause_head;

function shen_mode_ify(V4190) {
  if (V4190 == undefined) return shen_mode_ify;
  return (((shen_is_type_js(V4190, shen_type_cons) && (shen_is_type_js(V4190[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$"], V4190[2][1]);}) && (shen_is_type_js(V4190[2][2], shen_type_cons) && (shen_empty$question$_js(V4190[2][2][2]))))))) ? [shen_type_cons, [shen_type_symbol, "mode"], [shen_type_cons, [shen_type_cons, V4190[1], [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "mode"], [shen_type_cons, V4190[2][2][1], [shen_type_cons, [shen_type_symbol, "$plus$"], []]]], []]]], [shen_type_cons, [shen_type_symbol, "_"], []]]] : V4190);
}
shen_mode_ify;

function shen_rule_$gt$horn_clause_body(V4191) {
  if (V4191 == undefined) return shen_rule_$gt$horn_clause_body;
  return (function lambda1533(V4192) {return (V4192 == undefined) ? lambda1533 : new Shen_tco_obj(function() {return (function lambda1532(V4193) {return (V4193 == undefined) ? lambda1532 : new Shen_tco_obj(function() {return ((function(Variables) {return new Shen_tco_obj(function() {return ((function(Predicates) {return new Shen_tco_obj(function() {return ((function(SearchLiterals) {return new Shen_tco_obj(function() {return ((function(SearchClauses) {return new Shen_tco_obj(function() {return ((function(SideLiterals) {return new Shen_tco_obj(function() {return ((function(PremissLiterals) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_append, SearchLiterals)(shen_tail_call(shen_tail_call(shen_append, SideLiterals), PremissLiterals)));});})(shen_tail_call(shen_tail_call(shen_map, (function lambda1531(X) {return (X == undefined) ? lambda1531 : new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_construct_premiss_literal), X)((shen_empty$question$_js(V4193))));});})), V4192)))
;});})(shen_tail_call(shen_get_fn_js(shen_construct_side_literals), V4191)))
;});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_construct_search_clauses), Predicates), V4193), Variables)))
;});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_construct_search_literals), Predicates), Variables), [shen_type_symbol, "Context"]), [shen_type_symbol, "Context1"])))
;});})(shen_tail_call(shen_tail_call(shen_map, (function lambda1530(X) {return (X == undefined) ? lambda1530 : new Shen_tco_obj(function() {return (shen_gensym([shen_type_symbol, "shen_cl"]));});})), V4193)))
;});})(shen_tail_call(shen_tail_call(shen_map, shen_extract$_vars), V4193)))
;});});});});
}
shen_rule_$gt$horn_clause_body;

function shen_construct_search_literals(V4198) {
  if (V4198 == undefined) return shen_construct_search_literals;
  return (function lambda1536(V4199) {return (V4199 == undefined) ? lambda1536 : new Shen_tco_obj(function() {return (function lambda1535(V4200) {return (V4200 == undefined) ? lambda1535 : new Shen_tco_obj(function() {return (function lambda1534(V4201) {return (V4201 == undefined) ? lambda1534 : new Shen_tco_obj(function() {return ((((shen_empty$question$_js(V4198)) && (shen_empty$question$_js(V4199)))) ? [] : (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_csl_help), V4198), V4199), V4200)(V4201)));});});});});});});
}
shen_construct_search_literals;

function shen_csl_help(V4204) {
  if (V4204 == undefined) return shen_csl_help;
  return (function lambda1539(V4205) {return (V4205 == undefined) ? lambda1539 : new Shen_tco_obj(function() {return (function lambda1538(V4206) {return (V4206 == undefined) ? lambda1538 : new Shen_tco_obj(function() {return (function lambda1537(V4207) {return (V4207 == undefined) ? lambda1537 : new Shen_tco_obj(function() {return ((((shen_empty$question$_js(V4204)) && (shen_empty$question$_js(V4205)))) ? [shen_type_cons, [shen_type_cons, [shen_type_symbol, "bind"], [shen_type_cons, [shen_type_symbol, "ContextOut"], [shen_type_cons, V4206, []]]], []] : (((shen_is_type_js(V4204, shen_type_cons) && shen_is_type_js(V4205, shen_type_cons))) ? [shen_type_cons, [shen_type_cons, V4204[1], [shen_type_cons, V4206, [shen_type_cons, V4207, V4205[1]]]], shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_csl_help), V4204[2]), V4205[2]), V4207), shen_tail_call(shen_gensym, [shen_type_symbol, "Context"]))] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_csl_help"]))));});});});});});});
}
shen_csl_help;

function shen_construct_search_clauses(V4208) {
  if (V4208 == undefined) return shen_construct_search_clauses;
  return (function lambda1541(V4209) {return (V4209 == undefined) ? lambda1541 : new Shen_tco_obj(function() {return (function lambda1540(V4210) {return (V4210 == undefined) ? lambda1540 : new Shen_tco_obj(function() {return ((((shen_empty$question$_js(V4208)) && ((shen_empty$question$_js(V4209)) && (shen_empty$question$_js(V4210))))) ? [shen_type_symbol, "shen_skip"] : (((shen_is_type_js(V4208, shen_type_cons) && (shen_is_type_js(V4209, shen_type_cons) && shen_is_type_js(V4210, shen_type_cons)))) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_construct_search_clause), V4208[1]), V4209[1]), V4210[1]),
  (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_construct_search_clauses), V4208[2]), V4209[2])(V4210[2]))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_construct_search_clauses"]))));});});});});
}
shen_construct_search_clauses;

function shen_construct_search_clause(V4211) {
  if (V4211 == undefined) return shen_construct_search_clause;
  return (function lambda1543(V4212) {return (V4212 == undefined) ? lambda1543 : new Shen_tco_obj(function() {return (function lambda1542(V4213) {return (V4213 == undefined) ? lambda1542 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_s_prolog)([shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_construct_base_search_clause), V4211), V4212), V4213), [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_construct_recursive_search_clause), V4211), V4212), V4213), []]]));});});});});
}
shen_construct_search_clause;

function shen_construct_base_search_clause(V4214) {
  if (V4214 == undefined) return shen_construct_base_search_clause;
  return (function lambda1545(V4215) {return (V4215 == undefined) ? lambda1545 : new Shen_tco_obj(function() {return (function lambda1544(V4216) {return (V4216 == undefined) ? lambda1544 : new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_cons, V4214, [shen_type_cons, [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_mode_ify), V4215), [shen_type_symbol, "In"]], [shen_type_cons, [shen_type_symbol, "In"], V4216]]], [shen_type_cons, [shen_type_symbol, "$colon$_"], [shen_type_cons, [], []]]];});});});});
}
shen_construct_base_search_clause;

function shen_construct_recursive_search_clause(V4217) {
  if (V4217 == undefined) return shen_construct_recursive_search_clause;
  return (function lambda1547(V4218) {return (V4218 == undefined) ? lambda1547 : new Shen_tco_obj(function() {return (function lambda1546(V4219) {return (V4219 == undefined) ? lambda1546 : new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_cons, V4217, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "Assumption"], [shen_type_symbol, "Assumptions"]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "Assumption"], [shen_type_symbol, "Out"]], V4219]]], [shen_type_cons, [shen_type_symbol, "$colon$_"], [shen_type_cons, [shen_type_cons, [shen_type_cons, V4217, [shen_type_cons, [shen_type_symbol, "Assumptions"], [shen_type_cons, [shen_type_symbol, "Out"], V4219]]], []], []]]];});});});});
}
shen_construct_recursive_search_clause;

function shen_construct_side_literals(V4224) {
  if (V4224 == undefined) return shen_construct_side_literals;
  return (((shen_empty$question$_js(V4224))) ? [] : (((shen_is_type_js(V4224, shen_type_cons) && (shen_is_type_js(V4224[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_if"], V4224[1][1]);}) && (shen_is_type_js(V4224[1][2], shen_type_cons) && (shen_empty$question$_js(V4224[1][2][2]))))))) ? [shen_type_cons, [shen_type_cons, [shen_type_symbol, "when"], V4224[1][2]], shen_tail_call(shen_get_fn_js(shen_construct_side_literals), V4224[2])] : (((shen_is_type_js(V4224, shen_type_cons) && (shen_is_type_js(V4224[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "let"], V4224[1][1]);}) && (shen_is_type_js(V4224[1][2], shen_type_cons) && (shen_is_type_js(V4224[1][2][2], shen_type_cons) && (shen_empty$question$_js(V4224[1][2][2][2])))))))) ? [shen_type_cons, [shen_type_cons, [shen_type_symbol, "is"], V4224[1][2]], shen_tail_call(shen_get_fn_js(shen_construct_side_literals), V4224[2])] : ((shen_is_type_js(V4224, shen_type_cons)) ? (shen_get_fn_js(shen_construct_side_literals)(V4224[2])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_construct_side_literals"]))))));
}
shen_construct_side_literals;

function shen_construct_premiss_literal(V4229) {
  if (V4229 == undefined) return shen_construct_premiss_literal;
  return (function lambda1548(V4230) {return (V4230 == undefined) ? lambda1548 : new Shen_tco_obj(function() {return ((shen_is_type_js(V4229, shen_tuple)) ? [shen_type_cons, [shen_type_symbol, "shen_t$asterisk$"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_recursive$_cons$_form), shen_tail_call(shen_snd, V4229)), [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_construct_context), V4230), shen_tail_call(shen_fst, V4229)), []]]] : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$excl$"], V4229);})) ? [shen_type_cons, [shen_type_symbol, "$excl$"], []] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_construct_premiss_literal"]))));});});
}
shen_construct_premiss_literal;

function shen_construct_context(V4231) {
  if (V4231 == undefined) return shen_construct_context;
  return (function lambda1549(V4232) {return (V4232 == undefined) ? lambda1549 : new Shen_tco_obj(function() {return (((shen_tail_call(function() {return shen_equal$question$_js(true, V4231);}) && (shen_empty$question$_js(V4232)))) ? [shen_type_symbol, "Context"] : (((shen_tail_call(function() {return shen_equal$question$_js(false, V4231);}) && (shen_empty$question$_js(V4232)))) ? [shen_type_symbol, "ContextOut"] : ((shen_is_type_js(V4232, shen_type_cons)) ? [shen_type_cons, [shen_type_symbol, "cons"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_recursive$_cons$_form), V4232[1]), [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_construct_context), V4231), V4232[2]), []]]] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_construct_context"])))));});});
}
shen_construct_context;

function shen_recursive$_cons$_form(V4233) {
  if (V4233 == undefined) return shen_recursive$_cons$_form;
  return ((shen_is_type_js(V4233, shen_type_cons)) ? [shen_type_cons, [shen_type_symbol, "cons"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_recursive$_cons$_form), V4233[1]), [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_recursive$_cons$_form), V4233[2]), []]]] : V4233);
}
shen_recursive$_cons$_form;

function shen_preclude(V4234) {
  if (V4234 == undefined) return shen_preclude;
  return ((function(FilterDatatypes) {return new Shen_tco_obj(function() {return (shen_value([shen_type_symbol, "shen_$asterisk$datatypes$asterisk$"]));});})((shen_globals[[shen_type_symbol, "shen_$asterisk$datatypes$asterisk$"][1]] = shen_tail_call(shen_tail_call(shen_difference, shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$datatypes$asterisk$"])), V4234))))
;
}
shen_preclude;

function shen_include(V4235) {
  if (V4235 == undefined) return shen_include;
  return ((function(ValidTypes) {return new Shen_tco_obj(function() {return ((function(NewDatatypes) {return new Shen_tco_obj(function() {return (shen_value([shen_type_symbol, "shen_$asterisk$datatypes$asterisk$"]));});})((shen_globals[[shen_type_symbol, "shen_$asterisk$datatypes$asterisk$"][1]] = shen_tail_call(shen_tail_call(shen_union, ValidTypes), shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$datatypes$asterisk$"])))))
;});})(shen_tail_call(shen_tail_call(shen_intersection, V4235), shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$alldatatypes$asterisk$"]))))
;
}
shen_include;

function shen_preclude_all_but(V4236) {
  if (V4236 == undefined) return shen_preclude_all_but;
  return (shen_preclude(shen_tail_call(shen_tail_call(shen_difference, shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$alldatatypes$asterisk$"])), V4236)));
}
shen_preclude_all_but;

function shen_include_all_but(V4237) {
  if (V4237 == undefined) return shen_include_all_but;
  return (shen_include(shen_tail_call(shen_tail_call(shen_difference, shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$alldatatypes$asterisk$"])), V4237)));
}
shen_include_all_but;

function shen_synonyms_help(V4242) {
  if (V4242 == undefined) return shen_synonyms_help;
  return (((shen_empty$question$_js(V4242))) ? [shen_type_symbol, "synonyms"] : (((shen_is_type_js(V4242, shen_type_cons) && shen_is_type_js(V4242[2], shen_type_cons))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_pushnew), [shen_type_cons, V4242[1], V4242[2][1]]), [shen_type_symbol, "shen_$asterisk$synonyms$asterisk$"]),
  (shen_get_fn_js(shen_synonyms_help)(V4242[2][2]))) : (shen_tail_call(shen_interror, "odd number of synonyms~%")([shen_tuple, [], []]))));
}
shen_synonyms_help;

function shen_pushnew(V4243) {
  if (V4243 == undefined) return shen_pushnew;
  return (function lambda1550(V4244) {return (V4244 == undefined) ? lambda1550 : new Shen_tco_obj(function() {return ((shen_tail_call(shen_tail_call(shen_element$question$, V4243), shen_tail_call(shen_value, V4244))) ? (shen_value(V4244)) : (shen_globals[V4244[1]] = [shen_type_cons, V4243, shen_tail_call(shen_value, V4244)]));});});
}
shen_pushnew;

