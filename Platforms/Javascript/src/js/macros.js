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

function shen_macroexpand(V509) {
  if (V509 == undefined) return shen_macroexpand;
  return (shen_tail_call(shen_get_fn_js(shen_compose), shen_tail_call(shen_value, [shen_type_symbol, "$asterisk$macros$asterisk$"]))(V509));
}
shen_macroexpand;

function shen_macroexpand(V510) {
  if (V510 == undefined) return shen_macroexpand;
  return ((function(Y) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V510, Y);})) ? V510 : (shen_tail_call(shen_get_fn_js(shen_walk), [shen_type_symbol, "macroexpand"])(Y)));});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_compose), shen_tail_call(shen_value, [shen_type_symbol, "$asterisk$macros$asterisk$"])), V510)))
;
}
shen_macroexpand;

(shen_globals[[shen_type_symbol, "$asterisk$macros$asterisk$"][1]] = [shen_type_cons, [shen_type_symbol, "shen_timer_macro"], [shen_type_cons, [shen_type_symbol, "shen_cases_macro"], [shen_type_cons, [shen_type_symbol, "shen_abs_macro"], [shen_type_cons, [shen_type_symbol, "shen_put$slash$get_macro"], [shen_type_cons, [shen_type_symbol, "shen_compile_macro"], [shen_type_cons, [shen_type_symbol, "shen_yacc_macro"], [shen_type_cons, [shen_type_symbol, "shen_datatype_macro"], [shen_type_cons, [shen_type_symbol, "shen_let_macro"], [shen_type_cons, [shen_type_symbol, "shen_assoc_macro"], [shen_type_cons, [shen_type_symbol, "shen_i$slash$o_macro"], [shen_type_cons, [shen_type_symbol, "shen_prolog_macro"], [shen_type_cons, [shen_type_symbol, "shen_synonyms_macro"], [shen_type_cons, [shen_type_symbol, "shen_nl_macro"], [shen_type_cons, [shen_type_symbol, "shen_vector_macro"], [shen_type_cons, [shen_type_symbol, "shen_$at$s_macro"], [shen_type_cons, [shen_type_symbol, "shen_defmacro_macro"], [shen_type_cons, [shen_type_symbol, "shen_defprolog_macro"], [shen_type_cons, [shen_type_symbol, "shen_function_macro"], []]]]]]]]]]]]]]]]]]]);

function shen_compose(V511) {
  if (V511 == undefined) return shen_compose;
  return (function lambda1447(V512) {return (V512 == undefined) ? lambda1447 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V511))) ? V512 : ((shen_is_type_js(V511, shen_type_cons)) ? (shen_tail_call(shen_get_fn_js(shen_compose), V511[2])(shen_tail_call(V511[1], V512))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_compose"]))));});});
}
shen_compose;

function shen_compile_macro(V513) {
  if (V513 == undefined) return shen_compile_macro;
  return (((shen_is_type_js(V513, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "compile"], V513[1]);}) && (shen_is_type_js(V513[2], shen_type_cons) && (shen_is_type_js(V513[2][2], shen_type_cons) && (shen_empty$question$_js(V513[2][2][2]))))))) ? [shen_type_cons, [shen_type_symbol, "compile"], [shen_type_cons, V513[2][1], [shen_type_cons, V513[2][2][1], [shen_type_cons, [], []]]]] : V513);
}
shen_compile_macro;

function shen_prolog_macro(V514) {
  if (V514 == undefined) return shen_prolog_macro;
  return (((shen_is_type_js(V514, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "prolog$question$"], V514[1]);}))) ? [shen_type_cons, [shen_type_symbol, "shen_intprolog"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_prolog_form), V514[2]), []]] : V514);
}
shen_prolog_macro;

function shen_defprolog_macro(V515) {
  if (V515 == undefined) return shen_defprolog_macro;
  return (((shen_is_type_js(V515, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "defprolog"], V515[1]);}) && shen_is_type_js(V515[2], shen_type_cons)))) ? (shen_tail_call(shen_tail_call(shen_compile, (function lambda1448(V516) {return (V516 == undefined) ? lambda1448 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_$lt$defprolog$gt$)(V516));});})), V515[2])((function lambda1449(Y) {return (Y == undefined) ? lambda1449 : new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_prolog_error), V515[2][1])(Y));});}))) : V515);
}
shen_defprolog_macro;

function shen_prolog_form(V517) {
  if (V517 == undefined) return shen_prolog_form;
  return (shen_get_fn_js(shen_cons$_form)(shen_tail_call(shen_tail_call(shen_map, (function lambda1450(V518) {return (V518 == undefined) ? lambda1450 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_cons$_form)(V518));});})), V517)));
}
shen_prolog_form;

function shen_datatype_macro(V519) {
  if (V519 == undefined) return shen_datatype_macro;
  return (((shen_is_type_js(V519, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "datatype"], V519[1]);}) && shen_is_type_js(V519[2], shen_type_cons)))) ? [shen_type_cons, [shen_type_symbol, "shen_process_datatype"], [shen_type_cons, V519[2][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "compile"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_function"], [shen_type_cons, [shen_type_symbol, "shen_$lt$datatype_rules$gt$"], []]], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_rcons$_form), V519[2][2]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_function"], [shen_type_cons, [shen_type_symbol, "shen_datatype_error"], []]], []]]]], []]]] : V519);
}
shen_datatype_macro;

function shen_defmacro_macro(V520) {
  if (V520 == undefined) return shen_defmacro_macro;
  return (((shen_is_type_js(V520, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "defmacro"], V520[1]);}) && shen_is_type_js(V520[2], shen_type_cons)))) ? ((function(Macro) {return new Shen_tco_obj(function() {return ((function(Declare) {return new Shen_tco_obj(function() {return ((function(Package) {return new Shen_tco_obj(function() {return Package;});})([shen_type_cons, [shen_type_symbol, "package"], [shen_type_cons, [shen_type_symbol, "null"], [shen_type_cons, [], [shen_type_cons, Declare, [shen_type_cons, Macro, []]]]]]))
;});})([shen_type_cons, [shen_type_symbol, "shen_do"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "set"], [shen_type_cons, [shen_type_symbol, "$asterisk$macros$asterisk$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "adjoin"], [shen_type_cons, V520[2][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "value"], [shen_type_cons, [shen_type_symbol, "$asterisk$macros$asterisk$"], []]], []]]], []]]], [shen_type_cons, [shen_type_symbol, "macro"], []]]]))
;});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_compile, [shen_type_symbol, "shen_$lt$defmacro$gt$"]), V520[2]), [])))
 : V520);
}
shen_defmacro_macro;

function shen_defmacro_macro(V521) {
  if (V521 == undefined) return shen_defmacro_macro;
  return (((shen_is_type_js(V521, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "defmacro"], V521[1]);}) && shen_is_type_js(V521[2], shen_type_cons)))) ? ((function(Macro) {return new Shen_tco_obj(function() {return ((function(Declare) {return new Shen_tco_obj(function() {return ((function(Package) {return new Shen_tco_obj(function() {return Package;});})([shen_type_cons, [shen_type_symbol, "package"], [shen_type_cons, [shen_type_symbol, "null"], [shen_type_cons, [], [shen_type_cons, Declare, [shen_type_cons, Macro, []]]]]]))
;});})([shen_type_cons, [shen_type_symbol, "shen_do"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "set"], [shen_type_cons, [shen_type_symbol, "$asterisk$macros$asterisk$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "adjoin"], [shen_type_cons, V521[2][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "value"], [shen_type_cons, [shen_type_symbol, "$asterisk$macros$asterisk$"], []]], []]]], []]]], [shen_type_cons, [shen_type_symbol, "macro"], []]]]))
;});})([shen_type_cons, [shen_type_symbol, "define"], [shen_type_cons, V521[2][1], shen_tail_call(shen_tail_call(shen_append, V521[2][2]), [shen_type_cons, [shen_type_symbol, "X"], [shen_type_cons, [shen_type_symbol, "_$gt$"], [shen_type_cons, [shen_type_symbol, "X"], []]]])]]))
 : V521);
}
shen_defmacro_macro;

function shen_$lt$defmacro$gt$(V522) {
  if (V522 == undefined) return shen_$lt$defmacro$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$name$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$name$gt$);}))) ? shen_tail_call((function(Parse$_$lt$macrorules$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$macrorules$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$macrorules$gt$)), [shen_type_cons, [shen_type_symbol, "define"], [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$name$gt$), shen_tail_call(shen_snd, Parse$_$lt$macrorules$gt$)]]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$macrorules$gt$), Parse$_$lt$name$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$name$gt$), V522))
))
;
}
shen_$lt$defmacro$gt$;

function shen_$lt$macrorules$gt$(V523) {
  if (V523 == undefined) return shen_$lt$macrorules$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$macrorule$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$macrorule$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$macrorule$gt$)), shen_tail_call(shen_tail_call(shen_append, shen_tail_call(shen_snd, Parse$_$lt$macrorule$gt$)), [shen_type_cons, [shen_type_symbol, "X"], [shen_type_cons, [shen_type_symbol, "_$gt$"], [shen_type_cons, [shen_type_symbol, "X"], []]]])) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$macrorule$gt$), V523))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$macrorule$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$macrorule$gt$);}))) ? shen_tail_call((function(Parse$_$lt$macrorules$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$macrorules$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$macrorules$gt$)), shen_tail_call(shen_tail_call(shen_append, shen_tail_call(shen_snd, Parse$_$lt$macrorule$gt$)), shen_tail_call(shen_snd, Parse$_$lt$macrorules$gt$))) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$macrorules$gt$), Parse$_$lt$macrorule$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$macrorule$gt$), V523))
))
;
}
shen_$lt$macrorules$gt$;

function shen_$lt$macrorule$gt$(V524) {
  if (V524 == undefined) return shen_$lt$macrorule$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$patterns$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$patterns$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$lt$_"], shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$macroaction$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$macroaction$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$macroaction$gt$)), shen_tail_call(shen_tail_call(shen_append, shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$)), [shen_type_cons, [shen_type_symbol, "$lt$_"], shen_tail_call(shen_snd, Parse$_$lt$macroaction$gt$)])) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$macroaction$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$patterns$gt$), V524))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$patterns$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$patterns$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$lt$_"], shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$macroaction$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$macroaction$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$macroaction$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "where"], shen_tail_call(shen_fst, Parse$_$lt$macroaction$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$guard$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$guard$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$guard$gt$)), shen_tail_call(shen_tail_call(shen_append, shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$)), [shen_type_cons, [shen_type_symbol, "$lt$_"], shen_tail_call(shen_tail_call(shen_append, shen_tail_call(shen_snd, Parse$_$lt$macroaction$gt$)), [shen_type_cons, [shen_type_symbol, "where"], shen_tail_call(shen_snd, Parse$_$lt$guard$gt$)])])) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$guard$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$macroaction$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$macroaction$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$macroaction$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$patterns$gt$), V524))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$patterns$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$patterns$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_$gt$"], shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$macroaction$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$macroaction$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$macroaction$gt$)), shen_tail_call(shen_tail_call(shen_append, shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$)), [shen_type_cons, [shen_type_symbol, "_$gt$"], shen_tail_call(shen_snd, Parse$_$lt$macroaction$gt$)])) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$macroaction$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$patterns$gt$), V524))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$patterns$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$patterns$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_$gt$"], shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$macroaction$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$macroaction$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$macroaction$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "where"], shen_tail_call(shen_fst, Parse$_$lt$macroaction$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$guard$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$guard$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$guard$gt$)), shen_tail_call(shen_tail_call(shen_append, shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$)), [shen_type_cons, [shen_type_symbol, "_$gt$"], shen_tail_call(shen_tail_call(shen_append, shen_tail_call(shen_snd, Parse$_$lt$macroaction$gt$)), [shen_type_cons, [shen_type_symbol, "where"], shen_tail_call(shen_snd, Parse$_$lt$guard$gt$)])])) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$guard$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$macroaction$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$macroaction$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$macroaction$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$patterns$gt$), V524))
))
;
}
shen_$lt$macrorule$gt$;

function shen_$lt$macroaction$gt$(V525) {
  if (V525 == undefined) return shen_$lt$macroaction$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$action$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$action$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$action$gt$)), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_walk"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_function"], [shen_type_cons, [shen_type_symbol, "macroexpand"], []]], [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$action$gt$), []]]], []]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$action$gt$), V525))
))
;
}
shen_$lt$macroaction$gt$;

function shen_$at$s_macro(V526) {
  if (V526 == undefined) return shen_$at$s_macro;
  return (((shen_is_type_js(V526, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$at$s"], V526[1]);}) && (shen_is_type_js(V526[2], shen_type_cons) && (shen_is_type_js(V526[2][2], shen_type_cons) && shen_is_type_js(V526[2][2][2], shen_type_cons)))))) ? [shen_type_cons, [shen_type_symbol, "$at$s"], [shen_type_cons, V526[2][1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_$at$s_macro), [shen_type_cons, [shen_type_symbol, "$at$s"], V526[2][2]]), []]]] : (((shen_is_type_js(V526, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$at$s"], V526[1]);}) && (shen_is_type_js(V526[2], shen_type_cons) && (shen_is_type_js(V526[2][2], shen_type_cons) && ((shen_empty$question$_js(V526[2][2][2])) && (typeof(V526[2][1]) == 'string'))))))) ? ((function(E) {return new Shen_tco_obj(function() {return (((shen_tail_call(shen_length, E) > 1)) ? (shen_get_fn_js(shen_$at$s_macro)([shen_type_cons, [shen_type_symbol, "$at$s"], shen_tail_call(shen_tail_call(shen_append, E), V526[2][2])])) : V526);});})(shen_tail_call(shen_explode, V526[2][1])))
 : V526));
}
shen_$at$s_macro;

function shen_synonyms_macro(V527) {
  if (V527 == undefined) return shen_synonyms_macro;
  return (((shen_is_type_js(V527, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "synonyms"], V527[1]);}))) ? [shen_type_cons, [shen_type_symbol, "shen_synonyms_help"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_rcons$_form), V527[2]), []]] : V527);
}
shen_synonyms_macro;

function shen_nl_macro(V528) {
  if (V528 == undefined) return shen_nl_macro;
  return (((shen_is_type_js(V528, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "nl"], V528[1]);}) && (shen_empty$question$_js(V528[2]))))) ? [shen_type_cons, [shen_type_symbol, "nl"], [shen_type_cons, 1, []]] : V528);
}
shen_nl_macro;

function shen_vector_macro(V529) {
  if (V529 == undefined) return shen_vector_macro;
  return ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_vector, 0), V529);})) ? [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, 0, []]] : V529);
}
shen_vector_macro;

function shen_yacc_macro(V530) {
  if (V530 == undefined) return shen_yacc_macro;
  return (((shen_is_type_js(V530, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "defcc"], V530[1]);}) && shen_is_type_js(V530[2], shen_type_cons)))) ? (shen_tail_call(shen_get_fn_js(shen_yacc_$gt$shen), V530[2][1])(V530[2][2])) : V530);
}
shen_yacc_macro;

function shen_assoc_macro(V531) {
  if (V531 == undefined) return shen_assoc_macro;
  return (((shen_is_type_js(V531, shen_type_cons) && (shen_is_type_js(V531[2], shen_type_cons) && (shen_is_type_js(V531[2][2], shen_type_cons) && (shen_is_type_js(V531[2][2][2], shen_type_cons) && shen_tail_call(shen_tail_call(shen_element$question$, V531[1]), [shen_type_cons, [shen_type_symbol, "$at$p"], [shen_type_cons, [shen_type_symbol, "$at$v"], [shen_type_cons, [shen_type_symbol, "append"], [shen_type_cons, [shen_type_symbol, "and"], [shen_type_cons, [shen_type_symbol, "or"], [shen_type_cons, [shen_type_symbol, "$plus$"], [shen_type_cons, [shen_type_symbol, "$asterisk$"], [shen_type_cons, [shen_type_symbol, "shen_do"], []]]]]]]]])))))) ? [shen_type_cons, V531[1], [shen_type_cons, V531[2][1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_assoc_macro), [shen_type_cons, V531[1], V531[2][2]]), []]]] : V531);
}
shen_assoc_macro;

function shen_let_macro(V532) {
  if (V532 == undefined) return shen_let_macro;
  return (((shen_is_type_js(V532, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "let"], V532[1]);}) && (shen_is_type_js(V532[2], shen_type_cons) && (shen_is_type_js(V532[2][2], shen_type_cons) && (shen_is_type_js(V532[2][2][2], shen_type_cons) && shen_is_type_js(V532[2][2][2][2], shen_type_cons))))))) ? [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, V532[2][1], [shen_type_cons, V532[2][2][1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_let_macro), [shen_type_cons, [shen_type_symbol, "let"], V532[2][2][2]]), []]]]] : V532);
}
shen_let_macro;

function shen_abs_macro(V533) {
  if (V533 == undefined) return shen_abs_macro;
  return (((shen_is_type_js(V533, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$slash$$dot$"], V533[1]);}) && (shen_is_type_js(V533[2], shen_type_cons) && (shen_is_type_js(V533[2][2], shen_type_cons) && shen_is_type_js(V533[2][2][2], shen_type_cons)))))) ? [shen_type_cons, [shen_type_symbol, "lambda"], [shen_type_cons, V533[2][1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_abs_macro), [shen_type_cons, [shen_type_symbol, "$slash$$dot$"], V533[2][2]]), []]]] : (((shen_is_type_js(V533, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$slash$$dot$"], V533[1]);}) && (shen_is_type_js(V533[2], shen_type_cons) && (shen_is_type_js(V533[2][2], shen_type_cons) && (shen_empty$question$_js(V533[2][2][2]))))))) ? [shen_type_cons, [shen_type_symbol, "lambda"], V533[2]] : V533));
}
shen_abs_macro;

function shen_cases_macro(V536) {
  if (V536 == undefined) return shen_cases_macro;
  return (((shen_is_type_js(V536, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cases"], V536[1]);}) && (shen_is_type_js(V536[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js(true, V536[2][1]);}) && shen_is_type_js(V536[2][2], shen_type_cons)))))) ? V536[2][2][1] : (((shen_is_type_js(V536, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cases"], V536[1]);}) && (shen_is_type_js(V536[2], shen_type_cons) && (shen_is_type_js(V536[2][2], shen_type_cons) && (shen_empty$question$_js(V536[2][2][2]))))))) ? [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, V536[2][1], [shen_type_cons, V536[2][2][1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_i$slash$o_macro), [shen_type_cons, [shen_type_symbol, "error"], [shen_type_cons, "error: cases exhausted~%", []]]), []]]]] : (((shen_is_type_js(V536, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cases"], V536[1]);}) && (shen_is_type_js(V536[2], shen_type_cons) && shen_is_type_js(V536[2][2], shen_type_cons))))) ? [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, V536[2][1], [shen_type_cons, V536[2][2][1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_cases_macro), [shen_type_cons, [shen_type_symbol, "cases"], V536[2][2][2]]), []]]]] : (((shen_is_type_js(V536, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cases"], V536[1]);}) && (shen_is_type_js(V536[2], shen_type_cons) && (shen_empty$question$_js(V536[2][2])))))) ? (shen_tail_call(shen_interror, "error: odd number of case elements~%")([])) : V536))));
}
shen_cases_macro;

function shen_timer_macro(V537) {
  if (V537 == undefined) return shen_timer_macro;
  return (((shen_is_type_js(V537, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "time"], V537[1]);}) && (shen_is_type_js(V537[2], shen_type_cons) && (shen_empty$question$_js(V537[2][2])))))) ? (shen_get_fn_js(shen_let_macro)([shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, [shen_type_symbol, "Start"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "get_time"], [shen_type_cons, [shen_type_symbol, "run"], []]], [shen_type_cons, [shen_type_symbol, "Result"], [shen_type_cons, V537[2][1], [shen_type_cons, [shen_type_symbol, "Finish"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "get_time"], [shen_type_cons, [shen_type_symbol, "run"], []]], [shen_type_cons, [shen_type_symbol, "Time"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "_"], [shen_type_cons, [shen_type_symbol, "Finish"], [shen_type_cons, [shen_type_symbol, "Start"], []]]], [shen_type_cons, [shen_type_symbol, "Message"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_i$slash$o_macro), [shen_type_cons, [shen_type_symbol, "output"], [shen_type_cons, "~%run time: ~A secs~%", [shen_type_cons, [shen_type_symbol, "Time"], []]]]), [shen_type_cons, [shen_type_symbol, "Result"], []]]]]]]]]]]]])) : V537);
}
shen_timer_macro;

function shen_i$slash$o_macro(V538) {
  if (V538 == undefined) return shen_i$slash$o_macro;
  return (((shen_is_type_js(V538, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "output"], V538[1]);}) && shen_is_type_js(V538[2], shen_type_cons)))) ? [shen_type_cons, [shen_type_symbol, "intoutput"], [shen_type_cons, V538[2][1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_tuple_up), V538[2][2]), []]]] : (((shen_is_type_js(V538, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "make_string"], V538[1]);}) && shen_is_type_js(V538[2], shen_type_cons)))) ? [shen_type_cons, [shen_type_symbol, "intmake_string"], [shen_type_cons, V538[2][1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_tuple_up), V538[2][2]), []]]] : (((shen_is_type_js(V538, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "error"], V538[1]);}) && shen_is_type_js(V538[2], shen_type_cons)))) ? [shen_type_cons, [shen_type_symbol, "interror"], [shen_type_cons, V538[2][1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_tuple_up), V538[2][2]), []]]] : (((shen_is_type_js(V538, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "pr"], V538[1]);}) && (shen_is_type_js(V538[2], shen_type_cons) && (shen_empty$question$_js(V538[2][2])))))) ? [shen_type_cons, [shen_type_symbol, "pr"], [shen_type_cons, V538[2][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "stinput"], [shen_type_cons, 0, []]], []]]] : (((shen_is_type_js(V538, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "read_byte"], V538[1]);}) && (shen_empty$question$_js(V538[2]))))) ? [shen_type_cons, [shen_type_symbol, "read_byte"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "stinput"], [shen_type_cons, 0, []]], []]] : V538)))));
}
shen_i$slash$o_macro;

function shen_tuple_up(V539) {
  if (V539 == undefined) return shen_tuple_up;
  return ((shen_is_type_js(V539, shen_type_cons)) ? [shen_type_cons, [shen_type_symbol, "$at$p"], [shen_type_cons, V539[1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_tuple_up), V539[2]), []]]] : V539);
}
shen_tuple_up;

function shen_put$slash$get_macro(V540) {
  if (V540 == undefined) return shen_put$slash$get_macro;
  return (((shen_is_type_js(V540, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "put"], V540[1]);}) && (shen_is_type_js(V540[2], shen_type_cons) && (shen_is_type_js(V540[2][2], shen_type_cons) && (shen_is_type_js(V540[2][2][2], shen_type_cons) && (shen_empty$question$_js(V540[2][2][2][2])))))))) ? [shen_type_cons, [shen_type_symbol, "put"], [shen_type_cons, V540[2][1], [shen_type_cons, V540[2][2][1], [shen_type_cons, V540[2][2][2][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "value"], [shen_type_cons, [shen_type_symbol, "shen_$asterisk$property_vector$asterisk$"], []]], []]]]]] : (((shen_is_type_js(V540, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "get"], V540[1]);}) && (shen_is_type_js(V540[2], shen_type_cons) && (shen_is_type_js(V540[2][2], shen_type_cons) && (shen_empty$question$_js(V540[2][2][2]))))))) ? [shen_type_cons, [shen_type_symbol, "get"], [shen_type_cons, V540[2][1], [shen_type_cons, V540[2][2][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "value"], [shen_type_cons, [shen_type_symbol, "shen_$asterisk$property_vector$asterisk$"], []]], []]]]] : V540));
}
shen_put$slash$get_macro;

function shen_function_macro(V541) {
  if (V541 == undefined) return shen_function_macro;
  return (((shen_is_type_js(V541, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_function"], V541[1]);}) && (shen_is_type_js(V541[2], shen_type_cons) && (shen_empty$question$_js(V541[2][2])))))) ? (shen_tail_call(shen_get_fn_js(shen_function_abstraction), V541[2][1])(shen_tail_call(shen_arity, V541[2][1]))) : V541);
}
shen_function_macro;

function shen_function_abstraction(V542) {
  if (V542 == undefined) return shen_function_abstraction;
  return (function lambda1451(V543) {return (V543 == undefined) ? lambda1451 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(0, V543);})) ? [shen_type_cons, [shen_type_symbol, "freeze"], [shen_type_cons, V542, []]] : ((shen_tail_call(function() {return shen_equal$question$_js(-1, V543);})) ? V542 : (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_function_abstraction_help), V542), V543)([]))));});});
}
shen_function_abstraction;

function shen_function_abstraction_help(V544) {
  if (V544 == undefined) return shen_function_abstraction_help;
  return (function lambda1453(V545) {return (V545 == undefined) ? lambda1453 : new Shen_tco_obj(function() {return (function lambda1452(V546) {return (V546 == undefined) ? lambda1452 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(0, V545);})) ? [shen_type_cons, V544, V546] : ((function(X) {return new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_symbol, "$slash$$dot$"], [shen_type_cons, X, [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_function_abstraction_help), V544), (V545 - 1)), shen_tail_call(shen_tail_call(shen_append, V546), [shen_type_cons, X, []])), []]]];});})(shen_tail_call(shen_gensym, [shen_type_symbol, "V"])))
);});});});});
}
shen_function_abstraction_help;

