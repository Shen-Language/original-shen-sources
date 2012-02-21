function shen_$lt$defprolog$gt$(V2766) {
  if (V2766 == undefined) return shen_$lt$defprolog$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$predicate$asterisk$$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$predicate$asterisk$$gt$);}))) ? shen_tail_call((function(Parse$_$lt$clauses$asterisk$$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$clauses$asterisk$$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$clauses$asterisk$$gt$)), shen_tail_call(shen_get_fn_js(shen_prolog_$gt$shen), shen_tail_call(shen_tail_call(shen_map, (function lambda1431(X) {return (X == undefined) ? lambda1431 : new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_insert_predicate), shen_tail_call(shen_snd, Parse$_$lt$predicate$asterisk$$gt$))(X));});})), shen_tail_call(shen_snd, Parse$_$lt$clauses$asterisk$$gt$)))[1]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$clauses$asterisk$$gt$), Parse$_$lt$predicate$asterisk$$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$predicate$asterisk$$gt$), V2766))
))
;
}
shen_$lt$defprolog$gt$;

function shen_prolog_error(V2767) {
  if (V2767 == undefined) return shen_prolog_error;
  return (function lambda1432(V2768) {return (V2768 == undefined) ? lambda1432 : new Shen_tco_obj(function() {return (shen_tail_call(shen_interror, "prolog syntax error in ~A here:~%~% ~A~%")([shen_tuple, V2767, [shen_tuple, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_next_50), 50), V2768), []]]));});});
}
shen_prolog_error;

function shen_next_50(V2773) {
  if (V2773 == undefined) return shen_next_50;
  return (function lambda1433(V2774) {return (V2774 == undefined) ? lambda1433 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V2774))) ? "" : ((shen_tail_call(function() {return shen_equal$question$_js(0, V2773);})) ? "" : ((shen_is_type_js(V2774, shen_type_cons)) ? (shen_tail_call(shen_get_fn_js(shen_decons_string), V2774[1]) + shen_tail_call(shen_tail_call(shen_get_fn_js(shen_next_50), (V2773 - 1)), V2774[2])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_next_50"])))));});});
}
shen_next_50;

function shen_decons_string(V2775) {
  if (V2775 == undefined) return shen_decons_string;
  return (((shen_is_type_js(V2775, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cons"], V2775[1]);}) && (shen_is_type_js(V2775[2], shen_type_cons) && (shen_is_type_js(V2775[2][2], shen_type_cons) && (shen_empty$question$_js(V2775[2][2][2]))))))) ? (shen_tail_call(shen_intmake_string, "~S ")([shen_tuple, shen_tail_call(shen_get_fn_js(shen_eval_cons), V2775), []])) : (shen_tail_call(shen_intmake_string, "~R ")([shen_tuple, V2775, []])));
}
shen_decons_string;

function shen_insert_predicate(V2776) {
  if (V2776 == undefined) return shen_insert_predicate;
  return (function lambda1434(V2777) {return (V2777 == undefined) ? lambda1434 : new Shen_tco_obj(function() {return (((shen_is_type_js(V2777, shen_type_cons) && (shen_is_type_js(V2777[2], shen_type_cons) && (shen_empty$question$_js(V2777[2][2]))))) ? [shen_type_cons, [shen_type_cons, V2776, V2777[1]], [shen_type_cons, [shen_type_symbol, "$colon$_"], V2777[2]]] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_insert_predicate"])));});});
}
shen_insert_predicate;

function shen_$lt$predicate$asterisk$$gt$(V2782) {
  if (V2782 == undefined) return shen_$lt$predicate$asterisk$$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V2782), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2782)[2]), shen_tail_call(shen_snd, V2782)))), shen_tail_call(shen_fst, V2782)[1]) : shen_fail_obj)))
;
}
shen_$lt$predicate$asterisk$$gt$;

function shen_$lt$clauses$asterisk$$gt$(V2787) {
  if (V2787 == undefined) return shen_$lt$clauses$asterisk$$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$e$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$e$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$e$gt$)), shen_tail_call(shen_snd, Parse$_$lt$e$gt$)) : shen_fail_obj);});}), shen_tail_call(shen_$lt$e$gt$, V2787))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$clause$asterisk$$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$clause$asterisk$$gt$);}))) ? shen_tail_call((function(Parse$_$lt$clauses$asterisk$$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$clauses$asterisk$$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$clauses$asterisk$$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$clause$asterisk$$gt$), shen_tail_call(shen_snd, Parse$_$lt$clauses$asterisk$$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$clauses$asterisk$$gt$), Parse$_$lt$clause$asterisk$$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$clause$asterisk$$gt$), V2787))
))
;
}
shen_$lt$clauses$asterisk$$gt$;

function shen_$lt$clause$asterisk$$gt$(V2792) {
  if (V2792 == undefined) return shen_$lt$clause$asterisk$$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$head$asterisk$$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$head$asterisk$$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$head$asterisk$$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$lt$__"], shen_tail_call(shen_fst, Parse$_$lt$head$asterisk$$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$body$asterisk$$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$body$asterisk$$gt$);}))) ? shen_tail_call((function(Parse$_$lt$end$asterisk$$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$end$asterisk$$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$end$asterisk$$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$head$asterisk$$gt$), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$body$asterisk$$gt$), []]]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$end$asterisk$$gt$), Parse$_$lt$body$asterisk$$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$body$asterisk$$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$head$asterisk$$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$head$asterisk$$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$head$asterisk$$gt$), V2792))
))
;
}
shen_$lt$clause$asterisk$$gt$;

function shen_$lt$head$asterisk$$gt$(V2797) {
  if (V2797 == undefined) return shen_$lt$head$asterisk$$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$e$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$e$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$e$gt$)), shen_tail_call(shen_snd, Parse$_$lt$e$gt$)) : shen_fail_obj);});}), shen_tail_call(shen_$lt$e$gt$, V2797))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$term$asterisk$$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$term$asterisk$$gt$);}))) ? shen_tail_call((function(Parse$_$lt$head$asterisk$$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$head$asterisk$$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$head$asterisk$$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$term$asterisk$$gt$), shen_tail_call(shen_snd, Parse$_$lt$head$asterisk$$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$head$asterisk$$gt$), Parse$_$lt$term$asterisk$$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$term$asterisk$$gt$), V2797))
))
;
}
shen_$lt$head$asterisk$$gt$;

function shen_$lt$term$asterisk$$gt$(V2802) {
  if (V2802 == undefined) return shen_$lt$term$asterisk$$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V2802), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2802)[2]), shen_tail_call(shen_snd, V2802)))), ((((!shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$lt$__"], shen_tail_call(shen_fst, V2802)[1]);})) && shen_tail_call(shen_get_fn_js(shen_legitimate_term$question$), shen_tail_call(shen_fst, V2802)[1]))) ? shen_tail_call(shen_get_fn_js(shen_eval_cons), shen_tail_call(shen_fst, V2802)[1]) : shen_fail_obj)) : shen_fail_obj)))
;
}
shen_$lt$term$asterisk$$gt$;

function shen_legitimate_term$question$(V2807) {
  if (V2807 == undefined) return shen_legitimate_term$question$;
  return (((shen_is_type_js(V2807, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cons"], V2807[1]);}) && (shen_is_type_js(V2807[2], shen_type_cons) && (shen_is_type_js(V2807[2][2], shen_type_cons) && (shen_empty$question$_js(V2807[2][2][2]))))))) ? (shen_tail_call(shen_get_fn_js(shen_legitimate_term$question$), V2807[2][1]) && shen_tail_call(shen_get_fn_js(shen_legitimate_term$question$), V2807[2][2][1])) : (((shen_is_type_js(V2807, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V2807[1]);}) && (shen_is_type_js(V2807[2], shen_type_cons) && (shen_is_type_js(V2807[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$plus$"], V2807[2][2][1]);}) && (shen_empty$question$_js(V2807[2][2][2])))))))) ? (shen_get_fn_js(shen_legitimate_term$question$)(V2807[2][1])) : (((shen_is_type_js(V2807, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V2807[1]);}) && (shen_is_type_js(V2807[2], shen_type_cons) && (shen_is_type_js(V2807[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_"], V2807[2][2][1]);}) && (shen_empty$question$_js(V2807[2][2][2])))))))) ? (shen_get_fn_js(shen_legitimate_term$question$)(V2807[2][1])) : ((shen_is_type_js(V2807, shen_type_cons)) ? false : true))));
}
shen_legitimate_term$question$;

function shen_eval_cons(V2808) {
  if (V2808 == undefined) return shen_eval_cons;
  return (((shen_is_type_js(V2808, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cons"], V2808[1]);}) && (shen_is_type_js(V2808[2], shen_type_cons) && (shen_is_type_js(V2808[2][2], shen_type_cons) && (shen_empty$question$_js(V2808[2][2][2]))))))) ? [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_eval_cons), V2808[2][1]), shen_tail_call(shen_get_fn_js(shen_eval_cons), V2808[2][2][1])] : (((shen_is_type_js(V2808, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V2808[1]);}) && (shen_is_type_js(V2808[2], shen_type_cons) && (shen_is_type_js(V2808[2][2], shen_type_cons) && (shen_empty$question$_js(V2808[2][2][2]))))))) ? [shen_type_cons, [shen_type_symbol, "mode"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_eval_cons), V2808[2][1]), V2808[2][2]]] : V2808));
}
shen_eval_cons;

function shen_$lt$body$asterisk$$gt$(V2813) {
  if (V2813 == undefined) return shen_$lt$body$asterisk$$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$e$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$e$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$e$gt$)), shen_tail_call(shen_snd, Parse$_$lt$e$gt$)) : shen_fail_obj);});}), shen_tail_call(shen_$lt$e$gt$, V2813))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$literal$asterisk$$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$literal$asterisk$$gt$);}))) ? shen_tail_call((function(Parse$_$lt$body$asterisk$$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$body$asterisk$$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$body$asterisk$$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$literal$asterisk$$gt$), shen_tail_call(shen_snd, Parse$_$lt$body$asterisk$$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$body$asterisk$$gt$), Parse$_$lt$literal$asterisk$$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$literal$asterisk$$gt$), V2813))
))
;
}
shen_$lt$body$asterisk$$gt$;

function shen_$lt$literal$asterisk$$gt$(V2818) {
  if (V2818 == undefined) return shen_$lt$literal$asterisk$$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V2818), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2818)[2]), shen_tail_call(shen_snd, V2818)))), ((shen_is_type_js(shen_tail_call(shen_fst, V2818)[1], shen_type_cons)) ? shen_tail_call(shen_fst, V2818)[1] : shen_fail_obj)) : shen_fail_obj)))
 : Result);});})((((shen_is_type_js(shen_tail_call(shen_fst, V2818), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$excl$"], shen_tail_call(shen_fst, V2818)[1]);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2818)[2]), shen_tail_call(shen_snd, V2818)))), [shen_type_cons, [shen_type_symbol, "cut"], [shen_type_cons, [shen_type_symbol, "Throwcontrol"], []]]) : shen_fail_obj)))
;
}
shen_$lt$literal$asterisk$$gt$;

function shen_$lt$end$asterisk$$gt$(V2823) {
  if (V2823 == undefined) return shen_$lt$end$asterisk$$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V2823), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V2823)[2]), shen_tail_call(shen_snd, V2823)))), ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_fst, V2823)[1], [shen_type_symbol, "$sc$"]);})) ? [shen_type_symbol, "shen_skip"] : shen_fail_obj)) : shen_fail_obj)))
;
}
shen_$lt$end$asterisk$$gt$;

function shen_cut(V2824) {
  if (V2824 == undefined) return shen_cut;
  return (function lambda1436(V2825) {return (V2825 == undefined) ? lambda1436 : new Shen_tco_obj(function() {return (function lambda1435(V2826) {return (V2826 == undefined) ? lambda1435 : new Shen_tco_obj(function() {return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, false);})) ? V2824 : Result);});})(shen_tail_call(V2826)))
;});});});});
}
shen_cut;

function shen_insert$_modes(V2827) {
  if (V2827 == undefined) return shen_insert$_modes;
  return (((shen_is_type_js(V2827, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V2827[1]);}) && (shen_is_type_js(V2827[2], shen_type_cons) && (shen_is_type_js(V2827[2][2], shen_type_cons) && (shen_empty$question$_js(V2827[2][2][2]))))))) ? V2827 : (((shen_empty$question$_js(V2827))) ? [] : ((shen_is_type_js(V2827, shen_type_cons)) ? [shen_type_cons, [shen_type_cons, [shen_type_symbol, "mode"], [shen_type_cons, V2827[1], [shen_type_cons, [shen_type_symbol, "$plus$"], []]]], [shen_type_cons, [shen_type_symbol, "mode"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_insert$_modes), V2827[2]), [shen_type_cons, [shen_type_symbol, "_"], []]]]] : V2827)));
}
shen_insert$_modes;

function shen_s_prolog(V2828) {
  if (V2828 == undefined) return shen_s_prolog;
  return (shen_tail_call(shen_map, shen_eval)(shen_tail_call(shen_get_fn_js(shen_prolog_$gt$shen), V2828)));
}
shen_s_prolog;

function shen_prolog_$gt$shen(V2829) {
  if (V2829 == undefined) return shen_prolog_$gt$shen;
  return (shen_tail_call(shen_map, shen_compile$_prolog$_procedure)(shen_tail_call(shen_get_fn_js(shen_group$_clauses), shen_tail_call(shen_tail_call(shen_map, shen_s_prolog$_clause), shen_tail_call(shen_tail_call(shen_mapcan, shen_head$_abstraction), V2829)))));
}
shen_prolog_$gt$shen;

function shen_s_prolog$_clause(V2830) {
  if (V2830 == undefined) return shen_s_prolog$_clause;
  return (((shen_is_type_js(V2830, shen_type_cons) && (shen_is_type_js(V2830[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$_"], V2830[2][1]);}) && (shen_is_type_js(V2830[2][2], shen_type_cons) && (shen_empty$question$_js(V2830[2][2][2]))))))) ? [shen_type_cons, V2830[1], [shen_type_cons, [shen_type_symbol, "$colon$_"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_map, shen_s_prolog$_literal), V2830[2][2][1]), []]]] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_s_prolog$_clause"])));
}
shen_s_prolog$_clause;

function shen_head$_abstraction(V2831) {
  if (V2831 == undefined) return shen_head$_abstraction;
  return (((shen_is_type_js(V2831, shen_type_cons) && (shen_is_type_js(V2831[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$_"], V2831[2][1]);}) && (shen_is_type_js(V2831[2][2], shen_type_cons) && ((shen_empty$question$_js(V2831[2][2][2])) && (shen_tail_call(shen_get_fn_js(shen_complexity$_head), V2831[1]) < shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$maxcomplexity$asterisk$"])))))))) ? [shen_type_cons, V2831, []] : (((shen_is_type_js(V2831, shen_type_cons) && (shen_is_type_js(V2831[1], shen_type_cons) && (shen_is_type_js(V2831[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$_"], V2831[2][1]);}) && (shen_is_type_js(V2831[2][2], shen_type_cons) && (shen_empty$question$_js(V2831[2][2][2])))))))) ? ((function(Terms) {return new Shen_tco_obj(function() {return ((function(XTerms) {return new Shen_tco_obj(function() {return ((function(Literal) {return new Shen_tco_obj(function() {return ((function(Clause) {return new Shen_tco_obj(function() {return [shen_type_cons, Clause, []];});})([shen_type_cons, [shen_type_cons, V2831[1][1], Terms], [shen_type_cons, [shen_type_symbol, "$colon$_"], [shen_type_cons, [shen_type_cons, Literal, V2831[2][2][1]], []]]]))
;});})([shen_type_cons, [shen_type_symbol, "unify"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_cons$_form), Terms), [shen_type_cons, XTerms, []]]]))
;});})(shen_tail_call(shen_get_fn_js(shen_rcons$_form), shen_tail_call(shen_get_fn_js(shen_remove$_modes), V2831[1][2]))))
;});})(shen_tail_call(shen_tail_call(shen_map, (function lambda1437(Y) {return (Y == undefined) ? lambda1437 : new Shen_tco_obj(function() {return (shen_gensym([shen_type_symbol, "V"]));});})), V2831[1][2])))
 : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_head$_abstraction"]))));
}
shen_head$_abstraction;

function shen_complexity$_head(V2836) {
  if (V2836 == undefined) return shen_complexity$_head;
  return ((shen_is_type_js(V2836, shen_type_cons)) ? (shen_get_fn_js(shen_product)(shen_tail_call(shen_tail_call(shen_map, shen_complexity), V2836[2]))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_complexity$_head"])));
}
shen_complexity$_head;

function shen_complexity(V2844) {
  if (V2844 == undefined) return shen_complexity;
  return (((shen_is_type_js(V2844, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V2844[1]);}) && (shen_is_type_js(V2844[2], shen_type_cons) && (shen_is_type_js(V2844[2][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V2844[2][1][1]);}) && (shen_is_type_js(V2844[2][1][2], shen_type_cons) && (shen_is_type_js(V2844[2][1][2][2], shen_type_cons) && ((shen_empty$question$_js(V2844[2][1][2][2][2])) && (shen_is_type_js(V2844[2][2], shen_type_cons) && (shen_empty$question$_js(V2844[2][2][2])))))))))))) ? (shen_get_fn_js(shen_complexity)(V2844[2][1])) : (((shen_is_type_js(V2844, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V2844[1]);}) && (shen_is_type_js(V2844[2], shen_type_cons) && (shen_is_type_js(V2844[2][1], shen_type_cons) && (shen_is_type_js(V2844[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$plus$"], V2844[2][2][1]);}) && (shen_empty$question$_js(V2844[2][2][2]))))))))) ? (2 * (shen_tail_call(shen_get_fn_js(shen_complexity), [shen_type_cons, [shen_type_symbol, "mode"], [shen_type_cons, V2844[2][1][1], V2844[2][2]]]) * shen_tail_call(shen_get_fn_js(shen_complexity), [shen_type_cons, [shen_type_symbol, "mode"], [shen_type_cons, V2844[2][1][2], V2844[2][2]]]))) : (((shen_is_type_js(V2844, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V2844[1]);}) && (shen_is_type_js(V2844[2], shen_type_cons) && (shen_is_type_js(V2844[2][1], shen_type_cons) && (shen_is_type_js(V2844[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_"], V2844[2][2][1]);}) && (shen_empty$question$_js(V2844[2][2][2]))))))))) ? (shen_tail_call(shen_get_fn_js(shen_complexity), [shen_type_cons, [shen_type_symbol, "mode"], [shen_type_cons, V2844[2][1][1], V2844[2][2]]]) * shen_tail_call(shen_get_fn_js(shen_complexity), [shen_type_cons, [shen_type_symbol, "mode"], [shen_type_cons, V2844[2][1][2], V2844[2][2]]])) : (((shen_is_type_js(V2844, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V2844[1]);}) && (shen_is_type_js(V2844[2], shen_type_cons) && (shen_is_type_js(V2844[2][2], shen_type_cons) && ((shen_empty$question$_js(V2844[2][2][2])) && shen_tail_call(shen_variable$question$, V2844[2][1]))))))) ? 1 : (((shen_is_type_js(V2844, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V2844[1]);}) && (shen_is_type_js(V2844[2], shen_type_cons) && (shen_is_type_js(V2844[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$plus$"], V2844[2][2][1]);}) && (shen_empty$question$_js(V2844[2][2][2])))))))) ? 2 : (((shen_is_type_js(V2844, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V2844[1]);}) && (shen_is_type_js(V2844[2], shen_type_cons) && (shen_is_type_js(V2844[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_"], V2844[2][2][1]);}) && (shen_empty$question$_js(V2844[2][2][2])))))))) ? 1 : (shen_get_fn_js(shen_complexity)([shen_type_cons, [shen_type_symbol, "mode"], [shen_type_cons, V2844, [shen_type_cons, [shen_type_symbol, "$plus$"], []]]]))))))));
}
shen_complexity;

function shen_product(V2845) {
  if (V2845 == undefined) return shen_product;
  return (((shen_empty$question$_js(V2845))) ? 1 : ((shen_is_type_js(V2845, shen_type_cons)) ? (V2845[1] * shen_tail_call(shen_get_fn_js(shen_product), V2845[2])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_product"]))));
}
shen_product;

function shen_s_prolog$_literal(V2846) {
  if (V2846 == undefined) return shen_s_prolog$_literal;
  return (((shen_is_type_js(V2846, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "is"], V2846[1]);}) && (shen_is_type_js(V2846[2], shen_type_cons) && (shen_is_type_js(V2846[2][2], shen_type_cons) && (shen_empty$question$_js(V2846[2][2][2]))))))) ? [shen_type_cons, [shen_type_symbol, "bind"], [shen_type_cons, V2846[2][1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_insert$_deref), V2846[2][2][1]), []]]] : (((shen_is_type_js(V2846, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "when"], V2846[1]);}) && (shen_is_type_js(V2846[2], shen_type_cons) && (shen_empty$question$_js(V2846[2][2])))))) ? [shen_type_cons, [shen_type_symbol, "fwhen"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_insert$_deref), V2846[2][1]), []]] : (((shen_is_type_js(V2846, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "bind"], V2846[1]);}) && (shen_is_type_js(V2846[2], shen_type_cons) && (shen_is_type_js(V2846[2][2], shen_type_cons) && (shen_empty$question$_js(V2846[2][2][2]))))))) ? [shen_type_cons, [shen_type_symbol, "bind"], [shen_type_cons, V2846[2][1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_insert$_lazyderef), V2846[2][2][1]), []]]] : (((shen_is_type_js(V2846, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "fwhen"], V2846[1]);}) && (shen_is_type_js(V2846[2], shen_type_cons) && (shen_empty$question$_js(V2846[2][2])))))) ? [shen_type_cons, [shen_type_symbol, "fwhen"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_insert$_lazyderef), V2846[2][1]), []]] : ((shen_is_type_js(V2846, shen_type_cons)) ? [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_m$_prolog$_to$_s_prolog$_predicate), V2846[1]), V2846[2]] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_s_prolog$_literal"])))))));
}
shen_s_prolog$_literal;

function shen_insert$_deref(V2847) {
  if (V2847 == undefined) return shen_insert$_deref;
  return ((shen_tail_call(shen_variable$question$, V2847)) ? [shen_type_cons, [shen_type_symbol, "shen_deref"], [shen_type_cons, V2847, [shen_type_cons, [shen_type_symbol, "ProcessN"], []]]] : ((shen_is_type_js(V2847, shen_type_cons)) ? [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_insert$_deref), V2847[1]), shen_tail_call(shen_get_fn_js(shen_insert$_deref), V2847[2])] : V2847));
}
shen_insert$_deref;

function shen_insert$_lazyderef(V2848) {
  if (V2848 == undefined) return shen_insert$_lazyderef;
  return ((shen_tail_call(shen_variable$question$, V2848)) ? [shen_type_cons, [shen_type_symbol, "shen_lazyderef"], [shen_type_cons, V2848, [shen_type_cons, [shen_type_symbol, "ProcessN"], []]]] : ((shen_is_type_js(V2848, shen_type_cons)) ? [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_insert$_lazyderef), V2848[1]), shen_tail_call(shen_get_fn_js(shen_insert$_lazyderef), V2848[2])] : V2848));
}
shen_insert$_lazyderef;

function shen_m$_prolog$_to$_s_prolog$_predicate(V2849) {
  if (V2849 == undefined) return shen_m$_prolog$_to$_s_prolog$_predicate;
  return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$eq$"], V2849);})) ? [shen_type_symbol, "unify"] : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$eq$$excl$"], V2849);})) ? [shen_type_symbol, "unify$excl$"] : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$eq$$eq$"], V2849);})) ? [shen_type_symbol, "identical"] : V2849)));
}
shen_m$_prolog$_to$_s_prolog$_predicate;

function shen_group$_clauses(V2850) {
  if (V2850 == undefined) return shen_group$_clauses;
  return (((shen_empty$question$_js(V2850))) ? [] : ((shen_is_type_js(V2850, shen_type_cons)) ? ((function(Group) {return new Shen_tco_obj(function() {return ((function(Rest) {return new Shen_tco_obj(function() {return [shen_type_cons, Group, shen_tail_call(shen_get_fn_js(shen_group$_clauses), Rest)];});})(shen_tail_call(shen_tail_call(shen_difference, V2850), Group)))
;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_collect), (function lambda1438(X) {return (X == undefined) ? lambda1438 : new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_same$_predicate$question$), V2850[1])(X));});})), V2850)))
 : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_group$_clauses"]))));
}
shen_group$_clauses;

function shen_collect(V2853) {
  if (V2853 == undefined) return shen_collect;
  return (function lambda1439(V2854) {return (V2854 == undefined) ? lambda1439 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V2854))) ? [] : ((shen_is_type_js(V2854, shen_type_cons)) ? ((shen_tail_call(shen_get_fn_js(V2853), V2854[1])) ? [shen_type_cons, V2854[1], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_collect), V2853), V2854[2])] : (shen_tail_call(shen_get_fn_js(shen_collect), V2853)(V2854[2]))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_collect"]))));});});
}
shen_collect;

function shen_same$_predicate$question$(V2871) {
  if (V2871 == undefined) return shen_same$_predicate$question$;
  return (function lambda1440(V2872) {return (V2872 == undefined) ? lambda1440 : new Shen_tco_obj(function() {return (((shen_is_type_js(V2871, shen_type_cons) && (shen_is_type_js(V2871[1], shen_type_cons) && (shen_is_type_js(V2872, shen_type_cons) && shen_is_type_js(V2872[1], shen_type_cons))))) ? shen_equal$question$_js(V2871[1][1], V2872[1][1]) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_same$_predicate$question$"])));});});
}
shen_same$_predicate$question$;

function shen_compile$_prolog$_procedure(V2873) {
  if (V2873 == undefined) return shen_compile$_prolog$_procedure;
  return ((function(F) {return new Shen_tco_obj(function() {return ((function(Shen) {return new Shen_tco_obj(function() {return Shen;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_clauses_to_shen), F), V2873)))
;});})(shen_tail_call(shen_get_fn_js(shen_procedure$_name), V2873)))
;
}
shen_compile$_prolog$_procedure;

function shen_procedure$_name(V2886) {
  if (V2886 == undefined) return shen_procedure$_name;
  return (((shen_is_type_js(V2886, shen_type_cons) && (shen_is_type_js(V2886[1], shen_type_cons) && shen_is_type_js(V2886[1][1], shen_type_cons)))) ? V2886[1][1][1] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_procedure$_name"])));
}
shen_procedure$_name;

function shen_clauses_to_shen(V2887) {
  if (V2887 == undefined) return shen_clauses_to_shen;
  return (function lambda1442(V2888) {return (V2888 == undefined) ? lambda1442 : new Shen_tco_obj(function() {return ((function(Linear) {return new Shen_tco_obj(function() {return ((function(Arity) {return new Shen_tco_obj(function() {return ((function(Parameters) {return new Shen_tco_obj(function() {return ((function(AUM$_instructions) {return new Shen_tco_obj(function() {return ((function(Code) {return new Shen_tco_obj(function() {return ((function(ShenDef) {return new Shen_tco_obj(function() {return ShenDef;});})([shen_type_cons, [shen_type_symbol, "define"], [shen_type_cons, V2887, shen_tail_call(shen_tail_call(shen_append, Parameters), shen_tail_call(shen_tail_call(shen_append, [shen_type_cons, [shen_type_symbol, "ProcessN"], [shen_type_cons, [shen_type_symbol, "Continuation"], []]]), [shen_type_cons, [shen_type_symbol, "_$gt$"], [shen_type_cons, Code, []]]))]]))
;});})(shen_tail_call(shen_get_fn_js(shen_catch_cut), shen_tail_call(shen_get_fn_js(shen_nest_disjunct), shen_tail_call(shen_tail_call(shen_map, shen_aum$_to$_shen), AUM$_instructions)))))
;});})(shen_tail_call(shen_tail_call(shen_map, (function lambda1441(X) {return (X == undefined) ? lambda1441 : new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_aum), X)(Parameters));});})), Linear)))
;});})(shen_tail_call(shen_get_fn_js(shen_parameters), Arity)))
;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_prolog_aritycheck), V2887), shen_tail_call(shen_tail_call(shen_map, shen_head), V2888))))
;});})(shen_tail_call(shen_tail_call(shen_map, shen_linearise_clause), V2888)))
;});});
}
shen_clauses_to_shen;

function shen_catch_cut(V2889) {
  if (V2889 == undefined) return shen_catch_cut;
  return (((!shen_tail_call(shen_tail_call(shen_get_fn_js(shen_occurs$question$), [shen_type_symbol, "cut"]), V2889))) ? V2889 : [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, [shen_type_symbol, "Throwcontrol"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_catchpoint"], []], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_cutpoint"], [shen_type_cons, [shen_type_symbol, "Throwcontrol"], [shen_type_cons, V2889, []]]], []]]]]);
}
shen_catch_cut;

function shen_catchpoint() {return (shen_globals[[shen_type_symbol, "shen_$asterisk$catch$asterisk$"][1]] = (1 + shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$catch$asterisk$"])));}
shen_catchpoint;

function shen_cutpoint(V2894) {
  if (V2894 == undefined) return shen_cutpoint;
  return (function lambda1443(V2895) {return (V2895 == undefined) ? lambda1443 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V2895, V2894);})) ? false : V2895);});});
}
shen_cutpoint;

function shen_nest_disjunct(V2897) {
  if (V2897 == undefined) return shen_nest_disjunct;
  return (((shen_is_type_js(V2897, shen_type_cons) && (shen_empty$question$_js(V2897[2])))) ? V2897[1] : ((shen_is_type_js(V2897, shen_type_cons)) ? (shen_tail_call(shen_get_fn_js(shen_lisp_or), V2897[1])(shen_tail_call(shen_get_fn_js(shen_nest_disjunct), V2897[2]))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_nest_disjunct"]))));
}
shen_nest_disjunct;

function shen_lisp_or(V2898) {
  if (V2898 == undefined) return shen_lisp_or;
  return (function lambda1444(V2899) {return (V2899 == undefined) ? lambda1444 : new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, [shen_type_symbol, "Case"], [shen_type_cons, V2898, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$eq$"], [shen_type_cons, [shen_type_symbol, "Case"], [shen_type_cons, false, []]]], [shen_type_cons, V2899, [shen_type_cons, [shen_type_symbol, "Case"], []]]]], []]]]];});});
}
shen_lisp_or;

function shen_prolog_aritycheck(V2902) {
  if (V2902 == undefined) return shen_prolog_aritycheck;
  return (function lambda1445(V2903) {return (V2903 == undefined) ? lambda1445 : new Shen_tco_obj(function() {return (((shen_is_type_js(V2903, shen_type_cons) && (shen_empty$question$_js(V2903[2])))) ? (shen_tail_call(shen_length, V2903[1]) - 1) : (((shen_is_type_js(V2903, shen_type_cons) && shen_is_type_js(V2903[2], shen_type_cons))) ? ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_length, V2903[1]), shen_tail_call(shen_length, V2903[2][1]));})) ? (shen_tail_call(shen_get_fn_js(shen_prolog_aritycheck), V2902)(V2903[2])) : (shen_tail_call(shen_interror, "arity error in prolog procedure ~A~%")([shen_tuple, [shen_type_cons, V2902, []], []]))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_prolog_aritycheck"]))));});});
}
shen_prolog_aritycheck;

function shen_linearise_clause(V2904) {
  if (V2904 == undefined) return shen_linearise_clause;
  return (((shen_is_type_js(V2904, shen_type_cons) && (shen_is_type_js(V2904[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$_"], V2904[2][1]);}) && (shen_is_type_js(V2904[2][2], shen_type_cons) && (shen_empty$question$_js(V2904[2][2][2]))))))) ? ((function(Linear) {return new Shen_tco_obj(function() {return (shen_get_fn_js(shen_clause$_form)(Linear));});})(shen_tail_call(shen_get_fn_js(shen_linearise), [shen_type_cons, V2904[1], V2904[2][2]])))
 : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_linearise_clause"])));
}
shen_linearise_clause;

function shen_clause$_form(V2905) {
  if (V2905 == undefined) return shen_clause$_form;
  return (((shen_is_type_js(V2905, shen_type_cons) && (shen_is_type_js(V2905[2], shen_type_cons) && (shen_empty$question$_js(V2905[2][2]))))) ? [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_explicit$_modes), V2905[1]), [shen_type_cons, [shen_type_symbol, "$colon$_"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_cf$_help), V2905[2][1]), []]]] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_clause$_form"])));
}
shen_clause$_form;

function shen_explicit$_modes(V2906) {
  if (V2906 == undefined) return shen_explicit$_modes;
  return ((shen_is_type_js(V2906, shen_type_cons)) ? [shen_type_cons, V2906[1], shen_tail_call(shen_tail_call(shen_map, shen_em$_help), V2906[2])] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_explicit$_modes"])));
}
shen_explicit$_modes;

function shen_em$_help(V2907) {
  if (V2907 == undefined) return shen_em$_help;
  return (((shen_is_type_js(V2907, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V2907[1]);}) && (shen_is_type_js(V2907[2], shen_type_cons) && (shen_is_type_js(V2907[2][2], shen_type_cons) && (shen_empty$question$_js(V2907[2][2][2]))))))) ? V2907 : [shen_type_cons, [shen_type_symbol, "mode"], [shen_type_cons, V2907, [shen_type_cons, [shen_type_symbol, "$plus$"], []]]]);
}
shen_em$_help;

function shen_cf$_help(V2908) {
  if (V2908 == undefined) return shen_cf$_help;
  return (((shen_is_type_js(V2908, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "where"], V2908[1]);}) && (shen_is_type_js(V2908[2], shen_type_cons) && (shen_is_type_js(V2908[2][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$eq$"], V2908[2][1][1]);}) && (shen_is_type_js(V2908[2][1][2], shen_type_cons) && (shen_is_type_js(V2908[2][1][2][2], shen_type_cons) && ((shen_empty$question$_js(V2908[2][1][2][2][2])) && (shen_is_type_js(V2908[2][2], shen_type_cons) && (shen_empty$question$_js(V2908[2][2][2])))))))))))) ? [shen_type_cons, [shen_type_cons, ((shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$occurs$asterisk$"])) ? [shen_type_symbol, "unify$excl$"] : [shen_type_symbol, "unify"]), V2908[2][1][2]], shen_tail_call(shen_get_fn_js(shen_cf$_help), V2908[2][2][1])] : V2908);
}
shen_cf$_help;

function shen_occurs_check(V2913) {
  if (V2913 == undefined) return shen_occurs_check;
  return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$plus$"], V2913);})) ? (shen_globals[[shen_type_symbol, "shen_$asterisk$occurs$asterisk$"][1]] = true) : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_"], V2913);})) ? (shen_globals[[shen_type_symbol, "shen_$asterisk$occurs$asterisk$"][1]] = false) : (shen_tail_call(shen_interror, "occurs-check expects + or -~%")([]))));
}
shen_occurs_check;

function shen_aum(V2914) {
  if (V2914 == undefined) return shen_aum;
  return (function lambda1446(V2915) {return (V2915 == undefined) ? lambda1446 : new Shen_tco_obj(function() {return (((shen_is_type_js(V2914, shen_type_cons) && (shen_is_type_js(V2914[1], shen_type_cons) && (shen_is_type_js(V2914[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$_"], V2914[2][1]);}) && (shen_is_type_js(V2914[2][2], shen_type_cons) && (shen_empty$question$_js(V2914[2][2][2])))))))) ? ((function(MuApplication) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_mu$_reduction), MuApplication)([shen_type_symbol, "$plus$"]));});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_make$_mu$_application), [shen_type_cons, [shen_type_symbol, "shen_mu"], [shen_type_cons, V2914[1][2], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_continuation$_call), V2914[1][2]), V2914[2][2][1]), []]]]), V2915)))
 : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_aum"])));});});
}
shen_aum;

function shen_continuation$_call(V2916) {
  if (V2916 == undefined) return shen_continuation$_call;
  return (function lambda1447(V2917) {return (V2917 == undefined) ? lambda1447 : new Shen_tco_obj(function() {return ((function(VTerms) {return new Shen_tco_obj(function() {return ((function(VBody) {return new Shen_tco_obj(function() {return ((function(Free) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_cc$_help), Free)(V2917));});})(shen_tail_call(shen_tail_call(shen_remove, [shen_type_symbol, "Throwcontrol"]), shen_tail_call(shen_tail_call(shen_difference, VBody), VTerms))))
;});})(shen_tail_call(shen_get_fn_js(shen_extract$_vars), V2917)))
;});})([shen_type_cons, [shen_type_symbol, "ProcessN"], shen_tail_call(shen_get_fn_js(shen_extract$_vars), V2916)]))
;});});
}
shen_continuation$_call;

function shen_remove(V2920) {
  if (V2920 == undefined) return shen_remove;
  return (function lambda1448(V2921) {return (V2921 == undefined) ? lambda1448 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V2921))) ? [] : (((shen_is_type_js(V2921, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js(V2921[1], V2920);}))) ? (shen_tail_call(shen_remove, V2921[1])(V2921[2])) : ((shen_is_type_js(V2921, shen_type_cons)) ? [shen_type_cons, V2921[1], shen_tail_call(shen_tail_call(shen_remove, V2920), V2921[2])] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "remove"])))));});});
}
shen_remove;

function shen_cc$_help(V2923) {
  if (V2923 == undefined) return shen_cc$_help;
  return (function lambda1449(V2924) {return (V2924 == undefined) ? lambda1449 : new Shen_tco_obj(function() {return ((((shen_empty$question$_js(V2923)) && (shen_empty$question$_js(V2924)))) ? [shen_type_cons, [shen_type_symbol, "shen_pop"], [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "shen_stack"], []]]] : (((shen_empty$question$_js(V2924))) ? [shen_type_cons, [shen_type_symbol, "shen_rename"], [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "shen_variables"], [shen_type_cons, [shen_type_symbol, "shen_in"], [shen_type_cons, V2923, [shen_type_cons, [shen_type_symbol, "and"], [shen_type_cons, [shen_type_symbol, "shen_then"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_pop"], [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "shen_stack"], []]]], []]]]]]]]] : (((shen_empty$question$_js(V2923))) ? [shen_type_cons, [shen_type_symbol, "call"], [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "shen_continuation"], [shen_type_cons, V2924, []]]]] : [shen_type_cons, [shen_type_symbol, "shen_rename"], [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "shen_variables"], [shen_type_cons, [shen_type_symbol, "shen_in"], [shen_type_cons, V2923, [shen_type_cons, [shen_type_symbol, "and"], [shen_type_cons, [shen_type_symbol, "shen_then"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "call"], [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "shen_continuation"], [shen_type_cons, V2924, []]]]], []]]]]]]]])));});});
}
shen_cc$_help;

function shen_make$_mu$_application(V2925) {
  if (V2925 == undefined) return shen_make$_mu$_application;
  return (function lambda1450(V2926) {return (V2926 == undefined) ? lambda1450 : new Shen_tco_obj(function() {return (((shen_is_type_js(V2925, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_mu"], V2925[1]);}) && (shen_is_type_js(V2925[2], shen_type_cons) && ((shen_empty$question$_js(V2925[2][1])) && (shen_is_type_js(V2925[2][2], shen_type_cons) && ((shen_empty$question$_js(V2925[2][2][2])) && (shen_empty$question$_js(V2926))))))))) ? V2925[2][2][1] : (((shen_is_type_js(V2925, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_mu"], V2925[1]);}) && (shen_is_type_js(V2925[2], shen_type_cons) && (shen_is_type_js(V2925[2][1], shen_type_cons) && (shen_is_type_js(V2925[2][2], shen_type_cons) && ((shen_empty$question$_js(V2925[2][2][2])) && shen_is_type_js(V2926, shen_type_cons)))))))) ? [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_mu"], [shen_type_cons, V2925[2][1][1], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_make$_mu$_application), [shen_type_cons, [shen_type_symbol, "shen_mu"], [shen_type_cons, V2925[2][1][2], V2925[2][2]]]), V2926[2]), []]]], [shen_type_cons, V2926[1], []]] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_make$_mu$_application"]))));});});
}
shen_make$_mu$_application;

function shen_mu$_reduction(V2933) {
  if (V2933 == undefined) return shen_mu$_reduction;
  return (function lambda1451(V2934) {return (V2934 == undefined) ? lambda1451 : new Shen_tco_obj(function() {return (((shen_is_type_js(V2933, shen_type_cons) && (shen_is_type_js(V2933[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_mu"], V2933[1][1]);}) && (shen_is_type_js(V2933[1][2], shen_type_cons) && (shen_is_type_js(V2933[1][2][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V2933[1][2][1][1]);}) && (shen_is_type_js(V2933[1][2][1][2], shen_type_cons) && (shen_is_type_js(V2933[1][2][1][2][2], shen_type_cons) && ((shen_empty$question$_js(V2933[1][2][1][2][2][2])) && (shen_is_type_js(V2933[1][2][2], shen_type_cons) && ((shen_empty$question$_js(V2933[1][2][2][2])) && (shen_is_type_js(V2933[2], shen_type_cons) && (shen_empty$question$_js(V2933[2][2]))))))))))))))) ? (shen_tail_call(shen_get_fn_js(shen_mu$_reduction), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_mu"], [shen_type_cons, V2933[1][2][1][2][1], V2933[1][2][2]]], V2933[2]])(V2933[1][2][1][2][2][1])) : (((shen_is_type_js(V2933, shen_type_cons) && (shen_is_type_js(V2933[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_mu"], V2933[1][1]);}) && (shen_is_type_js(V2933[1][2], shen_type_cons) && (shen_is_type_js(V2933[1][2][2], shen_type_cons) && ((shen_empty$question$_js(V2933[1][2][2][2])) && (shen_is_type_js(V2933[2], shen_type_cons) && ((shen_empty$question$_js(V2933[2][2])) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$_"], V2933[1][2][1]);})))))))))) ? (shen_tail_call(shen_get_fn_js(shen_mu$_reduction), V2933[1][2][2][1])(V2934)) : (((shen_is_type_js(V2933, shen_type_cons) && (shen_is_type_js(V2933[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_mu"], V2933[1][1]);}) && (shen_is_type_js(V2933[1][2], shen_type_cons) && (shen_is_type_js(V2933[1][2][2], shen_type_cons) && ((shen_empty$question$_js(V2933[1][2][2][2])) && (shen_is_type_js(V2933[2], shen_type_cons) && ((shen_empty$question$_js(V2933[2][2])) && shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ephemeral$_variable$question$), V2933[1][2][1]), V2933[2][1])))))))))) ? (shen_tail_call(shen_tail_call(shen_subst, V2933[2][1]), V2933[1][2][1])(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_mu$_reduction), V2933[1][2][2][1]), V2934))) : (((shen_is_type_js(V2933, shen_type_cons) && (shen_is_type_js(V2933[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_mu"], V2933[1][1]);}) && (shen_is_type_js(V2933[1][2], shen_type_cons) && (shen_is_type_js(V2933[1][2][2], shen_type_cons) && ((shen_empty$question$_js(V2933[1][2][2][2])) && (shen_is_type_js(V2933[2], shen_type_cons) && ((shen_empty$question$_js(V2933[2][2])) && shen_tail_call(shen_variable$question$, V2933[1][2][1])))))))))) ? [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, V2933[1][2][1], [shen_type_cons, [shen_type_symbol, "shen_be"], [shen_type_cons, V2933[2][1], [shen_type_cons, [shen_type_symbol, "shen_in"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_mu$_reduction), V2933[1][2][2][1]), V2934), []]]]]]] : (((shen_is_type_js(V2933, shen_type_cons) && (shen_is_type_js(V2933[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_mu"], V2933[1][1]);}) && (shen_is_type_js(V2933[1][2], shen_type_cons) && (shen_is_type_js(V2933[1][2][2], shen_type_cons) && ((shen_empty$question$_js(V2933[1][2][2][2])) && (shen_is_type_js(V2933[2], shen_type_cons) && ((shen_empty$question$_js(V2933[2][2])) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_"], V2934);}) && shen_tail_call(shen_get_fn_js(shen_prolog$_constant$question$), V2933[1][2][1]))))))))))) ? ((function(Z) {return new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, Z, [shen_type_cons, [shen_type_symbol, "shen_be"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "shen_result"], [shen_type_cons, [shen_type_symbol, "shen_of"], [shen_type_cons, [shen_type_symbol, "shen_dereferencing"], V2933[2]]]]], [shen_type_cons, [shen_type_symbol, "shen_in"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, [shen_type_cons, Z, [shen_type_cons, [shen_type_symbol, "is"], [shen_type_cons, [shen_type_symbol, "identical"], [shen_type_cons, [shen_type_symbol, "shen_to"], [shen_type_cons, V2933[1][2][1], []]]]]], [shen_type_cons, [shen_type_symbol, "shen_then"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_mu$_reduction), V2933[1][2][2][1]), [shen_type_symbol, "_"]), [shen_type_cons, [shen_type_symbol, "shen_else"], [shen_type_cons, [shen_type_symbol, "shen_mu_fail$excl$"], []]]]]]], []]]]]]];});})(shen_tail_call(shen_gensym, [shen_type_symbol, "V"])))
 : (((shen_is_type_js(V2933, shen_type_cons) && (shen_is_type_js(V2933[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_mu"], V2933[1][1]);}) && (shen_is_type_js(V2933[1][2], shen_type_cons) && (shen_is_type_js(V2933[1][2][2], shen_type_cons) && ((shen_empty$question$_js(V2933[1][2][2][2])) && (shen_is_type_js(V2933[2], shen_type_cons) && ((shen_empty$question$_js(V2933[2][2])) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$plus$"], V2934);}) && shen_tail_call(shen_get_fn_js(shen_prolog$_constant$question$), V2933[1][2][1]))))))))))) ? ((function(Z) {return new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, Z, [shen_type_cons, [shen_type_symbol, "shen_be"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "shen_result"], [shen_type_cons, [shen_type_symbol, "shen_of"], [shen_type_cons, [shen_type_symbol, "shen_dereferencing"], V2933[2]]]]], [shen_type_cons, [shen_type_symbol, "shen_in"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, [shen_type_cons, Z, [shen_type_cons, [shen_type_symbol, "is"], [shen_type_cons, [shen_type_symbol, "identical"], [shen_type_cons, [shen_type_symbol, "shen_to"], [shen_type_cons, V2933[1][2][1], []]]]]], [shen_type_cons, [shen_type_symbol, "shen_then"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_mu$_reduction), V2933[1][2][2][1]), [shen_type_symbol, "$plus$"]), [shen_type_cons, [shen_type_symbol, "shen_else"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, [shen_type_cons, Z, [shen_type_cons, [shen_type_symbol, "is"], [shen_type_cons, [shen_type_symbol, "shen_a"], [shen_type_cons, [shen_type_symbol, "shen_variable"], []]]]], [shen_type_cons, [shen_type_symbol, "shen_then"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "bind"], [shen_type_cons, Z, [shen_type_cons, [shen_type_symbol, "shen_to"], [shen_type_cons, V2933[1][2][1], [shen_type_cons, [shen_type_symbol, "shen_in"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_mu$_reduction), V2933[1][2][2][1]), [shen_type_symbol, "$plus$"]), []]]]]]], [shen_type_cons, [shen_type_symbol, "shen_else"], [shen_type_cons, [shen_type_symbol, "shen_mu_fail$excl$"], []]]]]]], []]]]]]], []]]]]]];});})(shen_tail_call(shen_gensym, [shen_type_symbol, "V"])))
 : (((shen_is_type_js(V2933, shen_type_cons) && (shen_is_type_js(V2933[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_mu"], V2933[1][1]);}) && (shen_is_type_js(V2933[1][2], shen_type_cons) && (shen_is_type_js(V2933[1][2][1], shen_type_cons) && (shen_is_type_js(V2933[1][2][2], shen_type_cons) && ((shen_empty$question$_js(V2933[1][2][2][2])) && (shen_is_type_js(V2933[2], shen_type_cons) && ((shen_empty$question$_js(V2933[2][2])) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_"], V2934);}))))))))))) ? ((function(Z) {return new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, Z, [shen_type_cons, [shen_type_symbol, "shen_be"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "shen_result"], [shen_type_cons, [shen_type_symbol, "shen_of"], [shen_type_cons, [shen_type_symbol, "shen_dereferencing"], V2933[2]]]]], [shen_type_cons, [shen_type_symbol, "shen_in"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, [shen_type_cons, Z, [shen_type_cons, [shen_type_symbol, "is"], [shen_type_cons, [shen_type_symbol, "shen_a"], [shen_type_cons, [shen_type_symbol, "shen_non_empty"], [shen_type_cons, [shen_type_symbol, "list"], []]]]]], [shen_type_cons, [shen_type_symbol, "shen_then"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_mu$_reduction), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_mu"], [shen_type_cons, V2933[1][2][1][1], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_mu"], [shen_type_cons, V2933[1][2][1][2], V2933[1][2][2]]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "tail"], [shen_type_cons, [shen_type_symbol, "shen_of"], [shen_type_cons, Z, []]]]], []]], []]]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "head"], [shen_type_cons, [shen_type_symbol, "shen_of"], [shen_type_cons, Z, []]]]], []]]), [shen_type_symbol, "_"]), [shen_type_cons, [shen_type_symbol, "shen_else"], [shen_type_cons, [shen_type_symbol, "shen_mu_fail$excl$"], []]]]]]], []]]]]]];});})(shen_tail_call(shen_gensym, [shen_type_symbol, "V"])))
 : (((shen_is_type_js(V2933, shen_type_cons) && (shen_is_type_js(V2933[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_mu"], V2933[1][1]);}) && (shen_is_type_js(V2933[1][2], shen_type_cons) && (shen_is_type_js(V2933[1][2][1], shen_type_cons) && (shen_is_type_js(V2933[1][2][2], shen_type_cons) && ((shen_empty$question$_js(V2933[1][2][2][2])) && (shen_is_type_js(V2933[2], shen_type_cons) && ((shen_empty$question$_js(V2933[2][2])) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$plus$"], V2934);}))))))))))) ? ((function(Z) {return new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, Z, [shen_type_cons, [shen_type_symbol, "shen_be"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "shen_result"], [shen_type_cons, [shen_type_symbol, "shen_of"], [shen_type_cons, [shen_type_symbol, "shen_dereferencing"], V2933[2]]]]], [shen_type_cons, [shen_type_symbol, "shen_in"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, [shen_type_cons, Z, [shen_type_cons, [shen_type_symbol, "is"], [shen_type_cons, [shen_type_symbol, "shen_a"], [shen_type_cons, [shen_type_symbol, "shen_non_empty"], [shen_type_cons, [shen_type_symbol, "list"], []]]]]], [shen_type_cons, [shen_type_symbol, "shen_then"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_mu$_reduction), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_mu"], [shen_type_cons, V2933[1][2][1][1], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_mu"], [shen_type_cons, V2933[1][2][1][2], V2933[1][2][2]]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "tail"], [shen_type_cons, [shen_type_symbol, "shen_of"], [shen_type_cons, Z, []]]]], []]], []]]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "head"], [shen_type_cons, [shen_type_symbol, "shen_of"], [shen_type_cons, Z, []]]]], []]]), [shen_type_symbol, "$plus$"]), [shen_type_cons, [shen_type_symbol, "shen_else"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, [shen_type_cons, Z, [shen_type_cons, [shen_type_symbol, "is"], [shen_type_cons, [shen_type_symbol, "shen_a"], [shen_type_cons, [shen_type_symbol, "shen_variable"], []]]]], [shen_type_cons, [shen_type_symbol, "shen_then"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_rename"], [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "shen_variables"], [shen_type_cons, [shen_type_symbol, "shen_in"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_extract$_vars), V2933[1][2][1]), [shen_type_cons, [shen_type_symbol, "and"], [shen_type_cons, [shen_type_symbol, "shen_then"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "bind"], [shen_type_cons, Z, [shen_type_cons, [shen_type_symbol, "shen_to"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_rcons$_form), shen_tail_call(shen_get_fn_js(shen_remove$_modes), V2933[1][2][1])), [shen_type_cons, [shen_type_symbol, "shen_in"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_mu$_reduction), V2933[1][2][2][1]), [shen_type_symbol, "$plus$"]), []]]]]]], []]]]]]]]], [shen_type_cons, [shen_type_symbol, "shen_else"], [shen_type_cons, [shen_type_symbol, "shen_mu_fail$excl$"], []]]]]]], []]]]]]], []]]]]]];});})(shen_tail_call(shen_gensym, [shen_type_symbol, "V"])))
 : V2933))))))));});});
}
shen_mu$_reduction;

function shen_rcons$_form(V2935) {
  if (V2935 == undefined) return shen_rcons$_form;
  return ((shen_is_type_js(V2935, shen_type_cons)) ? [shen_type_cons, [shen_type_symbol, "cons"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_rcons$_form), V2935[1]), [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_rcons$_form), V2935[2]), []]]] : V2935);
}
shen_rcons$_form;

function shen_remove$_modes(V2936) {
  if (V2936 == undefined) return shen_remove$_modes;
  return (((shen_is_type_js(V2936, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V2936[1]);}) && (shen_is_type_js(V2936[2], shen_type_cons) && (shen_is_type_js(V2936[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$plus$"], V2936[2][2][1]);}) && (shen_empty$question$_js(V2936[2][2][2])))))))) ? (shen_get_fn_js(shen_remove$_modes)(V2936[2][1])) : (((shen_is_type_js(V2936, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V2936[1]);}) && (shen_is_type_js(V2936[2], shen_type_cons) && (shen_is_type_js(V2936[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_"], V2936[2][2][1]);}) && (shen_empty$question$_js(V2936[2][2][2])))))))) ? (shen_get_fn_js(shen_remove$_modes)(V2936[2][1])) : ((shen_is_type_js(V2936, shen_type_cons)) ? [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_remove$_modes), V2936[1]), shen_tail_call(shen_get_fn_js(shen_remove$_modes), V2936[2])] : V2936)));
}
shen_remove$_modes;

function shen_ephemeral$_variable$question$(V2937) {
  if (V2937 == undefined) return shen_ephemeral$_variable$question$;
  return (function lambda1452(V2938) {return (V2938 == undefined) ? lambda1452 : new Shen_tco_obj(function() {return (shen_tail_call(shen_variable$question$, V2937) && shen_tail_call(shen_variable$question$, V2938));});});
}
shen_ephemeral$_variable$question$;

function shen_prolog$_constant$question$(V2947) {
  if (V2947 == undefined) return shen_prolog$_constant$question$;
  return ((shen_is_type_js(V2947, shen_type_cons)) ? false : true);
}
shen_prolog$_constant$question$;

function shen_aum$_to$_shen(V2948) {
  if (V2948 == undefined) return shen_aum$_to$_shen;
  return (((shen_is_type_js(V2948, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "let"], V2948[1]);}) && (shen_is_type_js(V2948[2], shen_type_cons) && (shen_is_type_js(V2948[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_be"], V2948[2][2][1]);}) && (shen_is_type_js(V2948[2][2][2], shen_type_cons) && (shen_is_type_js(V2948[2][2][2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_in"], V2948[2][2][2][2][1]);}) && (shen_is_type_js(V2948[2][2][2][2][2], shen_type_cons) && (shen_empty$question$_js(V2948[2][2][2][2][2][2])))))))))))) ? [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, V2948[2][1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_aum$_to$_shen), V2948[2][2][2][1]), [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_aum$_to$_shen), V2948[2][2][2][2][2][1]), []]]]] : (((shen_is_type_js(V2948, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_the"], V2948[1]);}) && (shen_is_type_js(V2948[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_result"], V2948[2][1]);}) && (shen_is_type_js(V2948[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_of"], V2948[2][2][1]);}) && (shen_is_type_js(V2948[2][2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_dereferencing"], V2948[2][2][2][1]);}) && (shen_is_type_js(V2948[2][2][2][2], shen_type_cons) && (shen_empty$question$_js(V2948[2][2][2][2][2])))))))))))) ? [shen_type_cons, [shen_type_symbol, "shen_lazyderef"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_aum$_to$_shen), V2948[2][2][2][2][1]), [shen_type_cons, [shen_type_symbol, "ProcessN"], []]]] : (((shen_is_type_js(V2948, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_if"], V2948[1]);}) && (shen_is_type_js(V2948[2], shen_type_cons) && (shen_is_type_js(V2948[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_then"], V2948[2][2][1]);}) && (shen_is_type_js(V2948[2][2][2], shen_type_cons) && (shen_is_type_js(V2948[2][2][2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_else"], V2948[2][2][2][2][1]);}) && (shen_is_type_js(V2948[2][2][2][2][2], shen_type_cons) && (shen_empty$question$_js(V2948[2][2][2][2][2][2])))))))))))) ? [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_aum$_to$_shen), V2948[2][1]), [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_aum$_to$_shen), V2948[2][2][2][1]), [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_aum$_to$_shen), V2948[2][2][2][2][2][1]), []]]]] : (((shen_is_type_js(V2948, shen_type_cons) && (shen_is_type_js(V2948[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "is"], V2948[2][1]);}) && (shen_is_type_js(V2948[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_a"], V2948[2][2][1]);}) && (shen_is_type_js(V2948[2][2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_variable"], V2948[2][2][2][1]);}) && (shen_empty$question$_js(V2948[2][2][2][2])))))))))) ? [shen_type_cons, [shen_type_symbol, "shen_pvar$question$"], [shen_type_cons, V2948[1], []]] : (((shen_is_type_js(V2948, shen_type_cons) && (shen_is_type_js(V2948[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "is"], V2948[2][1]);}) && (shen_is_type_js(V2948[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_a"], V2948[2][2][1]);}) && (shen_is_type_js(V2948[2][2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_non_empty"], V2948[2][2][2][1]);}) && (shen_is_type_js(V2948[2][2][2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "list"], V2948[2][2][2][2][1]);}) && (shen_empty$question$_js(V2948[2][2][2][2][2])))))))))))) ? [shen_type_cons, [shen_type_symbol, "cons$question$"], [shen_type_cons, V2948[1], []]] : (((shen_is_type_js(V2948, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_rename"], V2948[1]);}) && (shen_is_type_js(V2948[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_the"], V2948[2][1]);}) && (shen_is_type_js(V2948[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_variables"], V2948[2][2][1]);}) && (shen_is_type_js(V2948[2][2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_in"], V2948[2][2][2][1]);}) && (shen_is_type_js(V2948[2][2][2][2], shen_type_cons) && ((shen_empty$question$_js(V2948[2][2][2][2][1])) && (shen_is_type_js(V2948[2][2][2][2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "and"], V2948[2][2][2][2][2][1]);}) && (shen_is_type_js(V2948[2][2][2][2][2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_then"], V2948[2][2][2][2][2][2][1]);}) && (shen_is_type_js(V2948[2][2][2][2][2][2][2], shen_type_cons) && (shen_empty$question$_js(V2948[2][2][2][2][2][2][2][2])))))))))))))))))) ? (shen_get_fn_js(shen_aum$_to$_shen)(V2948[2][2][2][2][2][2][2][1])) : (((shen_is_type_js(V2948, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_rename"], V2948[1]);}) && (shen_is_type_js(V2948[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_the"], V2948[2][1]);}) && (shen_is_type_js(V2948[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_variables"], V2948[2][2][1]);}) && (shen_is_type_js(V2948[2][2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_in"], V2948[2][2][2][1]);}) && (shen_is_type_js(V2948[2][2][2][2], shen_type_cons) && (shen_is_type_js(V2948[2][2][2][2][1], shen_type_cons) && (shen_is_type_js(V2948[2][2][2][2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "and"], V2948[2][2][2][2][2][1]);}) && (shen_is_type_js(V2948[2][2][2][2][2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_then"], V2948[2][2][2][2][2][2][1]);}) && (shen_is_type_js(V2948[2][2][2][2][2][2][2], shen_type_cons) && (shen_empty$question$_js(V2948[2][2][2][2][2][2][2][2])))))))))))))))))) ? [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, V2948[2][2][2][2][1][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_newpv"], [shen_type_cons, [shen_type_symbol, "ProcessN"], []]], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_aum$_to$_shen), [shen_type_cons, [shen_type_symbol, "shen_rename"], [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "shen_variables"], [shen_type_cons, [shen_type_symbol, "shen_in"], [shen_type_cons, V2948[2][2][2][2][1][2], V2948[2][2][2][2][2]]]]]]), []]]]] : (((shen_is_type_js(V2948, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "bind"], V2948[1]);}) && (shen_is_type_js(V2948[2], shen_type_cons) && (shen_is_type_js(V2948[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_to"], V2948[2][2][1]);}) && (shen_is_type_js(V2948[2][2][2], shen_type_cons) && (shen_is_type_js(V2948[2][2][2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_in"], V2948[2][2][2][2][1]);}) && (shen_is_type_js(V2948[2][2][2][2][2], shen_type_cons) && (shen_empty$question$_js(V2948[2][2][2][2][2][2])))))))))))) ? [shen_type_cons, [shen_type_symbol, "shen_do"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_bindv"], [shen_type_cons, V2948[2][1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_chwild), V2948[2][2][2][1]), [shen_type_cons, [shen_type_symbol, "ProcessN"], []]]]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, [shen_type_symbol, "Result"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_aum$_to$_shen), V2948[2][2][2][2][2][1]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_do"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_unbindv"], [shen_type_cons, V2948[2][1], [shen_type_cons, [shen_type_symbol, "ProcessN"], []]]], [shen_type_cons, [shen_type_symbol, "Result"], []]]], []]]]], []]]] : (((shen_is_type_js(V2948, shen_type_cons) && (shen_is_type_js(V2948[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "is"], V2948[2][1]);}) && (shen_is_type_js(V2948[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "identical"], V2948[2][2][1]);}) && (shen_is_type_js(V2948[2][2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_to"], V2948[2][2][2][1]);}) && (shen_is_type_js(V2948[2][2][2][2], shen_type_cons) && (shen_empty$question$_js(V2948[2][2][2][2][2]))))))))))) ? [shen_type_cons, [shen_type_symbol, "$eq$"], [shen_type_cons, V2948[2][2][2][2][1], [shen_type_cons, V2948[1], []]]] : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_mu_fail$excl$"], V2948);})) ? false : (((shen_is_type_js(V2948, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_the"], V2948[1]);}) && (shen_is_type_js(V2948[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "head"], V2948[2][1]);}) && (shen_is_type_js(V2948[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_of"], V2948[2][2][1]);}) && (shen_is_type_js(V2948[2][2][2], shen_type_cons) && (shen_empty$question$_js(V2948[2][2][2][2])))))))))) ? [shen_type_cons, [shen_type_symbol, "hd"], V2948[2][2][2]] : (((shen_is_type_js(V2948, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_the"], V2948[1]);}) && (shen_is_type_js(V2948[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "tail"], V2948[2][1]);}) && (shen_is_type_js(V2948[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_of"], V2948[2][2][1]);}) && (shen_is_type_js(V2948[2][2][2], shen_type_cons) && (shen_empty$question$_js(V2948[2][2][2][2])))))))))) ? [shen_type_cons, [shen_type_symbol, "tl"], V2948[2][2][2]] : (((shen_is_type_js(V2948, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_pop"], V2948[1]);}) && (shen_is_type_js(V2948[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_the"], V2948[2][1]);}) && (shen_is_type_js(V2948[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_stack"], V2948[2][2][1]);}) && (shen_empty$question$_js(V2948[2][2][2]))))))))) ? [shen_type_cons, [shen_type_symbol, "shen_do"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_incinfs"], []], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "thaw"], [shen_type_cons, [shen_type_symbol, "Continuation"], []]], []]]] : (((shen_is_type_js(V2948, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "call"], V2948[1]);}) && (shen_is_type_js(V2948[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_the"], V2948[2][1]);}) && (shen_is_type_js(V2948[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_continuation"], V2948[2][2][1]);}) && (shen_is_type_js(V2948[2][2][2], shen_type_cons) && (shen_empty$question$_js(V2948[2][2][2][2])))))))))) ? [shen_type_cons, [shen_type_symbol, "shen_do"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_incinfs"], []], [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_call$_the$_continuation), shen_tail_call(shen_get_fn_js(shen_chwild), V2948[2][2][2][1])), [shen_type_symbol, "ProcessN"]), [shen_type_symbol, "Continuation"]), []]]] : V2948))))))))))))));
}
shen_aum$_to$_shen;

function shen_chwild(V2949) {
  if (V2949 == undefined) return shen_chwild;
  return ((shen_tail_call(function() {return shen_equal$question$_js(V2949, [shen_type_symbol, "$_"]);})) ? [shen_type_cons, [shen_type_symbol, "shen_newpv"], [shen_type_cons, [shen_type_symbol, "ProcessN"], []]] : ((shen_is_type_js(V2949, shen_type_cons)) ? (shen_tail_call(shen_map, shen_chwild)(V2949)) : V2949));
}
shen_chwild;

function shen_newpv(V2950) {
  if (V2950 == undefined) return shen_newpv;
  return ((function(Count$plus$1) {return new Shen_tco_obj(function() {return ((function(IncVar) {return new Shen_tco_obj(function() {return ((function(Vector) {return new Shen_tco_obj(function() {return ((function(ResizeVectorIfNeeded) {return new Shen_tco_obj(function() {return (shen_get_fn_js(shen_mk_pvar)(Count$plus$1));});})(((shen_tail_call(function() {return shen_equal$question$_js(Count$plus$1, shen_tail_call(shen_limit, Vector));})) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_resizeprocessvector), V2950), Count$plus$1) : [shen_type_symbol, "shen_skip"])))
;});})(shen_absvector_ref_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$prologvectors$asterisk$"]), V2950)))
;});})(shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$varcounter$asterisk$"]), V2950, Count$plus$1)))
;});})((shen_absvector_ref_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$varcounter$asterisk$"]), V2950) + 1)))
;
}
shen_newpv;

function shen_resizeprocessvector(V2951) {
  if (V2951 == undefined) return shen_resizeprocessvector;
  return (function lambda1453(V2952) {return (V2952 == undefined) ? lambda1453 : new Shen_tco_obj(function() {return ((function(Vector) {return new Shen_tco_obj(function() {return ((function(BigVector) {return new Shen_tco_obj(function() {return shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$prologvectors$asterisk$"]), V2951, BigVector);});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_resize_vector), Vector), (V2952 + V2952)), [shen_type_symbol, "shen__null_"])))
;});})(shen_absvector_ref_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$prologvectors$asterisk$"]), V2951)))
;});});
}
shen_resizeprocessvector;

function shen_resize_vector(V2953) {
  if (V2953 == undefined) return shen_resize_vector;
  return (function lambda1455(V2954) {return (V2954 == undefined) ? lambda1455 : new Shen_tco_obj(function() {return (function lambda1454(V2955) {return (V2955 == undefined) ? lambda1454 : new Shen_tco_obj(function() {return ((function(BigVector) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_copy_vector), V2953), BigVector), shen_tail_call(shen_limit, V2953)), V2954)(V2955));});})(shen_absvector_set_js(shen_tail_call(shen_absvector, (1 + V2954)), 0, V2954)))
;});});});});
}
shen_resize_vector;

function shen_copy_vector(V2956) {
  if (V2956 == undefined) return shen_copy_vector;
  return (function lambda1459(V2957) {return (V2957 == undefined) ? lambda1459 : new Shen_tco_obj(function() {return (function lambda1458(V2958) {return (V2958 == undefined) ? lambda1458 : new Shen_tco_obj(function() {return (function lambda1457(V2959) {return (V2959 == undefined) ? lambda1457 : new Shen_tco_obj(function() {return (function lambda1456(V2960) {return (V2960 == undefined) ? lambda1456 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_copy_vector_stage_2), (1 + V2958)), (V2959 + 1)), V2960)(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_copy_vector_stage_1), 1), V2956), V2957), (1 + V2958))));});});});});});});});});
}
shen_copy_vector;

function shen_copy_vector_stage_1(V2963) {
  if (V2963 == undefined) return shen_copy_vector_stage_1;
  return (function lambda1462(V2964) {return (V2964 == undefined) ? lambda1462 : new Shen_tco_obj(function() {return (function lambda1461(V2965) {return (V2965 == undefined) ? lambda1461 : new Shen_tco_obj(function() {return (function lambda1460(V2966) {return (V2966 == undefined) ? lambda1460 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V2966, V2963);})) ? V2965 : (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_copy_vector_stage_1), (1 + V2963)), V2964), shen_absvector_set_js(V2965, V2963, shen_absvector_ref_js(V2964, V2963)))(V2966)));});});});});});});
}
shen_copy_vector_stage_1;

function shen_copy_vector_stage_2(V2970) {
  if (V2970 == undefined) return shen_copy_vector_stage_2;
  return (function lambda1465(V2971) {return (V2971 == undefined) ? lambda1465 : new Shen_tco_obj(function() {return (function lambda1464(V2972) {return (V2972 == undefined) ? lambda1464 : new Shen_tco_obj(function() {return (function lambda1463(V2973) {return (V2973 == undefined) ? lambda1463 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V2971, V2970);})) ? V2973 : (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_copy_vector_stage_2), (V2970 + 1)), V2971), V2972)(shen_absvector_set_js(V2973, V2970, V2972))));});});});});});});
}
shen_copy_vector_stage_2;

function shen_mk_pvar(V2975) {
  if (V2975 == undefined) return shen_mk_pvar;
  return shen_absvector_set_js(shen_absvector_set_js(shen_tail_call(shen_absvector, 2), 0, [shen_type_symbol, "shen_pvar"]), 1, V2975);
}
shen_mk_pvar;

function shen_pvar$question$(V2976) {
  if (V2976 == undefined) return shen_pvar$question$;
  return (shen_absvector$question$_js(V2976) && shen_tail_call(function() {return shen_equal$question$_js(shen_absvector_ref_js(V2976, 0), [shen_type_symbol, "shen_pvar"]);}));
}
shen_pvar$question$;

function shen_bindv(V2977) {
  if (V2977 == undefined) return shen_bindv;
  return (function lambda1467(V2978) {return (V2978 == undefined) ? lambda1467 : new Shen_tco_obj(function() {return (function lambda1466(V2979) {return (V2979 == undefined) ? lambda1466 : new Shen_tco_obj(function() {return ((function(Vector) {return new Shen_tco_obj(function() {return shen_absvector_set_js(Vector, shen_absvector_ref_js(V2977, 1), V2978);});})(shen_absvector_ref_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$prologvectors$asterisk$"]), V2979)))
;});});});});
}
shen_bindv;

function shen_unbindv(V2980) {
  if (V2980 == undefined) return shen_unbindv;
  return (function lambda1468(V2981) {return (V2981 == undefined) ? lambda1468 : new Shen_tco_obj(function() {return ((function(Vector) {return new Shen_tco_obj(function() {return shen_absvector_set_js(Vector, shen_absvector_ref_js(V2980, 1), [shen_type_symbol, "shen__null_"]);});})(shen_absvector_ref_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$prologvectors$asterisk$"]), V2981)))
;});});
}
shen_unbindv;

function shen_incinfs() {return (shen_globals[[shen_type_symbol, "shen_$asterisk$infs$asterisk$"][1]] = (1 + shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$infs$asterisk$"])));}
shen_incinfs;

function shen_call$_the$_continuation(V2982) {
  if (V2982 == undefined) return shen_call$_the$_continuation;
  return (function lambda1470(V2983) {return (V2983 == undefined) ? lambda1470 : new Shen_tco_obj(function() {return (function lambda1469(V2984) {return (V2984 == undefined) ? lambda1469 : new Shen_tco_obj(function() {return (((shen_is_type_js(V2982, shen_type_cons) && (shen_is_type_js(V2982[1], shen_type_cons) && (shen_empty$question$_js(V2982[2]))))) ? [shen_type_cons, V2982[1][1], shen_tail_call(shen_tail_call(shen_append, V2982[1][2]), [shen_type_cons, V2983, [shen_type_cons, V2984, []]])] : (((shen_is_type_js(V2982, shen_type_cons) && shen_is_type_js(V2982[1], shen_type_cons))) ? ((function(NewContinuation) {return new Shen_tco_obj(function() {return [shen_type_cons, V2982[1][1], shen_tail_call(shen_tail_call(shen_append, V2982[1][2]), [shen_type_cons, V2983, [shen_type_cons, NewContinuation, []]])];});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_newcontinuation), V2982[2]), V2983), V2984)))
 : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_call$_the$_continuation"]))));});});});});
}
shen_call$_the$_continuation;

function shen_newcontinuation(V2985) {
  if (V2985 == undefined) return shen_newcontinuation;
  return (function lambda1472(V2986) {return (V2986 == undefined) ? lambda1472 : new Shen_tco_obj(function() {return (function lambda1471(V2987) {return (V2987 == undefined) ? lambda1471 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V2985))) ? V2987 : (((shen_is_type_js(V2985, shen_type_cons) && shen_is_type_js(V2985[1], shen_type_cons))) ? [shen_type_cons, [shen_type_symbol, "freeze"], [shen_type_cons, [shen_type_cons, V2985[1][1], shen_tail_call(shen_tail_call(shen_append, V2985[1][2]), [shen_type_cons, V2986, [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_newcontinuation), V2985[2]), V2986), V2987), []]])], []]] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_newcontinuation"]))));});});});});
}
shen_newcontinuation;

function shen_return(V2992) {
  if (V2992 == undefined) return shen_return;
  return (function lambda1474(V2993) {return (V2993 == undefined) ? lambda1474 : new Shen_tco_obj(function() {return (function lambda1473(V2994) {return (V2994 == undefined) ? lambda1473 : new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_deref), V2992)(V2993));});});});});
}
shen_return;

function shen_measure$amp$return(V2999) {
  if (V2999 == undefined) return shen_measure$amp$return;
  return (function lambda1476(V3000) {return (V3000 == undefined) ? lambda1476 : new Shen_tco_obj(function() {return (function lambda1475(V3001) {return (V3001 == undefined) ? lambda1475 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_intoutput, "~A inferences~%"), [shen_tuple, shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$infs$asterisk$"]), []]),
  (shen_tail_call(shen_get_fn_js(shen_deref), V2999)(V3000)));});});});});
}
shen_measure$amp$return;

function shen_unify(V3002) {
  if (V3002 == undefined) return shen_unify;
  return (function lambda1479(V3003) {return (V3003 == undefined) ? lambda1479 : new Shen_tco_obj(function() {return (function lambda1478(V3004) {return (V3004 == undefined) ? lambda1478 : new Shen_tco_obj(function() {return (function lambda1477(V3005) {return (V3005 == undefined) ? lambda1477 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lzy$eq$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V3002), V3004)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V3003), V3004)), V3004)(V3005));});});});});});});
}
shen_unify;

function shen_lzy$eq$(V3022) {
  if (V3022 == undefined) return shen_lzy$eq$;
  return (function lambda1482(V3023) {return (V3023 == undefined) ? lambda1482 : new Shen_tco_obj(function() {return (function lambda1481(V3024) {return (V3024 == undefined) ? lambda1481 : new Shen_tco_obj(function() {return (function lambda1480(V3025) {return (V3025 == undefined) ? lambda1480 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V3023, V3022);})) ? (V3025()) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V3022)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V3022), V3023), V3024)(V3025)) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V3023)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V3023), V3022), V3024)(V3025)) : (((shen_is_type_js(V3022, shen_type_cons) && shen_is_type_js(V3023, shen_type_cons))) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lzy$eq$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V3022[1]), V3024)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V3023[1]), V3024)), V3024)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lzy$eq$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V3022[2]), V3024)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V3023[2]), V3024)), V3024)(V3025));});}))) : false))));});});});});});});
}
shen_lzy$eq$;

function shen_deref(V3027) {
  if (V3027 == undefined) return shen_deref;
  return (function lambda1483(V3028) {return (V3028 == undefined) ? lambda1483 : new Shen_tco_obj(function() {return ((shen_is_type_js(V3027, shen_type_cons)) ? [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_deref), V3027[1]), V3028), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_deref), V3027[2]), V3028)] : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V3027)) ? ((function(Value) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Value, [shen_type_symbol, "shen__null_"]);})) ? V3027 : (shen_tail_call(shen_get_fn_js(shen_deref), Value)(V3028)));});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_valvector), V3027), V3028)))
 : V3027));});});
}
shen_deref;

function shen_lazyderef(V3029) {
  if (V3029 == undefined) return shen_lazyderef;
  return (function lambda1484(V3030) {return (V3030 == undefined) ? lambda1484 : new Shen_tco_obj(function() {return ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V3029)) ? ((function(Value) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Value, [shen_type_symbol, "shen__null_"]);})) ? V3029 : (shen_tail_call(shen_get_fn_js(shen_lazyderef), Value)(V3030)));});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_valvector), V3029), V3030)))
 : V3029);});});
}
shen_lazyderef;

function shen_valvector(V3031) {
  if (V3031 == undefined) return shen_valvector;
  return (function lambda1485(V3032) {return (V3032 == undefined) ? lambda1485 : new Shen_tco_obj(function() {return shen_absvector_ref_js(shen_absvector_ref_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$prologvectors$asterisk$"]), V3032), shen_absvector_ref_js(V3031, 1));});});
}
shen_valvector;

function shen_unify$excl$(V3033) {
  if (V3033 == undefined) return shen_unify$excl$;
  return (function lambda1488(V3034) {return (V3034 == undefined) ? lambda1488 : new Shen_tco_obj(function() {return (function lambda1487(V3035) {return (V3035 == undefined) ? lambda1487 : new Shen_tco_obj(function() {return (function lambda1486(V3036) {return (V3036 == undefined) ? lambda1486 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lzy$eq$$excl$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V3033), V3035)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V3034), V3035)), V3035)(V3036));});});});});});});
}
shen_unify$excl$;

function shen_lzy$eq$$excl$(V3053) {
  if (V3053 == undefined) return shen_lzy$eq$$excl$;
  return (function lambda1491(V3054) {return (V3054 == undefined) ? lambda1491 : new Shen_tco_obj(function() {return (function lambda1490(V3055) {return (V3055 == undefined) ? lambda1490 : new Shen_tco_obj(function() {return (function lambda1489(V3056) {return (V3056 == undefined) ? lambda1489 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V3054, V3053);})) ? (V3056()) : (((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V3053) && (!shen_tail_call(shen_tail_call(shen_get_fn_js(shen_occurs$question$), V3053), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_deref), V3054), V3055))))) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V3053), V3054), V3055)(V3056)) : (((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V3054) && (!shen_tail_call(shen_tail_call(shen_get_fn_js(shen_occurs$question$), V3054), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_deref), V3053), V3055))))) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V3054), V3053), V3055)(V3056)) : (((shen_is_type_js(V3053, shen_type_cons) && shen_is_type_js(V3054, shen_type_cons))) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lzy$eq$$excl$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V3053[1]), V3055)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V3054[1]), V3055)), V3055)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lzy$eq$$excl$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V3053[2]), V3055)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V3054[2]), V3055)), V3055)(V3056));});}))) : false))));});});});});});});
}
shen_lzy$eq$$excl$;

function shen_occurs$question$(V3066) {
  if (V3066 == undefined) return shen_occurs$question$;
  return (function lambda1492(V3067) {return (V3067 == undefined) ? lambda1492 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V3067, V3066);})) ? true : ((shen_is_type_js(V3067, shen_type_cons)) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_occurs$question$), V3066), V3067[1]) || shen_tail_call(shen_tail_call(shen_get_fn_js(shen_occurs$question$), V3066), V3067[2])) : false));});});
}
shen_occurs$question$;

function shen_identical(V3069) {
  if (V3069 == undefined) return shen_identical;
  return (function lambda1495(V3070) {return (V3070 == undefined) ? lambda1495 : new Shen_tco_obj(function() {return (function lambda1494(V3071) {return (V3071 == undefined) ? lambda1494 : new Shen_tco_obj(function() {return (function lambda1493(V3072) {return (V3072 == undefined) ? lambda1493 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lzy$eq$$eq$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V3069), V3071)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V3070), V3071)), V3071)(V3072));});});});});});});
}
shen_identical;

function shen_lzy$eq$$eq$(V3089) {
  if (V3089 == undefined) return shen_lzy$eq$$eq$;
  return (function lambda1498(V3090) {return (V3090 == undefined) ? lambda1498 : new Shen_tco_obj(function() {return (function lambda1497(V3091) {return (V3091 == undefined) ? lambda1497 : new Shen_tco_obj(function() {return (function lambda1496(V3092) {return (V3092 == undefined) ? lambda1496 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V3090, V3089);})) ? (V3092()) : (((shen_is_type_js(V3089, shen_type_cons) && shen_is_type_js(V3090, shen_type_cons))) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lzy$eq$$eq$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V3089[1]), V3091)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V3090[1]), V3091)), V3091)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lzy$eq$$eq$), V3089[2]), V3090[2]), V3091)(V3092));});}))) : false));});});});});});});
}
shen_lzy$eq$$eq$;

function shen_pvar(V3094) {
  if (V3094 == undefined) return shen_pvar;
  return (shen_tail_call(shen_intmake_string, "Var~A")([shen_tuple, shen_absvector_ref_js(V3094, 1), []]));
}
shen_pvar;

function shen_bind(V3095) {
  if (V3095 == undefined) return shen_bind;
  return (function lambda1501(V3096) {return (V3096 == undefined) ? lambda1501 : new Shen_tco_obj(function() {return (function lambda1500(V3097) {return (V3097 == undefined) ? lambda1500 : new Shen_tco_obj(function() {return (function lambda1499(V3098) {return (V3098 == undefined) ? lambda1499 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V3095), V3096), V3097),
  ((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V3095), V3097),
  Result);});})(shen_tail_call(V3098)))
);});});});});});});
}
shen_bind;

function shen_fwhen(V3113) {
  if (V3113 == undefined) return shen_fwhen;
  return (function lambda1503(V3114) {return (V3114 == undefined) ? lambda1503 : new Shen_tco_obj(function() {return (function lambda1502(V3115) {return (V3115 == undefined) ? lambda1502 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(true, V3113);})) ? (V3115()) : ((shen_tail_call(function() {return shen_equal$question$_js(false, V3113);})) ? false : (shen_tail_call(shen_interror, "fwhen expects a boolean: not ~S%")([shen_tuple, V3113, []]))));});});});});
}
shen_fwhen;

function shen_call(V3128) {
  if (V3128 == undefined) return shen_call;
  return (function lambda1505(V3129) {return (V3129 == undefined) ? lambda1505 : new Shen_tco_obj(function() {return (function lambda1504(V3130) {return (V3130 == undefined) ? lambda1504 : new Shen_tco_obj(function() {return ((shen_is_type_js(V3128, shen_type_cons)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_call_help), shen_tail_call(shen_get_fn_js(shen_m$_prolog$_to$_s_prolog$_predicate), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V3128[1]), V3129))), V3128[2]), V3129)(V3130)) : false);});});});});
}
shen_call;

function shen_call_help(V3131) {
  if (V3131 == undefined) return shen_call_help;
  return (function lambda1508(V3132) {return (V3132 == undefined) ? lambda1508 : new Shen_tco_obj(function() {return (function lambda1507(V3133) {return (V3133 == undefined) ? lambda1507 : new Shen_tco_obj(function() {return (function lambda1506(V3134) {return (V3134 == undefined) ? lambda1506 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V3132))) ? (shen_tail_call(shen_get_fn_js(V3131), V3133)(V3134)) : ((shen_is_type_js(V3132, shen_type_cons)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_call_help), shen_tail_call(shen_get_fn_js(V3131), V3132[1])), V3132[2]), V3133)(V3134)) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_call_help"]))));});});});});});});
}
shen_call_help;

function shen_intprolog(V3135) {
  if (V3135 == undefined) return shen_intprolog;
  return (((shen_is_type_js(V3135, shen_type_cons) && shen_is_type_js(V3135[1], shen_type_cons))) ? ((function(ProcessN) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_intprolog_help), V3135[1][1]), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_insert_prolog_variables), [shen_type_cons, V3135[1][2], [shen_type_cons, V3135[2], []]]), ProcessN))(ProcessN));});})(shen_tail_call(shen_get_fn_js(shen_start_new_prolog_process))))
 : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_intprolog"])));
}
shen_intprolog;

function shen_intprolog_help(V3136) {
  if (V3136 == undefined) return shen_intprolog_help;
  return (function lambda1510(V3137) {return (V3137 == undefined) ? lambda1510 : new Shen_tco_obj(function() {return (function lambda1509(V3138) {return (V3138 == undefined) ? lambda1509 : new Shen_tco_obj(function() {return (((shen_is_type_js(V3137, shen_type_cons) && (shen_is_type_js(V3137[2], shen_type_cons) && (shen_empty$question$_js(V3137[2][2]))))) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_intprolog_help_help), V3136), V3137[1]), V3137[2][1])(V3138)) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_intprolog_help"])));});});});});
}
shen_intprolog_help;

function shen_intprolog_help_help(V3139) {
  if (V3139 == undefined) return shen_intprolog_help_help;
  return (function lambda1513(V3140) {return (V3140 == undefined) ? lambda1513 : new Shen_tco_obj(function() {return (function lambda1512(V3141) {return (V3141 == undefined) ? lambda1512 : new Shen_tco_obj(function() {return (function lambda1511(V3142) {return (V3142 == undefined) ? lambda1511 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V3140))) ? (shen_tail_call(shen_get_fn_js(V3139), V3142)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_call_rest), V3141)(V3142));});}))) : ((shen_is_type_js(V3140, shen_type_cons)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_intprolog_help_help), shen_tail_call(shen_get_fn_js(V3139), V3140[1])), V3140[2]), V3141)(V3142)) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_intprolog_help_help"]))));});});});});});});
}
shen_intprolog_help_help;

function shen_call_rest(V3145) {
  if (V3145 == undefined) return shen_call_rest;
  return (function lambda1514(V3146) {return (V3146 == undefined) ? lambda1514 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V3145))) ? true : (((shen_is_type_js(V3145, shen_type_cons) && (shen_is_type_js(V3145[1], shen_type_cons) && shen_is_type_js(V3145[1][2], shen_type_cons)))) ? (shen_tail_call(shen_get_fn_js(shen_call_rest), [shen_type_cons, [shen_type_cons, shen_tail_call(V3145[1][1], V3145[1][2][1]), V3145[1][2][2]], V3145[2]])(V3146)) : (((shen_is_type_js(V3145, shen_type_cons) && (shen_is_type_js(V3145[1], shen_type_cons) && (shen_empty$question$_js(V3145[1][2]))))) ? (shen_tail_call(V3145[1][1], V3146)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_call_rest), V3145[2])(V3146));});}))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_call_rest"])))));});});
}
shen_call_rest;

function shen_start_new_prolog_process() {return ((function(IncrementProcessCounter) {return new Shen_tco_obj(function() {return (shen_get_fn_js(shen_initialise_prolog)(IncrementProcessCounter));});})((shen_globals[[shen_type_symbol, "shen_$asterisk$process_counter$asterisk$"][1]] = (1 + shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$process_counter$asterisk$"])))))
;}
shen_start_new_prolog_process;

function shen_insert_prolog_variables(V3147) {
  if (V3147 == undefined) return shen_insert_prolog_variables;
  return (function lambda1515(V3148) {return (V3148 == undefined) ? lambda1515 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_insert_prolog_variables_help), V3147), shen_tail_call(shen_get_fn_js(shen_flatten), V3147))(V3148));});});
}
shen_insert_prolog_variables;

function shen_insert_prolog_variables_help(V3153) {
  if (V3153 == undefined) return shen_insert_prolog_variables_help;
  return (function lambda1517(V3154) {return (V3154 == undefined) ? lambda1517 : new Shen_tco_obj(function() {return (function lambda1516(V3155) {return (V3155 == undefined) ? lambda1516 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V3154))) ? V3153 : (((shen_is_type_js(V3154, shen_type_cons) && shen_tail_call(shen_variable$question$, V3154[1]))) ? ((function(V) {return new Shen_tco_obj(function() {return ((function(XV$slash$Y) {return new Shen_tco_obj(function() {return ((function(Z_Y) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_insert_prolog_variables_help), XV$slash$Y), Z_Y)(V3155));});})(shen_tail_call(shen_tail_call(shen_remove, V3154[1]), V3154[2])))
;});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_subst, V), V3154[1]), V3153)))
;});})(shen_tail_call(shen_get_fn_js(shen_newpv), V3155)))
 : ((shen_is_type_js(V3154, shen_type_cons)) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_insert_prolog_variables_help), V3153), V3154[2])(V3155)) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_insert_prolog_variables_help"])))));});});});});
}
shen_insert_prolog_variables_help;

function shen_initialise_prolog(V3156) {
  if (V3156 == undefined) return shen_initialise_prolog;
  return ((function(Vector) {return new Shen_tco_obj(function() {return ((function(Counter) {return new Shen_tco_obj(function() {return V3156;});})(shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$varcounter$asterisk$"]), V3156, 1)))
;});})(shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$prologvectors$asterisk$"]), V3156, shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_fillvector), shen_tail_call(shen_vector, 10)), 1), 11), [shen_type_symbol, "shen__null_"]))))
;
}
shen_initialise_prolog;

