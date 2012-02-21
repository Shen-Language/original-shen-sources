function shen_macroexpand(V2508) {
  if (V2508 == undefined) return shen_macroexpand;
  return ((function(Y) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V2508, Y);})) ? V2508 : (shen_tail_call(shen_get_fn_js(shen_walk), shen_macroexpand)(Y)));});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_compose), shen_tail_call(shen_value, [shen_type_symbol, "$asterisk$macros$asterisk$"])), V2508)))
;
}
shen_macroexpand;

function shen_compose(V2509) {
  if (V2509 == undefined) return shen_compose;
  return (function lambda1426(V2510) {return (V2510 == undefined) ? lambda1426 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V2509))) ? V2510 : ((shen_is_type_js(V2509, shen_type_cons)) ? (shen_tail_call(shen_get_fn_js(shen_compose), V2509[2])(shen_tail_call(V2509[1], V2510))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_compose"]))));});});
}
shen_compose;

function shen_compile_macro(V2511) {
  if (V2511 == undefined) return shen_compile_macro;
  return (((shen_is_type_js(V2511, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "compile"], V2511[1]);}) && (shen_is_type_js(V2511[2], shen_type_cons) && (shen_is_type_js(V2511[2][2], shen_type_cons) && (shen_empty$question$_js(V2511[2][2][2]))))))) ? [shen_type_cons, [shen_type_symbol, "compile"], [shen_type_cons, V2511[2][1], [shen_type_cons, V2511[2][2][1], [shen_type_cons, [], []]]]] : V2511);
}
shen_compile_macro;

function shen_prolog_macro(V2512) {
  if (V2512 == undefined) return shen_prolog_macro;
  return (((shen_is_type_js(V2512, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "prolog$question$"], V2512[1]);}))) ? [shen_type_cons, [shen_type_symbol, "shen_intprolog"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_prolog_form), V2512[2]), []]] : V2512);
}
shen_prolog_macro;

function shen_defprolog_macro(V2513) {
  if (V2513 == undefined) return shen_defprolog_macro;
  return (((shen_is_type_js(V2513, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "defprolog"], V2513[1]);}) && shen_is_type_js(V2513[2], shen_type_cons)))) ? (shen_tail_call(shen_tail_call(shen_compile, shen_$lt$defprolog$gt$), V2513[2])((function lambda1427(Y) {return (Y == undefined) ? lambda1427 : new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_prolog_error), V2513[2][1])(Y));});}))) : V2513);
}
shen_defprolog_macro;

function shen_prolog_form(V2514) {
  if (V2514 == undefined) return shen_prolog_form;
  return (shen_get_fn_js(shen_cons$_form)(shen_tail_call(shen_tail_call(shen_map, shen_cons$_form), V2514)));
}
shen_prolog_form;

function shen_datatype_macro(V2515) {
  if (V2515 == undefined) return shen_datatype_macro;
  return (((shen_is_type_js(V2515, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "datatype"], V2515[1]);}) && shen_is_type_js(V2515[2], shen_type_cons)))) ? [shen_type_cons, [shen_type_symbol, "shen_process_datatype"], [shen_type_cons, V2515[2][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "compile"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_function"], [shen_type_cons, [shen_type_symbol, "shen_$lt$datatype_rules$gt$"], []]], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_rcons$_form), V2515[2][2]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_function"], [shen_type_cons, [shen_type_symbol, "shen_datatype_error"], []]], []]]]], []]]] : V2515);
}
shen_datatype_macro;

function shen_defmacro_macro(V2516) {
  if (V2516 == undefined) return shen_defmacro_macro;
  return (((shen_is_type_js(V2516, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "defmacro"], V2516[1]);}) && shen_is_type_js(V2516[2], shen_type_cons)))) ? ((function(Macro) {return new Shen_tco_obj(function() {return ((function(Declare) {return new Shen_tco_obj(function() {return ((function(Package) {return new Shen_tco_obj(function() {return Package;});})([shen_type_cons, [shen_type_symbol, "package"], [shen_type_cons, [shen_type_symbol, "null"], [shen_type_cons, [], [shen_type_cons, Declare, [shen_type_cons, Macro, []]]]]]))
;});})([shen_type_cons, [shen_type_symbol, "shen_do"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "set"], [shen_type_cons, [shen_type_symbol, "$asterisk$macros$asterisk$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "adjoin"], [shen_type_cons, V2516[2][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "value"], [shen_type_cons, [shen_type_symbol, "$asterisk$macros$asterisk$"], []]], []]]], []]]], [shen_type_cons, [shen_type_symbol, "macro"], []]]]))
;});})([shen_type_cons, [shen_type_symbol, "define"], [shen_type_cons, V2516[2][1], shen_tail_call(shen_tail_call(shen_append, V2516[2][2]), [shen_type_cons, [shen_type_symbol, "X"], [shen_type_cons, [shen_type_symbol, "_$gt$"], [shen_type_cons, [shen_type_symbol, "X"], []]]])]]))
 : V2516);
}
shen_defmacro_macro;

function shen_$at$s_macro(V2517) {
  if (V2517 == undefined) return shen_$at$s_macro;
  return (((shen_is_type_js(V2517, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$at$s"], V2517[1]);}) && (shen_is_type_js(V2517[2], shen_type_cons) && (shen_is_type_js(V2517[2][2], shen_type_cons) && shen_is_type_js(V2517[2][2][2], shen_type_cons)))))) ? [shen_type_cons, [shen_type_symbol, "$at$s"], [shen_type_cons, V2517[2][1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_$at$s_macro), [shen_type_cons, [shen_type_symbol, "$at$s"], V2517[2][2]]), []]]] : (((shen_is_type_js(V2517, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$at$s"], V2517[1]);}) && (shen_is_type_js(V2517[2], shen_type_cons) && (shen_is_type_js(V2517[2][2], shen_type_cons) && ((shen_empty$question$_js(V2517[2][2][2])) && (typeof(V2517[2][1]) == 'string'))))))) ? ((function(E) {return new Shen_tco_obj(function() {return (((shen_tail_call(shen_length, E) > 1)) ? (shen_get_fn_js(shen_$at$s_macro)([shen_type_cons, [shen_type_symbol, "$at$s"], shen_tail_call(shen_tail_call(shen_append, E), V2517[2][2])])) : V2517);});})(shen_tail_call(shen_explode, V2517[2][1])))
 : V2517));
}
shen_$at$s_macro;

function shen_synonyms_macro(V2518) {
  if (V2518 == undefined) return shen_synonyms_macro;
  return (((shen_is_type_js(V2518, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "synonyms"], V2518[1]);}))) ? [shen_type_cons, [shen_type_symbol, "shen_synonyms_help"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_rcons$_form), V2518[2]), []]] : V2518);
}
shen_synonyms_macro;

function shen_nl_macro(V2519) {
  if (V2519 == undefined) return shen_nl_macro;
  return (((shen_is_type_js(V2519, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "nl"], V2519[1]);}) && (shen_empty$question$_js(V2519[2]))))) ? [shen_type_cons, [shen_type_symbol, "nl"], [shen_type_cons, 1, []]] : V2519);
}
shen_nl_macro;

function shen_vector_macro(V2520) {
  if (V2520 == undefined) return shen_vector_macro;
  return ((shen_tail_call(function() {return shen_equal$question$_js(V2520, [shen_type_symbol, "$lt$$gt$"]);})) ? [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, 0, []]] : V2520);
}
shen_vector_macro;

function shen_yacc_macro(V2521) {
  if (V2521 == undefined) return shen_yacc_macro;
  return (((shen_is_type_js(V2521, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "defcc"], V2521[1]);}) && shen_is_type_js(V2521[2], shen_type_cons)))) ? (shen_tail_call(shen_get_fn_js(shen_yacc_$gt$shen), V2521[2][1])(V2521[2][2])) : V2521);
}
shen_yacc_macro;

function shen_assoc_macro(V2522) {
  if (V2522 == undefined) return shen_assoc_macro;
  return (((shen_is_type_js(V2522, shen_type_cons) && (shen_is_type_js(V2522[2], shen_type_cons) && (shen_is_type_js(V2522[2][2], shen_type_cons) && (shen_is_type_js(V2522[2][2][2], shen_type_cons) && shen_tail_call(shen_tail_call(shen_element$question$, V2522[1]), [shen_type_cons, [shen_type_symbol, "$at$p"], [shen_type_cons, [shen_type_symbol, "$at$v"], [shen_type_cons, [shen_type_symbol, "append"], [shen_type_cons, [shen_type_symbol, "and"], [shen_type_cons, [shen_type_symbol, "or"], [shen_type_cons, [shen_type_symbol, "$plus$"], [shen_type_cons, [shen_type_symbol, "$asterisk$"], [shen_type_cons, [shen_type_symbol, "shen_do"], []]]]]]]]])))))) ? [shen_type_cons, V2522[1], [shen_type_cons, V2522[2][1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_assoc_macro), [shen_type_cons, V2522[1], V2522[2][2]]), []]]] : V2522);
}
shen_assoc_macro;

function shen_let_macro(V2523) {
  if (V2523 == undefined) return shen_let_macro;
  return (((shen_is_type_js(V2523, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "let"], V2523[1]);}) && (shen_is_type_js(V2523[2], shen_type_cons) && (shen_is_type_js(V2523[2][2], shen_type_cons) && (shen_is_type_js(V2523[2][2][2], shen_type_cons) && shen_is_type_js(V2523[2][2][2][2], shen_type_cons))))))) ? [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, V2523[2][1], [shen_type_cons, V2523[2][2][1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_let_macro), [shen_type_cons, [shen_type_symbol, "let"], V2523[2][2][2]]), []]]]] : V2523);
}
shen_let_macro;

function shen_abs_macro(V2524) {
  if (V2524 == undefined) return shen_abs_macro;
  return (((shen_is_type_js(V2524, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$slash$$dot$"], V2524[1]);}) && (shen_is_type_js(V2524[2], shen_type_cons) && (shen_is_type_js(V2524[2][2], shen_type_cons) && shen_is_type_js(V2524[2][2][2], shen_type_cons)))))) ? [shen_type_cons, [shen_type_symbol, "lambda"], [shen_type_cons, V2524[2][1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_abs_macro), [shen_type_cons, [shen_type_symbol, "$slash$$dot$"], V2524[2][2]]), []]]] : (((shen_is_type_js(V2524, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$slash$$dot$"], V2524[1]);}) && (shen_is_type_js(V2524[2], shen_type_cons) && (shen_is_type_js(V2524[2][2], shen_type_cons) && (shen_empty$question$_js(V2524[2][2][2]))))))) ? [shen_type_cons, [shen_type_symbol, "lambda"], V2524[2]] : V2524));
}
shen_abs_macro;

function shen_cases_macro(V2527) {
  if (V2527 == undefined) return shen_cases_macro;
  return (((shen_is_type_js(V2527, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cases"], V2527[1]);}) && (shen_is_type_js(V2527[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js(true, V2527[2][1]);}) && shen_is_type_js(V2527[2][2], shen_type_cons)))))) ? V2527[2][2][1] : (((shen_is_type_js(V2527, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cases"], V2527[1]);}) && (shen_is_type_js(V2527[2], shen_type_cons) && (shen_is_type_js(V2527[2][2], shen_type_cons) && (shen_empty$question$_js(V2527[2][2][2]))))))) ? [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, V2527[2][1], [shen_type_cons, V2527[2][2][1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_i$slash$o_macro), [shen_type_cons, [shen_type_symbol, "error"], [shen_type_cons, "error: cases exhausted~%", []]]), []]]]] : (((shen_is_type_js(V2527, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cases"], V2527[1]);}) && (shen_is_type_js(V2527[2], shen_type_cons) && shen_is_type_js(V2527[2][2], shen_type_cons))))) ? [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, V2527[2][1], [shen_type_cons, V2527[2][2][1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_cases_macro), [shen_type_cons, [shen_type_symbol, "cases"], V2527[2][2][2]]), []]]]] : (((shen_is_type_js(V2527, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cases"], V2527[1]);}) && (shen_is_type_js(V2527[2], shen_type_cons) && (shen_empty$question$_js(V2527[2][2])))))) ? (shen_tail_call(shen_interror, "error: odd number of case elements~%")([])) : V2527))));
}
shen_cases_macro;

function shen_timer_macro(V2528) {
  if (V2528 == undefined) return shen_timer_macro;
  return (((shen_is_type_js(V2528, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "time"], V2528[1]);}) && (shen_is_type_js(V2528[2], shen_type_cons) && (shen_empty$question$_js(V2528[2][2])))))) ? (shen_get_fn_js(shen_let_macro)([shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, [shen_type_symbol, "Start"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "get_time"], [shen_type_cons, [shen_type_symbol, "run"], []]], [shen_type_cons, [shen_type_symbol, "Result"], [shen_type_cons, V2528[2][1], [shen_type_cons, [shen_type_symbol, "Finish"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "get_time"], [shen_type_cons, [shen_type_symbol, "run"], []]], [shen_type_cons, [shen_type_symbol, "Time"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "_"], [shen_type_cons, [shen_type_symbol, "Finish"], [shen_type_cons, [shen_type_symbol, "Start"], []]]], [shen_type_cons, [shen_type_symbol, "Message"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_i$slash$o_macro), [shen_type_cons, [shen_type_symbol, "output"], [shen_type_cons, "~%run time: ~A secs~%", [shen_type_cons, [shen_type_symbol, "Time"], []]]]), [shen_type_cons, [shen_type_symbol, "Result"], []]]]]]]]]]]]])) : V2528);
}
shen_timer_macro;

function shen_i$slash$o_macro(V2529) {
  if (V2529 == undefined) return shen_i$slash$o_macro;
  return (((shen_is_type_js(V2529, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "output"], V2529[1]);}) && shen_is_type_js(V2529[2], shen_type_cons)))) ? [shen_type_cons, [shen_type_symbol, "intoutput"], [shen_type_cons, V2529[2][1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_tuple_up), V2529[2][2]), []]]] : (((shen_is_type_js(V2529, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "make_string"], V2529[1]);}) && shen_is_type_js(V2529[2], shen_type_cons)))) ? [shen_type_cons, [shen_type_symbol, "intmake_string"], [shen_type_cons, V2529[2][1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_tuple_up), V2529[2][2]), []]]] : (((shen_is_type_js(V2529, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "error"], V2529[1]);}) && shen_is_type_js(V2529[2], shen_type_cons)))) ? [shen_type_cons, [shen_type_symbol, "interror"], [shen_type_cons, V2529[2][1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_tuple_up), V2529[2][2]), []]]] : (((shen_is_type_js(V2529, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "pr"], V2529[1]);}) && (shen_is_type_js(V2529[2], shen_type_cons) && (shen_empty$question$_js(V2529[2][2])))))) ? [shen_type_cons, [shen_type_symbol, "pr"], [shen_type_cons, V2529[2][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "stoutput"], [shen_type_cons, 0, []]], []]]] : (((shen_is_type_js(V2529, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "read_byte"], V2529[1]);}) && (shen_empty$question$_js(V2529[2]))))) ? [shen_type_cons, [shen_type_symbol, "read_byte"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "stinput"], [shen_type_cons, 0, []]], []]] : V2529)))));
}
shen_i$slash$o_macro;

function shen_tuple_up(V2530) {
  if (V2530 == undefined) return shen_tuple_up;
  return ((shen_is_type_js(V2530, shen_type_cons)) ? [shen_type_cons, [shen_type_symbol, "$at$p"], [shen_type_cons, V2530[1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_tuple_up), V2530[2]), []]]] : V2530);
}
shen_tuple_up;

function shen_put$slash$get_macro(V2531) {
  if (V2531 == undefined) return shen_put$slash$get_macro;
  return (((shen_is_type_js(V2531, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "put"], V2531[1]);}) && (shen_is_type_js(V2531[2], shen_type_cons) && (shen_is_type_js(V2531[2][2], shen_type_cons) && (shen_is_type_js(V2531[2][2][2], shen_type_cons) && (shen_empty$question$_js(V2531[2][2][2][2])))))))) ? [shen_type_cons, [shen_type_symbol, "put"], [shen_type_cons, V2531[2][1], [shen_type_cons, V2531[2][2][1], [shen_type_cons, V2531[2][2][2][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "value"], [shen_type_cons, [shen_type_symbol, "shen_$asterisk$property_vector$asterisk$"], []]], []]]]]] : (((shen_is_type_js(V2531, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "get"], V2531[1]);}) && (shen_is_type_js(V2531[2], shen_type_cons) && (shen_is_type_js(V2531[2][2], shen_type_cons) && (shen_empty$question$_js(V2531[2][2][2]))))))) ? [shen_type_cons, [shen_type_symbol, "get"], [shen_type_cons, V2531[2][1], [shen_type_cons, V2531[2][2][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "value"], [shen_type_cons, [shen_type_symbol, "shen_$asterisk$property_vector$asterisk$"], []]], []]]]] : V2531));
}
shen_put$slash$get_macro;

function shen_function_macro(V2532) {
  if (V2532 == undefined) return shen_function_macro;
  return (((shen_is_type_js(V2532, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_function"], V2532[1]);}) && (shen_is_type_js(V2532[2], shen_type_cons) && (shen_empty$question$_js(V2532[2][2])))))) ? (shen_tail_call(shen_get_fn_js(shen_function_abstraction), V2532[2][1])(shen_tail_call(shen_arity, V2532[2][1]))) : V2532);
}
shen_function_macro;

function shen_function_abstraction(V2533) {
  if (V2533 == undefined) return shen_function_abstraction;
  return (function lambda1428(V2534) {return (V2534 == undefined) ? lambda1428 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(0, V2534);})) ? [shen_type_cons, [shen_type_symbol, "freeze"], [shen_type_cons, V2533, []]] : ((shen_tail_call(function() {return shen_equal$question$_js(-1, V2534);})) ? V2533 : (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_function_abstraction_help), V2533), V2534)([]))));});});
}
shen_function_abstraction;

function shen_function_abstraction_help(V2535) {
  if (V2535 == undefined) return shen_function_abstraction_help;
  return (function lambda1430(V2536) {return (V2536 == undefined) ? lambda1430 : new Shen_tco_obj(function() {return (function lambda1429(V2537) {return (V2537 == undefined) ? lambda1429 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(0, V2536);})) ? [shen_type_cons, V2535, V2537] : ((function(X) {return new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_symbol, "$slash$$dot$"], [shen_type_cons, X, [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_function_abstraction_help), V2535), (V2536 - 1)), shen_tail_call(shen_tail_call(shen_append, V2537), [shen_type_cons, X, []])), []]]];});})(shen_tail_call(shen_gensym, [shen_type_symbol, "V"])))
);});});});});
}
shen_function_abstraction_help;

(shen_globals[[shen_type_symbol, "$asterisk$macros$asterisk$"][1]] = [shen_type_cons, shen_timer_macro, [shen_type_cons, shen_cases_macro, [shen_type_cons, shen_abs_macro, [shen_type_cons, shen_put$slash$get_macro, [shen_type_cons, shen_compile_macro, [shen_type_cons, shen_yacc_macro, [shen_type_cons, shen_datatype_macro, [shen_type_cons, shen_let_macro, [shen_type_cons, shen_assoc_macro, [shen_type_cons, shen_i$slash$o_macro, [shen_type_cons, shen_prolog_macro, [shen_type_cons, shen_synonyms_macro, [shen_type_cons, shen_nl_macro, [shen_type_cons, shen_vector_macro, [shen_type_cons, shen_$at$s_macro, [shen_type_cons, shen_defmacro_macro, [shen_type_cons, shen_defprolog_macro, []]]]]]]]]]]]]]]]]]);

