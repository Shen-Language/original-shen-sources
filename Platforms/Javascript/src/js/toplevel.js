function shen_shen() {return (shen_tail_call(shen_get_fn_js(shen_credits)),
  shen_get_fn_js(shen_loop)());}
shen_shen;

(shen_globals[[shen_type_symbol, "shen_$asterisk$exit_from_repl$asterisk$"][1]] = false);

function shen_loop() {return (shen_tail_call(shen_get_fn_js(shen_initialise$_environment)),
  (shen_tail_call(shen_get_fn_js(shen_prompt)),
  (trap_error_js(function() {return shen_tail_call(shen_get_fn_js(shen_read_evaluate_print));}, function(E) {return shen_tail_call(shen_tail_call(shen_pr, shen_tail_call(shen_error_to_string, E)), shen_tail_call(shen_stoutput, 0));}),
  (((!shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$exit_from_repl$asterisk$"]))) ? shen_get_fn_js(shen_loop)() : false))));}
shen_loop;

function shen_version(V4686) {
  if (V4686 == undefined) return shen_version;
  return (shen_globals[[shen_type_symbol, "$asterisk$version$asterisk$"][1]] = V4686);
}
shen_version;

shen_tail_call(shen_version, "version 3.0");
;

function shen_credits() {return (shen_tail_call(shen_tail_call(shen_intoutput, "~%Shen 2010, copyright (C) 2010 Mark Tarver~%"), []),
  (shen_tail_call(shen_tail_call(shen_intoutput, "www.lambdassociates.org, ~A~%"), [shen_tuple, shen_tail_call(shen_value, [shen_type_symbol, "$asterisk$version$asterisk$"]), []]),
  (shen_tail_call(shen_tail_call(shen_intoutput, "running under ~A, implementation: ~A"), [shen_tuple, shen_tail_call(shen_value, [shen_type_symbol, "$asterisk$language$asterisk$"]), [shen_tuple, shen_tail_call(shen_value, [shen_type_symbol, "$asterisk$implementation$asterisk$"]), []]]),
  (shen_tail_call(shen_intoutput, "~%port ~A ported by ~A~%")([shen_tuple, shen_tail_call(shen_value, [shen_type_symbol, "$asterisk$port$asterisk$"]), [shen_tuple, shen_tail_call(shen_value, [shen_type_symbol, "$asterisk$porters$asterisk$"]), []]])))));}
shen_credits;

function shen_initialise$_environment() {return (shen_get_fn_js(shen_multiple_set)([shen_type_cons, [shen_type_symbol, "shen_$asterisk$call$asterisk$"], [shen_type_cons, 0, [shen_type_cons, [shen_type_symbol, "shen_$asterisk$infs$asterisk$"], [shen_type_cons, 0, [shen_type_cons, [shen_type_symbol, "shen_$asterisk$dumped$asterisk$"], [shen_type_cons, [], [shen_type_cons, [shen_type_symbol, "shen_$asterisk$process_counter$asterisk$"], [shen_type_cons, 0, [shen_type_cons, [shen_type_symbol, "shen_$asterisk$catch$asterisk$"], [shen_type_cons, 0, []]]]]]]]]]]));}
shen_initialise$_environment;

function shen_multiple_set(V4687) {
  if (V4687 == undefined) return shen_multiple_set;
  return (((shen_empty$question$_js(V4687))) ? [] : (((shen_is_type_js(V4687, shen_type_cons) && shen_is_type_js(V4687[2], shen_type_cons))) ? ((shen_globals[V4687[1][1]] = V4687[2][1]),
  (shen_get_fn_js(shen_multiple_set)(V4687[2][2]))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_multiple_set"]))));
}
shen_multiple_set;

function shen_destroy(V4688) {
  if (V4688 == undefined) return shen_destroy;
  return (shen_tail_call(declare, V4688)([]));
}
shen_destroy;

(shen_globals[[shen_type_symbol, "shen_$asterisk$history$asterisk$"][1]] = []);

function shen_read_evaluate_print() {return ((function(Lineread) {return new Shen_tco_obj(function() {return ((function(History) {return new Shen_tco_obj(function() {return ((function(NewLineread) {return new Shen_tco_obj(function() {return ((function(NewHistory) {return new Shen_tco_obj(function() {return ((function(Parsed) {return new Shen_tco_obj(function() {return (shen_get_fn_js(shen_toplevel)(Parsed));});})(shen_tail_call(shen_fst, NewLineread)))
;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_update$_history), NewLineread), History)))
;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_retrieve_from_history_if_needed), Lineread), History)))
;});})(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$history$asterisk$"])))
;});})(shen_tail_call(shen_get_fn_js(shen_toplineread))))
;}
shen_read_evaluate_print;

function shen_retrieve_from_history_if_needed(V4698) {
  if (V4698 == undefined) return shen_retrieve_from_history_if_needed;
  return (function lambda1614(V4699) {return (V4699 == undefined) ? lambda1614 : new Shen_tco_obj(function() {return (((shen_is_type_js(V4698, shen_tuple) && (shen_is_type_js(shen_tail_call(shen_snd, V4698), shen_type_cons) && (shen_is_type_js(shen_tail_call(shen_snd, V4698)[2], shen_type_cons) && ((shen_empty$question$_js(shen_tail_call(shen_snd, V4698)[2][2])) && (shen_is_type_js(V4699, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_snd, V4698)[1], shen_tail_call(shen_get_fn_js(shen_exclamation)));}) && shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_snd, V4698)[2][1], shen_tail_call(shen_get_fn_js(shen_exclamation)));})))))))) ? ((function(PastPrint) {return new Shen_tco_obj(function() {return V4699[1];});})(shen_tail_call(shen_get_fn_js(shen_prbytes), shen_tail_call(shen_snd, V4699[1]))))
 : (((shen_is_type_js(V4698, shen_tuple) && (shen_is_type_js(shen_tail_call(shen_snd, V4698), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_snd, V4698)[1], shen_tail_call(shen_get_fn_js(shen_exclamation)));})))) ? ((function(Key$question$) {return new Shen_tco_obj(function() {return ((function(Find) {return new Shen_tco_obj(function() {return ((function(PastPrint) {return new Shen_tco_obj(function() {return Find;});})(shen_tail_call(shen_get_fn_js(shen_prbytes), shen_tail_call(shen_snd, Find))))
;});})(shen_tail_call(shen_head, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_find_past_inputs), Key$question$), V4699))))
;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_make_key), shen_tail_call(shen_snd, V4698)[2]), V4699)))
 : (((shen_is_type_js(V4698, shen_tuple) && (shen_is_type_js(shen_tail_call(shen_snd, V4698), shen_type_cons) && ((shen_empty$question$_js(shen_tail_call(shen_snd, V4698)[2])) && shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_snd, V4698)[1], shen_tail_call(shen_get_fn_js(shen_percent)));}))))) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_print_past_inputs), (function lambda1613(X) {return (X == undefined) ? lambda1613 : new Shen_tco_obj(function() {return true;});})), shen_tail_call(shen_reverse, V4699)), 0),
  shen_abort()) : (((shen_is_type_js(V4698, shen_tuple) && (shen_is_type_js(shen_tail_call(shen_snd, V4698), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_snd, V4698)[1], shen_tail_call(shen_get_fn_js(shen_percent)));})))) ? ((function(Key$question$) {return new Shen_tco_obj(function() {return ((function(Pastprint) {return new Shen_tco_obj(function() {return shen_abort();});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_print_past_inputs), Key$question$), shen_tail_call(shen_reverse, V4699)), 0)))
;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_make_key), shen_tail_call(shen_snd, V4698)[2]), V4699)))
 : V4698))));});});
}
shen_retrieve_from_history_if_needed;

function shen_percent() {return 37;}
shen_percent;

function shen_exclamation() {return 33;}
shen_exclamation;

function shen_prbytes(V4700) {
  if (V4700 == undefined) return shen_prbytes;
  return (shen_tail_call(shen_tail_call(shen_map, (function lambda1615(Byte) {return (Byte == undefined) ? lambda1615 : new Shen_tco_obj(function() {return (shen_tail_call(shen_pr, shen_tail_call(shen_n_$gt$string, Byte))(shen_tail_call(shen_stoutput, 0)));});})), V4700),
  (shen_nl(1)));
}
shen_prbytes;

function shen_update$_history(V4701) {
  if (V4701 == undefined) return shen_update$_history;
  return (function lambda1616(V4702) {return (V4702 == undefined) ? lambda1616 : new Shen_tco_obj(function() {return (shen_globals[[shen_type_symbol, "shen_$asterisk$history$asterisk$"][1]] = [shen_type_cons, V4701, V4702]);});});
}
shen_update$_history;

function shen_toplineread() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_toplineread$_loop), shen_tail_call(shen_read_byte, shen_tail_call(shen_stinput, 0))), [])([shen_type_symbol, "shen_new_line"]));}
shen_toplineread;

function shen_toplineread$_loop(V4711) {
  if (V4711 == undefined) return shen_toplineread$_loop;
  return (function lambda1618(V4712) {return (V4712 == undefined) ? lambda1618 : new Shen_tco_obj(function() {return (function lambda1617(V4713) {return (V4713 == undefined) ? lambda1617 : new Shen_tco_obj(function() {return (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_new_line"], V4713);}) && shen_tail_call(function() {return shen_equal$question$_js(V4711, shen_tail_call(shen_get_fn_js(shen_hat)));}))) ? (shen_tail_call(shen_interror, "line read aborted")([])) : ((shen_tail_call(shen_tail_call(shen_element$question$, V4711), [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_newline)), [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_carriage_return)), []]])) ? ((function(Line) {return new Shen_tco_obj(function() {return (((shen_tail_call(function() {return shen_equal$question$_js(Line, shen_fail_obj);}) || (shen_empty$question$_js(Line)))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_toplineread$_loop), shen_tail_call(shen_read_byte, shen_tail_call(shen_stinput, 0))), shen_tail_call(shen_tail_call(shen_append, V4712), [shen_type_cons, V4711, []]))([shen_type_symbol, "shen_new_line"])) : [shen_tuple, Line, V4712]);});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_compile, shen_$lt$st$_input$gt$), V4712), [])))
 : ((shen_tail_call(function() {return shen_equal$question$_js(-1, V4711);})) ? ((function(Line) {return new Shen_tco_obj(function() {return ((shen_globals[[shen_type_symbol, "shen_$asterisk$exit_from_repl$asterisk$"][1]] = true),
  (((shen_tail_call(function() {return shen_equal$question$_js(Line, shen_fail_obj);}) || (shen_empty$question$_js(Line)))) ? [shen_tuple, [shen_type_cons, [shen_type_symbol, "shen_exit"], []], V4712] : [shen_tuple, Line, V4712]));});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_compile, shen_$lt$st$_input$gt$), V4712), [])))
 : (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_toplineread$_loop), shen_tail_call(shen_read_byte, shen_tail_call(shen_stinput, 0))), shen_tail_call(shen_tail_call(shen_append, V4712), [shen_type_cons, V4711, []]))([shen_type_symbol, "shen_line"])))));});});});});
}
shen_toplineread$_loop;

function shen_hat() {return 94;}
shen_hat;

function shen_newline() {return 10;}
shen_newline;

function shen_carriage_return() {return 13;}
shen_carriage_return;

function shen_tc(V4718) {
  if (V4718 == undefined) return shen_tc;
  return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$plus$"], V4718);})) ? (shen_globals[[shen_type_symbol, "shen_$asterisk$tc$asterisk$"][1]] = true) : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_"], V4718);})) ? (shen_globals[[shen_type_symbol, "shen_$asterisk$tc$asterisk$"][1]] = false) : (shen_tail_call(shen_interror, "tc expects a + or -")([]))));
}
shen_tc;

function shen_prompt() {return ((shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$tc$asterisk$"])) ? (shen_tail_call(shen_intoutput, "~%~%(~A+) ")([shen_tuple, shen_tail_call(shen_length, shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$history$asterisk$"])), []])) : (shen_tail_call(shen_intoutput, "~%~%(~A-) ")([shen_tuple, shen_tail_call(shen_length, shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$history$asterisk$"])), []])));}
shen_prompt;

function shen_toplevel(V4719) {
  if (V4719 == undefined) return shen_toplevel;
  return (shen_tail_call(shen_get_fn_js(shen_toplevel$_evaluate), V4719)(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$tc$asterisk$"])));
}
shen_toplevel;

function shen_find_past_inputs(V4720) {
  if (V4720 == undefined) return shen_find_past_inputs;
  return (function lambda1619(V4721) {return (V4721 == undefined) ? lambda1619 : new Shen_tco_obj(function() {return ((function(F) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(F))) ? (shen_tail_call(shen_interror, "input not found~%")([])) : F);});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_find), V4720), V4721)))
;});});
}
shen_find_past_inputs;

function shen_make_key(V4722) {
  if (V4722 == undefined) return shen_make_key;
  return (function lambda1622(V4723) {return (V4723 == undefined) ? lambda1622 : new Shen_tco_obj(function() {return ((function(Atom) {return new Shen_tco_obj(function() {return ((shen_tail_call(shen_integer$question$, Atom)) ? (function lambda1620(X) {return (X == undefined) ? lambda1620 : new Shen_tco_obj(function() {return shen_equal$question$_js(X, shen_tail_call(shen_tail_call(shen_nth, (Atom + 1)), shen_tail_call(shen_reverse, V4723)));});}) : (function lambda1621(X) {return (X == undefined) ? lambda1621 : new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_prefix$question$), V4722)(shen_tail_call(shen_get_fn_js(shen_trim_gubbins), shen_tail_call(shen_snd, X))));});}));});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_compile, shen_$lt$st$_input$gt$), V4722), [])[1]))
;});});
}
shen_make_key;

function shen_trim_gubbins(V4724) {
  if (V4724 == undefined) return shen_trim_gubbins;
  return (((shen_is_type_js(V4724, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js(V4724[1], shen_tail_call(shen_get_fn_js(shen_space)));}))) ? (shen_get_fn_js(shen_trim_gubbins)(V4724[2])) : (((shen_is_type_js(V4724, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js(V4724[1], shen_tail_call(shen_get_fn_js(shen_newline)));}))) ? (shen_get_fn_js(shen_trim_gubbins)(V4724[2])) : (((shen_is_type_js(V4724, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js(V4724[1], shen_tail_call(shen_get_fn_js(shen_carriage_return)));}))) ? (shen_get_fn_js(shen_trim_gubbins)(V4724[2])) : (((shen_is_type_js(V4724, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js(V4724[1], shen_tail_call(shen_get_fn_js(shen_tab)));}))) ? (shen_get_fn_js(shen_trim_gubbins)(V4724[2])) : (((shen_is_type_js(V4724, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js(V4724[1], shen_tail_call(shen_get_fn_js(shen_left_round)));}))) ? (shen_get_fn_js(shen_trim_gubbins)(V4724[2])) : V4724)))));
}
shen_trim_gubbins;

function shen_space() {return 32;}
shen_space;

function shen_tab() {return 9;}
shen_tab;

function shen_left_round() {return 40;}
shen_left_round;

function shen_find(V4731) {
  if (V4731 == undefined) return shen_find;
  return (function lambda1623(V4732) {return (V4732 == undefined) ? lambda1623 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V4732))) ? [] : (((shen_is_type_js(V4732, shen_type_cons) && shen_tail_call(shen_get_fn_js(V4731), V4732[1]))) ? [shen_type_cons, V4732[1], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_find), V4731), V4732[2])] : ((shen_is_type_js(V4732, shen_type_cons)) ? (shen_tail_call(shen_get_fn_js(shen_find), V4731)(V4732[2])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_find"])))));});});
}
shen_find;

function shen_prefix$question$(V4743) {
  if (V4743 == undefined) return shen_prefix$question$;
  return (function lambda1624(V4744) {return (V4744 == undefined) ? lambda1624 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V4743))) ? true : (((shen_is_type_js(V4743, shen_type_cons) && (shen_is_type_js(V4744, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js(V4744[1], V4743[1]);})))) ? (shen_tail_call(shen_get_fn_js(shen_prefix$question$), V4743[2])(V4744[2])) : false));});});
}
shen_prefix$question$;

function shen_print_past_inputs(V4754) {
  if (V4754 == undefined) return shen_print_past_inputs;
  return (function lambda1626(V4755) {return (V4755 == undefined) ? lambda1626 : new Shen_tco_obj(function() {return (function lambda1625(V4756) {return (V4756 == undefined) ? lambda1625 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V4755))) ? [shen_type_symbol, "$_"] : (((shen_is_type_js(V4755, shen_type_cons) && (!shen_tail_call(shen_get_fn_js(V4754), V4755[1])))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_print_past_inputs), V4754), V4755[2])((V4756 + 1))) : (((shen_is_type_js(V4755, shen_type_cons) && shen_is_type_js(V4755[1], shen_tuple))) ? (shen_tail_call(shen_tail_call(shen_intoutput, "~A. "), [shen_tuple, V4756, []]),
  (shen_tail_call(shen_get_fn_js(shen_prbytes), shen_tail_call(shen_snd, V4755[1])),
  (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_print_past_inputs), V4754), V4755[2])((V4756 + 1))))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_print_past_inputs"])))));});});});});
}
shen_print_past_inputs;

function shen_toplevel$_evaluate(V4757) {
  if (V4757 == undefined) return shen_toplevel$_evaluate;
  return (function lambda1627(V4758) {return (V4758 == undefined) ? lambda1627 : new Shen_tco_obj(function() {return (((shen_is_type_js(V4757, shen_type_cons) && (shen_is_type_js(V4757[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$"], V4757[2][1]);}) && (shen_is_type_js(V4757[2][2], shen_type_cons) && ((shen_empty$question$_js(V4757[2][2][2])) && shen_tail_call(function() {return shen_equal$question$_js(true, V4758);}))))))) ? (shen_tail_call(shen_get_fn_js(shen_typecheck_and_evaluate), V4757[1])(V4757[2][2][1])) : (((shen_is_type_js(V4757, shen_type_cons) && shen_is_type_js(V4757[2], shen_type_cons))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_toplevel$_evaluate), [shen_type_cons, V4757[1], []]), V4758),
  (shen_tail_call(shen_nl, 1),
  (((shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$hush$asterisk$"])) ? [shen_type_symbol, "shen_skip"] : shen_tail_call(shen_nl, 1)),
  (shen_tail_call(shen_get_fn_js(shen_toplevel$_evaluate), V4757[2])(V4758))))) : (((shen_is_type_js(V4757, shen_type_cons) && ((shen_empty$question$_js(V4757[2])) && shen_tail_call(function() {return shen_equal$question$_js(true, V4758);})))) ? (shen_tail_call(shen_get_fn_js(shen_typecheck_and_evaluate), V4757[1])(shen_tail_call(shen_gensym, [shen_type_symbol, "A"]))) : (((shen_is_type_js(V4757, shen_type_cons) && ((shen_empty$question$_js(V4757[2])) && shen_tail_call(function() {return shen_equal$question$_js(false, V4758);})))) ? ((function(Eval) {return new Shen_tco_obj(function() {return (((shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$hush$asterisk$"]) || shen_tail_call(function() {return shen_equal$question$_js(Eval, [shen_type_symbol, "shen_unhushed"]);}))) ? [shen_type_symbol, "shen_skip"] : (shen_print(Eval)));});})(shen_tail_call(shen_eval_without_macros, V4757[1])))
 : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_toplevel$_evaluate"]))))));});});
}
shen_toplevel$_evaluate;

function shen_typecheck_and_evaluate(V4759) {
  if (V4759 == undefined) return shen_typecheck_and_evaluate;
  return (function lambda1628(V4760) {return (V4760 == undefined) ? lambda1628 : new Shen_tco_obj(function() {return ((function(Typecheck) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Typecheck, false);})) ? (shen_tail_call(shen_interror, "type error~%")([])) : ((function(Eval) {return new Shen_tco_obj(function() {return ((function(Type) {return new Shen_tco_obj(function() {return (((shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$hush$asterisk$"]) || shen_tail_call(function() {return shen_equal$question$_js(Eval, [shen_type_symbol, "shen_unhushed"]);}))) ? [shen_type_symbol, "shen_skip"] : (shen_tail_call(shen_intoutput, "~S : ~R")([shen_tuple, Eval, [shen_tuple, Type, []]])));});})(shen_tail_call(shen_get_fn_js(shen_pretty_type), Typecheck)))
;});})(shen_tail_call(shen_eval_without_macros, V4759)))
);});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_typecheck), V4759), V4760)))
;});});
}
shen_typecheck_and_evaluate;

function shen_pretty_type(V4761) {
  if (V4761 == undefined) return shen_pretty_type;
  return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_mult$_subst), shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$alphabet$asterisk$"])), shen_tail_call(shen_get_fn_js(shen_extract_pvars), V4761))(V4761));
}
shen_pretty_type;

function shen_extract_pvars(V4766) {
  if (V4766 == undefined) return shen_extract_pvars;
  return ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V4766)) ? [shen_type_cons, V4766, []] : ((shen_is_type_js(V4766, shen_type_cons)) ? (shen_tail_call(shen_union, shen_tail_call(shen_get_fn_js(shen_extract_pvars), V4766[1]))(shen_tail_call(shen_get_fn_js(shen_extract_pvars), V4766[2]))) : []));
}
shen_extract_pvars;

function shen_mult$_subst(V4771) {
  if (V4771 == undefined) return shen_mult$_subst;
  return (function lambda1630(V4772) {return (V4772 == undefined) ? lambda1630 : new Shen_tco_obj(function() {return (function lambda1629(V4773) {return (V4773 == undefined) ? lambda1629 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V4771))) ? V4773 : (((shen_empty$question$_js(V4772))) ? V4773 : (((shen_is_type_js(V4771, shen_type_cons) && shen_is_type_js(V4772, shen_type_cons))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_mult$_subst), V4771[2]), V4772[2])(shen_tail_call(shen_tail_call(shen_tail_call(shen_subst, V4771[1]), V4772[1]), V4773))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_mult$_subst"])))));});});});});
}
shen_mult$_subst;

