function shen_f$_error(V4790) {
  if (V4790 == undefined) return shen_f$_error;
  return (shen_tail_call(shen_tail_call(shen_intoutput, "partial function ~A;~%"), [shen_tuple, V4790, []]),
  (((((!shen_tail_call(shen_get_fn_js(shen_tracked$question$), V4790)) && shen_tail_call(shen_y_or_n$question$, shen_tail_call(shen_tail_call(shen_intmake_string, "track ~A? "), [shen_tuple, V4790, []])))) ? shen_tail_call(shen_get_fn_js(shen_track_function), shen_tail_call(shen_ps, V4790)) : [shen_type_symbol, "shen_ok"]),
  (shen_simple_error("aborted"))));
}
shen_f$_error;

function shen_tracked$question$(V4791) {
  if (V4791 == undefined) return shen_tracked$question$;
  return (shen_tail_call(shen_element$question$, V4791)(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$tracking$asterisk$"])));
}
shen_tracked$question$;

function shen_track(V4792) {
  if (V4792 == undefined) return shen_track;
  return ((function(Source) {return new Shen_tco_obj(function() {return (shen_get_fn_js(shen_track_function)(Source));});})(shen_tail_call(shen_ps, V4792)))
;
}
shen_track;

function shen_track_function(V4793) {
  if (V4793 == undefined) return shen_track_function;
  return (((shen_is_type_js(V4793, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "defun"], V4793[1]);}) && (shen_is_type_js(V4793[2], shen_type_cons) && (shen_is_type_js(V4793[2][2], shen_type_cons) && (shen_is_type_js(V4793[2][2][2], shen_type_cons) && (shen_empty$question$_js(V4793[2][2][2][2])))))))) ? ((function(KL) {return new Shen_tco_obj(function() {return ((function(Ob) {return new Shen_tco_obj(function() {return ((function(Tr) {return new Shen_tco_obj(function() {return Ob;});})((shen_globals[[shen_type_symbol, "shen_$asterisk$tracking$asterisk$"][1]] = [shen_type_cons, Ob, shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$tracking$asterisk$"])])))
;});})(shen_tail_call(shen_eval, KL)))
;});})([shen_type_cons, [shen_type_symbol, "defun"], [shen_type_cons, V4793[2][1], [shen_type_cons, V4793[2][2][1], [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_insert_tracking_code), V4793[2][1]), V4793[2][2][1]), V4793[2][2][2][1]), []]]]]))
 : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_track_function"])));
}
shen_track_function;

function shen_insert_tracking_code(V4794) {
  if (V4794 == undefined) return shen_insert_tracking_code;
  return (function lambda1632(V4795) {return (V4795 == undefined) ? lambda1632 : new Shen_tco_obj(function() {return (function lambda1631(V4796) {return (V4796 == undefined) ? lambda1631 : new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_symbol, "shen_do"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "set"], [shen_type_cons, [shen_type_symbol, "shen_$asterisk$call$asterisk$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$plus$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "value"], [shen_type_cons, [shen_type_symbol, "shen_$asterisk$call$asterisk$"], []]], [shen_type_cons, 1, []]]], []]]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_do"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_input_track"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "value"], [shen_type_cons, [shen_type_symbol, "shen_$asterisk$call$asterisk$"], []]], [shen_type_cons, V4794, [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_cons$_form), V4795), []]]]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_do"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_terpri_or_read_char"], []], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, [shen_type_symbol, "Result"], [shen_type_cons, V4796, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_do"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_output_track"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "value"], [shen_type_cons, [shen_type_symbol, "shen_$asterisk$call$asterisk$"], []]], [shen_type_cons, V4794, [shen_type_cons, [shen_type_symbol, "Result"], []]]]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_do"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "set"], [shen_type_cons, [shen_type_symbol, "shen_$asterisk$call$asterisk$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "_"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "value"], [shen_type_cons, [shen_type_symbol, "shen_$asterisk$call$asterisk$"], []]], [shen_type_cons, 1, []]]], []]]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_do"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_terpri_or_read_char"], []], [shen_type_cons, [shen_type_symbol, "Result"], []]]], []]]], []]]], []]]]], []]]], []]]], []]]];});});});});
}
shen_insert_tracking_code;

(shen_globals[[shen_type_symbol, "shen_$asterisk$step$asterisk$"][1]] = false);

function shen_step(V4801) {
  if (V4801 == undefined) return shen_step;
  return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$plus$"], V4801);})) ? (shen_globals[[shen_type_symbol, "shen_$asterisk$step$asterisk$"][1]] = true) : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_"], V4801);})) ? (shen_globals[[shen_type_symbol, "shen_$asterisk$step$asterisk$"][1]] = false) : (shen_tail_call(shen_interror, "step expects a + or a -.~%")([]))));
}
shen_step;

function shen_spy(V4806) {
  if (V4806 == undefined) return shen_spy;
  return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$plus$"], V4806);})) ? (shen_globals[[shen_type_symbol, "shen_$asterisk$spy$asterisk$"][1]] = true) : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_"], V4806);})) ? (shen_globals[[shen_type_symbol, "shen_$asterisk$spy$asterisk$"][1]] = false) : (shen_tail_call(shen_interror, "spy expects a + or a -.~%")([]))));
}
shen_spy;

function shen_terpri_or_read_char() {return ((shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$step$asterisk$"])) ? (shen_get_fn_js(shen_check_byte)(shen_tail_call(shen_read_byte, shen_tail_call(shen_stinput, 0)))) : (shen_nl(1)));}
shen_terpri_or_read_char;

function shen_check_byte(V4811) {
  if (V4811 == undefined) return shen_check_byte;
  return ((shen_tail_call(function() {return shen_equal$question$_js(V4811, shen_tail_call(shen_get_fn_js(shen_hat)));})) ? (shen_tail_call(shen_interror, "aborted")([])) : true);
}
shen_check_byte;

function shen_input_track(V4812) {
  if (V4812 == undefined) return shen_input_track;
  return (function lambda1634(V4813) {return (V4813 == undefined) ? lambda1634 : new Shen_tco_obj(function() {return (function lambda1633(V4814) {return (V4814 == undefined) ? lambda1633 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_intoutput, "~%~A<~A> Inputs to ~A ~%~A"), [shen_tuple, shen_tail_call(shen_get_fn_js(shen_spaces), V4812), [shen_tuple, V4812, [shen_tuple, V4813, [shen_tuple, shen_tail_call(shen_get_fn_js(shen_spaces), V4812), [shen_tuple, V4814, []]]]]]),
  (shen_get_fn_js(shen_recursively_print)(V4814)));});});});});
}
shen_input_track;

function shen_recursively_print(V4815) {
  if (V4815 == undefined) return shen_recursively_print;
  return (((shen_empty$question$_js(V4815))) ? (shen_tail_call(shen_intoutput, " ==>")([])) : ((shen_is_type_js(V4815, shen_type_cons)) ? (shen_tail_call(shen_print, V4815[1]),
  (shen_tail_call(shen_tail_call(shen_intoutput, ", "), []),
  (shen_get_fn_js(shen_recursively_print)(V4815[2])))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_recursively_print"]))));
}
shen_recursively_print;

function shen_spaces(V4816) {
  if (V4816 == undefined) return shen_spaces;
  return ((shen_tail_call(function() {return shen_equal$question$_js(0, V4816);})) ? "" : (" " + shen_tail_call(shen_get_fn_js(shen_spaces), (V4816 - 1))));
}
shen_spaces;

function shen_output_track(V4817) {
  if (V4817 == undefined) return shen_output_track;
  return (function lambda1636(V4818) {return (V4818 == undefined) ? lambda1636 : new Shen_tco_obj(function() {return (function lambda1635(V4819) {return (V4819 == undefined) ? lambda1635 : new Shen_tco_obj(function() {return (shen_tail_call(shen_intoutput, "~%~A<~A> Output from ~A ~%~A==> ~S")([shen_tuple, shen_tail_call(shen_get_fn_js(shen_spaces), V4817), [shen_tuple, V4817, [shen_tuple, V4818, [shen_tuple, shen_tail_call(shen_get_fn_js(shen_spaces), V4817), [shen_tuple, V4819, []]]]]]));});});});});
}
shen_output_track;

function shen_untrack(V4820) {
  if (V4820 == undefined) return shen_untrack;
  return ((shen_globals[[shen_type_symbol, "shen_$asterisk$tracking$asterisk$"][1]] = shen_tail_call(shen_tail_call(shen_remove, V4820), shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$tracking$asterisk$"]))),
  (shen_eval(shen_tail_call(shen_ps, V4820))));
}
shen_untrack;

function shen_profile(V4821) {
  if (V4821 == undefined) return shen_profile;
  return (shen_get_fn_js(shen_profile_help)(shen_tail_call(shen_ps, V4821)));
}
shen_profile;

function shen_profile_help(V4826) {
  if (V4826 == undefined) return shen_profile_help;
  return (((shen_is_type_js(V4826, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "defun"], V4826[1]);}) && (shen_is_type_js(V4826[2], shen_type_cons) && (shen_is_type_js(V4826[2][2], shen_type_cons) && (shen_is_type_js(V4826[2][2][2], shen_type_cons) && (shen_empty$question$_js(V4826[2][2][2][2])))))))) ? ((function(G) {return new Shen_tco_obj(function() {return ((function(Profile) {return new Shen_tco_obj(function() {return ((function(Def) {return new Shen_tco_obj(function() {return ((function(CompileProfile) {return new Shen_tco_obj(function() {return ((function(CompileG) {return new Shen_tco_obj(function() {return V4826[2][1];});})(shen_tail_call(shen_eval_without_macros, Def)))
;});})(shen_tail_call(shen_eval_without_macros, Profile)))
;});})([shen_type_cons, [shen_type_symbol, "defun"], [shen_type_cons, G, [shen_type_cons, V4826[2][2][1], [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_subst, G), V4826[2][1]), V4826[2][2][2][1]), []]]]]))
;});})([shen_type_cons, [shen_type_symbol, "defun"], [shen_type_cons, V4826[2][1], [shen_type_cons, V4826[2][2][1], [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_profile_func), V4826[2][1]), V4826[2][2][1]), [shen_type_cons, G, V4826[2][2][1]]), []]]]]))
;});})(shen_tail_call(shen_gensym, [shen_type_symbol, "shen_f"])))
 : (shen_tail_call(shen_interror, "Cannot profile.~%")([])));
}
shen_profile_help;

function shen_unprofile(V4827) {
  if (V4827 == undefined) return shen_unprofile;
  return (shen_untrack(V4827));
}
shen_unprofile;

function shen_profile_func(V4828) {
  if (V4828 == undefined) return shen_profile_func;
  return (function lambda1638(V4829) {return (V4829 == undefined) ? lambda1638 : new Shen_tco_obj(function() {return (function lambda1637(V4830) {return (V4830 == undefined) ? lambda1637 : new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, [shen_type_symbol, "Start"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "get_time"], [shen_type_cons, [shen_type_symbol, "run"], []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, [shen_type_symbol, "Result"], [shen_type_cons, V4830, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, [shen_type_symbol, "Finish"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "_"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "get_time"], [shen_type_cons, [shen_type_symbol, "run"], []]], [shen_type_cons, [shen_type_symbol, "Start"], []]]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, [shen_type_symbol, "Record"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_put_profile"], [shen_type_cons, V4828, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$plus$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_get_profile"], [shen_type_cons, V4828, []]], [shen_type_cons, [shen_type_symbol, "Finish"], []]]], []]]], [shen_type_cons, [shen_type_symbol, "Result"], []]]]], []]]]], []]]]], []]]]];});});});});
}
shen_profile_func;

function shen_profile_results(V4831) {
  if (V4831 == undefined) return shen_profile_results;
  return ((function(Results) {return new Shen_tco_obj(function() {return ((function(Initialise) {return new Shen_tco_obj(function() {return [shen_tuple, V4831, Results];});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_put_profile), V4831), 0)))
;});})(shen_tail_call(shen_get_fn_js(shen_get_profile), V4831)))
;
}
shen_profile_results;

function shen_get_profile(V4832) {
  if (V4832 == undefined) return shen_get_profile;
  return new Shen_tco_obj(function() {return trap_error_js(function() {return shen_tail_call(shen_tail_call(shen_tail_call(shen_get, V4832), [shen_type_symbol, "profile"]), shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$property_vector$asterisk$"]));}, function(E) {return 0;});});
}
shen_get_profile;

function shen_put_profile(V4833) {
  if (V4833 == undefined) return shen_put_profile;
  return (function lambda1639(V4834) {return (V4834 == undefined) ? lambda1639 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_put, V4833), [shen_type_symbol, "profile"]), V4834)(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$property_vector$asterisk$"])));});});
}
shen_put_profile;

