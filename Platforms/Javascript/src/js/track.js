/*
# The License
 
	The user is free to produce commercial applications with the software, to
distribute these applications in source or binary form, and to charge monies
for them as he sees fit and in concordance with the laws of the land subject
to the following license.
 
1. The license applies to all the software and all derived software and must
   appear on such.

2. It is illegal to distribute the software without this license attached to
	 it and use of the software implies agreement with the license as such. It
	 is illegal for anyone who is not the copyright holder to tamper with or
	 change the license.

3. Neither the names of Lambda Associates or the copyright holder may be used
	 to endorse or promote products built using the software without specific
	 prior written permission from the copyright holder.

4. That possession of this license does not confer on the copyright holder any
	 special contractual obligation towards the user. That in no event shall the
	 copyright holder be liable for any direct, indirect, incidental, special,
	 exemplary or consequential damages (including but not limited to
	 procurement of substitute goods or services, loss of use, data, or profits;
	 or business interruption), however caused and on any theory of liability,
	 whether in contract, strict liability or tort (including negligence)
	 arising in any way out of the use of the software, even if advised of the
	 possibility of such damage.

5. It is permitted for the user to change the software, for the purpose of
	 improving performance, correcting an error, or porting to a new platform,
	 and distribute the modified version of Shen (hereafter the modified
	 version) provided the resulting program conforms in all respects to the
	 Shen standard and is issued under that title. The user must make it clear
	 with his distribution that he/she is the author of the changes and what
	 these changes are and why. 
	 
6. Derived versions of this software in whatever form are subject to the same
	 restrictions. In particular it is not permitted to make derived copies of
	 this software which do not conform to the Shen standard or appear under a
	 different title.

7. It is permitted to distribute versions of Shen which incorporate libraries,
	 graphics or other facilities which are not part of the Shen standard.

For an explication of this license see
http://www.lambdassociates.org/News/june11/license.htm which explains this
license in full.
*/

;

function shen_f$_error(V1079) {
  if (V1079 == undefined) return shen_f$_error;
  return (shen_tail_call(shen_tail_call(shen_intoutput, "partial function ~A;~%"), [shen_tuple, V1079, []]),
  (((((!shen_tail_call(shen_get_fn_js(shen_tracked$question$), V1079)) && shen_tail_call(shen_y_or_n$question$, shen_tail_call(shen_tail_call(shen_intmake_string, "track ~A? "), [shen_tuple, V1079, []])))) ? shen_tail_call(shen_get_fn_js(shen_track_function), shen_tail_call(shen_ps, V1079)) : [shen_type_symbol, "shen_ok"]),
  (shen_simple_error("aborted"))));
}
shen_f$_error;

function shen_tracked$question$(V1080) {
  if (V1080 == undefined) return shen_tracked$question$;
  return (shen_tail_call(shen_element$question$, V1080)(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$tracking$asterisk$"])));
}
shen_tracked$question$;

function shen_track(V1081) {
  if (V1081 == undefined) return shen_track;
  return ((function(Source) {return new Shen_tco_obj(function() {return (shen_get_fn_js(shen_track_function)(Source));});})(shen_tail_call(shen_ps, V1081)))
;
}
shen_track;

function shen_track_function(V1082) {
  if (V1082 == undefined) return shen_track_function;
  return (((shen_is_type_js(V1082, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "defun"], V1082[1]);}) && (shen_is_type_js(V1082[2], shen_type_cons) && (shen_is_type_js(V1082[2][2], shen_type_cons) && (shen_is_type_js(V1082[2][2][2], shen_type_cons) && (shen_empty$question$_js(V1082[2][2][2][2])))))))) ? ((function(KL) {return new Shen_tco_obj(function() {return ((function(Ob) {return new Shen_tco_obj(function() {return ((function(Tr) {return new Shen_tco_obj(function() {return Ob;});})((shen_globals[[shen_type_symbol, "shen_$asterisk$tracking$asterisk$"][1]] = [shen_type_cons, Ob, shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$tracking$asterisk$"])])))
;});})(shen_tail_call(shen_eval, KL)))
;});})([shen_type_cons, [shen_type_symbol, "defun"], [shen_type_cons, V1082[2][1], [shen_type_cons, V1082[2][2][1], [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_insert_tracking_code), V1082[2][1]), V1082[2][2][1]), V1082[2][2][2][1]), []]]]]))
 : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_track_function"])));
}
shen_track_function;

function shen_insert_tracking_code(V1083) {
  if (V1083 == undefined) return shen_insert_tracking_code;
  return (function lambda1676(V1084) {return (V1084 == undefined) ? lambda1676 : new Shen_tco_obj(function() {return (function lambda1675(V1085) {return (V1085 == undefined) ? lambda1675 : new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_symbol, "shen_do"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "set"], [shen_type_cons, [shen_type_symbol, "shen_$asterisk$call$asterisk$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$plus$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "value"], [shen_type_cons, [shen_type_symbol, "shen_$asterisk$call$asterisk$"], []]], [shen_type_cons, 1, []]]], []]]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_do"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_input_track"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "value"], [shen_type_cons, [shen_type_symbol, "shen_$asterisk$call$asterisk$"], []]], [shen_type_cons, V1083, [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_cons$_form), V1084), []]]]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_do"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_terpri_or_read_char"], []], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, [shen_type_symbol, "Result"], [shen_type_cons, V1085, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_do"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_output_track"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "value"], [shen_type_cons, [shen_type_symbol, "shen_$asterisk$call$asterisk$"], []]], [shen_type_cons, V1083, [shen_type_cons, [shen_type_symbol, "Result"], []]]]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_do"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "set"], [shen_type_cons, [shen_type_symbol, "shen_$asterisk$call$asterisk$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "_"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "value"], [shen_type_cons, [shen_type_symbol, "shen_$asterisk$call$asterisk$"], []]], [shen_type_cons, 1, []]]], []]]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_do"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_terpri_or_read_char"], []], [shen_type_cons, [shen_type_symbol, "Result"], []]]], []]]], []]]], []]]]], []]]], []]]], []]]];});});});});
}
shen_insert_tracking_code;

(shen_globals[[shen_type_symbol, "shen_$asterisk$step$asterisk$"][1]] = false);

function shen_step(V1090) {
  if (V1090 == undefined) return shen_step;
  return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$plus$"], V1090);})) ? (shen_globals[[shen_type_symbol, "shen_$asterisk$step$asterisk$"][1]] = true) : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_"], V1090);})) ? (shen_globals[[shen_type_symbol, "shen_$asterisk$step$asterisk$"][1]] = false) : (shen_tail_call(shen_interror, "step expects a + or a -.~%")([]))));
}
shen_step;

function shen_spy(V1095) {
  if (V1095 == undefined) return shen_spy;
  return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$plus$"], V1095);})) ? (shen_globals[[shen_type_symbol, "shen_$asterisk$spy$asterisk$"][1]] = true) : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_"], V1095);})) ? (shen_globals[[shen_type_symbol, "shen_$asterisk$spy$asterisk$"][1]] = false) : (shen_tail_call(shen_interror, "spy expects a + or a -.~%")([]))));
}
shen_spy;

function shen_terpri_or_read_char() {return ((shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$step$asterisk$"])) ? (shen_get_fn_js(shen_check_byte)(shen_tail_call(shen_read_byte, shen_tail_call(shen_value, [shen_type_symbol, "$asterisk$stinput$asterisk$"])))) : (shen_nl(1)));}
shen_terpri_or_read_char;

function shen_check_byte(V1100) {
  if (V1100 == undefined) return shen_check_byte;
  return ((shen_tail_call(function() {return shen_equal$question$_js(V1100, shen_tail_call(shen_get_fn_js(shen_hat)));})) ? (shen_tail_call(shen_interror, "aborted")([])) : true);
}
shen_check_byte;

function shen_input_track(V1101) {
  if (V1101 == undefined) return shen_input_track;
  return (function lambda1678(V1102) {return (V1102 == undefined) ? lambda1678 : new Shen_tco_obj(function() {return (function lambda1677(V1103) {return (V1103 == undefined) ? lambda1677 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_intoutput, "~%~A<~A> Inputs to ~A ~%~A"), [shen_tuple, shen_tail_call(shen_get_fn_js(shen_spaces), V1101), [shen_tuple, V1101, [shen_tuple, V1102, [shen_tuple, shen_tail_call(shen_get_fn_js(shen_spaces), V1101), [shen_tuple, V1103, []]]]]]),
  (shen_get_fn_js(shen_recursively_print)(V1103)));});});});});
}
shen_input_track;

function shen_recursively_print(V1104) {
  if (V1104 == undefined) return shen_recursively_print;
  return (((shen_empty$question$_js(V1104))) ? (shen_tail_call(shen_intoutput, " ==>")([])) : ((shen_is_type_js(V1104, shen_type_cons)) ? (shen_tail_call(shen_print, V1104[1]),
  (shen_tail_call(shen_tail_call(shen_intoutput, ", "), []),
  (shen_get_fn_js(shen_recursively_print)(V1104[2])))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_recursively_print"]))));
}
shen_recursively_print;

function shen_spaces(V1105) {
  if (V1105 == undefined) return shen_spaces;
  return ((shen_tail_call(function() {return shen_equal$question$_js(0, V1105);})) ? "" : (" " + shen_tail_call(shen_get_fn_js(shen_spaces), (V1105 - 1))));
}
shen_spaces;

function shen_output_track(V1106) {
  if (V1106 == undefined) return shen_output_track;
  return (function lambda1680(V1107) {return (V1107 == undefined) ? lambda1680 : new Shen_tco_obj(function() {return (function lambda1679(V1108) {return (V1108 == undefined) ? lambda1679 : new Shen_tco_obj(function() {return (shen_tail_call(shen_intoutput, "~%~A<~A> Output from ~A ~%~A==> ~S")([shen_tuple, shen_tail_call(shen_get_fn_js(shen_spaces), V1106), [shen_tuple, V1106, [shen_tuple, V1107, [shen_tuple, shen_tail_call(shen_get_fn_js(shen_spaces), V1106), [shen_tuple, V1108, []]]]]]));});});});});
}
shen_output_track;

function shen_untrack(V1109) {
  if (V1109 == undefined) return shen_untrack;
  return (shen_eval(shen_tail_call(shen_ps, V1109)));
}
shen_untrack;

function shen_profile(V1110) {
  if (V1110 == undefined) return shen_profile;
  return (shen_get_fn_js(shen_profile_help)(shen_tail_call(shen_ps, V1110)));
}
shen_profile;

function shen_profile_help(V1115) {
  if (V1115 == undefined) return shen_profile_help;
  return (((shen_is_type_js(V1115, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "defun"], V1115[1]);}) && (shen_is_type_js(V1115[2], shen_type_cons) && (shen_is_type_js(V1115[2][2], shen_type_cons) && (shen_is_type_js(V1115[2][2][2], shen_type_cons) && (shen_empty$question$_js(V1115[2][2][2][2])))))))) ? ((function(G) {return new Shen_tco_obj(function() {return ((function(Profile) {return new Shen_tco_obj(function() {return ((function(Def) {return new Shen_tco_obj(function() {return ((function(CompileProfile) {return new Shen_tco_obj(function() {return ((function(CompileG) {return new Shen_tco_obj(function() {return V1115[2][1];});})(shen_tail_call(shen_eval_without_macros, Def)))
;});})(shen_tail_call(shen_eval_without_macros, Profile)))
;});})([shen_type_cons, [shen_type_symbol, "defun"], [shen_type_cons, G, [shen_type_cons, V1115[2][2][1], [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_subst, G), V1115[2][1]), V1115[2][2][2][1]), []]]]]))
;});})([shen_type_cons, [shen_type_symbol, "defun"], [shen_type_cons, V1115[2][1], [shen_type_cons, V1115[2][2][1], [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_profile_func), V1115[2][1]), V1115[2][2][1]), [shen_type_cons, G, V1115[2][2][1]]), []]]]]))
;});})(shen_tail_call(shen_gensym, [shen_type_symbol, "shen_f"])))
 : (shen_tail_call(shen_interror, "Cannot profile.~%")([])));
}
shen_profile_help;

function shen_unprofile(V1116) {
  if (V1116 == undefined) return shen_unprofile;
  return (shen_untrack(V1116));
}
shen_unprofile;

function shen_profile_func(V1117) {
  if (V1117 == undefined) return shen_profile_func;
  return (function lambda1682(V1118) {return (V1118 == undefined) ? lambda1682 : new Shen_tco_obj(function() {return (function lambda1681(V1119) {return (V1119 == undefined) ? lambda1681 : new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, [shen_type_symbol, "Start"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "get_time"], [shen_type_cons, [shen_type_symbol, "run"], []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, [shen_type_symbol, "Result"], [shen_type_cons, V1119, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, [shen_type_symbol, "Finish"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "_"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "get_time"], [shen_type_cons, [shen_type_symbol, "run"], []]], [shen_type_cons, [shen_type_symbol, "Start"], []]]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, [shen_type_symbol, "Record"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_put_profile"], [shen_type_cons, V1117, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$plus$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_get_profile"], [shen_type_cons, V1117, []]], [shen_type_cons, [shen_type_symbol, "Finish"], []]]], []]]], [shen_type_cons, [shen_type_symbol, "Result"], []]]]], []]]]], []]]]], []]]]];});});});});
}
shen_profile_func;

function shen_profile_results(V1120) {
  if (V1120 == undefined) return shen_profile_results;
  return ((function(Results) {return new Shen_tco_obj(function() {return ((function(Initialise) {return new Shen_tco_obj(function() {return [shen_tuple, V1120, Results];});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_put_profile), V1120), 0)))
;});})(shen_tail_call(shen_get_fn_js(shen_get_profile), V1120)))
;
}
shen_profile_results;

function shen_get_profile(V1121) {
  if (V1121 == undefined) return shen_get_profile;
  return new Shen_tco_obj(function() {return trap_error_js(function() {return shen_tail_call(shen_tail_call(shen_tail_call(shen_get, V1121), [shen_type_symbol, "profile"]), shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$property_vector$asterisk$"]));}, function(E) {return 0;});});
}
shen_get_profile;

function shen_put_profile(V1122) {
  if (V1122 == undefined) return shen_put_profile;
  return (function lambda1683(V1123) {return (V1123 == undefined) ? lambda1683 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_put, V1122), [shen_type_symbol, "profile"]), V1123)(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$property_vector$asterisk$"])));});});
}
shen_put_profile;

