function shen_load(V2453) {
  if (V2453 == undefined) return shen_load;
  return ((function(Load) {return new Shen_tco_obj(function() {return ((function(Infs) {return new Shen_tco_obj(function() {return [shen_type_symbol, "loaded"];});})(((shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$tc$asterisk$"])) ? shen_tail_call(shen_tail_call(shen_intoutput, "~%typechecked in ~A inferences~%"), [shen_tuple, shen_tail_call(shen_inferences, [shen_type_symbol, "$_"]), []]) : [shen_type_symbol, "shen_skip"])))
;});})(shen_tail_call((function(Start) {return new Shen_tco_obj(function() {return shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return shen_tail_call((function(Finish) {return new Shen_tco_obj(function() {return shen_tail_call((function(Time) {return new Shen_tco_obj(function() {return shen_tail_call((function(Message) {return new Shen_tco_obj(function() {return Result;});}), shen_tail_call(shen_tail_call(shen_intoutput, "~%run time: ~A secs~%"), [shen_tuple, Time, []]))
;});}), (Finish - Start))
;});}), shen_tail_call(shen_get_time, [shen_type_symbol, "run"]))
;});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_load_help), shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$tc$asterisk$"])), shen_tail_call(shen_read_file, V2453)))
;});}), shen_tail_call(shen_get_time, [shen_type_symbol, "run"]))
))
;
}
shen_load;

function shen_load_help(V2458) {
  if (V2458 == undefined) return shen_load_help;
  return (function lambda1421(V2459) {return (V2459 == undefined) ? lambda1421 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(false, V2458);})) ? (shen_tail_call(shen_map, (function lambda1420(X) {return (X == undefined) ? lambda1420 : new Shen_tco_obj(function() {return (shen_tail_call(shen_intoutput, "~S~%")([shen_tuple, shen_tail_call(shen_eval_without_macros, X), []]));});}))(V2459)) : ((function(RemoveSynonyms) {return new Shen_tco_obj(function() {return ((function(Table) {return new Shen_tco_obj(function() {return ((function(Assume) {return new Shen_tco_obj(function() {return new Shen_tco_obj(function() {return trap_error_js(function() {return shen_tail_call(shen_tail_call(shen_map, shen_typecheck_and_load), RemoveSynonyms);}, function(E) {return shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unwind_types), E), Table);});});});})(shen_tail_call(shen_tail_call(shen_map, shen_assumetype), Table)))
;});})(shen_tail_call(shen_tail_call(shen_mapcan, shen_typetable), RemoveSynonyms)))
;});})(shen_tail_call(shen_tail_call(shen_mapcan, shen_remove_synonyms), V2459)))
);});});
}
shen_load_help;

function shen_remove_synonyms(V2460) {
  if (V2460 == undefined) return shen_remove_synonyms;
  return (((shen_is_type_js(V2460, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_synonyms_help"], V2460[1]);}))) ? (shen_tail_call(shen_eval, V2460),
  []) : [shen_type_cons, V2460, []]);
}
shen_remove_synonyms;

function shen_typecheck_and_load(V2461) {
  if (V2461 == undefined) return shen_typecheck_and_load;
  return (shen_tail_call(shen_nl, 1),
  (shen_tail_call(shen_get_fn_js(shen_typecheck_and_evaluate), V2461)(shen_tail_call(shen_gensym, [shen_type_symbol, "A"]))));
}
shen_typecheck_and_load;

function shen_typetable(V2466) {
  if (V2466 == undefined) return shen_typetable;
  return (((shen_is_type_js(V2466, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "define"], V2466[1]);}) && shen_is_type_js(V2466[2], shen_type_cons)))) ? ((function(Sig) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Sig, shen_fail_obj);})) ? (shen_tail_call(shen_interror, "~A lacks a proper signature.~%")([shen_tuple, V2466[2][1], []])) : [shen_type_cons, [shen_type_cons, V2466[2][1], Sig], []]);});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_compile, shen_$lt$sig$plus$rest$gt$), V2466[2][2]), [])))
 : []);
}
shen_typetable;

function shen_assumetype(V2467) {
  if (V2467 == undefined) return shen_assumetype;
  return ((shen_is_type_js(V2467, shen_type_cons)) ? (shen_tail_call(declare, V2467[1])(V2467[2])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_assumetype"])));
}
shen_assumetype;

function shen_unwind_types(V2472) {
  if (V2472 == undefined) return shen_unwind_types;
  return (function lambda1422(V2473) {return (V2473 == undefined) ? lambda1422 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V2473))) ? (shen_simple_error(shen_tail_call(shen_error_to_string, V2472))) : (((shen_is_type_js(V2473, shen_type_cons) && shen_is_type_js(V2473[1], shen_type_cons))) ? (shen_tail_call(shen_get_fn_js(shen_remtype), V2473[1][1]),
  (shen_tail_call(shen_get_fn_js(shen_unwind_types), V2472)(V2473[2]))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_unwind_types"]))));});});
}
shen_unwind_types;

function shen_remtype(V2474) {
  if (V2474 == undefined) return shen_remtype;
  return ((shen_globals[[shen_type_symbol, "shen_$asterisk$signedfuncs$asterisk$"][1]] = shen_tail_call(shen_tail_call(shen_remove, V2474), shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$signedfuncs$asterisk$"]))),
  V2474);
}
shen_remtype;

function shen_$lt$sig$plus$rest$gt$(V2479) {
  if (V2479 == undefined) return shen_$lt$sig$plus$rest$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$signature$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$signature$gt$);}))) ? shen_tail_call((function(Parse$_$lt$any$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$any$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$any$gt$)), shen_tail_call(shen_snd, Parse$_$lt$signature$gt$)) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$any$gt$), Parse$_$lt$signature$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$signature$gt$), V2479))
))
;
}
shen_$lt$sig$plus$rest$gt$;

function shen_dump(V2480) {
  if (V2480 == undefined) return shen_dump;
  return ((function(Shen) {return new Shen_tco_obj(function() {return ((function(KL) {return new Shen_tco_obj(function() {return ((function(ObjectFile) {return new Shen_tco_obj(function() {return ((function(Stream) {return new Shen_tco_obj(function() {return ((function(Dump) {return new Shen_tco_obj(function() {return ((function(Close) {return new Shen_tco_obj(function() {return ObjectFile;});})(shen_tail_call(shen_close, Stream)))
;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_write_object_code_to_file), Stream), KL)))
;});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_open, [shen_type_symbol, "file"]), ObjectFile), [shen_type_symbol, "out"])))
;});})((V2480 + ".kl")))
;});})(shen_tail_call(shen_tail_call(shen_map, shen_out), Shen)))
;});})(shen_tail_call(shen_read_file, (V2480 + ".shen"))))
;
}
shen_dump;

function shen_out(V2481) {
  if (V2481 == undefined) return shen_out;
  return (((shen_is_type_js(V2481, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "define"], V2481[1]);}) && shen_is_type_js(V2481[2], shen_type_cons)))) ? (shen_tail_call(shen_get_fn_js(shen_$gt$kl), V2481[2][1])(V2481[2][2])) : V2481);
}
shen_out;

function shen_write_object_code_to_file(V2482) {
  if (V2482 == undefined) return shen_write_object_code_to_file;
  return (function lambda1424(V2483) {return (V2483 == undefined) ? lambda1424 : new Shen_tco_obj(function() {return ((function(MaxPrS) {return new Shen_tco_obj(function() {return ((shen_globals[[shen_type_symbol, "$asterisk$maximum_print_sequence_size$asterisk$"][1]] = -1),
  (shen_tail_call(shen_tail_call(shen_map, (function lambda1423(X) {return (X == undefined) ? lambda1423 : new Shen_tco_obj(function() {return ((function(String) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_pr, String)(V2482));});})(shen_tail_call(shen_tail_call(shen_intmake_string, "~R~%~%"), [shen_tuple, X, []])))
;});})), V2483),
  (shen_globals[[shen_type_symbol, "$asterisk$maximum_print_sequence_size$asterisk$"][1]] = MaxPrS)));});})(shen_tail_call(shen_value, [shen_type_symbol, "$asterisk$maximum_print_sequence_size$asterisk$"])))
;});});
}
shen_write_object_code_to_file;

function shen_write_to_file(V2484) {
  if (V2484 == undefined) return shen_write_to_file;
  return (function lambda1425(V2485) {return (V2485 == undefined) ? lambda1425 : new Shen_tco_obj(function() {return ((function(AbsPath) {return new Shen_tco_obj(function() {return ((function(Stream) {return new Shen_tco_obj(function() {return ((function(String) {return new Shen_tco_obj(function() {return ((function(Write) {return new Shen_tco_obj(function() {return ((function(Close) {return new Shen_tco_obj(function() {return V2485;});})(shen_tail_call(shen_close, Stream)))
;});})(shen_tail_call(shen_tail_call(shen_pr, String), Stream)))
;});})(shen_tail_call(shen_tail_call(shen_intmake_string, "~S~%~%"), [shen_tuple, V2485, []])))
;});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_open, [shen_type_symbol, "file"]), AbsPath), [shen_type_symbol, "out"])))
;});})(shen_tail_call(shen_tail_call(shen_intmake_string, "~A~A"), [shen_tuple, shen_tail_call(shen_value, [shen_type_symbol, "$asterisk$home_directory$asterisk$"]), [shen_tuple, V2484, []]])))
;});});
}
shen_write_to_file;

